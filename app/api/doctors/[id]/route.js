import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Mock doctors data (shared with main doctors route)
const MOCK_DOCTORS = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@healthcareplus.co.uk',
    phone: '+44 20 7946 0123',
    specialization: 'General Practice',
    qualifications: ['MBBS', 'MRCGP'],
    yearsOfExperience: 12,
    consultationFee: 45,
    licenseNumber: 'GMC123456',
    room: 'Room 101',
    profileImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    bio: 'Dr. Sarah Johnson is an experienced General Practitioner with over 12 years of practice.',
    languages: ['English', 'Spanish'],
    status: 'Active',
    appointmentCount: 245,
    rating: 4.9,
    availability: [
      { day: 'Monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'Tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'Wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'Thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'Friday', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'Saturday', startTime: '09:00', endTime: '13:00', isAvailable: false },
      { day: 'Sunday', startTime: '09:00', endTime: '13:00', isAvailable: false }
    ]
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@healthcareplus.co.uk',
    phone: '+44 20 7946 0124',
    specialization: 'Cardiology',
    qualifications: ['MBBS', 'MD Cardiology', 'FRCP'],
    yearsOfExperience: 15,
    consultationFee: 85,
    licenseNumber: 'GMC123457',
    room: 'Room 205',
    profileImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    bio: 'Dr. Michael Chen is a specialist cardiologist with extensive experience in heart conditions.',
    languages: ['English', 'Mandarin'],
    status: 'Active',
    appointmentCount: 189,
    rating: 4.8,
    availability: [
      { day: 'Monday', startTime: '10:00', endTime: '16:00', isAvailable: true },
      { day: 'Tuesday', startTime: '10:00', endTime: '16:00', isAvailable: true },
      { day: 'Wednesday', startTime: '10:00', endTime: '16:00', isAvailable: true },
      { day: 'Thursday', startTime: '10:00', endTime: '16:00', isAvailable: true },
      { day: 'Friday', startTime: '10:00', endTime: '14:00', isAvailable: true },
      { day: 'Saturday', startTime: '10:00', endTime: '12:00', isAvailable: false },
      { day: 'Sunday', startTime: '10:00', endTime: '12:00', isAvailable: false }
    ]
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@healthcareplus.co.uk',
    phone: '+44 20 7946 0125',
    specialization: 'Pediatrics',
    qualifications: ['MBBS', 'DCH', 'MRCPCH'],
    yearsOfExperience: 8,
    consultationFee: 60,
    licenseNumber: 'GMC123458',
    room: 'Room 301',
    profileImage: 'https://images.unsplash.com/photo-1594824226394-fca2d819d431?w=400',
    bio: 'Dr. Emily Rodriguez specializes in pediatric care with a focus on child development.',
    languages: ['English', 'Spanish', 'Portuguese'],
    status: 'Active',
    appointmentCount: 156,
    rating: 4.9,
    availability: [
      { day: 'Monday', startTime: '08:00', endTime: '16:00', isAvailable: true },
      { day: 'Tuesday', startTime: '08:00', endTime: '16:00', isAvailable: true },
      { day: 'Wednesday', startTime: '08:00', endTime: '16:00', isAvailable: true },
      { day: 'Thursday', startTime: '08:00', endTime: '16:00', isAvailable: true },
      { day: 'Friday', startTime: '08:00', endTime: '14:00', isAvailable: true },
      { day: 'Saturday', startTime: '09:00', endTime: '12:00', isAvailable: true },
      { day: 'Sunday', startTime: '09:00', endTime: '12:00', isAvailable: false }
    ]
  }
];

export async function GET(request, { params }) {
  try {
    const { id } = params;
    
    console.log(`👨‍⚕️ Fetching doctor with ID: ${id}`);
    
    // Find doctor by ID
    const doctor = MOCK_DOCTORS.find(doc => doc.id === id);
    
    if (!doctor) {
      console.log(`❌ Doctor not found: ${id}`);
      return NextResponse.json(
        { error: 'Doctor not found' },
        { status: 404 }
      );
    }
    
    console.log(`✅ Doctor found: ${doctor.firstName} ${doctor.lastName}`);
    
    return NextResponse.json({
      success: true,
      data: doctor
    });
    
  } catch (error) {
    console.error('❌ Get doctor error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch doctor' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const updates = await request.json();
    
    console.log(`👨‍⚕️ Updating doctor with ID: ${id}`, updates);
    
    // Find doctor by ID
    const doctorIndex = MOCK_DOCTORS.findIndex(doc => doc.id === id);
    
    if (doctorIndex === -1) {
      console.log(`❌ Doctor not found: ${id}`);
      return NextResponse.json(
        { error: 'Doctor not found' },
        { status: 404 }
      );
    }
    
    // Update doctor (in real app, this would update the database)
    const updatedDoctor = {
      ...MOCK_DOCTORS[doctorIndex],
      ...updates,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString()
    };
    
    MOCK_DOCTORS[doctorIndex] = updatedDoctor;
    
    console.log(`✅ Doctor updated successfully: ${updatedDoctor.firstName} ${updatedDoctor.lastName}`);
    
    return NextResponse.json({
      success: true,
      message: 'Doctor updated successfully',
      data: updatedDoctor
    });
    
  } catch (error) {
    console.error('❌ Update doctor error:', error);
    return NextResponse.json(
      { error: 'Failed to update doctor' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    console.log(`👨‍⚕️ Deleting doctor with ID: ${id}`);
    
    // Find doctor by ID
    const doctorIndex = MOCK_DOCTORS.findIndex(doc => doc.id === id);
    
    if (doctorIndex === -1) {
      console.log(`❌ Doctor not found: ${id}`);
      return NextResponse.json(
        { error: 'Doctor not found' },
        { status: 404 }
      );
    }
    
    // Remove doctor (in real app, this would delete from database)
    const deletedDoctor = MOCK_DOCTORS.splice(doctorIndex, 1)[0];
    
    console.log(`✅ Doctor deleted successfully: ${deletedDoctor.firstName} ${deletedDoctor.lastName}`);
    
    return NextResponse.json({
      success: true,
      message: 'Doctor deleted successfully',
      data: { id }
    });
    
  } catch (error) {
    console.error('❌ Delete doctor error:', error);
    return NextResponse.json(
      { error: 'Failed to delete doctor' },
      { status: 500 }
    );
  }
}