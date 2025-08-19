import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// In-memory storage for development (in production, this would be a database)
let SERVICES_STORAGE = [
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
  },
  {
    id: '3',
    name: 'Vaccination',
    description: 'Immunization services including flu shots, travel vaccines, and routine immunizations.',
    duration: 20,
    price: 35,
    category: 'Preventive Care',
    isActive: true,
    requirements: ['Valid ID', 'Vaccination record'],
    availableOnline: false,
    icon: 'syringe',
    features: ['Routine immunizations', 'Travel vaccines', 'Flu shots', 'COVID-19 vaccines'],
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  },
  {
    id: '4',
    name: 'Cardiology Consultation',
    description: 'Specialized heart health assessment with our cardiology specialist.',
    duration: 45,
    price: 85,
    category: 'Specialist Care',
    isActive: true,
    requirements: ['Valid ID', 'Referral letter', 'Recent ECG'],
    availableOnline: true,
    icon: 'heart',
    features: ['Cardiovascular assessment', 'Heart monitoring', 'Treatment planning', 'Specialist consultation'],
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  },
  {
    id: '5',
    name: 'Pediatric Consultation',
    description: 'Specialized healthcare for children and adolescents.',
    duration: 30,
    price: 60,
    category: 'Specialist Care',
    isActive: true,
    requirements: ['Valid ID', 'Parent/Guardian consent', 'Child health record'],
    availableOnline: true,
    icon: 'baby',
    features: ['Child development checks', 'Growth monitoring', 'Childhood illnesses', 'Parental guidance'],
    createdAt: new Date('2024-01-01T00:00:00Z').toISOString(),
    updatedAt: new Date('2024-01-01T00:00:00Z').toISOString()
  }
];

// GET specific service by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;
    console.log(`🏥 Fetching service with ID: ${id}`);
    
    const service = SERVICES_STORAGE.find(s => s.id === id);
    
    if (!service) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }
    
    console.log('✅ Service found:', service.name);
    
    return NextResponse.json({
      success: true,
      data: service
    });
    
  } catch (error) {
    console.error('❌ Get service error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch service' },
      { status: 500 }
    );
  }
}

// PUT - Update service
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const updateData = await request.json();
    
    console.log(`🏥 Updating service with ID: ${id}`, updateData);
    
    const serviceIndex = SERVICES_STORAGE.findIndex(s => s.id === id);
    
    if (serviceIndex === -1) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }
    
    // Update service
    SERVICES_STORAGE[serviceIndex] = {
      ...SERVICES_STORAGE[serviceIndex],
      ...updateData,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString()
    };
    
    console.log('✅ Service updated successfully:', SERVICES_STORAGE[serviceIndex].name);
    
    return NextResponse.json({
      success: true,
      message: 'Service updated successfully',
      data: SERVICES_STORAGE[serviceIndex]
    });
    
  } catch (error) {
    console.error('❌ Update service error:', error);
    return NextResponse.json(
      { error: 'Failed to update service' },
      { status: 500 }
    );
  }
}

// DELETE service
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    console.log(`🏥 Deleting service with ID: ${id}`);
    
    const serviceIndex = SERVICES_STORAGE.findIndex(s => s.id === id);
    
    if (serviceIndex === -1) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }
    
    const deletedService = SERVICES_STORAGE[serviceIndex];
    SERVICES_STORAGE.splice(serviceIndex, 1);
    
    console.log('✅ Service deleted successfully:', deletedService.name);
    
    return NextResponse.json({
      success: true,
      message: 'Service deleted successfully',
      data: deletedService
    });
    
  } catch (error) {
    console.error('❌ Delete service error:', error);
    return NextResponse.json(
      { error: 'Failed to delete service' },
      { status: 500 }
    );
  }
}

// Export storage for main route to access
export { SERVICES_STORAGE };