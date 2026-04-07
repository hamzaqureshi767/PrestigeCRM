const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Deal title is required'],
    trim: true,
    maxlength: [200, 'Deal title cannot exceed 200 characters'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  value: {
    type: Number,
    required: [true, 'Deal value is required'],
    min: [0, 'Deal value cannot be negative'],
    default: 0,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  stage: {
    type: String,
    enum: ['lead', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost'],
    default: 'lead',
  },
  probability: {
    type: Number,
    min: [0, 'Probability cannot be less than 0'],
    max: [100, 'Probability cannot exceed 100'],
    default: function() {
      const probabilities = {
        lead: 10,
        qualified: 25,
        proposal: 50,
        negotiation: 75,
        closed_won: 100,
        closed_lost: 0,
      };
      return probabilities[this.stage] || 10;
    },
  },
  expectedCloseDate: {
    type: Date,
    default: null,
  },
  actualCloseDate: {
    type: Date,
    default: null,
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
  contactId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact',
    default: null,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    default: null,
  },
  source: {
    type: String,
    enum: ['website', 'referral', 'social_media', 'email', 'phone', 'event', 'other'],
    default: 'other',
  },
  tags: [{
    type: String,
    trim: true,
  }],
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Indexes for faster queries
dealSchema.index({ organizationId: 1, stage: 1 });
dealSchema.index({ organizationId: 1, assignedTo: 1 });
dealSchema.index({ organizationId: 1, expectedCloseDate: 1 });
dealSchema.index({ organizationId: 1, createdAt: -1 });

// Virtual for weighted value (value * probability)
dealSchema.virtual('weightedValue').get(function() {
  return Math.round(this.value * (this.probability / 100));
});

// Pre-save middleware to update probability based on stage
dealSchema.pre('save', function(next) {
  if (this.isModified('stage')) {
    const probabilities = {
      lead: 10,
      qualified: 25,
      proposal: 50,
      negotiation: 75,
      closed_won: 100,
      closed_lost: 0,
    };
    this.probability = probabilities[this.stage] || 10;
    
    // Set actual close date if deal is closed
    if (this.stage === 'closed_won' || this.stage === 'closed_lost') {
      this.actualCloseDate = new Date();
    }
  }
  next();
});

module.exports = mongoose.model('Deal', dealSchema);
