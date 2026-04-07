require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');

// Models
const User = require('../models/User');
const Organization = require('../models/Organization');
const Deal = require('../models/Deal');
const Activity = require('../models/Activity');
const Task = require('../models/Task');

// Demo data
const demoData = {
  organization: {
    name: 'Acme Corporation',
  },
  user: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'demo@crmapp.com',
    password: 'Demo123!',
  },
  deals: [
    { title: 'Enterprise Software License', value: 50000, stage: 'closed_won', probability: 100 },
    { title: 'Consulting Services Q1', value: 25000, stage: 'closed_won', probability: 100 },
    { title: 'Cloud Migration Project', value: 75000, stage: 'negotiation', probability: 75 },
    { title: 'Security Audit', value: 15000, stage: 'proposal', probability: 50 },
    { title: 'Training Program', value: 8000, stage: 'qualified', probability: 25 },
    { title: 'Support Contract Renewal', value: 12000, stage: 'lead', probability: 10 },
    { title: 'New Office Setup', value: 30000, stage: 'closed_lost', probability: 0 },
    { title: 'Data Analytics Platform', value: 45000, stage: 'proposal', probability: 50 },
    { title: 'Mobile App Development', value: 60000, stage: 'qualified', probability: 25 },
    { title: 'IT Infrastructure Upgrade', value: 90000, stage: 'negotiation', probability: 75 },
  ],
  activities: [
    { type: 'deal_created', description: 'created a new deal "Enterprise Software License"' },
    { type: 'deal_won', description: 'closed deal "Enterprise Software License" for $50,000' },
    { type: 'deal_created', description: 'created a new deal "Cloud Migration Project"' },
    { type: 'deal_stage_changed', description: 'moved "Cloud Migration Project" to Negotiation' },
    { type: 'task_completed', description: 'completed task "Send proposal to Acme Corp"' },
    { type: 'deal_created', description: 'created a new deal "Security Audit"' },
    { type: 'email_sent', description: 'sent follow-up email to prospect' },
    { type: 'meeting_scheduled', description: 'scheduled demo meeting with new lead' },
    { type: 'deal_created', description: 'created a new deal "Training Program"' },
    { type: 'user_joined', description: 'joined the organization' },
  ],
  tasks: [
    { title: 'Follow up with prospect', type: 'call', priority: 'high', status: 'pending' },
    { title: 'Send proposal document', type: 'email', priority: 'medium', status: 'pending' },
    { title: 'Prepare demo presentation', type: 'demo', priority: 'high', status: 'in_progress' },
    { title: 'Review contract terms', type: 'follow_up', priority: 'medium', status: 'pending' },
    { title: 'Schedule team meeting', type: 'meeting', priority: 'low', status: 'pending' },
  ],
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('Cleaning existing data...');
    await User.deleteMany({});
    await Organization.deleteMany({});
    await Deal.deleteMany({});
    await Activity.deleteMany({});
    await Task.deleteMany({});

    console.log('Creating demo user...');
    
    // Create user first without organizationId (password will be hashed by pre-save hook)
    const user = new User({
      ...demoData.user,
      role: 'owner',
      isVerified: true,
    });
    await user.save();

    console.log('Creating demo organization...');
    const organization = await Organization.create({
      name: demoData.organization.name,
      ownerId: user._id,
      members: [{
        userId: user._id,
        role: 'owner',
      }],
    });

    // Update user with organizationId
    user.organizationId = organization._id;
    await user.save();

    console.log('Creating demo deals...');
    const deals = await Promise.all(
      demoData.deals.map((deal, index) => {
        const closeDate = new Date();
        closeDate.setDate(closeDate.getDate() + (index * 7) - 14);
        
        return Deal.create({
          ...deal,
          organizationId: organization._id,
          assignedTo: user._id,
          expectedCloseDate: closeDate,
          actualCloseDate: ['closed_won', 'closed_lost'].includes(deal.stage) 
            ? new Date(closeDate.getTime() - 7 * 24 * 60 * 60 * 1000)
            : null,
        });
      })
    );

    console.log('Creating demo activities...');
    await Promise.all(
      demoData.activities.map((activity, index) => {
        const activityDate = new Date();
        activityDate.setHours(activityDate.getHours() - (index * 2));
        
        return Activity.create({
          ...activity,
          userId: user._id,
          organizationId: organization._id,
          dealId: deals[index % deals.length]?._id || null,
          createdAt: activityDate,
        });
      })
    );

    console.log('Creating demo tasks...');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    await Promise.all(
      demoData.tasks.map((task, index) => {
        const dueDate = new Date(today);
        dueDate.setHours(9 + index, 0, 0, 0);
        
        return Task.create({
          ...task,
          organizationId: organization._id,
          assignedTo: user._id,
          createdBy: user._id,
          dueDate: dueDate,
          dealId: deals[index % deals.length]?._id || null,
        });
      })
    );

    console.log('\n✅ Demo data seeded successfully!');
    console.log('\nDemo credentials:');
    console.log(`Email: ${demoData.user.email}`);
    console.log(`Password: ${demoData.user.password}`);
    console.log('\nYou can now login with these credentials.');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
