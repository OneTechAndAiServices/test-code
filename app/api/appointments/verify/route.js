import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const verificationData = await request.json();
    const { appointmentId, patientEmail, patientPhone } = verificationData;
    
    console.log('🔍 Verifying appointment:', { appointmentId, patientEmail });
    
    // Validate required fields
    if (!appointmentId || (!patientEmail && !patientPhone)) {
      return NextResponse.json(
        { error: 'Appointment ID and patient email or phone are required' },
        { status: 400 }
      );
    }
    
    // Mock verification logic - in real app, this would check against database
    const mockVerification = {
      appointmentId,
      verified: true,
      appointmentDetails: {
        id: appointmentId,
        patientName: 'John Smith',
        doctorName: 'Dr. Sarah Johnson',
        date: '2024-01-20',
        time: '09:00',
        status: 'confirmed',
        appointmentType: 'General Consultation'
      }
    };
    
    console.log('✅ Appointment verification successful');
    
    return NextResponse.json({
      success: true,
      message: 'Appointment verified successfully',
      data: mockVerification
    });
    
  } catch (error) {
    console.error('❌ Appointment verification error:', error);
    return NextResponse.json(
      { error: 'Failed to verify appointment' },
      { status: 500 }
    );
  }
}