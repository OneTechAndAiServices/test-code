import crypto from 'crypto';

// Safe environment variable access
const getEnvVar = (key, fallback = '') => {
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key] || fallback;
  }
  return fallback;
};

// Generate random verification token
export function generateEmailVerificationToken() {
  return crypto.randomBytes(32).toString('hex');
}

// Generate random password
export function generateRandomPassword(length = 12) {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}

// Email service (implement with your preferred provider)
export async function sendEmail({ to, subject, template, data }) {
  try {
    // For development, just log the email
    console.log('📧 Email would be sent:', {
      to,
      subject,
      template,
      data
    });
    
    // In production, implement actual email sending:
    /*
    const emailProvider = getEnvVar('EMAIL_PROVIDER');
    
    if (emailProvider === 'sendgrid') {
      // SendGrid implementation
      const sgMail = require('@sendgrid/mail');
      sgMail.setApiKey(getEnvVar('SENDGRID_API_KEY'));
      
      const msg = {
        to,
        from: getEnvVar('FROM_EMAIL'),
        subject,
        html: generateEmailTemplate(template, data)
      };
      
      await sgMail.send(msg);
    }
    */
    
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
}

// Generate email templates
export function generateEmailTemplate(template, data) {
  const templates = {
    appointmentVerification: `
      <h2>Verify Your Appointment Booking</h2>
      <p>Dear ${data.patientName},</p>
      <p>Thank you for booking an appointment with ${data.doctorName}.</p>
      <p><strong>Appointment Details:</strong></p>
      <ul>
        <li>Date: ${new Date(data.appointmentDate).toLocaleDateString()}</li>
        <li>Time: ${data.appointmentTime}</li>
        <li>Doctor: ${data.doctorName}</li>
      </ul>
      <p>Please click the link below to verify and confirm your appointment:</p>
      <a href="${data.verificationLink}" style="background: #0066cc; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Verify Appointment</a>
      <p>If you did not make this appointment, please ignore this email.</p>
    `,
    
    appointmentConfirmation: `
      <h2>Appointment Confirmed</h2>
      <p>Dear ${data.patientName},</p>
      <p>Your appointment has been confirmed!</p>
      <p><strong>Appointment Details:</strong></p>
      <ul>
        <li>Date: ${new Date(data.appointmentDate).toLocaleDateString()}</li>
        <li>Time: ${data.appointmentTime}</li>
        <li>Doctor: ${data.doctorName}</li>
        <li>Service: ${data.serviceName}</li>
        <li>Fee: £${data.consultationFee}</li>
      </ul>
      ${data.meetingLink ? `<p><strong>Video Consultation Link:</strong><br><a href="${data.meetingLink}">${data.meetingLink}</a></p>` : ''}
      <p>We look forward to seeing you!</p>
    `,
    
    doctorAppointmentNotification: `
      <h2>New Appointment Booking</h2>
      <p>Dear ${data.doctorName},</p>
      <p>You have a new appointment booking:</p>
      <p><strong>Patient Details:</strong></p>
      <ul>
        <li>Name: ${data.patientName}</li>
        <li>Age: ${data.patientAge || 'Not provided'}</li>
        <li>Reason: ${data.reasonForBooking}</li>
        <li>Allergies: ${data.allergies || 'None reported'}</li>
      </ul>
      <p><strong>Appointment Details:</strong></p>
      <ul>
        <li>Date: ${new Date(data.appointmentDate).toLocaleDateString()}</li>
        <li>Time: ${data.appointmentTime}</li>
        <li>Service: ${data.serviceName}</li>
      </ul>
    `
  };
  
  return templates[template] || `<p>Template not found: ${template}</p>`;
}

// Format phone number
export function formatPhoneNumber(phone) {
  if (!phone) return '';
  
  // Remove all non-digits
  const cleaned = phone.replace(/\D/g, '');
  
  // Format UK phone numbers
  if (cleaned.startsWith('44')) {
    return `+44 ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  
  if (cleaned.startsWith('0')) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  
  return phone;
}

// Validate email format
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Generate slug from text
export function generateSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// Calculate age from date of birth
export function calculateAge(dateOfBirth) {
  const today = new Date();
  const birth = new Date(dateOfBirth);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}

// Format currency
export function formatCurrency(amount, currency = 'GBP') {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency
  }).format(amount);
}

// Generate meeting link (Google Meet integration would go here)
export function generateMeetingLink() {
  // In production, integrate with Google Meet API
  const baseUrl = getEnvVar('NEXT_PUBLIC_BASE_URL', 'http://localhost:3000');
  return `https://meet.google.com/${crypto.randomBytes(10).toString('hex')}`;
}