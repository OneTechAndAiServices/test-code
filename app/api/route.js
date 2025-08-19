import { NextResponse } from 'next/server';
import { dbUtils } from '../../lib/mongodb';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const health = await dbUtils.healthCheck();
    
    return NextResponse.json({
      success: true,
      message: 'Healthcare Plus API is running',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      database: health,
      endpoints: {
        auth: '/api/auth',
        admin: '/api/admin',
        doctor: '/api/doctor',
        patient: '/api/patient',
        public: {
          services: '/api/services',
          news: '/api/news',
          ticker: '/api/ticker',
          doctors: '/api/doctors'
        }
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'API initialization failed',
      details: error.message
    }, { status: 500 });
  }
}