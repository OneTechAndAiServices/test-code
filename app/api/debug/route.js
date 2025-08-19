import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET() {
  try {
    // Safe environment variable access
    const getEnvVar = (name) => {
      try {
        return process?.env?.[name] || null;
      } catch (error) {
        return null;
      }
    };

    const debugInfo = {
      success: true,
      message: 'HealthCare Plus API Debug Information',
      timestamp: new Date().toISOString(),
      environment: {
        nodeVersion: process.version || 'unknown',
        platform: process.platform || 'unknown',
        runtime: 'nodejs',
        nextjsVersion: '15.0.3'
      },
      api: {
        baseUrl: '/api',
        availableEndpoints: [
          'GET /api - API root information',
          'GET /api/ping - Basic connectivity test',
          'GET /api/health - Health check with fallbacks',
          'GET /api/debug - This debug endpoint',
          'GET /api/simple - Ultra-simple test endpoint',
          'POST /api/auth/login - Authentication endpoint',
          'GET /api/doctors - List all doctors',
          'GET /api/appointments - List appointments',
          'GET /api/services - List services',
          'GET /api/news - List news articles',
          'GET /api/appointment-types - List appointment types'
        ]
      },
      configuration: {
        mongodbConfigured: !!getEnvVar('MONGODB_URI'),
        jwtConfigured: !!getEnvVar('JWT_SECRET'),
        emailConfigured: !!getEnvVar('SMTP_HOST') || !!getEnvVar('SENDGRID_API_KEY'),
        stripeConfigured: !!getEnvVar('STRIPE_SECRET_KEY'),
        cloudinaryConfigured: !!getEnvVar('CLOUDINARY_CLOUD_NAME')
      },
      database: {
        status: getEnvVar('MONGODB_URI') ? 'configured' : 'not_configured',
        connectionString: getEnvVar('MONGODB_URI') ? 'set' : 'missing'
      }
    };

    return NextResponse.json(debugInfo);

  } catch (error) {
    console.error('❌ Debug endpoint error:', error);
    return NextResponse.json({
      success: false,
      message: 'Debug information collection failed',
      error: error.message,
      timestamp: new Date().toISOString(),
      fallback: {
        runtime: 'nodejs',
        status: 'partial_failure'
      }
    }, { status: 500 });
  }
}