const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters'],
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/\S+@\S+\.\S+/, 'Please enter a valid email'],
  },
  phone: {
    type: String,
    trim: true,
    maxlength: [20, 'Phone number cannot exceed 20 characters'],
  },
  mobile: {
    type: String,
    trim: true,
    maxlength: [20, 'Mobile number cannot exceed 20 characters'],
  },
  jobTitle: {
    type: String,
    trim: true,
    maxlength: [100, 'Job title cannot exceed 100 characters'],
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    default: null,
  },
  companyName: {
    type: String,
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters'],
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  source: {
    type: String,
    enum: ['website', 'referral', 'social_media', 'email', 'phone', 'event', 'other', 'import'],
    default: 'other',
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'lead', 'customer', 'churned'],
    default: 'lead',
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [30, 'Tag cannot exceed 30 characters'],
  }],
  address: {
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    zipCode: { type: String, trim: true },
    country: { type: String, trim: true },
  },
  website: {
    type: String,
    trim: true,
  },
  linkedin: {
    type: String,
    trim: true,
  },
  twitter: {
    type: String,
    trim: true,
  },
  notes: {
    type: String,
    maxlength: [5000, 'Notes cannot exceed 5000 characters'],
  },
  lastContactedAt: {
    type: Date,
    default: null,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Indexes for faster queries
contactSchema.index({ organizationId: 1, email: 1 });
contactSchema.index({ organizationId: 1, assignedTo: 1 });
contactSchema.index({ organizationId: 1, status: 1 });
contactSchema.index({ organizationId: 1, companyId: 1 });
contactSchema.index({ organizationId: 1, createdAt: -1 });
contactSchema.index({ firstName: 'text', lastName: 'text', email: 'text', companyName: 'text' });

// Virtual for full name
contactSchema.virtual('fullName').get(function() {
  return this.firstName + ' ' + this.lastName;
});

// Virtual for deals count ( populated separately )
contactSchema.virtual('dealsCount', {
  ref: 'Deal',
  localField: '_id',
  foreignField: 'contactId',
  count: true,
});

module.exports = mongoose.model('Contact', contactSchema);
