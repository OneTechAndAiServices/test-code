// Initial state data for the healthcare application
// Converted from TypeScript to JavaScript for Next.js 15.4.6 compatibility

export const INITIAL_BRANDING_ASSETS = {
  logo: {
    url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=200&h=80&fit=crop',
    alt: 'HealthCare Plus Logo',
    width: 200,
    height: 80
  },
  heroBanners: [
    {
      id: '1',
      title: 'Professional Healthcare Services',
      subtitle: 'Comprehensive medical care with experienced doctors',
      imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=600&fit=crop',
      buttonText: 'Book Appointment',
      buttonAction: 'book-appointment',
      isActive: true,
      priority: 1
    }
  ],
  aboutBanners: [
    {
      id: '1',
      title: 'About Our Practice',
      subtitle: 'Dedicated to your health and wellbeing',
      imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&h=400&fit=crop',
      isActive: true,
      priority: 1
    }
  ],
  servicesBanners: [
    {
      id: '1',
      title: 'Our Medical Services',
      subtitle: 'Comprehensive healthcare solutions for all your needs',
      imageUrl: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&h=400&fit=crop',
      isActive: true,
      priority: 1
    }
  ],
  contactBanners: [
    {
      id: '1',
      title: 'Contact Us',
      subtitle: 'Get in touch with our healthcare team',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=400&fit=crop',
      isActive: true,
      priority: 1
    }
  ],
  gallery: [
    {
      id: '1',
      type: 'facility',
      title: 'Modern Reception Area',
      imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
      alt: 'Modern reception area with comfortable seating',
      category: 'facilities',
      isActive: true,
      uploadedAt: new Date().toISOString()
    },
    {
      id: '2',
      type: 'equipment',
      title: 'Advanced Medical Equipment',
      imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop',
      alt: 'State-of-the-art medical equipment',
      category: 'equipment',
      isActive: true,
      uploadedAt: new Date().toISOString()
    }
  ],
  brandGuidelines: {
    primaryColor: '#1890ff',
    secondaryColor: '#52c41a',
    fontFamily: 'Inter, sans-serif',
    logoUsage: 'Use the logo with adequate whitespace and maintain aspect ratio',
    colorPalette: [
      { name: 'Primary Blue', hex: '#1890ff', usage: 'Main brand color, buttons, links' },
      { name: 'Success Green', hex: '#52c41a', usage: 'Success messages, positive indicators' },
      { name: 'Warning Orange', hex: '#faad14', usage: 'Warnings, attention' },
      { name: 'Error Red', hex: '#f5222d', usage: 'Errors, urgent alerts' }
    ]
  }
}

export const INITIAL_LEGAL_DOCUMENTS = {
  privacyPolicy: {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    content: `
      <h2>Our Commitment to Privacy</h2>
      <p>At HealthCare Plus GP Surgery, we are committed to protecting your privacy and ensuring the confidentiality of your personal health information.</p>
      
      <h3>Information We Collect</h3>
      <p>We collect information that you provide directly to us, such as when you:</p>
      <ul>
        <li>Schedule appointments</li>
        <li>Register as a patient</li>
        <li>Communicate with our healthcare providers</li>
        <li>Use our website or services</li>
      </ul>
      
      <h3>How We Use Your Information</h3>
      <p>We use your information to:</p>
      <ul>
        <li>Provide medical care and treatment</li>
        <li>Coordinate your healthcare</li>
        <li>Communicate with you about your health</li>
        <li>Process payments</li>
        <li>Comply with legal obligations</li>
      </ul>
      
      <h3>Information Sharing</h3>
      <p>We may share your information only:</p>
      <ul>
        <li>With your explicit consent</li>
        <li>As required by law</li>
        <li>For treatment, payment, or healthcare operations</li>
        <li>In emergency situations</li>
      </ul>
      
      <p>For questions about this privacy policy, contact us at privacy@healthcareplus.com</p>
    `,
    lastUpdated: new Date().toISOString(),
    version: '1.0'
  },
  termsOfService: {
    id: 'terms-of-service',
    title: 'Terms of Service',
    content: `
      <h2>Terms and Conditions of Service</h2>
      <p>By using HealthCare Plus GP Surgery services, you agree to these terms and conditions.</p>
      
      <h3>Services Provided</h3>
      <p>We provide general practice medical services including:</p>
      <ul>
        <li>General consultations</li>
        <li>Health screenings</li>
        <li>Preventive care</li>
        <li>Chronic disease management</li>
        <li>Minor procedures</li>
      </ul>
      
      <h3>Patient Responsibilities</h3>
      <p>As a patient, you are responsible for:</p>
      <ul>
        <li>Providing accurate health information</li>
        <li>Attending scheduled appointments</li>
        <li>Following treatment recommendations</li>
        <li>Paying for services as agreed</li>
      </ul>
      
      <h3>Appointment Policy</h3>
      <ul>
        <li>Appointments should be cancelled at least 24 hours in advance</li>
        <li>Late arrivals may result in shortened consultation time</li>
        <li>Repeated missed appointments may result in discharge from practice</li>
      </ul>
      
      <p>These terms are subject to change. Contact us at legal@healthcareplus.com for questions.</p>
    `,
    lastUpdated: new Date().toISOString(),
    version: '1.0'
  },
  cookiePolicy: {
    id: 'cookie-policy',
    title: 'Cookie Policy',
    content: `
      <h2>Cookie Policy</h2>
      <p>This policy explains how HealthCare Plus GP Surgery uses cookies on our website.</p>
      
      <h3>What Are Cookies</h3>
      <p>Cookies are small text files stored on your device when you visit websites. They help websites function properly and provide information to website owners.</p>
      
      <h3>Types of Cookies We Use</h3>
      <h4>Essential Cookies</h4>
      <p>These cookies are necessary for our website to function and cannot be switched off:</p>
      <ul>
        <li>Authentication cookies</li>
        <li>Security cookies</li>
        <li>Load balancing cookies</li>
      </ul>
      
      <h4>Analytics Cookies</h4>
      <p>These cookies help us understand how visitors interact with our website:</p>
      <ul>
        <li>Page view statistics</li>
        <li>User behavior analysis</li>
        <li>Performance monitoring</li>
      </ul>
      
      <h4>Preference Cookies</h4>
      <p>These cookies remember your preferences:</p>
      <ul>
        <li>Language settings</li>
        <li>Display preferences</li>
        <li>Accessibility options</li>
      </ul>
      
      <h3>Managing Cookies</h3>
      <p>You can control cookies through:</p>
      <ul>
        <li>Your browser settings</li>
        <li>Our cookie consent banner</li>
        <li>Third-party opt-out tools</li>
      </ul>
      
      <p>For more information, contact privacy@healthcareplus.com</p>
    `,
    lastUpdated: new Date().toISOString(),
    version: '1.0'
  },
  gdprNotice: {
    id: 'gdpr-notice',
    title: 'GDPR Notice',
    content: `
      <h2>General Data Protection Regulation (GDPR) Notice</h2>
      <p>Under GDPR, you have specific rights regarding your personal data. This notice explains these rights and how to exercise them.</p>
      
      <h3>Your Rights Under GDPR</h3>
      
      <h4>Right to Information</h4>
      <p>You have the right to know how we collect, use, and store your personal data.</p>
      
      <h4>Right of Access</h4>
      <p>You can request access to the personal data we hold about you.</p>
      
      <h4>Right to Rectification</h4>
      <p>You can request correction of inaccurate or incomplete personal data.</p>
      
      <h4>Right to Erasure</h4>
      <p>You can request deletion of your personal data in certain circumstances.</p>
      
      <h4>Right to Restrict Processing</h4>
      <p>You can request that we limit how we process your personal data.</p>
      
      <h4>Right to Data Portability</h4>
      <p>You can request your data in a portable format to transfer to another service.</p>
      
      <h4>Right to Object</h4>
      <p>You can object to processing of your personal data for certain purposes.</p>
      
      <h3>Legal Basis for Processing</h3>
      <p>We process your data based on:</p>
      <ul>
        <li>Legitimate interests (providing healthcare)</li>
        <li>Legal obligations (medical record keeping)</li>
        <li>Vital interests (emergency situations)</li>
        <li>Consent (where explicitly given)</li>
      </ul>
      
      <h3>Exercising Your Rights</h3>
      <p>To exercise any of these rights, contact our Data Protection Officer:</p>
      <p>Email: dpo@healthcareplus.com<br>
      Phone: +44 20 1234 5678<br>
      Address: 123 Healthcare Street, London, SW1A 1AA</p>
      
      <h3>Complaints</h3>
      <p>If you're not satisfied with how we handle your data, you can file a complaint with the Information Commissioner's Office (ICO).</p>
    `,
    lastUpdated: new Date().toISOString(),
    version: '1.0'
  }
}

export const INITIAL_TICKER_SETTINGS = {
  enabled: true,
  speed: 'normal',
  pauseOnHover: true,
  backgroundColor: '#1890ff',
  textColor: '#ffffff',
  height: 40,
  items: [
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
    }
  ]
}

export const INITIAL_SITE_CONTENT = {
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
        }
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
    ]
  },
  contactInfo: {
    address: {
      street: '123 Healthcare Street',
      city: 'London',
      postcode: 'SW1A 1AA',
      country: 'United Kingdom'
    },
    phone: '+44 20 1234 5678',
    email: 'info@healthcareplus.com',
    emergencyPhone: '999',
    operatingHours: {
      monday: '8:00 AM - 6:00 PM',
      tuesday: '8:00 AM - 6:00 PM',
      wednesday: '8:00 AM - 6:00 PM',
      thursday: '8:00 AM - 6:00 PM',
      friday: '8:00 AM - 5:00 PM',
      saturday: '9:00 AM - 1:00 PM',
      sunday: 'Closed'
    }
  }
}

// System configuration defaults
export const SYSTEM_DEFAULTS = {
  appointmentDuration: 15, // minutes
  workingHours: {
    start: '08:00',
    end: '18:00'
  },
  timeSlotInterval: 15, // minutes
  advanceBookingDays: 30,
  maxAppointmentsPerDay: 50,
  emailNotifications: true,
  smsNotifications: false,
  automaticReminders: true,
  reminderHours: 24
}