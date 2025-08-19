import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: true,
    trim: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  shortDescription: {
    type: String,
    required: true,
    maxlength: 200,
    trim: true
  },
  
  // Service Details
  category: {
    type: String,
    required: true,
    enum: [
      'Primary Care',
      'Specialist Care',
      'Preventive Care',
      'Emergency Care',
      'Mental Health',
      'Women\'s Health',
      'Men\'s Health',
      'Pediatrics',
      'Geriatrics',
      'Chronic Disease Management'
    ]
  },
  subcategory: {
    type: String,
    trim: true
  },
  
  // Pricing
  basePrice: {
    type: Number,
    required: true,
    min: 0
  },
  priceRange: {
    min: Number,
    max: Number
  },
  
  // Service Configuration
  duration: {
    type: Number,
    required: true,
    min: 15 // minimum 15 minutes
  },
  isVideoAvailable: {
    type: Boolean,
    default: true
  },
  isInPersonAvailable: {
    type: Boolean,
    default: true
  },
  
  // Content
  fullDescription: {
    type: String,
    required: true
  },
  benefits: [{
    type: String,
    trim: true
  }],
  whatToExpect: [{
    type: String,
    trim: true
  }],
  preparation: [{
    type: String,
    trim: true
  }],
  aftercare: [{
    type: String,
    trim: true
  }],
  
  // Media
  imageUrl: {
    type: String,
    default: null
  },
  galleryImages: [{
    url: String,
    alt: String,
    caption: String
  }],
  videoUrl: {
    type: String,
    default: null
  },
  
  // SEO
  slug: {
    type: String,
    unique: true,
    required: true
  },
  metaTitle: {
    type: String,
    maxlength: 60
  },
  metaDescription: {
    type: String,
    maxlength: 160
  },
  keywords: [{
    type: String,
    trim: true
  }],
  
  // Availability
  isActive: {
    type: Boolean,
    default: true
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  publishDate: {
    type: Date,
    default: Date.now
  },
  
  // Associated Doctors
  availableDoctors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  }],
  
  // Requirements
  eligibilityCriteria: [{
    type: String,
    trim: true
  }],
  contraindications: [{
    type: String,
    trim: true
  }],
  ageRange: {
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 120
    }
  },
  
  // Analytics
  viewCount: {
    type: Number,
    default: 0
  },
  bookingCount: {
    type: Number,
    default: 0
  },
  avgRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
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
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for formatted price
serviceSchema.virtual('formattedPrice').get(function() {
  if (this.priceRange && this.priceRange.min !== this.priceRange.max) {
    return `£${this.priceRange.min} - £${this.priceRange.max}`;
  }
  return `£${this.basePrice}`;
});

// Virtual for reading time estimation
serviceSchema.virtual('readingTime').get(function() {
  const wordsPerMinute = 200;
  const textLength = (this.fullDescription || '').split(' ').length;
  return Math.ceil(textLength / wordsPerMinute);
});

// Pre-save middleware to generate slug if not provided
serviceSchema.pre('save', async function(next) {
  if (this.isModified('name') && !this.slug) {
    let baseSlug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    
    // Ensure slug uniqueness
    let counter = 0;
    let finalSlug = baseSlug;
    
    while (await this.constructor.findOne({ slug: finalSlug, _id: { $ne: this._id } })) {
      counter++;
      finalSlug = `${baseSlug}-${counter}`;
    }
    
    this.slug = finalSlug;
  }
  next();
});

// Indexes for efficient queries
serviceSchema.index({ slug: 1 });
serviceSchema.index({ category: 1, isActive: 1, isPublished: 1 });
serviceSchema.index({ featured: 1, order: 1 });
serviceSchema.index({ keywords: 1 });
serviceSchema.index({ availableDoctors: 1 });
serviceSchema.index({ publishDate: -1 });

// Method to increment view count
serviceSchema.methods.incrementViews = function() {
  this.viewCount += 1;
  return this.save();
};

// Method to check if service is bookable
serviceSchema.methods.isBookable = function() {
  return this.isActive && this.isPublished && this.availableDoctors.length > 0;
};

// Static method to get featured services
serviceSchema.statics.getFeatured = function(limit = 6) {
  return this.find({ 
    isActive: true, 
    isPublished: true, 
    featured: true 
  })
  .sort({ order: 1, createdAt: -1 })
  .limit(limit)
  .populate('availableDoctors', 'firstName lastName specialization');
};

export default mongoose.models.Service || mongoose.model('Service', serviceSchema);