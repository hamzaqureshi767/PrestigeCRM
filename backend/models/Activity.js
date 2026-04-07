const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: [
      'deal_created',
      'deal_updated',
      'deal_won',
      'deal_lost',
      'deal_stage_changed',
      'contact_created',
      'contact_updated',
      'task_created',
      'task_completed',
      'note_added',
      'email_sent',
      'call_made',
      'meeting_scheduled',
      'meeting_completed',
      'user_invited',
      'user_joined',
    ],
    required: true,
  },
  description: {
    type: String,
    required: [true, 'Activity description is required'],
    trim: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true,
  },
  dealId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Deal',
    default: null,
  },
  contactId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact',
    default: null,
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  isRead: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Indexes for faster queries
activitySchema.index({ organizationId: 1, createdAt: -1 });
activitySchema.index({ organizationId: 1, userId: 1, createdAt: -1 });
activitySchema.index({ userId: 1, isRead: 1 });
activitySchema.index({ dealId: 1, createdAt: -1 });

// Static method to create activity log
activitySchema.statics.log = async function(data) {
  return await this.create(data);
};

module.exports = mongoose.model('Activity', activitySchema);
