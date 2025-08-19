import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Mock appointment types data for development
const MOCK_APPOINTMENT_TYPES = [
  {
    id: '1',
    name: 'General Consultation',
    description: 'Standard consultation with a general practitioner',
    duration: 30,
    price: 45,
    color: '#0066cc',
    isActive: true,
    allowOnlineBooking: true,
    requiresReferral: false,
    category: 'General Practice',
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  },
  {
    id: '2',
    name: 'Follow-up Appointment',
    description: 'Follow-up consultation for ongoing treatment',
    duration: 20,
    price: 30,
    color: '#059669',
    isActive: true,
    allowOnlineBooking: true,
    requiresReferral: false,
    category: 'Follow-up',
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  },
  {
    id: '3',
    name: 'Emergency Consultation',
    description: 'Urgent medical consultation for immediate care',
    duration: 45,
    price: 75,
    color: '#dc2626',
    isActive: true,
    allowOnlineBooking: false,
    requiresReferral: false,
    category: 'Emergency',
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  },
  {
    id: '4',
    name: 'Specialist Consultation',
    description: 'Consultation with medical specialists',
    duration: 60,
    price: 120,
    color: '#8b5cf6',
    isActive: true,
    allowOnlineBooking: true,
    requiresReferral: true,
    category: 'Specialist',
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  },
  {
    id: '5',
    name: 'Preventive Care',
    description: 'Preventive health checkups and screenings',
    duration: 40,
    price: 60,
    color: '#f59e0b',
    isActive: true,
    allowOnlineBooking: true,
    requiresReferral: false,
    category: 'Prevention',
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  }
];

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const isActive = searchParams.get('isActive');
    const allowOnlineBooking = searchParams.get('allowOnlineBooking');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    
    console.log('📋 Fetching appointment types with filters:', { isActive, allowOnlineBooking, category, search, page, limit });
    
    let filteredTypes = [...MOCK_APPOINTMENT_TYPES];
    
    // Apply filters
    if (isActive !== null) {
      const isActiveBoolean = isActive === 'true';
      filteredTypes = filteredTypes.filter(type => type.isActive === isActiveBoolean);
    }
    
    if (allowOnlineBooking !== null) {
      const allowOnlineBookingBoolean = allowOnlineBooking === 'true';
      filteredTypes = filteredTypes.filter(type => type.allowOnlineBooking === allowOnlineBookingBoolean);
    }
    
    if (category) {
      filteredTypes = filteredTypes.filter(type => 
        type.category.toLowerCase().includes(category.toLowerCase())
      );
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredTypes = filteredTypes.filter(type => 
        type.name.toLowerCase().includes(searchLower) ||
        type.description.toLowerCase().includes(searchLower) ||
        type.category.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply pagination
    const total = filteredTypes.length;
    const startIndex = (page - 1) * limit;
    const paginatedTypes = filteredTypes.slice(startIndex, startIndex + limit);
    
    console.log(`✅ Returning ${paginatedTypes.length} appointment types (${total} total)`);
    
    return NextResponse.json({
      success: true,
      data: paginatedTypes,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
    
  } catch (error) {
    console.error('❌ Get appointment types error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch appointment types' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const typeData = await request.json();
    
    console.log('📋 Creating new appointment type:', typeData);
    
    // Validate required fields
    const requiredFields = ['name', 'description', 'duration', 'price'];
    
    for (const field of requiredFields) {
      if (!typeData[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    // Check if appointment type name already exists
    const existingType = MOCK_APPOINTMENT_TYPES.find(type => 
      type.name.toLowerCase() === typeData.name.toLowerCase()
    );
    
    if (existingType) {
      return NextResponse.json(
        { error: 'Appointment type with this name already exists' },
        { status: 409 }
      );
    }
    
    // Create new appointment type
    const newType = {
      id: (MOCK_APPOINTMENT_TYPES.length + 1).toString(),
      ...typeData,
      isActive: typeData.isActive !== false, // Default to true
      allowOnlineBooking: typeData.allowOnlineBooking !== false, // Default to true
      requiresReferral: typeData.requiresReferral || false,
      category: typeData.category || 'General',
      color: typeData.color || '#0066cc',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to mock data (in real app, this would be saved to database)
    MOCK_APPOINTMENT_TYPES.push(newType);
    
    console.log('✅ Appointment type created successfully:', newType.id);
    
    return NextResponse.json({
      success: true,
      message: 'Appointment type created successfully',
      data: newType
    }, { status: 201 });
    
  } catch (error) {
    console.error('❌ Create appointment type error:', error);
    return NextResponse.json(
      { error: 'Failed to create appointment type' },
      { status: 500 }
    );
  }
}