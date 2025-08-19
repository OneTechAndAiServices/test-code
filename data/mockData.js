// Mock data for the healthcare application
// Converted from TypeScript to JavaScript for Next.js 15.4.6 compatibility

export const MOCK_APPOINTMENTS = [
  {
    id: '1',
    appointmentNumber: 'APT001234',
    patientName: 'Sarah Johnson',
    patientEmail: 'sarah.johnson@email.com',
    patientPhone: '+44 7123 456789',
    patientAddress: '123 Healthcare Street, London, SW1A 1AA',
    patientDOB: '1985-03-15',
    patientAllergies: 'Penicillin, Shellfish',
    doctor: '1',
    appointmentType: '1',
    date: new Date('2024-02-15').toISOString(),
    time: '10:30',
    status: 'Scheduled',
    reason: 'Annual health check-up and blood pressure monitoring',
    notes: 'Patient reports occasional headaches',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    appointmentNumber: 'APT001235',
    patientName: 'Michael Chen',
    patientEmail: 'michael.chen@email.com',
    patientPhone: '+44 7987 654321',
    patientAddress: '456 Medical Avenue, London, SW1A 2BB',
    patientDOB: '1978-11-22',
    doctor: '2',
    appointmentType: '2',
    date: new Date('2024-02-16').toISOString(),
    time: '14:15',
    status: 'Confirmed',
    reason: 'Follow-up consultation for diabetes management',
    notes: 'Regular check-up, blood sugar levels stable',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    appointmentNumber: 'APT001236',
    patientName: 'Emma Williams',
    patientEmail: 'emma.williams@email.com',
    patientPhone: '+44 7555 123456',
    patientAddress: '789 Wellness Road, London, SW1A 3CC',
    patientDOB: '1992-07-08',
    doctor: '1',
    appointmentType: '1',
    date: new Date('2024-02-17').toISOString(),
    time: '09:00',
    status: 'Completed',
    reason: 'Vaccination - Annual flu shot',
    notes: 'No adverse reactions, patient advised on post-vaccination care',
    createdAt: new Date().toISOString(),
  }
]

export const MOCK_APPOINTMENT_TYPES = [
  {
    id: '1',
    name: 'General Consultation',
    description: 'Standard consultation with GP for general health concerns',
    duration: 15,
    price: 45,
    color: '#1890ff',
  },
  {
    id: '2',
    name: 'Extended Consultation',
    description: 'Longer consultation for complex health issues',
    duration: 30,
    price: 80,
    color: '#52c41a',
  },
  {
    id: '3',
    name: 'Health Check-up',
    description: 'Comprehensive health screening and check-up',
    duration: 45,
    price: 120,
    color: '#faad14',
  },
  {
    id: '4',
    name: 'Follow-up Appointment',
    description: 'Follow-up consultation for ongoing treatment',
    duration: 15,
    price: 35,
    color: '#722ed1',
  },
  {
    id: '5',
    name: 'Emergency Consultation',
    description: 'Urgent medical consultation',
    duration: 20,
    price: 100,
    color: '#f5222d',
  }
]

export const MOCK_DOCTORS = [
  {
    id: '1',
    name: 'Dr. Sarah Smith',
    specialization: 'General Practice',
    licenseNumber: 'GMC123456',
    experience: 12,
    qualifications: ['MBBS', 'MRCGP'],
    phone: '+44 20 1234 5678',
    email: 'dr.smith@healthcareplus.com',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Sarah Smith is a highly experienced General Practitioner with over 12 years of experience in primary healthcare. She specializes in family medicine, preventive care, and chronic disease management.',
    consultationFee: 45,
    availability: {
      monday: { available: true, startTime: '09:00', endTime: '17:00' },
      tuesday: { available: true, startTime: '09:00', endTime: '17:00' },
      wednesday: { available: true, startTime: '09:00', endTime: '17:00' },
      thursday: { available: true, startTime: '09:00', endTime: '17:00' },
      friday: { available: true, startTime: '09:00', endTime: '15:00' },
      saturday: { available: false },
      sunday: { available: false }
    },
    status: 'Active',
    rating: 4.8,
    totalReviews: 156,
    languages: ['English', 'Spanish'],
    awards: [
      { title: 'Excellence in Patient Care', year: 2023, organization: 'NHS' },
      { title: 'Outstanding GP Award', year: 2022, organization: 'Royal College of GPs' }
    ]
  },
  {
    id: '2',
    name: 'Dr. James Wilson',
    specialization: 'Internal Medicine',
    licenseNumber: 'GMC789012',
    experience: 15,
    qualifications: ['MBBS', 'MRCP'],
    phone: '+44 20 1234 5679',
    email: 'dr.wilson@healthcareplus.com',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. James Wilson is an accomplished Internal Medicine specialist with 15 years of experience. He focuses on complex medical conditions, diabetes management, and cardiovascular health.',
    consultationFee: 60,
    availability: {
      monday: { available: true, startTime: '10:00', endTime: '18:00' },
      tuesday: { available: true, startTime: '10:00', endTime: '18:00' },
      wednesday: { available: false },
      thursday: { available: true, startTime: '10:00', endTime: '18:00' },
      friday: { available: true, startTime: '10:00', endTime: '16:00' },
      saturday: { available: true, startTime: '09:00', endTime: '13:00' },
      sunday: { available: false }
    },
    status: 'Active',
    rating: 4.9,
    totalReviews: 203,
    languages: ['English', 'French'],
    awards: [
      { title: 'Research Excellence Award', year: 2023, organization: 'British Medical Association' }
    ]
  },
  {
    id: '3',
    name: 'Dr. Emily Davis',
    specialization: 'Pediatrics',
    licenseNumber: 'GMC345678',
    experience: 8,
    qualifications: ['MBBS', 'MRCPCH'],
    phone: '+44 20 1234 5680',
    email: 'dr.davis@healthcareplus.com',
    image: 'https://images.unsplash.com/photo-1594824375467-d8e26e4e42ce?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Emily Davis is a dedicated Pediatrician with 8 years of experience caring for children and adolescents. She specializes in child development, immunizations, and adolescent health.',
    consultationFee: 50,
    availability: {
      monday: { available: true, startTime: '08:30', endTime: '16:30' },
      tuesday: { available: true, startTime: '08:30', endTime: '16:30' },
      wednesday: { available: true, startTime: '08:30', endTime: '16:30' },
      thursday: { available: true, startTime: '08:30', endTime: '16:30' },
      friday: { available: true, startTime: '08:30', endTime: '14:30' },
      saturday: { available: false },
      sunday: { available: false }
    },
    status: 'Active',
    rating: 4.7,
    totalReviews: 98,
    languages: ['English', 'German'],
    awards: []
  }
]

// Additional mock data for comprehensive functionality
export const MOCK_SERVICES = [
  {
    id: '1',
    name: 'General Practice',
    description: 'Comprehensive primary healthcare services',
    price: 45,
    duration: 15,
    category: 'Primary Care',
    isActive: true,
  },
  {
    id: '2',
    name: 'Health Screening',
    description: 'Complete health check-up and screening',
    price: 120,
    duration: 45,
    category: 'Preventive Care',
    isActive: true,
  },
  {
    id: '3',
    name: 'Vaccination Services',
    description: 'Immunizations and travel vaccines',
    price: 25,
    duration: 15,
    category: 'Preventive Care',
    isActive: true,
  }
]

export const MOCK_PATIENTS = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+44 7123 456789',
    dateOfBirth: '1985-03-15',
    address: '123 Healthcare Street, London, SW1A 1AA',
    emergencyContact: 'John Johnson - +44 7123 456790',
    allergies: 'Penicillin, Shellfish',
    medicalHistory: 'Hypertension, managed with medication',
    registrationDate: new Date('2020-01-15').toISOString(),
  }
]

export const MOCK_MEDICAL_RECORDS = [
  {
    id: '1',
    patientId: '1',
    doctorId: '1',
    appointmentId: '1',
    type: 'consultation',
    date: new Date().toISOString(),
    diagnosis: 'Hypertension - well controlled',
    treatment: 'Continue current medication, lifestyle modifications',
    notes: 'Patient reports feeling well, blood pressure stable',
    medications: [
      {
        name: 'Amlodipine',
        dosage: '5mg',
        frequency: 'Once daily',
        duration: 'Ongoing'
      }
    ]
  }
]