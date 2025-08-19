import jwt from 'jsonwebtoken';
import { connectToMongoose } from '../mongodb';
import User from '../models/User';
import { sendEmail } from '../services/emailService';

class AuthController {
  // Generate JWT token
  generateToken(userId, role) {
    return jwt.sign(
      { userId, role },
      process.env.JWT_SECRET || 'fallback-secret-key',
      { expiresIn: '7d' }
    );
  }

  // Generate refresh token
  generateRefreshToken(userId) {
    return jwt.sign(
      { userId, type: 'refresh' },
      process.env.JWT_REFRESH_SECRET || 'fallback-refresh-secret',
      { expiresIn: '30d' }
    );
  }

  // Register new user
  async register(userData) {
    try {
      await connectToMongoose();

      // Check if user already exists
      const existingUser = await User.findOne({ 
        email: userData.email.toLowerCase() 
      });

      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Create new user
      const user = new User({
        ...userData,
        email: userData.email.toLowerCase()
      });

      await user.save();

      // Send verification email
      if (user.verificationToken) {
        await this.sendVerificationEmail(user);
      }

      // Generate tokens
      const token = this.generateToken(user._id, user.role);
      const refreshToken = this.generateRefreshToken(user._id);

      // Remove sensitive data
      const userResponse = user.toJSON();
      delete userResponse.password;
      delete userResponse.verificationToken;

      return {
        success: true,
        user: userResponse,
        token,
        refreshToken,
        message: 'User registered successfully. Please check your email for verification.'
      };
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  }

  // Login user
  async login(email, password) {
    try {
      await connectToMongoose();

      const user = await User.findByCredentials(email, password);

      if (!user.isVerified && user.role !== 'admin') {
        throw new Error('Please verify your email before logging in');
      }

      // Generate tokens
      const token = this.generateToken(user._id, user.role);
      const refreshToken = this.generateRefreshToken(user._id);

      // Remove sensitive data
      const userResponse = user.toJSON();
      delete userResponse.password;

      return {
        success: true,
        user: userResponse,
        token,
        refreshToken,
        message: 'Login successful'
      };
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  }

  // Verify JWT token
  async verifyToken(token) {
    try {
      const decoded = jwt.verify(
        token, 
        process.env.JWT_SECRET || 'fallback-secret-key'
      );

      await connectToMongoose();
      const user = await User.findById(decoded.userId).select('-password');

      if (!user || !user.isActive) {
        throw new Error('User not found or inactive');
      }

      return {
        success: true,
        user: user.toJSON(),
        decoded
      };
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

  // Refresh access token
  async refreshToken(refreshToken) {
    try {
      const decoded = jwt.verify(
        refreshToken, 
        process.env.JWT_REFRESH_SECRET || 'fallback-refresh-secret'
      );

      if (decoded.type !== 'refresh') {
        throw new Error('Invalid refresh token');
      }

      await connectToMongoose();
      const user = await User.findById(decoded.userId).select('-password');

      if (!user || !user.isActive) {
        throw new Error('User not found or inactive');
      }

      const newToken = this.generateToken(user._id, user.role);
      const newRefreshToken = this.generateRefreshToken(user._id);

      return {
        success: true,
        token: newToken,
        refreshToken: newRefreshToken,
        user: user.toJSON()
      };
    } catch (error) {
      throw new Error('Invalid or expired refresh token');
    }
  }

  // Verify email
  async verifyEmail(token) {
    try {
      await connectToMongoose();

      const user = await User.findOne({ verificationToken: token });

      if (!user) {
        throw new Error('Invalid or expired verification token');
      }

      user.isVerified = true;
      user.verificationToken = undefined;
      await user.save();

      return {
        success: true,
        message: 'Email verified successfully'
      };
    } catch (error) {
      throw new Error(error.message || 'Email verification failed');
    }
  }

  // Request password reset
  async requestPasswordReset(email) {
    try {
      await connectToMongoose();

      const user = await User.findOne({ 
        email: email.toLowerCase(),
        isActive: true 
      });

      if (!user) {
        // Don't reveal if user exists
        return {
          success: true,
          message: 'If an account with that email exists, a password reset email has been sent.'
        };
      }

      // Generate reset token
      const resetToken = Math.random().toString(36).substring(2, 15) + 
                        Math.random().toString(36).substring(2, 15);

      user.passwordResetToken = resetToken;
      user.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
      await user.save();

      // Send reset email
      await this.sendPasswordResetEmail(user, resetToken);

      return {
        success: true,
        message: 'If an account with that email exists, a password reset email has been sent.'
      };
    } catch (error) {
      throw new Error('Password reset request failed');
    }
  }

  // Reset password
  async resetPassword(token, newPassword) {
    try {
      await connectToMongoose();

      const user = await User.findOne({
        passwordResetToken: token,
        passwordResetExpires: { $gt: new Date() }
      });

      if (!user) {
        throw new Error('Invalid or expired password reset token');
      }

      user.password = newPassword;
      user.passwordResetToken = undefined;
      user.passwordResetExpires = undefined;
      user.loginAttempts = undefined;
      user.lockUntil = undefined;
      await user.save();

      return {
        success: true,
        message: 'Password reset successfully'
      };
    } catch (error) {
      throw new Error(error.message || 'Password reset failed');
    }
  }

  // Change password
  async changePassword(userId, currentPassword, newPassword) {
    try {
      await connectToMongoose();

      const user = await User.findById(userId).select('+password');

      if (!user) {
        throw new Error('User not found');
      }

      const isMatch = await user.comparePassword(currentPassword);
      if (!isMatch) {
        throw new Error('Current password is incorrect');
      }

      user.password = newPassword;
      await user.save();

      return {
        success: true,
        message: 'Password changed successfully'
      };
    } catch (error) {
      throw new Error(error.message || 'Password change failed');
    }
  }

  // Send verification email
  async sendVerificationEmail(user) {
    try {
      const verificationUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/verify-email?token=${user.verificationToken}`;

      await sendEmail({
        to: user.email,
        subject: 'Verify Your Healthcare Plus Account',
        template: 'emailVerification',
        data: {
          name: user.fullName,
          verificationUrl
        }
      });
    } catch (error) {
      console.error('Failed to send verification email:', error);
    }
  }

  // Send password reset email
  async sendPasswordResetEmail(user, resetToken) {
    try {
      const resetUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

      await sendEmail({
        to: user.email,
        subject: 'Reset Your Healthcare Plus Password',
        template: 'passwordReset',
        data: {
          name: user.fullName,
          resetUrl
        }
      });
    } catch (error) {
      console.error('Failed to send password reset email:', error);
    }
  }

  // Get user profile
  async getProfile(userId) {
    try {
      await connectToMongoose();

      const user = await User.findById(userId).select('-password -verificationToken -passwordResetToken');

      if (!user) {
        throw new Error('User not found');
      }

      return {
        success: true,
        user: user.toJSON()
      };
    } catch (error) {
      throw new Error(error.message || 'Failed to get user profile');
    }
  }

  // Update user profile
  async updateProfile(userId, updateData) {
    try {
      await connectToMongoose();

      // Remove sensitive fields from update data
      const allowedFields = [
        'firstName', 'lastName', 'phone', 'dateOfBirth', 'gender',
        'address', 'preferences', 'medicalInfo', 'professionalInfo'
      ];

      const filteredData = {};
      Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key)) {
          filteredData[key] = updateData[key];
        }
      });

      const user = await User.findByIdAndUpdate(
        userId,
        filteredData,
        { new: true, runValidators: true }
      ).select('-password -verificationToken -passwordResetToken');

      if (!user) {
        throw new Error('User not found');
      }

      return {
        success: true,
        user: user.toJSON(),
        message: 'Profile updated successfully'
      };
    } catch (error) {
      throw new Error(error.message || 'Profile update failed');
    }
  }

  // Logout (client-side token removal)
  async logout() {
    return {
      success: true,
      message: 'Logged out successfully'
    };
  }
}

export default new AuthController();