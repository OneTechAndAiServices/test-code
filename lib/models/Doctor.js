import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  specialization: {
    type: String,
    required: true,
    trim: true
  },
  qualifications: [{
    type: String,
    trim: true
  }],
  yearsOfExperience: {
    type: Number,
    required: true,
    min: 0
  },
  consultationFee: {
    type: Number,
    required: true,
    min: 0
  },
  licenseNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  room: {
    type: String,
    trim: true
  },
  profileImage: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    default: ''
  },
  languages: [{
    type: String,
    trim: true
  }],
  availability: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    startTime: String,
    endTime: String,
    isAvailable: {
      type: Boolean,
      default: true
    }
  }],
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'On Leave'],
    default: 'Active'
  },
  appointmentCount: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 4.8,
    min: 0,
    max: 5
  },
  passwordHash: {
    type: String,
    required: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: {
    type: Date,
    default: null
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full name
doctorSchema.virtual('name').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual for display name with title
doctorSchema.virtual('displayName').get(function() {
  return `Dr. ${this.firstName} ${this.lastName}`;
});

// Index for efficient queries
doctorSchema.index({ email: 1 });
doctorSchema.index({ specialization: 1 });
doctorSchema.index({ status: 1 });
doctorSchema.index({ licenseNumber: 1 });

// Method to check if doctor is available on a specific day
doctorSchema.methods.isAvailableOn = function(day) {
  const availability = this.availability.find(a => a.day === day);
  return availability && availability.isAvailable;
};

// Method to get available time slots for a day
doctorSchema.methods.getAvailableSlots = function(day) {
  const availability = this.availability.find(a => a.day === day);
  if (!availability || !availability.isAvailable) return [];
  
  // Generate time slots based on start and end time
  const slots = [];
  const start = new Date(`2024-01-01 ${availability.startTime}`);
  const end = new Date(`2024-01-01 ${availability.endTime}`);
  
  while (start < end) {
    slots.push(start.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    }));
    start.setMinutes(start.getMinutes() + 30); // 30-minute slots
  }
  
  return slots;
};

export default mongoose.models.Doctor || mongoose.model('Doctor', doctorSchema);