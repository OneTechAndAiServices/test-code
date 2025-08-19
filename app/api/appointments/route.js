import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Mock appointments data for development
const MOCK_APPOINTMENTS = [
  {
    id: '1',
    patientName: 'John Smith',
    patientEmail: 'john.smith@example.com',
    patientPhone: '+44 20 7946 0001',
    doctorId: '1',
    doctorName: 'Dr. Sarah Johnson',
    appointmentType: 'General Consultation',
    date: '2024-01-20',
    time: '09:00',
    duration: 30,
    status: 'confirmed',
    notes: 'Regular checkup',
    createdAt: new Date('2024-01-15T10:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-15T10:00:00Z').toISOString()
  },
  {
    id: '2',
    patientName: 'Emma Wilson',
    patientEmail: 'emma.wilson@example.com',
    patientPhone: '+44 20 7946 0002',
    doctorId: '2',
    doctorName: 'Dr. Michael Chen',
    appointmentType: 'Cardiology Consultation',
    date: '2024-01-21',
    time: '14:30',
    duration: 45,
    status: 'pending',
    notes: 'Follow-up for heart condition',
    createdAt: new Date('2024-01-16T11:30:00Z').toISOString(),
    updatedAt: new Date('2024-01-16T11:30:00Z').toISOString()
  },
  {
    id: '3',
    patientName: 'Oliver Brown',
    patientEmail: 'oliver.brown@example.com',
    patientPhone: '+44 20 7946 0003',
    doctorId: '3',
    doctorName: 'Dr. Emily Rodriguez',
    appointmentType: 'Pediatric Consultation',
    date: '2024-01-22',
    time: '10:15',
    duration: 30,
    status: 'confirmed',
    notes: 'Child development checkup',
    createdAt: new Date('2024-01-17T09:15:00Z').toISOString(),
    updatedAt: new Date('2024-01-17T09:15:00Z').toISOString()
  }
];

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get('doctorId');
    const status = searchParams.get('status');
    const date = searchParams.get('date');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    
    console.log('📅 Fetching appointments with filters:', { doctorId, status, date, page, limit });
    
    let filteredAppointments = [...MOCK_APPOINTMENTS];
    
    // Apply filters
    if (doctorId) {
      filteredAppointments = filteredAppointments.filter(apt => apt.doctorId === doctorId);
    }
    
    if (status) {
      filteredAppointments = filteredAppointments.filter(apt => apt.status === status);
    }
    
    if (date) {
      filteredAppointments = filteredAppointments.filter(apt => apt.date === date);
    }
    
    // Apply pagination
    const total = filteredAppointments.length;
    const startIndex = (page - 1) * limit;
    const paginatedAppointments = filteredAppointments.slice(startIndex, startIndex + limit);
    
    console.log(`✅ Returning ${paginatedAppointments.length} appointments (${total} total)`);
    
    return NextResponse.json({
      success: true,
      data: paginatedAppointments,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
    
  } catch (error) {
    console.error('❌ Get appointments error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const appointmentData = await request.json();
    
    console.log('📅 Creating new appointment:', appointmentData);
    
    // Validate required fields
    const requiredFields = [
      'patientName', 'patientEmail', 'patientPhone', 
      'doctorId', 'appointmentType', 'date', 'time'
    ];
    
    for (const field of requiredFields) {
      if (!appointmentData[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    // Create new appointment
    const newAppointment = {
      id: (MOCK_APPOINTMENTS.length + 1).toString(),
      ...appointmentData,
      duration: appointmentData.duration || 30,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to mock data (in real app, this would be saved to database)
    MOCK_APPOINTMENTS.push(newAppointment);
    
    console.log('✅ Appointment created successfully:', newAppointment.id);
    
    return NextResponse.json({
      success: true,
      message: 'Appointment booked successfully',
      data: newAppointment
    }, { status: 201 });
    
  } catch (error) {
    console.error('❌ Create appointment error:', error);
    return NextResponse.json(
      { error: 'Failed to book appointment' },
      { status: 500 }
    );
  }
}