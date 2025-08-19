import jwt from 'jsonwebtoken';

// Safe environment variable access
const getJwtSecret = () => {
  if (typeof process !== 'undefined' && process.env) {
    return process.env.JWT_SECRET || 'your-secret-key-change-in-production';
  }
  // Fallback for client-side (though JWT operations should be server-side only)
  return 'your-secret-key-change-in-production';
};

const JWT_SECRET = getJwtSecret();

export async function verifyToken(request) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { success: false, error: 'No token provided' };
    }
    
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    return { success: true, user: decoded };
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return { success: false, error: 'Token expired' };
    }
    if (error.name === 'JsonWebTokenError') {
      return { success: false, error: 'Invalid token' };
    }
    return { success: false, error: 'Token verification failed' };
  }
}

export function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}