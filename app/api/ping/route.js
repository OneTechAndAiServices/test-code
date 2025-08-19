import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      message: 'Pong! HealthCare Plus API is responding',
      timestamp: new Date().toISOString(),
      status: 'healthy',
      service: 'healthcare-plus-api',
      version: '1.0.0'
    });
  } catch (error) {
    console.error('❌ Ping endpoint error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Ping failed',
        error: error.message 
      },
      { status: 500 }
    );
  }
}

export async function POST() {
  return NextResponse.json(
    { message: 'Ping endpoint - use GET method' },
    { status: 405 }
  );
}