export const INITIAL_LEGAL_DOCUMENTS = {
  privacyPolicy: {
    id: 1,
    type: 'privacyPolicy' as const,
    title: 'Privacy Policy',
    lastUpdated: '2024-01-15',
    version: '1.0',
    isActive: true,
    sections: [
      {
        id: 1,
        heading: 'Information We Collect',
        content: 'We collect information you provide directly to us, such as when you create an account, make an appointment, or contact us for support.'
      },
      {
        id: 2,
        heading: 'How We Use Your Information',
        content: 'We use the information we collect to provide, maintain, and improve our services, process appointments, and communicate with you.'
      },
      {
        id: 3,
        heading: 'Information Sharing',
        content: 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.'
      },
      {
        id: 4,
        heading: 'Data Security',
        content: 'We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.'
      }
    ]
  },
  termsOfService: {
    id: 2,
    type: 'termsOfService' as const,
    title: 'Terms of Service',
    lastUpdated: '2024-01-15',
    version: '1.0',
    isActive: true,
    sections: [
      {
        id: 1,
        heading: 'Acceptance of Terms',
        content: 'By accessing and using our services, you accept and agree to be bound by the terms and provision of this agreement.'
      },
      {
        id: 2,
        heading: 'Use License',
        content: 'Permission is granted to temporarily access our services for personal, non-commercial transitory viewing only.'
      },
      {
        id: 3,
        heading: 'Disclaimer',
        content: 'The materials on our website are provided on an \'as is\' basis. We make no warranties, expressed or implied.'
      },
      {
        id: 4,
        heading: 'Limitations',
        content: 'In no event shall HealthCare Plus or its suppliers be liable for any damages arising out of the use or inability to use our services.'
      }
    ]
  },
  cookiePolicy: {
    id: 3,
    type: 'cookiePolicy' as const,
    title: 'Cookie Policy',
    lastUpdated: '2024-01-15',
    version: '1.0',
    isActive: true,
    sections: [
      {
        id: 1,
        heading: 'What Are Cookies',
        content: 'Cookies are small text files that are placed on your computer or mobile device when you visit our website.'
      },
      {
        id: 2,
        heading: 'How We Use Cookies',
        content: 'We use cookies to improve your experience on our website, remember your preferences, and analyze website traffic.'
      },
      {
        id: 3,
        heading: 'Types of Cookies We Use',
        content: 'We use both session cookies (which expire when you close your browser) and persistent cookies (which remain on your device).'
      },
      {
        id: 4,
        heading: 'Managing Cookies',
        content: 'You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer.'
      }
    ]
  },
  gdprNotice: {
    id: 4,
    type: 'gdprNotice' as const,
    title: 'GDPR Compliance Notice',
    lastUpdated: '2024-01-15',
    version: '1.0',
    isActive: true,
    sections: [
      {
        id: 1,
        heading: 'Your Rights Under GDPR',
        content: 'Under the General Data Protection Regulation, you have several rights regarding your personal data, including the right to access, rectify, and erase your data.'
      },
      {
        id: 2,
        heading: 'Legal Basis for Processing',
        content: 'We process your personal data based on your consent, contractual necessity, legal obligations, and legitimate interests.'
      },
      {
        id: 3,
        heading: 'Data Retention',
        content: 'We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected.'
      },
      {
        id: 4,
        heading: 'Contact Our Data Protection Officer',
        content: 'If you have any questions about our data processing practices, please contact our Data Protection Officer at dpo@healthcareplus.com.'
      }
    ]
  }
};

export const INITIAL_BRANDING_ASSETS = {
  logo: {
    url: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=200&h=80&fit=crop',
    alt: 'HealthCare Plus Logo',
    uploadDate: '2024-01-15'
  },
  favicon: {
    url: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=32&h=32&fit=crop',
    alt: 'HealthCare Plus Favicon',
    uploadDate: '2024-01-15'
  },
  heroBanners: [
    {
      id: 1,
      name: 'Medical Professionals Care',
      url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&h=600&fit=crop',
      alt: 'Medical professionals providing care',
      uploadDate: '2024-01-15',
      isActive: true
    },
    {
      id: 2,
      name: 'Modern Healthcare Facility',
      url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1200&h=600&fit=crop',
      alt: 'Modern healthcare facility interior',
      uploadDate: '2024-01-10',
      isActive: false
    },
    {
      id: 3,
      name: 'Patient Care Excellence',
      url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&h=600&fit=crop',
      alt: 'Excellent patient care services',
      uploadDate: '2024-01-08',
      isActive: false
    }
  ],
  aboutBanners: [
    {
      id: 1,
      name: 'Healthcare Team Collaboration',
      url: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=400&fit=crop',
      alt: 'Healthcare team collaboration',
      uploadDate: '2024-01-15',
      isActive: true
    },
    {
      id: 2,
      name: 'Medical Team Meeting',
      url: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&h=400&fit=crop',
      alt: 'Medical team in meeting',
      uploadDate: '2024-01-12',
      isActive: false
    }
  ],
  servicesBanners: [
    {
      id: 1,
      name: 'Modern Medical Equipment',
      url: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&h=400&fit=crop',
      alt: 'Modern medical equipment and facilities',
      uploadDate: '2024-01-15',
      isActive: true
    },
    {
      id: 2,
      name: 'Advanced Healthcare Technology',
      url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1200&h=400&fit=crop',
      alt: 'Advanced healthcare technology',
      uploadDate: '2024-01-13',
      isActive: false
    },
    {
      id: 3,
      name: 'Comprehensive Medical Services',
      url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&h=400&fit=crop',
      alt: 'Comprehensive medical services',
      uploadDate: '2024-01-11',
      isActive: false
    }
  ],
  contactBanners: [
    {
      id: 1,
      name: 'Welcoming Reception Area',
      url: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&h=400&fit=crop',
      alt: 'Welcoming medical reception area',
      uploadDate: '2024-01-15',
      isActive: true
    },
    {
      id: 2,
      name: 'Modern Reception Desk',
      url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1200&h=400&fit=crop',
      alt: 'Modern reception desk area',
      uploadDate: '2024-01-14',
      isActive: false
    }
  ]
};

export const INITIAL_TICKER_SETTINGS = {
  speed: 50, // pixels per second
  pauseOnHover: true,
  showPriorityIcon: true,
  emergencyFlash: true
};