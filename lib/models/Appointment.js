import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  // Patient Information
  patientName: {
    type: String,
    required: true,
    trim: true
  },
  patientEmail: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  patientPhone: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  address: {
    street: String,
    city: String,
    postcode: String,
    country: {
      type: String,
      default: 'United Kingdom'
    }
  },
  
  // Medical Information
  reasonForBooking: {
    type: String,
    required: true,
    trim: true
  },
  allergies: {
    type: String,
    default: 'None'
  },
  currentMedications: {
    type: String,
    default: 'None'
  },
  medicalHistory: {
    type: String,
    default: ''
  },
  
  // Appointment Details
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  appointmentTypeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AppointmentType',
    required: true
  },
  appointmentDate: {
    type: Date,
    required: true
  },
  appointmentTime: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 30 // minutes
  },
  
  // Service Details
  serviceName: {
    type: String,
    required: true
  },
  consultationFee: {
    type: Number,
    required: true,
    min: 0
  },
  
  // Pharmacy Information
  selectedPharmacy: {
    id: String,
    name: String,
    address: String,
    phone: String
  },
  
  // Appointment Status
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled', 'No Show'],
    default: 'Pending'
  },
  
  // Payment Information
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
    default: 'Pending'
  },
  paymentMethod: {
    type: String,
    enum: ['Card', 'Cash', 'Insurance', 'NHS'],
    default: 'Card'
  },
  transactionId: {
    type: String,
    default: null
  },
  
  // Communication
  emailVerificationToken: {
    type: String,
    default: null
  },
  emailVerified: {
    type: Boolean,
    default: false
  },
  termsAccepted: {
    type: Boolean,
    required: true,
    default: false
  },
  privacyAccepted: {
    type: Boolean,
    required: true,
    default: false
  },
  
  // Video Consultation
  meetingLink: {
    type: String,
    default: null
  },
  isVideoConsultation: {
    type: Boolean,
    default: true
  },
  
  // Medical Records
  diagnosis: {
    type: String,
    default: ''
  },
  prescription: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    default: ''
  },
  followUpRequired: {
    type: Boolean,
    default: false
  },
  followUpDate: {
    type: Date,
    default: null
  },
  
  // Documents
  medicalCertificate: {
    issued: {
      type: Boolean,
      default: false
    },
    reason: String,
    duration: String,
    dateIssued: Date
  },
  referralLetter: {
    issued: {
      type: Boolean,
      default: false
    },
    referredTo: String,
    reason: String,
    dateIssued: Date
  },
  
  // Administrative
  cancellationReason: {
    type: String,
    default: null
  },
  rescheduledFrom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    default: null
  },
  rescheduledTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    default: null
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for patient age
appointmentSchema.virtual('patientAge').get(function() {
  if (!this.dateOfBirth) return null;
  const today = new Date();
  const birth = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
});

// Virtual for formatted appointment date and time
appointmentSchema.virtual('formattedDateTime').get(function() {
  if (!this.appointmentDate || !this.appointmentTime) return null;
  const date = new Date(this.appointmentDate);
  return `${date.toLocaleDateString('en-GB')} at ${this.appointmentTime}`;
});

// Virtual for appointment end time
appointmentSchema.virtual('endTime').get(function() {
  if (!this.appointmentTime || !this.duration) return null;
  const [hours, minutes] = this.appointmentTime.split(':');
  const startTime = new Date();
  startTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  const endTime = new Date(startTime.getTime() + (this.duration * 60000));
  return endTime.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });
});

// Indexes for efficient queries
appointmentSchema.index({ doctorId: 1, appointmentDate: 1 });
appointmentSchema.index({ patientEmail: 1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ appointmentDate: 1 });
appointmentSchema.index({ emailVerificationToken: 1 });

// Method to check if appointment can be cancelled
appointmentSchema.methods.canBeCancelled = function() {
  const now = new Date();
  const appointmentDateTime = new Date(this.appointmentDate);
  const [hours, minutes] = this.appointmentTime.split(':');
  appointmentDateTime.setHours(parseInt(hours), parseInt(minutes));
  
  // Can cancel up to 24 hours before appointment
  const timeDiff = appointmentDateTime.getTime() - now.getTime();
  const hoursDiff = timeDiff / (1000 * 3600);
  
  return hoursDiff > 24 && ['Pending', 'Confirmed'].includes(this.status);
};

// Method to check if appointment can be rescheduled
appointmentSchema.methods.canBeRescheduled = function() {
  const now = new Date();
  const appointmentDateTime = new Date(this.appointmentDate);
  const [hours, minutes] = this.appointmentTime.split(':');
  appointmentDateTime.setHours(parseInt(hours), parseInt(minutes));
  
  // Can reschedule up to 12 hours before appointment
  const timeDiff = appointmentDateTime.getTime() - now.getTime();
  const hoursDiff = timeDiff / (1000 * 3600);
  
  return hoursDiff > 12 && ['Pending', 'Confirmed'].includes(this.status);
};

export default mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);