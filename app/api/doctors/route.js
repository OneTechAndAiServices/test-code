import { NextResponse } from 'next/server';

// Force Node.js runtime
export const runtime = 'nodejs';

// Mock doctors data for development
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

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const specialization = searchParams.get('specialization');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    
    console.log('📋 Fetching doctors with filters:', { status, specialization, search, page, limit });
    
    let filteredDoctors = [...MOCK_DOCTORS];
    
    // Apply filters
    if (status) {
      filteredDoctors = filteredDoctors.filter(doctor => doctor.status === status);
    }
    
    if (specialization) {
      filteredDoctors = filteredDoctors.filter(doctor => 
        doctor.specialization.toLowerCase().includes(specialization.toLowerCase())
      );
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredDoctors = filteredDoctors.filter(doctor => 
        doctor.firstName.toLowerCase().includes(searchLower) ||
        doctor.lastName.toLowerCase().includes(searchLower) ||
        doctor.email.toLowerCase().includes(searchLower) ||
        doctor.specialization.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply pagination
    const total = filteredDoctors.length;
    const startIndex = (page - 1) * limit;
    const paginatedDoctors = filteredDoctors.slice(startIndex, startIndex + limit);
    
    console.log(`✅ Returning ${paginatedDoctors.length} doctors (${total} total)`);
    
    return NextResponse.json({
      success: true,
      data: paginatedDoctors,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
    
  } catch (error) {
    console.error('❌ Get doctors error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch doctors' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const doctorData = await request.json();
    
    console.log('👨‍⚕️ Creating new doctor:', doctorData);
    
    // Validate required fields
    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone', 
      'specialization', 'yearsOfExperience', 'consultationFee', 'licenseNumber'
    ];
    
    for (const field of requiredFields) {
      if (!doctorData[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    // Check if email already exists
    const existingDoctor = MOCK_DOCTORS.find(doc => doc.email === doctorData.email);
    if (existingDoctor) {
      return NextResponse.json(
        { error: 'Doctor with this email already exists' },
        { status: 409 }
      );
    }
    
    // Create new doctor
    const newDoctor = {
      id: (MOCK_DOCTORS.length + 1).toString(),
      ...doctorData,
      status: 'Active',
      appointmentCount: 0,
      rating: 4.5,
      availability: doctorData.availability || [
        { day: 'Monday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'Tuesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'Wednesday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'Thursday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'Friday', startTime: '09:00', endTime: '17:00', isAvailable: true },
        { day: 'Saturday', startTime: '09:00', endTime: '13:00', isAvailable: false },
        { day: 'Sunday', startTime: '09:00', endTime: '13:00', isAvailable: false }
      ]
    };
    
    // Add to mock data (in real app, this would be saved to database)
    MOCK_DOCTORS.push(newDoctor);
    
    console.log('✅ Doctor created successfully:', newDoctor.id);
    
    return NextResponse.json({
      success: true,
      message: 'Doctor created successfully',
      data: newDoctor
    }, { status: 201 });
    
  } catch (error) {
    console.error('❌ Create doctor error:', error);
    return NextResponse.json(
      { error: 'Failed to create doctor' },
      { status: 500 }
    );
  }
}