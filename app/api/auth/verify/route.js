import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Invalid authorization header' },
        { status: 401 }
      );
    }
    
    const token = authHeader.split(' ')[1];
    console.log('🔐 Verifying token:', token.substring(0, 20) + '...');
    
    // Mock token verification - in real app, this would verify JWT
    if (!token || token === 'null' || token === 'undefined') {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }
    
    // Extract user info from mock token
    let user;
    if (token.includes('doctor')) {
      user = {
        id: 'doctor_1',
        username: 'doctor1',
        email: 'doctor@healthcareplus.co.uk',
        role: 'doctor',
        name: 'Dr. Sarah Johnson',
        specialization: 'General Practice',
        doctorId: 'doctor_1'
      };
    } else {
      user = {
        id: 'admin_1',
        username: 'admin',
        email: 'admin@healthcareplus.co.uk',
        role: 'admin',
        name: 'Admin User',
        permissions: [
          'manage_doctors',
          'manage_appointments', 
          'manage_services',
          'manage_content',
          'manage_settings'
        ]
      };
    }
    
    console.log('✅ Token verification successful:', user.username);
    
    return NextResponse.json({
      success: true,
      user,
      message: 'Token verified successfully'
    });
    
  } catch (error) {
    console.error('❌ Token verification error:', error);
    return NextResponse.json(
      { error: 'Token verification failed' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'Auth verification endpoint - use POST method' },
    { status: 405 }
  );
}