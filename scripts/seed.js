const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
require('dotenv').config()

// Import models
const User = require('../lib/models/User')
const Doctor = require('../lib/models/Doctor')
const AppointmentType = require('../lib/models/AppointmentType')
const Service = require('../lib/models/Service')
const Settings = require('../lib/models/Settings')
const News = require('../lib/models/News')

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  }
}

// Seed admin user
async function seedAdmin() {
  try {
    const existingAdmin = await User.findOne({ role: 'admin' })
    if (existingAdmin) {
      console.log('Admin user already exists')
      return
    }

    const admin = new User({
      email: process.env.ADMIN_EMAIL || 'admin@healthcareplus.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin',
      firstName: 'System',
      lastName: 'Administrator',
      phone: '+44 20 1234 5678',
    })

    await admin.save()
    console.log('Admin user created successfully')
  } catch (error) {
    console.error('Error seeding admin:', error)
  }
}

// Seed appointment types
async function seedAppointmentTypes() {
  try {
    const existingTypes = await AppointmentType.countDocuments()
    if (existingTypes > 0) {
      console.log('Appointment types already exist')
      return
    }

    const appointmentTypes = [
      {
        name: 'General Consultation',
        description: 'Standard consultation with GP for general health concerns',
        duration: 15,
        price: 45,
        color: '#1890ff',
        category: 'General',
      },
      {
        name: 'Extended Consultation',
        description: 'Longer consultation for complex health issues',
        duration: 30,
        price: 80,
        color: '#52c41a',
        category: 'General',
      },
      {
        name: 'Health Check-up',
        description: 'Comprehensive health screening and check-up',
        duration: 45,
        price: 120,
        color: '#faad14',
        category: 'General',
      },
      {
        name: 'Follow-up Appointment',
        description: 'Follow-up consultation for ongoing treatment',
        duration: 15,
        price: 35,
        color: '#722ed1',
        category: 'Follow-up',
      },
      {
        name: 'Emergency Consultation',
        description: 'Urgent medical consultation',
        duration: 20,
        price: 100,
        color: '#f5222d',
        category: 'Emergency',
      },
    ]

    await AppointmentType.insertMany(appointmentTypes)
    console.log('Appointment types seeded successfully')
  } catch (error) {
    console.error('Error seeding appointment types:', error)
  }
}

// Seed services
async function seedServices() {
  try {
    const existingServices = await Service.countDocuments()
    if (existingServices > 0) {
      console.log('Services already exist')
      return
    }

    const services = [
      {
        name: 'General Practice',
        description: 'Comprehensive primary healthcare services for patients of all ages. Our experienced GPs provide diagnosis, treatment, and ongoing care for a wide range of health conditions.',
        shortDescription: 'Primary healthcare services for all ages with experienced GPs.',
        category: 'General Practice',
        price: { startingFrom: 45 },
        duration: { typical: 15, maximum: 30 },
        icon: 'stethoscope',
        isFeatured: true,
        isPopular: true,
        tags: ['consultation', 'gp', 'primary-care'],
      },
      {
        name: 'Health Screening',
        description: 'Comprehensive health screenings to detect potential health issues early. Includes blood tests, blood pressure monitoring, and general health assessments.',
        shortDescription: 'Early detection health screenings and assessments.',
        category: 'Health Screening',
        price: { startingFrom: 120, isPriceRange: true, maxPrice: 250 },
        duration: { typical: 45, maximum: 60 },
        icon: 'heart-pulse',
        isFeatured: true,
        tags: ['screening', 'prevention', 'health-check'],
      },
      {
        name: 'Vaccination Services',
        description: 'Complete vaccination services including travel vaccines, flu shots, and routine immunizations for children and adults.',
        shortDescription: 'Complete vaccination and immunization services.',
        category: 'Vaccination',
        price: { startingFrom: 25, isPriceRange: true, maxPrice: 150 },
        duration: { typical: 15, maximum: 20 },
        icon: 'syringe',
        isPopular: true,
        tags: ['vaccination', 'immunization', 'travel'],
      },
      {
        name: 'Mental Health Support',
        description: 'Confidential mental health consultations and support. We provide assessment, counseling, and treatment for anxiety, depression, and other mental health conditions.',
        shortDescription: 'Confidential mental health consultations and support.',
        category: 'Mental Health',
        price: { startingFrom: 80, isPriceRange: true, maxPrice: 150 },
        duration: { typical: 45, maximum: 60 },
        icon: 'brain',
        isFeatured: true,
        tags: ['mental-health', 'counseling', 'therapy'],
      },
      {
        name: 'Women\'s Health',
        description: 'Specialized healthcare services for women including routine gynecological care, contraceptive advice, and pregnancy care.',
        shortDescription: 'Specialized healthcare services for women.',
        category: 'Women\'s Health',
        price: { startingFrom: 60, isPriceRange: true, maxPrice: 120 },
        duration: { typical: 30, maximum: 45 },
        icon: 'venus',
        tags: ['womens-health', 'gynecology', 'pregnancy'],
      },
    ]

    await Service.insertMany(services)
    console.log('Services seeded successfully')
  } catch (error) {
    console.error('Error seeding services:', error)
  }
}

// Seed sample doctor
async function seedDoctor() {
  try {
    const existingDoctor = await User.findOne({ role: 'doctor' })
    if (existingDoctor) {
      console.log('Doctor already exists')
      return
    }

    // Create doctor user account
    const doctorUser = new User({
      email: 'dr.smith@healthcareplus.com',
      password: 'doctor123',
      role: 'doctor',
      firstName: 'Dr. Sarah',
      lastName: 'Smith',
      phone: '+44 20 1234 5679',
    })

    await doctorUser.save()

    // Create doctor profile
    const doctor = new Doctor({
      user: doctorUser._id,
      name: 'Dr. Sarah Smith',
      licenseNumber: 'GMC123456',
      specialization: 'General Practice',
      qualifications: [
        { degree: 'MBBS', institution: 'University of London', year: 2010 },
        { degree: 'MRCGP', institution: 'Royal College of GPs', year: 2015 },
      ],
      experience: 13,
      phone: '+44 20 1234 5679',
      email: 'dr.smith@healthcareplus.com',
      bio: 'Dr. Sarah Smith is an experienced General Practitioner with over 13 years of experience in primary healthcare. She specializes in family medicine, preventive care, and chronic disease management.',
      consultationFee: 45,
      availability: {
        monday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
        tuesday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
        wednesday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
        thursday: { isAvailable: true, startTime: '09:00', endTime: '17:00' },
        friday: { isAvailable: true, startTime: '09:00', endTime: '15:00' },
        saturday: { isAvailable: false },
        sunday: { isAvailable: false },
      },
      languages: ['English', 'French'],
      rating: 4.8,
      totalReviews: 124,
    })

    await doctor.save()

    // Link doctor profile to user
    doctorUser.doctorProfile = doctor._id
    await doctorUser.save()

    console.log('Sample doctor created successfully')
  } catch (error) {
    console.error('Error seeding doctor:', error)
  }
}

// Seed settings
async function seedSettings() {
  try {
    const existingSettings = await Settings.findOne()
    if (existingSettings) {
      console.log('Settings already exist')
      return
    }

    const settings = new Settings({
      site: {
        name: 'HealthCare Plus GP Surgery',
        tagline: 'Professional Healthcare Services',
        description: 'Comprehensive medical care with experienced doctors and state-of-the-art facilities.',
        timezone: 'Europe/London',
        language: 'en',
        currency: 'GBP',
      },
      contact: {
        address: {
          street: '123 Healthcare Street',
          city: 'London',
          county: 'Greater London',
          postcode: 'SW1A 1AA',
          country: 'United Kingdom',
        },
        phone: '+44 20 1234 5678',
        email: 'info@healthcareplus.com',
        emergencyNumber: '999',
      },
      operatingHours: {
        monday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        tuesday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        wednesday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        thursday: { isOpen: true, openTime: '08:00', closeTime: '18:00' },
        friday: { isOpen: true, openTime: '08:00', closeTime: '17:00' },
        saturday: { isOpen: true, openTime: '09:00', closeTime: '13:00' },
        sunday: { isOpen: false },
      },
      newsTicker: {
        enabled: true,
        speed: 'normal',
        items: [
          {
            text: 'Welcome to HealthCare Plus GP Surgery - Your trusted healthcare partner',
            type: 'info',
            isActive: true,
            priority: 1,
          },
          {
            text: 'Online appointment booking now available 24/7',
            type: 'update',
            isActive: true,
            priority: 2,
          },
        ],
      },
    })

    await settings.save()
    console.log('Settings seeded successfully')
  } catch (error) {
    console.error('Error seeding settings:', error)
  }
}

// Seed sample news article
async function seedNews() {
  try {
    const existingNews = await News.countDocuments()
    if (existingNews > 0) {
      console.log('News articles already exist')
      return
    }

    const newsArticles = [
      {
        title: 'Welcome to Our New Healthcare Website',
        slug: 'welcome-to-our-new-healthcare-website',
        excerpt: 'We are excited to announce the launch of our new website with enhanced features for better patient care.',
        content: `
          <p>We are thrilled to announce the launch of our brand new website, designed to make your healthcare experience more convenient and accessible than ever before.</p>
          
          <h3>New Features Include:</h3>
          <ul>
            <li>Online appointment booking available 24/7</li>
            <li>Patient portal for accessing medical records</li>
            <li>Live chat support during business hours</li>
            <li>Mobile-responsive design for all devices</li>
          </ul>
          
          <p>Our commitment to providing exceptional healthcare services continues with these digital enhancements. We believe technology should make healthcare more accessible, not more complicated.</p>
          
          <p>If you have any questions about the new features or need assistance navigating the website, please don't hesitate to contact our friendly staff.</p>
        `,
        category: 'Practice Updates',
        tags: ['website', 'technology', 'patient-care'],
        author: {
          name: 'HealthCare Plus Team',
          role: 'Medical Team',
        },
        status: 'Published',
        publishedAt: new Date(),
        isFeatured: true,
      },
      {
        title: '5 Essential Health Tips for Winter Wellness',
        slug: '5-essential-health-tips-winter-wellness',
        excerpt: 'Stay healthy during the winter months with these expert-recommended tips from our medical team.',
        content: `
          <p>As winter approaches, it's important to take extra care of your health. Our medical team has compiled these essential tips to help you stay well during the colder months.</p>
          
          <h3>1. Boost Your Immune System</h3>
          <p>Eat a balanced diet rich in vitamins C and D, get adequate sleep, and consider immune-supporting supplements after consulting with your GP.</p>
          
          <h3>2. Stay Active Indoors</h3>
          <p>Maintain your exercise routine with indoor activities like yoga, home workouts, or gym sessions to keep your body strong and your mood positive.</p>
          
          <h3>3. Protect Your Skin</h3>
          <p>Cold weather can be harsh on your skin. Use moisturizers regularly and don't forget sunscreen - UV rays are still present in winter.</p>
          
          <h3>4. Get Your Flu Vaccination</h3>
          <p>Annual flu vaccination is one of the most effective ways to protect yourself and your loved ones during flu season.</p>
          
          <h3>5. Maintain Mental Wellness</h3>
          <p>Shorter days can affect mood. Ensure you get enough natural light, stay socially connected, and seek support if you're feeling low.</p>
          
          <p>For personalized health advice, book a consultation with one of our experienced GPs.</p>
        `,
        category: 'Health Tips',
        tags: ['winter', 'wellness', 'prevention', 'health-tips'],
        author: {
          name: 'Dr. Sarah Smith',
          role: 'General Practitioner',
        },
        status: 'Published',
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        isPopular: true,
      },
    ]

    await News.insertMany(newsArticles)
    console.log('News articles seeded successfully')
  } catch (error) {
    console.error('Error seeding news:', error)
  }
}

// Main seeding function
async function seedDatabase() {
  try {
    await connectDB()
    
    console.log('Starting database seeding...')
    
    await seedAdmin()
    await seedAppointmentTypes()
    await seedServices()
    await seedDoctor()
    await seedSettings()
    await seedNews()
    
    console.log('Database seeding completed successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Database seeding failed:', error)
    process.exit(1)
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedDatabase()
}

module.exports = {
  seedDatabase,
  seedAdmin,
  seedAppointmentTypes,
  seedServices,
  seedDoctor,
  seedSettings,
  seedNews,
}