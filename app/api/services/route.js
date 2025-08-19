import { NextResponse } from 'next/server';
import { SERVICES_STORAGE } from './[id]/route.js';

export const runtime = 'nodejs';

// Get services storage (shared with ID route)
let getServicesStorage = () => {
  // If SERVICES_STORAGE is available from ID route, use it; otherwise use fallback
  return SERVICES_STORAGE || [
    {
      id: '1',
      name: 'General Consultation',
      description: 'Comprehensive health assessment and consultation with our experienced general practitioners.',
      duration: 30,
      price: 45,
      category: 'General Practice',
      isActive: true,
      requirements: ['Valid ID', 'Medical history'],
      availableOnline: true,
      icon: 'stethoscope',
      features: ['Health check-ups', 'Symptom evaluation', 'Medical advice', 'Prescription services'],
      createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
      updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
    },
    {
      id: '2',
      name: 'Blood Pressure Check',
      description: 'Quick blood pressure monitoring and cardiovascular health assessment.',
      duration: 15,
      price: 25,
      category: 'Preventive Care',
      isActive: true,
      requirements: ['Valid ID'],
      availableOnline: false,
      icon: 'heart-pulse',
      features: ['Blood pressure monitoring', 'ECG testing', 'Cholesterol management', 'Heart health advice'],
      createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
      updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
    }
  ];
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const isActive = searchParams.get('isActive');
    const availableOnline = searchParams.get('availableOnline');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    
    console.log('🏥 Fetching services with filters:', { category, isActive, availableOnline, search, page, limit });
    
    let services = getServicesStorage();
    let filteredServices = [...services];
    
    // Apply filters
    if (category) {
      filteredServices = filteredServices.filter(service => 
        service.category.toLowerCase().includes(category.toLowerCase())
      );
    }
    
    if (isActive !== null) {
      const isActiveBoolean = isActive === 'true';
      filteredServices = filteredServices.filter(service => service.isActive === isActiveBoolean);
    }
    
    if (availableOnline !== null) {
      const availableOnlineBoolean = availableOnline === 'true';
      filteredServices = filteredServices.filter(service => service.availableOnline === availableOnlineBoolean);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredServices = filteredServices.filter(service => 
        service.name.toLowerCase().includes(searchLower) ||
        service.description.toLowerCase().includes(searchLower) ||
        service.category.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply pagination
    const total = filteredServices.length;
    const startIndex = (page - 1) * limit;
    const paginatedServices = filteredServices.slice(startIndex, startIndex + limit);
    
    console.log(`✅ Returning ${paginatedServices.length} services (${total} total)`);
    
    return NextResponse.json({
      success: true,
      data: paginatedServices,
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
    
  } catch (error) {
    console.error('❌ Get services error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const serviceData = await request.json();
    
    console.log('🏥 Creating new service:', serviceData);
    
    // Validate required fields
    const requiredFields = ['name', 'description', 'duration', 'price', 'category'];
    
    for (const field of requiredFields) {
      if (!serviceData[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }
    
    let services = getServicesStorage();
    
    // Check if service name already exists
    const existingService = services.find(service => 
      service.name.toLowerCase() === serviceData.name.toLowerCase()
    );
    
    if (existingService) {
      return NextResponse.json(
        { error: 'Service with this name already exists' },
        { status: 409 }
      );
    }
    
    // Create new service
    const newService = {
      id: (services.length + 1).toString(),
      ...serviceData,
      isActive: serviceData.isActive !== false, // Default to true
      availableOnline: serviceData.availableOnline || false,
      requirements: serviceData.requirements || ['Valid ID'],
      features: serviceData.features || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to storage
    services.push(newService);
    
    console.log('✅ Service created successfully:', newService.id);
    
    return NextResponse.json({
      success: true,
      message: 'Service created successfully',
      data: newService
    }, { status: 201 });
    
  } catch (error) {
    console.error('❌ Create service error:', error);
    return NextResponse.json(
      { error: 'Failed to create service' },
      { status: 500 }
    );
  }
}