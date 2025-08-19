import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      message: 'HealthCare Plus API Test Endpoint',
      timestamp: new Date().toISOString(),
      status: 'operational',
      tests: {
        basicResponse: 'PASS',
        jsonSerialization: 'PASS',
        timestamp: 'PASS',
        nodeRuntime: 'PASS'
      },
      info: {
        service: 'healthcare-plus-api',
        version: '1.0.0',
        runtime: 'nodejs',
        framework: 'Next.js 15'
      }
    });
  } catch (error) {
    console.error('❌ Test endpoint error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Test endpoint failed',
        error: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}

export async function POST() {
  return NextResponse.json(
    { message: 'Test endpoint - use GET method for testing' },
    { status: 405 }
  );
}