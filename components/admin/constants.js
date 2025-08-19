// Admin panel constants converted to JavaScript
export const MOCK_SERVICES = [
  {
    id: '1',
    name: 'General Consultation',
    description: 'Standard consultation with GP for general health concerns and routine check-ups',
    shortDescription: 'Standard GP consultation for general health concerns',
    category: 'Primary Care',
    price: 45,
    duration: 15,
    isActive: true,
    features: [
      'Comprehensive health assessment',
      'Medical history review', 
      'Physical examination',
      'Treatment recommendations',
      'Prescription if needed'
    ],
    requirements: [],
    contraindications: []
  },
  {
    id: '2',
    name: 'Health Screening',
    description: 'Comprehensive health screening including blood tests, blood pressure monitoring, and general health assessment',
    shortDescription: 'Complete health screening and assessment package',
    category: 'Preventive Care',
    price: 120,
    duration: 45,
    isActive: true,
    features: [
      'Full blood panel testing',
      'Blood pressure monitoring',
      'BMI assessment',
      'Cardiovascular screening',
      'Diabetes screening',
      'Cholesterol testing'
    ],
    requirements: ['Fasting for 12 hours before appointment'],
    contraindications: []
  },
  {
    id: '3',
    name: 'Vaccination Services',
    description: 'Complete vaccination services including routine immunizations, travel vaccines, and flu shots',
    shortDescription: 'Vaccination and immunization services',
    category: 'Preventive Care', 
    price: 25,
    duration: 15,
    isActive: true,
    features: [
      'Routine immunizations',
      'Travel vaccines',
      'Flu shots',
      'COVID-19 vaccination',
      'Vaccine record updates'
    ],
    requirements: [],
    contraindications: ['Severe allergies to vaccine components', 'Active illness with fever']
  },
  {
    id: '4',
    name: 'Mental Health Support',
    description: 'Confidential mental health consultations and support for anxiety, depression, and other mental health conditions',
    shortDescription: 'Confidential mental health consultations',
    category: 'Mental Health',
    price: 80,
    duration: 45,
    isActive: true,
    features: [
      'Mental health assessment',
      'Counseling support',
      'Treatment planning',
      'Medication management',
      'Therapy referrals'
    ],
    requirements: [],
    contraindications: []
  }
]

export const MOCK_NEWS_ARTICLES = [
  {
    id: '1',
    title: 'New Online Appointment Booking System Launched',
    excerpt: 'We are excited to announce the launch of our new 24/7 online appointment booking system for patient convenience.',
    content: `
      <h2>Enhanced Patient Experience</h2>
      <p>We are thrilled to announce the launch of our new online appointment booking system, designed to make healthcare more accessible and convenient for our patients.</p>
      
      <h3>Key Features:</h3>
      <ul>
        <li>24/7 online booking availability</li>
        <li>Real-time appointment scheduling</li>
        <li>Automatic confirmation and reminders</li>
        <li>Easy rescheduling and cancellation</li>
        <li>Integration with patient records</li>
      </ul>
      
      <h3>How to Use:</h3>
      <p>Simply visit our website, select your preferred doctor and appointment type, choose an available time slot, and complete the booking. You'll receive instant confirmation via email and SMS.</p>
      
      <p>This new system represents our commitment to leveraging technology to improve patient care and accessibility.</p>
    `,
    category: 'Practice Updates',
    author: 'HealthCare Plus Team',
    publishDate: new Date('2024-02-01').toISOString(),
    status: 'published',
    tags: ['technology', 'appointments', 'patient-care'],
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=400&fit=crop',
    readingTime: 3
  },
  {
    id: '2', 
    title: 'Winter Health Tips: Staying Well During Cold Season',
    excerpt: 'Essential tips from our medical team to help you stay healthy and boost your immune system during winter months.',
    content: `
      <h2>Winter Wellness Guide</h2>
      <p>As winter approaches, it's crucial to take proactive steps to maintain your health and strengthen your immune system.</p>
      
      <h3>1. Boost Your Immune System</h3>
      <p>Focus on a balanced diet rich in vitamins C and D. Include plenty of fruits, vegetables, and consider supplements after consulting with your GP.</p>
      
      <h3>2. Stay Active</h3>
      <p>Regular exercise is vital for maintaining physical and mental health during darker months. Try indoor activities like yoga, swimming, or home workouts.</p>
      
      <h3>3. Get Adequate Sleep</h3>
      <p>Aim for 7-9 hours of quality sleep each night. Good sleep is essential for immune function and overall wellbeing.</p>
      
      <h3>4. Hand Hygiene</h3>
      <p>Wash your hands frequently with soap and water for at least 20 seconds, especially after being in public spaces.</p>
      
      <h3>5. Stay Hydrated</h3>
      <p>Drink plenty of water throughout the day. Warm herbal teas can be particularly soothing during cold weather.</p>
      
      <p>If you have concerns about your winter health, don't hesitate to book a consultation with one of our experienced GPs.</p>
    `,
    category: 'Health Tips',
    author: 'Dr. Sarah Smith',
    publishDate: new Date('2024-01-15').toISOString(),
    status: 'published',
    tags: ['winter', 'immune-system', 'prevention', 'wellness'],
    featuredImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=400&fit=crop',
    readingTime: 4
  },
  {
    id: '3',
    title: 'Understanding Blood Pressure: What You Need to Know',
    excerpt: 'Learn about blood pressure, why it matters, and how to maintain healthy levels with lifestyle changes and medical care.',
    content: `
      <h2>Blood Pressure Basics</h2>
      <p>Blood pressure is one of the most important indicators of cardiovascular health. Understanding your numbers can help prevent serious health complications.</p>
      
      <h3>What Do the Numbers Mean?</h3>
      <ul>
        <li><strong>Normal:</strong> Less than 120/80 mmHg</li>
        <li><strong>Elevated:</strong> 120-129 systolic and less than 80 diastolic</li>
        <li><strong>Stage 1 Hypertension:</strong> 130-139/80-89 mmHg</li>
        <li><strong>Stage 2 Hypertension:</strong> 140/90 mmHg or higher</li>
      </ul>
      
      <h3>Risk Factors</h3>
      <p>Several factors can increase your risk of high blood pressure:</p>
      <ul>
        <li>Age and family history</li>
        <li>Being overweight or obese</li>
        <li>Lack of physical activity</li>
        <li>High sodium diet</li>
        <li>Excessive alcohol consumption</li>
        <li>Smoking</li>
        <li>Chronic stress</li>
      </ul>
      
      <h3>Prevention and Management</h3>
      <ul>
        <li>Maintain a healthy weight</li>
        <li>Exercise regularly (at least 150 minutes per week)</li>
        <li>Follow a healthy diet low in sodium</li>
        <li>Limit alcohol consumption</li>
        <li>Quit smoking</li>
        <li>Manage stress through relaxation techniques</li>
        <li>Take medications as prescribed</li>
      </ul>
      
      <p>Regular monitoring is essential. We recommend annual check-ups for adults over 18, with more frequent monitoring for those at higher risk.</p>
    `,
    category: 'Health Education',
    author: 'Dr. James Wilson',
    publishDate: new Date('2024-01-10').toISOString(),
    status: 'published',
    tags: ['blood-pressure', 'cardiovascular', 'prevention', 'education'],
    featuredImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop',
    readingTime: 5
  }
]

export const MOCK_TICKER_ITEMS = [
  {
    id: '1',
    text: 'Welcome to HealthCare Plus GP Surgery - Your trusted healthcare partner',
    type: 'info',
    priority: 1,
    isActive: true,
    startDate: null,
    endDate: null,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    text: 'Online appointment booking now available 24/7 - Book your consultation today',
    type: 'update',
    priority: 2,
    isActive: true,
    startDate: null,
    endDate: null,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    text: 'Flu vaccinations available - Protect yourself and your loved ones this winter',
    type: 'info',
    priority: 3,
    isActive: true,
    startDate: new Date('2024-09-01').toISOString(),
    endDate: new Date('2024-03-31').toISOString(),
    createdAt: new Date().toISOString()
  }
]

export const DEFAULT_SITE_CONTENT = {
  homepage: {
    heroSection: {
      title: 'Professional Healthcare Services',
      subtitle: 'Comprehensive medical care with experienced doctors and state-of-the-art facilities',
      ctaText: 'Book Appointment',
      backgroundImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=600&fit=crop'
    },
    featuresSection: {
      title: 'Why Choose HealthCare Plus',
      features: [
        {
          icon: 'calendar',
          title: '24/7 Online Booking',
          description: 'Book appointments anytime, anywhere with our convenient online system'
        },
        {
          icon: 'users',
          title: 'Expert Doctors',
          description: 'Experienced healthcare professionals dedicated to your wellbeing'
        },
        {
          icon: 'clock',
          title: 'Flexible Hours',
          description: 'Extended hours and weekend availability to fit your schedule'
        },
        {
          icon: 'shield',
          title: 'Comprehensive Care',
          description: 'Complete healthcare services from prevention to treatment'
        }
      ]
    },
    servicesSection: {
      title: 'Our Medical Services',
      description: 'Comprehensive healthcare solutions tailored to your needs',
      ctaText: 'View All Services'
    },
    aboutSection: {
      title: 'About Our Practice',
      description: 'We are committed to providing exceptional healthcare with compassion and expertise',
      stats: [
        { number: '15+', label: 'Years of Experience' },
        { number: '5000+', label: 'Patients Served' },
        { number: '3', label: 'Expert Doctors' },
        { number: '24/7', label: 'Online Support' }
      ]
    }
  },
  aboutPage: {
    mission: 'To provide exceptional healthcare services with compassion, expertise, and innovation',
    vision: 'To be the leading GP surgery in our community, setting the standard for patient care',
    values: [
      'Patient-centered care',
      'Clinical excellence',
      'Innovation and continuous improvement',
      'Respect and dignity',
      'Community focus'
    ],
    teamSection: {
      title: 'Meet Our Medical Team',
      description: 'Our experienced doctors and healthcare professionals are dedicated to your health and wellbeing'
    }
  },
  servicesPage: {
    heroSection: {
      title: 'Comprehensive Medical Services',
      description: 'From routine check-ups to specialized care, we offer a full range of medical services'
    },
    categoriesSection: {
      title: 'Service Categories',
      description: 'Browse our medical services by category to find the care you need'
    }
  },
  contactPage: {
    heroSection: {
      title: 'Contact Us',
      description: 'Get in touch with our healthcare team for appointments, inquiries, or support'
    },
    officeHours: {
      title: 'Office Hours',
      hours: {
        'Monday - Thursday': '8:00 AM - 6:00 PM',
        'Friday': '8:00 AM - 5:00 PM',
        'Saturday': '9:00 AM - 1:00 PM',
        'Sunday': 'Closed'
      }
    },
    emergencyInfo: {
      title: 'Emergency Information',
      description: 'For medical emergencies, please call 999 or visit your nearest A&E department',
      outOfHours: 'For non-emergency medical advice outside office hours, call NHS 111'
    }
  }
}

// Appointment status options
export const APPOINTMENT_STATUSES = [
  { value: 'Scheduled', label: 'Scheduled', color: '#1890ff' },
  { value: 'Confirmed', label: 'Confirmed', color: '#52c41a' },
  { value: 'In Progress', label: 'In Progress', color: '#faad14' },
  { value: 'Completed', label: 'Completed', color: '#52c41a' },
  { value: 'Cancelled', label: 'Cancelled', color: '#f5222d' },
  { value: 'No Show', label: 'No Show', color: '#d9d9d9' }
]

// Doctor status options
export const DOCTOR_STATUSES = [
  { value: 'Active', label: 'Active', color: '#52c41a' },
  { value: 'Inactive', label: 'Inactive', color: '#d9d9d9' },
  { value: 'On Leave', label: 'On Leave', color: '#faad14' }
]

// Service categories
export const SERVICE_CATEGORIES = [
  'Primary Care',
  'Preventive Care',
  'Mental Health',
  'Women\'s Health',
  'Men\'s Health',
  'Pediatric Care',
  'Geriatric Care',
  'Chronic Disease Management',
  'Emergency Care',
  'Diagnostic Services'
]

// News article categories
export const NEWS_CATEGORIES = [
  'Practice Updates',
  'Health Tips',
  'Health Education',
  'Medical News',
  'Community Health',
  'Research & Innovation',
  'Seasonal Health',
  'Wellness & Prevention'
]

// Ticker message types
export const TICKER_TYPES = [
  { value: 'info', label: 'Information', color: '#1890ff' },
  { value: 'warning', label: 'Warning', color: '#faad14' },
  { value: 'emergency', label: 'Emergency', color: '#f5222d' },
  { value: 'update', label: 'Update', color: '#52c41a' }
]

// Days of the week
export const DAYS_OF_WEEK = [
  'monday',
  'tuesday', 
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday'
]

// Time slots for appointments (in 15-minute intervals)
export const TIME_SLOTS = [
  '08:00', '08:15', '08:30', '08:45',
  '09:00', '09:15', '09:30', '09:45',
  '10:00', '10:15', '10:30', '10:45',
  '11:00', '11:15', '11:30', '11:45',
  '12:00', '12:15', '12:30', '12:45',
  '13:00', '13:15', '13:30', '13:45',
  '14:00', '14:15', '14:30', '14:45',
  '15:00', '15:15', '15:30', '15:45',
  '16:00', '16:15', '16:30', '16:45',
  '17:00', '17:15', '17:30', '17:45',
  '18:00'
]