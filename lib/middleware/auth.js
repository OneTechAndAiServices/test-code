import { NextResponse } from 'next/server';
import AuthController from '../controllers/AuthController';

// Role-based access control
const ROLE_PERMISSIONS = {
  admin: ['admin', 'doctor', 'patient', 'staff'],
  doctor: ['doctor'],
  patient: ['patient'],
  staff: ['staff']
};

// Authentication middleware
export async function authenticate(request) {
  try {
    // Get token from cookie or Authorization header
    let token = request.cookies.get('token')?.value;
    
    if (!token) {
      const authHeader = request.headers.get('Authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      return {
        success: false,
        error: 'No authentication token provided',
        statusCode: 401
      };
    }

    // Verify token
    const result = await AuthController.verifyToken(token);
    
    if (!result.success) {
      return {
        success: false,
        error: 'Invalid or expired token',
        statusCode: 401
      };
    }

    return {
      success: true,
      user: result.user,
      decoded: result.decoded
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      statusCode: 401
    };
  }
}

// Authorization middleware
export function authorize(allowedRoles = []) {
  return async (request) => {
    const authResult = await authenticate(request);
    
    if (!authResult.success) {
      return authResult;
    }

    // Check if user role is allowed
    if (allowedRoles.length > 0 && !allowedRoles.includes(authResult.user.role)) {
      return {
        success: false,
        error: 'Insufficient permissions',
        statusCode: 403
      };
    }

    return authResult;
  };
}

// Admin only middleware
export const adminOnly = authorize(['admin']);

// Doctor or admin middleware
export const doctorOrAdmin = authorize(['doctor', 'admin']);

// Patient, doctor, or admin middleware
export const authenticatedUser = authorize(['patient', 'doctor', 'admin', 'staff']);

// Create protected route wrapper
export function withAuth(handler, authMiddleware = authenticate) {
  return async (request, context) => {
    const authResult = await authMiddleware(request);
    
    if (!authResult.success) {
      return NextResponse.json({
        success: false,
        error: authResult.error
      }, { status: authResult.statusCode });
    }

    // Add user to request context
    request.user = authResult.user;
    request.decoded = authResult.decoded;
    
    return handler(request, context);
  };
}

// Rate limiting middleware
export function rateLimit(options = {}) {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes
    maxRequests = 100,
    message = 'Too many requests, please try again later'
  } = options;

  const clients = new Map();

  return async (request) => {
    const clientId = request.headers.get('x-forwarded-for') || 
                    request.headers.get('x-real-ip') || 
                    'unknown';

    const now = Date.now();
    const clientData = clients.get(clientId) || { requests: [], windowStart: now };

    // Clean old requests
    clientData.requests = clientData.requests.filter(
      requestTime => now - requestTime < windowMs
    );

    // Check rate limit
    if (clientData.requests.length >= maxRequests) {
      return {
        success: false,
        error: message,
        statusCode: 429
      };
    }

    // Add current request
    clientData.requests.push(now);
    clients.set(clientId, clientData);

    return { success: true };
  };
}

// CORS middleware
export function cors(options = {}) {
  const {
    origin = process.env.NODE_ENV === 'production' 
      ? ['https://yourdomain.com'] 
      : ['http://localhost:3000'],
    methods = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders = ['Content-Type', 'Authorization'],
    credentials = true
  } = options;

  return (response) => {
    const requestOrigin = origin === '*' ? '*' : origin[0];
    
    response.headers.set('Access-Control-Allow-Origin', requestOrigin);
    response.headers.set('Access-Control-Allow-Methods', methods.join(', '));
    response.headers.set('Access-Control-Allow-Headers', allowedHeaders.join(', '));
    
    if (credentials) {
      response.headers.set('Access-Control-Allow-Credentials', 'true');
    }

    return response;
  };
}

// Security headers middleware
export function securityHeaders(response) {
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  
  if (process.env.NODE_ENV === 'production') {
    response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  return response;
}

// Validation middleware
export function validateRequest(schema) {
  return async (request) => {
    try {
      const body = await request.json();
      const validated = schema.parse(body);
      
      return {
        success: true,
        data: validated
      };
    } catch (error) {
      return {
        success: false,
        error: 'Validation failed',
        details: error.errors || error.message,
        statusCode: 400
      };
    }
  };
}

export default {
  authenticate,
  authorize,
  adminOnly,
  doctorOrAdmin,
  authenticatedUser,
  withAuth,
  rateLimit,
  cors,
  securityHeaders,
  validateRequest
};