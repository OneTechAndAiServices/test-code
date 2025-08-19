export const ARTICLE_CATEGORIES = [
  'Health Updates',
  'Practice News',
  'Health Education',
  'Medical Research',
  'Patient Stories',
  'Treatment Updates',
  'Prevention Tips',
  'Community Health'
];

export const AUTHORS = [
  'Dr. Sarah Johnson',
  'Dr. Michael Chen',
  'Dr. Emily Rodriguez',
  'Practice Manager',
  'Health Team'
];

export const MOCK_APPOINTMENTS = [
  { id: 1, patient: 'John Smith', doctor: 'Dr. Sarah Johnson', date: '2024-01-20', time: '09:00', type: 'General Consultation', status: 'Confirmed' },
  { id: 2, patient: 'Mary Wilson', doctor: 'Dr. Michael Chen', date: '2024-01-20', time: '10:30', type: 'Health Screening', status: 'Pending' },
  { id: 3, patient: 'Robert Brown', doctor: 'Dr. Emily Rodriguez', date: '2024-01-20', time: '14:00', type: 'Vaccination', status: 'Confirmed' },
  { id: 4, patient: 'Lisa Davis', doctor: 'Dr. Sarah Johnson', date: '2024-01-21', time: '11:00', type: 'Follow-up', status: 'Confirmed' }
];

export const MOCK_SERVICES = [
  {
    id: 1,
    name: 'General Consultations',
    description: 'Comprehensive primary care consultations for all health concerns',
    category: 'Primary Care',
    duration: '30 minutes',
    price: '£65',
    status: 'Active',
    icon: 'Stethoscope',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
    features: ['Health assessments', 'Preventive care', 'Treatment plans', 'Prescription management']
  },
  {
    id: 2,
    name: 'Health Screenings',
    description: 'Regular health check-ups and preventive screenings',
    category: 'Preventive Care',
    duration: '45 minutes',
    price: '£85',
    status: 'Active',
    icon: 'Heart',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop',
    features: ['Blood pressure monitoring', 'Cholesterol checks', 'Diabetes screening', 'Cancer screenings']
  },
  {
    id: 3,
    name: 'Vaccinations',
    description: 'Comprehensive vaccination services for all age groups',
    category: 'Immunization',
    duration: '15 minutes',
    price: '£35',
    status: 'Active',
    icon: 'Syringe',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=400&fit=crop',
    features: ['Travel vaccines', 'Routine immunizations', 'Flu shots', 'COVID-19 vaccines']
  },
  {
    id: 4,
    name: 'Child Health Services',
    description: 'Specialized healthcare services for children and adolescents',
    category: 'Pediatrics',
    duration: '30 minutes',
    price: '£70',
    status: 'Active',
    icon: 'Baby',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    features: ['Growth monitoring', 'Developmental assessments', 'School health checks', 'Vaccination schedules']
  }
];

export const MOCK_NEWS_ARTICLES = [
  {
    id: 1,
    title: 'New Vaccination Program Launches This Month',
    slug: 'new-vaccination-program-launches',
    excerpt: 'We are excited to announce the launch of our comprehensive vaccination program, offering enhanced protection for all age groups.',
    content: 'Full article content here...',
    category: 'Health Updates',
    author: 'Dr. Sarah Johnson',
    publishDate: '2024-01-15',
    status: 'Published',
    featured: true,
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309',
    tags: ['Vaccination', 'Prevention', 'Health'],
    views: 1247,
    readTime: '3 min read'
  },
  {
    id: 2,
    title: 'Extended Opening Hours for Winter Season',
    slug: 'extended-opening-hours-winter',
    excerpt: 'To better serve our patients during the winter months, we are extending our opening hours on weekdays and adding Saturday emergency slots.',
    content: 'Full article content here...',
    category: 'Practice News',
    author: 'Practice Manager',
    publishDate: '2024-01-12',
    status: 'Published',
    featured: false,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f',
    tags: ['Opening Hours', 'Winter', 'Availability'],
    views: 892,
    readTime: '2 min read'
  },
  {
    id: 3,
    title: 'Mental Health Awareness Week: Support Resources',
    slug: 'mental-health-awareness-week',
    excerpt: 'This week we focus on mental health awareness and the resources available to support our patients\' wellbeing.',
    content: 'Full article content here...',
    category: 'Health Education',
    author: 'Dr. Emily Rodriguez',
    publishDate: '2024-01-10',
    status: 'Draft',
    featured: true,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56',
    tags: ['Mental Health', 'Support', 'Awareness'],
    views: 0,
    readTime: '5 min read'
  }
];

export const MOCK_TICKER_ITEMS = [
  {
    id: 1,
    message: 'New COVID-19 vaccination slots available for booking this week. Call 0123 456 7890 to schedule your appointment.',
    priority: 'urgent',
    isActive: true,
    link: '/contact',
    expiryDate: '2024-02-01',
    createdDate: '2024-01-15',
    views: 1543
  },
  {
    id: 2,
    message: 'Practice will be closed on January 25th for staff training. Emergency services available via NHS 111.',
    priority: 'normal',
    isActive: true,
    expiryDate: '2024-01-26',
    createdDate: '2024-01-10',
    views: 892
  },
  {
    id: 3,
    message: 'Flu vaccination program extended until March 2024. Book your appointment online or call our reception.',
    priority: 'normal',
    isActive: false,
    createdDate: '2024-01-08',
    views: 567
  }
];

export const DEFAULT_SITE_CONTENT = {
  practiceName: 'HealthCare Plus',
  tagline: 'Your Family Medical Practice',
  phone: '+44 123 456 7890',
  email: 'info@healthcareplus.com',
  address: '123 Healthcare Street, Medical District, London, SW1A 1AA',
  heroTitle: 'Your Health, Our Priority',
  heroSubtitle: 'Providing comprehensive, compassionate healthcare services for you and your family.',
  openingHours: {
    monday: '8:00 AM - 6:00 PM',
    tuesday: '8:00 AM - 6:00 PM',
    wednesday: '8:00 AM - 6:00 PM',
    thursday: '8:00 AM - 6:00 PM',
    friday: '8:00 AM - 6:00 PM',
    saturday: '9:00 AM - 2:00 PM',
    sunday: 'Closed'
  }
};

export const DEFAULT_TICKER_SETTINGS = {
  speed: 50,
  pauseOnHover: true,
  showPriorityIcon: true,
  emergencyFlash: true,
  autoHide: false,
  hideDelay: 30
};

export const DEFAULT_DOCTOR_AVAILABILITY = {
  monday: { start: '09:00', end: '17:00', available: true },
  tuesday: { start: '09:00', end: '17:00', available: true },
  wednesday: { start: '09:00', end: '17:00', available: true },
  thursday: { start: '09:00', end: '17:00', available: true },
  friday: { start: '09:00', end: '17:00', available: true },
  saturday: { start: '09:00', end: '13:00', available: false },
  sunday: { start: '09:00', end: '13:00', available: false }
};