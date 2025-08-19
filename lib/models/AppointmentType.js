import mongoose from 'mongoose';

const appointmentTypeSchema = new mongoose.Schema({
  // Basic Information
  serviceName: {
    type: String,
    required: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'General Medicine',
      'Cardiology',
      'Pediatrics',
      'Mental Health',
      'Women\'s Health',
      'Men\'s Health',
      'Preventive Care',
      'Immunization',
      'Endocrinology',
      'Reproductive Health',
      'Dermatology',
      'Orthopedics',
      'Emergency Care'
    ]
  },
  
  // Doctor Association
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  
  // Scheduling
  duration: {
    type: Number,
    required: true,
    min: 15,
    max: 180 // 15 minutes to 3 hours
  },
  availableSlots: [{
    type: String,
    trim: true
  }],
  
  // Pricing
  fee: {
    type: Number,
    required: true,
    min: 0,
    alias: 'consultationFee'
  },
  
  // Requirements
  preparationRequired: {
    type: Boolean,
    default: false
  },
  preparationInstructions: {
    type: String,
    default: ''
  },
  followUpIncluded: {
    type: Boolean,
    default: false
  },
  
  // Service Configuration
  isVideoConsultationAvailable: {
    type: Boolean,
    default: true
  },
  isInPersonAvailable: {
    type: Boolean,
    default: true
  },
  maxAdvanceBookingDays: {
    type: Number,
    default: 90 // 3 months
  },
  minAdvanceBookingHours: {
    type: Number,
    default: 24 // 24 hours
  },
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Analytics
  totalBookings: {
    type: Number,
    default: 0
  },
  avgRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  
  // Administrative
  createdBy: {
    type: String,
    default: 'admin'
  },
  lastModifiedBy: {
    type: String,
    default: 'admin'
  },
  
  // SEO and Display
  slug: {
    type: String,
    unique: true,
    sparse: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  
  // Restrictions
  ageRestrictions: {
    minAge: {
      type: Number,
      default: 0
    },
    maxAge: {
      type: Number,
      default: 120
    }
  },
  genderRestriction: {
    type: String,
    enum: ['Any', 'Male', 'Female'],
    default: 'Any'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for formatted price
appointmentTypeSchema.virtual('formattedPrice').get(function() {
  return `£${this.fee.toFixed(2)}`;
});

// Virtual for formatted duration
appointmentTypeSchema.virtual('formattedDuration').get(function() {
  if (this.duration >= 60) {
    const hours = Math.floor(this.duration / 60);
    const minutes = this.duration % 60;
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  return `${this.duration}m`;
});

// Pre-save middleware to generate slug
appointmentTypeSchema.pre('save', function(next) {
  if (this.isModified('serviceName') || this.isModified('name')) {
    const baseSlug = (this.serviceName || this.name)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    this.slug = `${baseSlug}-${this.doctorId}`;
  }
  next();
});

// Indexes for efficient queries
appointmentTypeSchema.index({ doctorId: 1, isActive: 1 });
appointmentTypeSchema.index({ category: 1, isActive: 1 });
appointmentTypeSchema.index({ slug: 1 });
appointmentTypeSchema.index({ tags: 1 });
appointmentTypeSchema.index({ fee: 1 });

// Method to check if appointment type is available for booking
appointmentTypeSchema.methods.isAvailableForBooking = function(requestedDate) {
  if (!this.isActive) return false;
  
  const now = new Date();
  const bookingDate = new Date(requestedDate);
  
  // Check minimum advance booking
  const minBookingTime = new Date(now.getTime() + (this.minAdvanceBookingHours * 60 * 60 * 1000));
  if (bookingDate < minBookingTime) return false;
  
  // Check maximum advance booking
  const maxBookingTime = new Date(now.getTime() + (this.maxAdvanceBookingDays * 24 * 60 * 60 * 1000));
  if (bookingDate > maxBookingTime) return false;
  
  return true;
};

// Method to get available time slots for a specific date
appointmentTypeSchema.methods.getAvailableSlotsForDate = function(date, bookedSlots = []) {
  if (!this.availableSlots || this.availableSlots.length === 0) {
    // Generate default slots if none specified
    const slots = [];
    for (let hour = 9; hour < 17; hour++) {
      for (let minute = 0; minute < 60; minute += this.duration) {
        const timeSlot = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(timeSlot);
      }
    }
    return slots.filter(slot => !bookedSlots.includes(slot));
  }
  
  return this.availableSlots.filter(slot => !bookedSlots.includes(slot));
};

// Static method to get popular appointment types
appointmentTypeSchema.statics.getPopular = function(limit = 5) {
  return this.find({ isActive: true })
    .sort({ totalBookings: -1, avgRating: -1 })
    .limit(limit)
    .populate('doctorId', 'firstName lastName specialization');
};

export default mongoose.models.AppointmentType || mongoose.model('AppointmentType', appointmentTypeSchema);