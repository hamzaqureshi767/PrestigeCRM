// Mock data for deals (frontend-only implementation) - 52 deals
const mockDeals = [
  // TechCorp Inc. deals (companyId: 1) - 5 deals
  { _id: '1', title: 'Enterprise Software License', value: 75000, stage: 'closed_won', probability: 100, companyId: '1', companyName: 'TechCorp Inc.', contactId: '1', contactName: 'Sarah Johnson', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-15', actualCloseDate: '2026-01-10', source: 'referral', tags: ['Enterprise', 'Software'], createdAt: '2025-10-01T08:00:00Z', updatedAt: '2026-01-10T10:00:00Z' },
  { _id: '2', title: 'Annual Support Contract', value: 25000, stage: 'closed_won', probability: 100, companyId: '1', companyName: 'TechCorp Inc.', contactId: '9', contactName: 'Amanda White', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-01', actualCloseDate: '2026-01-28', source: 'email', tags: ['Support'], createdAt: '2025-11-01T09:00:00Z', updatedAt: '2026-01-28T11:00:00Z' },
  { _id: '3', title: 'Cloud Migration Project', value: 120000, stage: 'negotiation', probability: 75, companyId: '1', companyName: 'TechCorp Inc.', contactId: '1', contactName: 'Sarah Johnson', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-15', actualCloseDate: null, source: 'website', tags: ['Cloud', 'Migration'], createdAt: '2026-01-15T10:00:00Z', updatedAt: '2026-03-01T14:00:00Z' },
  { _id: '4', title: 'Security Audit', value: 35000, stage: 'proposal', probability: 50, companyId: '1', companyName: 'TechCorp Inc.', contactId: '25', contactName: 'Rebecca Green', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-03-30', actualCloseDate: null, source: 'referral', tags: ['Security'], createdAt: '2026-02-01T09:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },
  { _id: '5', title: 'Training Program', value: 18000, stage: 'qualified', probability: 40, companyId: '1', companyName: 'TechCorp Inc.', contactId: '17', contactName: 'Nicole Walker', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-05-01', actualCloseDate: null, source: 'phone', tags: ['Training'], createdAt: '2026-02-15T11:00:00Z', updatedAt: '2026-02-28T10:00:00Z' },

  // Innovate Co deals (companyId: 2) - 3 deals
  { _id: '6', title: 'AI Platform License', value: 45000, stage: 'closed_won', probability: 100, companyId: '2', companyName: 'Innovate Co', contactId: '2', contactName: 'Michael Chen', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-01', actualCloseDate: '2026-01-25', source: 'website', tags: ['AI', 'Platform'], createdAt: '2025-11-15T09:00:00Z', updatedAt: '2026-01-25T10:00:00Z' },
  { _id: '7', title: 'Data Analytics Suite', value: 65000, stage: 'proposal', probability: 60, companyId: '2', companyName: 'Innovate Co', contactId: '18', contactName: 'Kevin Hall', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-01', actualCloseDate: null, source: 'social_media', tags: ['Analytics'], createdAt: '2026-01-20T10:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },
  { _id: '8', title: 'DevOps Consulting', value: 38000, stage: 'qualified', probability: 35, companyId: '2', companyName: 'Innovate Co', contactId: '10', contactName: 'Christopher Lee', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-05-15', actualCloseDate: null, source: 'referral', tags: ['DevOps', 'Consulting'], createdAt: '2026-02-10T09:00:00Z', updatedAt: '2026-02-28T09:00:00Z' },

  // GlobalTech Solutions deals (companyId: 3) - 5 deals
  { _id: '9', title: 'Global Implementation', value: 180000, stage: 'closed_won', probability: 100, companyId: '3', companyName: 'GlobalTech Solutions', contactId: '3', contactName: 'Emily Davis', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2025-12-01', actualCloseDate: '2025-11-28', source: 'event', tags: ['Implementation'], createdAt: '2025-08-01T08:00:00Z', updatedAt: '2025-11-28T10:00:00Z' },
  { _id: '10', title: 'Enterprise Upgrade', value: 95000, stage: 'closed_won', probability: 100, companyId: '3', companyName: 'GlobalTech Solutions', contactId: '11', contactName: 'Jessica Garcia', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-15', actualCloseDate: '2026-01-12', source: 'email', tags: ['Upgrade'], createdAt: '2025-10-15T09:00:00Z', updatedAt: '2026-01-12T11:00:00Z' },
  { _id: '11', title: 'Consulting Services Q2', value: 75000, stage: 'negotiation', probability: 70, companyId: '3', companyName: 'GlobalTech Solutions', contactId: '27', contactName: 'Lauren Baker', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-30', actualCloseDate: null, source: 'referral', tags: ['Consulting'], createdAt: '2026-01-25T10:00:00Z', updatedAt: '2026-03-01T14:00:00Z' },
  { _id: '12', title: 'Integration Project', value: 55000, stage: 'proposal', probability: 45, companyId: '3', companyName: 'GlobalTech Solutions', contactId: '35', contactName: 'Victoria Campbell', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-03-31', actualCloseDate: null, source: 'website', tags: ['Integration'], createdAt: '2026-02-05T09:00:00Z', updatedAt: '2026-02-24T16:00:00Z' },
  { _id: '13', title: 'Support Renewal', value: 42000, stage: 'qualified', probability: 30, companyId: '3', companyName: 'GlobalTech Solutions', contactId: '19', contactName: 'Rachel Young', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-06-01', actualCloseDate: null, source: 'phone', tags: ['Renewal'], createdAt: '2026-02-20T10:00:00Z', updatedAt: '2026-02-25T11:00:00Z' },

  // StartupIO deals (companyId: 4) - 2 deals
  { _id: '14', title: 'Startup Package', value: 15000, stage: 'closed_won', probability: 100, companyId: '4', companyName: 'StartupIO', contactId: '4', contactName: 'David Wilson', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-15', actualCloseDate: '2026-02-10', source: 'social_media', tags: ['Startup'], createdAt: '2026-01-05T09:00:00Z', updatedAt: '2026-02-10T10:00:00Z' },
  { _id: '15', title: 'Growth Plan', value: 28000, stage: 'lead', probability: 15, companyId: '4', companyName: 'StartupIO', contactId: '12', contactName: 'Matthew Rodriguez', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-06-15', actualCloseDate: null, source: 'website', tags: ['Growth'], createdAt: '2026-02-20T10:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },

  // Enterprise Solutions deals (companyId: 5) - 4 deals
  { _id: '16', title: 'Fortune 500 Contract', value: 320000, stage: 'closed_won', probability: 100, companyId: '5', companyName: 'Enterprise Solutions', contactId: '5', contactName: 'Jennifer Martinez', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2025-11-01', actualCloseDate: '2025-10-28', source: 'email', tags: ['Enterprise'], createdAt: '2025-07-01T08:00:00Z', updatedAt: '2025-10-28T10:00:00Z' },
  { _id: '17', title: 'Manufacturing Suite', value: 125000, stage: 'closed_won', probability: 100, companyId: '5', companyName: 'Enterprise Solutions', contactId: '21', contactName: 'Michelle Wright', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-31', actualCloseDate: '2026-01-25', source: 'referral', tags: ['Manufacturing'], createdAt: '2025-09-15T09:00:00Z', updatedAt: '2026-01-25T11:00:00Z' },
  { _id: '18', title: 'Operations Platform', value: 85000, stage: 'negotiation', probability: 65, companyId: '5', companyName: 'Enterprise Solutions', contactId: '13', contactName: 'Ashley Thompson', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-15', actualCloseDate: null, source: 'phone', tags: ['Operations'], createdAt: '2026-01-30T10:00:00Z', updatedAt: '2026-02-19T16:00:00Z' },
  { _id: '19', title: 'Executive Dashboard', value: 45000, stage: 'proposal', probability: 40, companyId: '5', companyName: 'Enterprise Solutions', contactId: '37', contactName: 'Olivia Evans', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-03-31', actualCloseDate: null, source: 'event', tags: ['Dashboard'], createdAt: '2026-02-10T09:00:00Z', updatedAt: '2026-02-27T13:00:00Z' },

  // FastGrowth Inc deals (companyId: 6) - 3 deals
  { _id: '20', title: 'E-commerce Platform', value: 65000, stage: 'closed_won', probability: 100, companyId: '6', companyName: 'FastGrowth Inc', contactId: '14', contactName: 'Daniel Moore', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-20', actualCloseDate: '2026-01-15', source: 'phone', tags: ['E-commerce'], createdAt: '2025-11-20T09:00:00Z', updatedAt: '2026-01-15T10:00:00Z' },
  { _id: '21', title: 'Marketing Automation', value: 38000, stage: 'closed_won', probability: 100, companyId: '6', companyName: 'FastGrowth Inc', contactId: '30', contactName: 'Eric Mitchell', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-28', actualCloseDate: '2026-02-20', source: 'website', tags: ['Marketing'], createdAt: '2025-12-15T10:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },
  { _id: '22', title: 'Analytics Package', value: 22000, stage: 'qualified', probability: 25, companyId: '6', companyName: 'FastGrowth Inc', contactId: '22', contactName: 'Brandon Lopez', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-05-01', actualCloseDate: null, source: 'email', tags: ['Analytics'], createdAt: '2026-02-15T11:00:00Z', updatedAt: '2026-02-25T10:00:00Z' },

  // Digital First Co deals (companyId: 7) - 2 deals
  { _id: '23', title: 'Creative Suite', value: 18000, stage: 'closed_won', probability: 100, companyId: '7', companyName: 'Digital First Co', contactId: '15', contactName: 'Stephanie Clark', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2025-10-15', actualCloseDate: '2025-10-10', source: 'website', tags: ['Creative'], createdAt: '2025-08-15T09:00:00Z', updatedAt: '2025-10-10T10:00:00Z' },
  { _id: '24', title: 'Content Management', value: 12000, stage: 'closed_lost', probability: 0, companyId: '7', companyName: 'Digital First Co', contactId: '23', contactName: 'Melissa Hill', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2025-12-01', actualCloseDate: '2025-11-25', source: 'referral', tags: ['CMS'], createdAt: '2025-09-20T10:00:00Z', updatedAt: '2025-11-25T10:00:00Z' },

  // NextLevel Technologies deals (companyId: 8) - 3 deals
  { _id: '25', title: 'Cloud Infrastructure', value: 95000, stage: 'closed_won', probability: 100, companyId: '8', companyName: 'NextLevel Technologies', contactId: '8', contactName: 'James Brown', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-01', actualCloseDate: '2026-01-28', source: 'referral', tags: ['Cloud'], createdAt: '2025-11-01T09:00:00Z', updatedAt: '2026-01-28T11:00:00Z' },
  { _id: '26', title: 'DevOps Tools', value: 65000, stage: 'closed_won', probability: 100, companyId: '8', companyName: 'NextLevel Technologies', contactId: '16', contactName: 'Ryan Lewis', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-03-01', actualCloseDate: '2026-02-25', source: 'website', tags: ['DevOps'], createdAt: '2025-12-01T10:00:00Z', updatedAt: '2026-02-25T11:00:00Z' },
  { _id: '27', title: 'Security Package', value: 42000, stage: 'negotiation', probability: 55, companyId: '8', companyName: 'NextLevel Technologies', contactId: '24', contactName: 'Justin Scott', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-01', actualCloseDate: null, source: 'social_media', tags: ['Security'], createdAt: '2026-01-20T10:00:00Z', updatedAt: '2026-02-28T16:00:00Z' },

  // CloudNine Systems deals (companyId: 9) - 2 deals
  { _id: '28', title: 'SaaS Platform', value: 45000, stage: 'closed_won', probability: 100, companyId: '9', companyName: 'CloudNine Systems', contactId: '1', contactName: 'Sarah Johnson', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-31', actualCloseDate: '2026-01-25', source: 'website', tags: ['SaaS'], createdAt: '2025-11-15T09:00:00Z', updatedAt: '2026-01-25T10:00:00Z' },
  { _id: '29', title: 'Cloud Migration', value: 28000, stage: 'proposal', probability: 35, companyId: '9', companyName: 'CloudNine Systems', contactId: '32', contactName: 'Nathan Roberts', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-30', actualCloseDate: null, source: 'referral', tags: ['Migration'], createdAt: '2026-02-10T10:00:00Z', updatedAt: '2026-02-26T14:00:00Z' },

  // DataFlow Analytics deals (companyId: 10) - 1 deal
  { _id: '30', title: 'AI Analytics', value: 55000, stage: 'lead', probability: 20, companyId: '10', companyName: 'DataFlow Analytics', contactId: '18', contactName: 'Kevin Hall', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-05-15', actualCloseDate: null, source: 'website', tags: ['AI'], createdAt: '2026-02-25T10:00:00Z', updatedAt: '2026-02-25T10:00:00Z' },

  // SecureNet Corp deals (companyId: 11) - 3 deals
  { _id: '31', title: 'Security Audit', value: 85000, stage: 'closed_won', probability: 100, companyId: '11', companyName: 'SecureNet Corp', contactId: '2', contactName: 'Michael Chen', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-15', actualCloseDate: '2026-01-10', source: 'referral', tags: ['Security'], createdAt: '2025-10-15T09:00:00Z', updatedAt: '2026-01-10T10:00:00Z' },
  { _id: '32', title: 'Penetration Testing', value: 65000, stage: 'closed_won', probability: 100, companyId: '11', companyName: 'SecureNet Corp', contactId: '24', contactName: 'Justin Scott', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-28', actualCloseDate: '2026-02-20', source: 'email', tags: ['Testing'], createdAt: '2025-12-01T10:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },
  { _id: '33', title: 'Compliance Package', value: 42000, stage: 'negotiation', probability: 50, companyId: '11', companyName: 'SecureNet Corp', contactId: '8', contactName: 'James Brown', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-15', actualCloseDate: null, source: 'phone', tags: ['Compliance'], createdAt: '2026-01-25T10:00:00Z', updatedAt: '2026-03-02T15:00:00Z' },

  // HealthFirst Medical deals (companyId: 12) - 2 deals
  { _id: '34', title: 'Healthcare Platform', value: 75000, stage: 'closed_won', probability: 100, companyId: '12', companyName: 'HealthFirst Medical', contactId: '3', contactName: 'Emily Davis', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-15', actualCloseDate: '2026-02-10', source: 'event', tags: ['Healthcare'], createdAt: '2025-12-20T09:00:00Z', updatedAt: '2026-02-10T10:00:00Z' },
  { _id: '35', title: 'Patient Management', value: 42000, stage: 'proposal', probability: 40, companyId: '12', companyName: 'HealthFirst Medical', contactId: '11', contactName: 'Jessica Garcia', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-01', actualCloseDate: null, source: 'referral', tags: ['Management'], createdAt: '2026-02-05T10:00:00Z', updatedAt: '2026-02-22T14:30:00Z' },

  // FinanceHub Pro deals (companyId: 13) - 2 deals
  { _id: '36', title: 'Trading Platform', value: 55000, stage: 'closed_won', probability: 100, companyId: '13', companyName: 'FinanceHub Pro', contactId: '33', contactName: 'Alexandra Turner', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-31', actualCloseDate: '2026-01-28', source: 'email', tags: ['Trading'], createdAt: '2025-11-25T09:00:00Z', updatedAt: '2026-01-28T11:00:00Z' },
  { _id: '37', title: 'Risk Management', value: 38000, stage: 'qualified', probability: 30, companyId: '13', companyName: 'FinanceHub Pro', contactId: '11', contactName: 'Jessica Garcia', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-05-01', actualCloseDate: null, source: 'website', tags: ['Risk'], createdAt: '2026-02-15T10:00:00Z', updatedAt: '2026-02-21T11:00:00Z' },

  // RetailMax deals (companyId: 14) - 4 deals
  { _id: '38', title: 'Omnichannel Platform', value: 180000, stage: 'closed_won', probability: 100, companyId: '14', companyName: 'RetailMax', contactId: '5', contactName: 'Jennifer Martinez', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2025-12-15', actualCloseDate: '2025-12-10', source: 'referral', tags: ['Omnichannel'], createdAt: '2025-09-01T08:00:00Z', updatedAt: '2025-12-10T10:00:00Z' },
  { _id: '39', title: 'Inventory System', value: 95000, stage: 'closed_won', probability: 100, companyId: '14', companyName: 'RetailMax', contactId: '13', contactName: 'Ashley Thompson', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-01', actualCloseDate: '2026-01-28', source: 'phone', tags: ['Inventory'], createdAt: '2025-11-15T09:00:00Z', updatedAt: '2026-01-28T11:00:00Z' },
  { _id: '40', title: 'POS Integration', value: 65000, stage: 'closed_won', probability: 100, companyId: '14', companyName: 'RetailMax', contactId: '37', contactName: 'Olivia Evans', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-03-01', actualCloseDate: '2026-02-25', source: 'email', tags: ['POS'], createdAt: '2025-12-20T10:00:00Z', updatedAt: '2026-02-25T11:00:00Z' },
  { _id: '41', title: 'Customer Analytics', value: 38000, stage: 'negotiation', probability: 45, companyId: '14', companyName: 'RetailMax', contactId: '14', contactName: 'Daniel Moore', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-15', actualCloseDate: null, source: 'website', tags: ['Analytics'], createdAt: '2026-02-10T10:00:00Z', updatedAt: '2026-02-10T13:30:00Z' },

  // EduTech Solutions deals (companyId: 15) - 1 deal
  { _id: '42', title: 'Learning Platform', value: 35000, stage: 'lead', probability: 15, companyId: '15', companyName: 'EduTech Solutions', contactId: '10', contactName: 'Christopher Lee', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-06-01', actualCloseDate: null, source: 'website', tags: ['Education'], createdAt: '2026-02-28T10:00:00Z', updatedAt: '2026-02-28T10:00:00Z' },

  // LogisticsPlus deals (companyId: 16) - 2 deals
  { _id: '43', title: 'Supply Chain Suite', value: 85000, stage: 'closed_won', probability: 100, companyId: '16', companyName: 'LogisticsPlus', contactId: '29', contactName: 'Samantha Carter', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-15', actualCloseDate: '2026-02-10', source: 'referral', tags: ['Supply Chain'], createdAt: '2025-12-15T09:00:00Z', updatedAt: '2026-02-10T10:00:00Z' },
  { _id: '44', title: 'Fleet Management', value: 45000, stage: 'proposal', probability: 35, companyId: '16', companyName: 'LogisticsPlus', contactId: '13', contactName: 'Ashley Thompson', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-30', actualCloseDate: null, source: 'phone', tags: ['Fleet'], createdAt: '2026-02-05T10:00:00Z', updatedAt: '2026-02-17T15:00:00Z' },

  // MediaStream deals (companyId: 17) - 2 deals
  { _id: '45', title: 'Streaming Platform', value: 65000, stage: 'closed_won', probability: 100, companyId: '17', companyName: 'MediaStream', contactId: '3', contactName: 'Emily Davis', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-31', actualCloseDate: '2026-01-25', source: 'event', tags: ['Streaming'], createdAt: '2025-11-20T09:00:00Z', updatedAt: '2026-01-25T10:00:00Z' },
  { _id: '46', title: 'Content Delivery', value: 38000, stage: 'qualified', probability: 25, companyId: '17', companyName: 'MediaStream', contactId: '15', contactName: 'Stephanie Clark', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-05-15', actualCloseDate: null, source: 'website', tags: ['CDN'], createdAt: '2026-02-20T10:00:00Z', updatedAt: '2026-02-25T16:00:00Z' },

  // GreenEnergy Co deals (companyId: 18) - 2 deals
  { _id: '47', title: 'Energy Management', value: 95000, stage: 'negotiation', probability: 60, companyId: '18', companyName: 'GreenEnergy Co', contactId: '2', contactName: 'Michael Chen', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-01', actualCloseDate: null, source: 'referral', tags: ['Energy'], createdAt: '2026-01-15T10:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },
  { _id: '48', title: 'Smart Grid Solution', value: 55000, stage: 'proposal', probability: 40, companyId: '18', companyName: 'GreenEnergy Co', contactId: '35', contactName: 'Victoria Campbell', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-03-31', actualCloseDate: null, source: 'website', tags: ['Smart Grid'], createdAt: '2026-02-10T10:00:00Z', updatedAt: '2026-02-24T16:00:00Z' },

  // AutoTech Motors deals (companyId: 19) - 5 deals
  { _id: '49', title: 'Manufacturing Suite', value: 280000, stage: 'closed_won', probability: 100, companyId: '19', companyName: 'AutoTech Motors', contactId: '5', contactName: 'Jennifer Martinez', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2025-11-15', actualCloseDate: '2025-11-10', source: 'email', tags: ['Manufacturing'], createdAt: '2025-08-01T08:00:00Z', updatedAt: '2025-11-10T10:00:00Z' },
  { _id: '50', title: 'Quality Control', value: 95000, stage: 'closed_won', probability: 100, companyId: '19', companyName: 'AutoTech Motors', contactId: '21', contactName: 'Michelle Wright', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-01-31', actualCloseDate: '2026-01-25', source: 'referral', tags: ['Quality'], createdAt: '2025-10-15T09:00:00Z', updatedAt: '2026-01-25T11:00:00Z' },
  { _id: '51', title: 'Supply Chain', value: 85000, stage: 'closed_won', probability: 100, companyId: '19', companyName: 'AutoTech Motors', contactId: '37', contactName: 'Olivia Evans', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-02-28', actualCloseDate: '2026-02-20', source: 'phone', tags: ['Supply Chain'], createdAt: '2025-12-01T10:00:00Z', updatedAt: '2026-02-20T10:00:00Z' },
  { _id: '52', title: 'IoT Platform', value: 65000, stage: 'negotiation', probability: 55, companyId: '19', companyName: 'AutoTech Motors', contactId: '16', contactName: 'Ryan Lewis', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, expectedCloseDate: '2026-04-15', actualCloseDate: null, source: 'website', tags: ['IoT'], createdAt: '2026-01-20T10:00:00Z', updatedAt: '2026-03-01T11:00:00Z' },
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const dealsApi = {
  // Get all deals with optional filters
  getDeals: async (filters = {}) => {
    await delay(500);
    let deals = [...mockDeals];
    
    if (filters.stage) {
      deals = deals.filter(d => d.stage === filters.stage);
    }
    if (filters.companyId) {
      deals = deals.filter(d => d.companyId === filters.companyId);
    }
    if (filters.assignedTo) {
      deals = deals.filter(d => d.assignedTo._id === filters.assignedTo);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      deals = deals.filter(d => 
        d.title.toLowerCase().includes(search) ||
        d.companyName.toLowerCase().includes(search) ||
        d.contactName.toLowerCase().includes(search)
      );
    }
    
    return { data: { data: deals } };
  },

  // Get single deal
  getDeal: async (id) => {
    await delay(300);
    const deal = mockDeals.find(d => d._id === id);
    if (!deal) throw new Error('Deal not found');
    return { data: { data: deal } };
  },

  // Create deal
  createDeal: async (data) => {
    await delay(500);
    const newDeal = {
      _id: String(mockDeals.length + 1),
      ...data,
      assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockDeals.push(newDeal);
    return { data: { data: newDeal } };
  },

  // Update deal
  updateDeal: async (id, data) => {
    await delay(500);
    const index = mockDeals.findIndex(d => d._id === id);
    if (index === -1) throw new Error('Deal not found');
    mockDeals[index] = { ...mockDeals[index], ...data, updatedAt: new Date().toISOString() };
    return { data: { data: mockDeals[index] } };
  },

  // Delete deal
  deleteDeal: async (id) => {
    await delay(300);
    const index = mockDeals.findIndex(d => d._id === id);
    if (index === -1) throw new Error('Deal not found');
    mockDeals.splice(index, 1);
    return { data: { success: true } };
  },

  // Get deal stats
  getDealStats: async () => {
    await delay(300);
    const stats = {
      total: mockDeals.length,
      totalValue: mockDeals.reduce((sum, d) => sum + (d.value || 0), 0),
      weightedValue: mockDeals.reduce((sum, d) => sum + ((d.value || 0) * (d.probability || 0) / 100), 0),
      won: mockDeals.filter(d => d.stage === 'closed_won').length,
      wonValue: mockDeals.filter(d => d.stage === 'closed_won').reduce((sum, d) => sum + (d.value || 0), 0),
      lost: mockDeals.filter(d => d.stage === 'closed_lost').length,
      active: mockDeals.filter(d => !['closed_won', 'closed_lost'].includes(d.stage)).length,
      byStage: {
        lead: mockDeals.filter(d => d.stage === 'lead').length,
        qualified: mockDeals.filter(d => d.stage === 'qualified').length,
        proposal: mockDeals.filter(d => d.stage === 'proposal').length,
        negotiation: mockDeals.filter(d => d.stage === 'negotiation').length,
        closed_won: mockDeals.filter(d => d.stage === 'closed_won').length,
        closed_lost: mockDeals.filter(d => d.stage === 'closed_lost').length,
      },
    };
    return { data: { data: stats } };
  },

  // Move deal to next stage
  moveDealStage: async (id, newStage) => {
    await delay(300);
    const index = mockDeals.findIndex(d => d._id === id);
    if (index === -1) throw new Error('Deal not found');
    
    const stageProbabilities = {
      lead: 10,
      qualified: 25,
      proposal: 50,
      negotiation: 75,
      closed_won: 100,
      closed_lost: 0,
    };
    
    mockDeals[index] = { 
      ...mockDeals[index], 
      stage: newStage, 
      probability: stageProbabilities[newStage] || mockDeals[index].probability,
      updatedAt: new Date().toISOString(),
      actualCloseDate: ['closed_won', 'closed_lost'].includes(newStage) ? new Date().toISOString() : mockDeals[index].actualCloseDate,
    };
    return { data: { data: mockDeals[index] } };
  },
};

export default dealsApi;
