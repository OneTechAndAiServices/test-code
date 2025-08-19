import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  // Site Configuration
  siteName: {
    type: String,
    default: 'HealthCare Plus'
  },
  siteDescription: {
    type: String,
    default: 'Professional Healthcare Services'
  },
  siteUrl: {
    type: String,
    default: 'https://healthcareplus.co.uk'
  },
  
  // Contact Information
  contactInfo: {
    phone: {
      type: String,
      default: '+44 20 7946 0958'
    },
    email: {
      type: String,
      default: 'info@healthcareplus.co.uk'
    },
    emergencyPhone: {
      type: String,
      default: '999'
    },
    nonEmergencyPhone: {
      type: String,
      default: '111'
    },
    address: {
      street: {
        type: String,
        default: '123 Healthcare Street'
      },
      city: {
        type: String,
        default: 'London'
      },
      postcode: {
        type: String,
        default: 'SW1A 1AA'
      },
      country: {
        type: String,
        default: 'United Kingdom'
      }
    }
  },
  
  // Operating Hours
  operatingHours: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    isOpen: {
      type: Boolean,
      default: true
    },
    openTime: {
      type: String,
      default: '08:00'
    },
    closeTime: {
      type: String,
      default: '18:00'
    }
  }],
  
  // News Ticker Configuration
  newsTicker: {
    enabled: {
      type: Boolean,
      default: true
    },
    speed: {
      type: String,
      enum: ['slow', 'normal', 'fast', 'very-fast'],
      default: 'normal'
    },
    pauseOnHover: {
      type: Boolean,
      default: true
    },
    showOnPages: [{
      type: String,
      enum: ['home', 'services', 'about', 'contact', 'news', 'all']
    }],
    backgroundColor: {
      type: String,
      default: '#1e40af'
    },
    textColor: {
      type: String,
      default: '#ffffff'
    }
  },
  
  // Branding Assets
  branding: {
    logo: {
      url: String,
      alt: String
    },
    favicon: {
      url: String
    },
    primaryColor: {
      type: String,
      default: '#0066cc'
    },
    secondaryColor: {
      type: String,
      default: '#059669'
    },
    heroImage: {
      url: String,
      alt: String
    }
  },
  
  // Email Configuration
  email: {
    provider: {
      type: String,
      enum: ['smtp', 'sendgrid', 'mailgun'],
      default: 'smtp'
    },
    settings: {
      host: String,
      port: Number,
      secure: Boolean,
      username: String,
      password: String,
      apiKey: String
    },
    templates: {
      appointmentConfirmation: {
        subject: {
          type: String,
          default: 'Appointment Confirmation - {{appointmentDate}}'
        },
        template: String
      },
      appointmentReminder: {
        subject: {
          type: String,
          default: 'Appointment Reminder - Tomorrow at {{appointmentTime}}'
        },
        template: String
      },
      appointmentCancellation: {
        subject: {
          type: String,
          default: 'Appointment Cancelled'
        },
        template: String
      }
    }
  },
  
  // Payment Configuration
  payment: {
    enabled: {
      type: Boolean,
      default: true
    },
    providers: [{
      name: {
        type: String,
        enum: ['stripe', 'paypal', 'square']
      },
      enabled: {
        type: Boolean,
        default: false
      },
      publicKey: String,
      secretKey: String,
      webhookSecret: String
    }],
    currency: {
      type: String,
      default: 'GBP'
    },
    defaultPaymentMethod: {
      type: String,
      enum: ['card', 'cash', 'insurance'],
      default: 'card'
    }
  },
  
  // Appointment Configuration
  appointments: {
    maxAdvanceBookingDays: {
      type: Number,
      default: 90
    },
    minAdvanceBookingHours: {
      type: Number,
      default: 24
    },
    defaultDuration: {
      type: Number,
      default: 30
    },
    allowCancellation: {
      type: Boolean,
      default: true
    },
    cancellationDeadlineHours: {
      type: Number,
      default: 24
    },
    allowRescheduling: {
      type: Boolean,
      default: true
    },
    rescheduleDeadlineHours: {
      type: Number,
      default: 12
    },
    emailVerificationRequired: {
      type: Boolean,
      default: true
    },
    autoGenerateMeetingLinks: {
      type: Boolean,
      default: true
    }
  },
  
  // Google Meet Integration
  googleMeet: {
    enabled: {
      type: Boolean,
      default: true
    },
    apiKey: String,
    clientId: String,
    clientSecret: String
  },
  
  // Analytics
  analytics: {
    googleAnalyticsId: String,
    facebookPixelId: String,
    enableCookieConsent: {
      type: Boolean,
      default: true
    }
  },
  
  // Security
  security: {
    enableTwoFactor: {
      type: Boolean,
      default: false
    },
    sessionTimeout: {
      type: Number,
      default: 3600 // 1 hour in seconds
    },
    maxLoginAttempts: {
      type: Number,
      default: 5
    },
    lockoutDuration: {
      type: Number,
      default: 900 // 15 minutes in seconds
    }
  },
  
  // Features
  features: {
    enableChatbot: {
      type: Boolean,
      default: true
    },
    enableVideoConsultations: {
      type: Boolean,
      default: true
    },
    enableOnlinePayments: {
      type: Boolean,
      default: true
    },
    enableAppointmentRatings: {
      type: Boolean,
      default: true
    },
    enableNewsletterSignup: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true,
  collection: 'settings'
});

// Ensure only one settings document exists
settingsSchema.statics.getInstance = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

// Method to update specific setting
settingsSchema.methods.updateSetting = function(path, value) {
  this.set(path, value);
  return this.save();
};

// Virtual for formatted address
settingsSchema.virtual('formattedAddress').get(function() {
  const addr = this.contactInfo.address;
  return `${addr.street}, ${addr.city}, ${addr.postcode}, ${addr.country}`;
});

export default mongoose.models.Settings || mongoose.model('Settings', settingsSchema);