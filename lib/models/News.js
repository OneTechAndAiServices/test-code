import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  // Basic Information
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  subtitle: {
    type: String,
    trim: true,
    maxlength: 300
  },
  excerpt: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  content: {
    type: String,
    required: true
  },
  
  // Categorization
  category: {
    type: String,
    required: true,
    enum: [
      'Health News',
      'Medical Research',
      'Technology Update',
      'Service Announcement',
      'Health Tips',
      'Practice News',
      'Community Health',
      'Policy Update',
      'Emergency Notice',
      'Prevention',
      'Mental Health',
      'Nutrition'
    ]
  },
  tags: [{
    type: String,
    trim: true
  }],
  
  // Media
  featuredImage: {
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      required: true
    },
    caption: String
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
  
  // Publishing
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  publishDate: {
    type: Date,
    default: Date.now
  },
  expiryDate: {
    type: Date,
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
  
  // Author Information
  author: {
    name: {
      type: String,
      required: true
    },
    role: {
      type: String,
      default: 'Health Professional'
    },
    bio: String,
    avatar: String
  },
  
  // Content Structure
  sections: [{
    heading: String,
    content: String,
    order: Number
  }],
  
  // Engagement
  featured: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'urgent'],
    default: 'normal'
  },
  
  // Analytics
  viewCount: {
    type: Number,
    default: 0
  },
  shareCount: {
    type: Number,
    default: 0
  },
  likeCount: {
    type: Number,
    default: 0
  },
  
  // Related Content
  relatedArticles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'News'
  }],
  relatedServices: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service'
  }],
  
  // Administrative
  createdBy: {
    type: String,
    default: 'admin'
  },
  lastModifiedBy: {
    type: String,
    default: 'admin'
  },
  approvedBy: {
    type: String,
    default: null
  },
  approvalDate: {
    type: Date,
    default: null
  },
  
  // Comments/Feedback
  allowComments: {
    type: Boolean,
    default: false
  },
  comments: [{
    author: String,
    email: String,
    content: String,
    approved: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for reading time
newsSchema.virtual('readingTime').get(function() {
  const wordsPerMinute = 200;
  const textLength = this.content.replace(/<[^>]*>/g, '').split(' ').length;
  return Math.ceil(textLength / wordsPerMinute);
});

// Virtual for formatted publish date
newsSchema.virtual('formattedPublishDate').get(function() {
  return this.publishDate.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

// Virtual for excerpt with fallback
newsSchema.virtual('displayExcerpt').get(function() {
  if (this.excerpt) return this.excerpt;
  
  // Generate excerpt from content if not provided
  const plainText = this.content.replace(/<[^>]*>/g, '');
  return plainText.length > 200 ? plainText.substring(0, 200) + '...' : plainText;
});

// Pre-save middleware to generate slug
newsSchema.pre('save', async function(next) {
  if (this.isModified('title') && !this.slug) {
    let baseSlug = this.title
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
  
  // Set approval date when status changes to published
  if (this.isModified('status') && this.status === 'published' && !this.approvalDate) {
    this.approvalDate = new Date();
  }
  
  next();
});

// Indexes for efficient queries
newsSchema.index({ slug: 1 });
newsSchema.index({ status: 1, publishDate: -1 });
newsSchema.index({ category: 1, status: 1 });
newsSchema.index({ featured: 1, priority: -1, publishDate: -1 });
newsSchema.index({ tags: 1 });
newsSchema.index({ keywords: 1 });
newsSchema.index({ expiryDate: 1 });

// Method to increment view count
newsSchema.methods.incrementViews = function() {
  this.viewCount += 1;
  return this.save();
};

// Method to check if article is expired
newsSchema.methods.isExpired = function() {
  return this.expiryDate && new Date() > this.expiryDate;
};

// Method to check if article is published and not expired
newsSchema.methods.isVisible = function() {
  return this.status === 'published' && !this.isExpired();
};

// Static method to get featured articles
newsSchema.statics.getFeatured = function(limit = 3) {
  return this.find({ 
    status: 'published',
    featured: true,
    $or: [
      { expiryDate: null },
      { expiryDate: { $gt: new Date() } }
    ]
  })
  .sort({ priority: -1, publishDate: -1 })
  .limit(limit);
};

// Static method to get latest articles
newsSchema.statics.getLatest = function(limit = 10, category = null) {
  const query = { 
    status: 'published',
    $or: [
      { expiryDate: null },
      { expiryDate: { $gt: new Date() } }
    ]
  };
  
  if (category) {
    query.category = category;
  }
  
  return this.find(query)
    .sort({ publishDate: -1 })
    .limit(limit);
};

export default mongoose.models.News || mongoose.model('News', newsSchema);