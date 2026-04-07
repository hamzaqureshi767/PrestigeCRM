// Mock data for analytics (frontend-only implementation) - Enhanced with comprehensive data
const mockAnalytics = {
  // Revenue data - extended to 24 months
  revenue: {
    monthly: [
      { month: 'Mar 2024', revenue: 85000, target: 90000 },
      { month: 'Apr 2024', revenue: 92000, target: 95000 },
      { month: 'May 2024', revenue: 98000, target: 100000 },
      { month: 'Jun 2024', revenue: 105000, target: 105000 },
      { month: 'Jul 2024', revenue: 112000, target: 110000 },
      { month: 'Aug 2024', revenue: 118000, target: 115000 },
      { month: 'Sep 2024', revenue: 125000, target: 120000 },
      { month: 'Oct 2024', revenue: 132000, target: 125000 },
      { month: 'Nov 2024', revenue: 138000, target: 130000 },
      { month: 'Dec 2024', revenue: 145000, target: 135000 },
      { month: 'Jan 2025', revenue: 110000, target: 115000 },
      { month: 'Feb 2025', revenue: 118000, target: 118000 },
      { month: 'Mar 2025', revenue: 125000, target: 120000 },
      { month: 'Apr 2025', revenue: 142000, target: 130000 },
      { month: 'May 2025', revenue: 138000, target: 135000 },
      { month: 'Jun 2025', revenue: 165000, target: 150000 },
      { month: 'Jul 2025', revenue: 158000, target: 155000 },
      { month: 'Aug 2025', revenue: 172000, target: 160000 },
      { month: 'Sep 2025', revenue: 185000, target: 170000 },
      { month: 'Oct 2025', revenue: 195000, target: 180000 },
      { month: 'Nov 2025', revenue: 210000, target: 190000 },
      { month: 'Dec 2025', revenue: 225000, target: 200000 },
      { month: 'Jan 2026', revenue: 198000, target: 195000 },
      { month: 'Feb 2026', revenue: 235000, target: 210000 },
    ],
    quarterly: [
      { quarter: 'Q2 2024', revenue: 298000, target: 295000 },
      { quarter: 'Q3 2024', revenue: 355000, target: 345000 },
      { quarter: 'Q4 2024', revenue: 415000, target: 390000 },
      { quarter: 'Q1 2025', revenue: 353000, target: 353000 },
      { quarter: 'Q2 2025', revenue: 405000, target: 400000 },
      { quarter: 'Q3 2025', revenue: 515000, target: 485000 },
      { quarter: 'Q4 2025', revenue: 630000, target: 570000 },
      { quarter: 'Q1 2026', revenue: 433000, target: 405000 },
    ],
    yearly: [
      { year: '2022', revenue: 850000, target: 900000 },
      { year: '2023', revenue: 1120000, target: 1100000 },
      { year: '2024', revenue: 1450000, target: 1400000 },
      { year: '2025', revenue: 2103000, target: 1950000 },
      { year: '2026 YTD', revenue: 433000, target: 405000 },
    ],
    byProduct: [
      { product: 'Enterprise License', revenue: 1250000, growth: 22 },
      { product: 'Professional Services', revenue: 680000, growth: 15 },
      { product: 'Support & Maintenance', revenue: 420000, growth: 8 },
      { product: 'Training & Consulting', revenue: 285000, growth: 35 },
      { product: 'Add-ons & Integrations', revenue: 198000, growth: 45 },
    ],
    byRegion: [
      { region: 'North America', revenue: 1250000, growth: 18 },
      { region: 'Europe', revenue: 680000, growth: 12 },
      { region: 'Asia Pacific', revenue: 420000, growth: 28 },
      { region: 'Latin America', revenue: 198000, growth: 35 },
      { region: 'Middle East', revenue: 125000, growth: 42 },
    ],
  },

  // Deals pipeline data - expanded
  pipeline: {
    stages: [
      { stage: 'Lead', count: 23, value: 1250000, avgDays: 5 },
      { stage: 'Qualified', count: 18, value: 2100000, avgDays: 12 },
      { stage: 'Proposal', count: 14, value: 2850000, avgDays: 18 },
      { stage: 'Negotiation', count: 9, value: 1950000, avgDays: 25 },
      { stage: 'Closed Won', count: 52, value: 4250000, avgDays: 0 },
      { stage: 'Closed Lost', count: 18, value: 1650000, avgDays: 0 },
    ],
    conversionRates: {
      leadToQualified: 78,
      qualifiedToProposal: 78,
      proposalToNegotiation: 64,
      negotiationToWon: 67,
      overall: 26,
    },
    velocity: {
      avgDealCycle: 42, // days
      avgDealValue: 81730,
      winRate: 74,
    },
    historical: [
      { month: 'Mar 2025', lead: 28, qualified: 22, proposal: 16, negotiation: 10, won: 8, lost: 3 },
      { month: 'Apr 2025', lead: 32, qualified: 25, proposal: 19, negotiation: 12, won: 10, lost: 4 },
      { month: 'May 2025', lead: 30, qualified: 24, proposal: 18, negotiation: 11, won: 9, lost: 3 },
      { month: 'Jun 2025', lead: 35, qualified: 28, proposal: 22, negotiation: 14, won: 12, lost: 5 },
      { month: 'Jul 2025', lead: 33, qualified: 26, proposal: 20, negotiation: 13, won: 11, lost: 4 },
      { month: 'Aug 2025', lead: 38, qualified: 30, proposal: 24, negotiation: 15, won: 13, lost: 5 },
      { month: 'Sep 2025', lead: 42, qualified: 33, proposal: 26, negotiation: 17, won: 15, lost: 5 },
      { month: 'Oct 2025', lead: 40, qualified: 32, proposal: 25, negotiation: 16, won: 14, lost: 5 },
      { month: 'Nov 2025', lead: 44, qualified: 35, proposal: 27, negotiation: 18, won: 16, lost: 5 },
      { month: 'Dec 2025', lead: 48, qualified: 38, proposal: 30, negotiation: 20, won: 18, lost: 5 },
      { month: 'Jan 2026', lead: 36, qualified: 29, proposal: 22, negotiation: 14, won: 12, lost: 5 },
      { month: 'Feb 2026', lead: 50, qualified: 40, proposal: 32, negotiation: 21, won: 19, lost: 5 },
    ],
  },

  // Deals performance - expanded
  deals: {
    byMonth: [
      { month: 'Mar 2025', created: 12, won: 8, lost: 3 },
      { month: 'Apr 2025', created: 15, won: 10, lost: 4 },
      { month: 'May 2025', created: 14, won: 9, lost: 3 },
      { month: 'Jun 2025', created: 18, won: 12, lost: 5 },
      { month: 'Jul 2025', created: 16, won: 11, lost: 4 },
      { month: 'Aug 2025', created: 19, won: 13, lost: 5 },
      { month: 'Sep 2025', created: 21, won: 15, lost: 5 },
      { month: 'Oct 2025', created: 20, won: 14, lost: 5 },
      { month: 'Nov 2025', created: 22, won: 16, lost: 5 },
      { month: 'Dec 2025', created: 24, won: 18, lost: 5 },
      { month: 'Jan 2026', created: 18, won: 12, lost: 5 },
      { month: 'Feb 2026', created: 25, won: 19, lost: 5 },
    ],
    bySource: [
      { source: 'Inbound', count: 45, value: 2850000, conversionRate: 18 },
      { source: 'Outbound', count: 38, value: 2100000, conversionRate: 12 },
      { source: 'Referral', count: 28, value: 1950000, conversionRate: 32 },
      { source: 'Partner', count: 22, value: 1650000, conversionRate: 28 },
      { source: 'Event', count: 15, value: 980000, conversionRate: 22 },
      { source: 'Website', count: 35, value: 1850000, conversionRate: 15 },
      { source: 'Social Media', count: 18, value: 920000, conversionRate: 8 },
      { source: 'Email Campaign', count: 42, value: 2450000, conversionRate: 14 },
    ],
    byIndustry: [
      { industry: 'Technology', count: 32, value: 2850000, avgDealSize: 89063 },
      { industry: 'Healthcare', count: 18, value: 1950000, avgDealSize: 108333 },
      { industry: 'Finance', count: 24, value: 2250000, avgDealSize: 93750 },
      { industry: 'Manufacturing', count: 16, value: 1450000, avgDealSize: 90625 },
      { industry: 'Retail', count: 14, value: 1250000, avgDealSize: 89286 },
      { industry: 'Education', count: 12, value: 980000, avgDealSize: 81667 },
      { industry: 'Energy', count: 10, value: 875000, avgDealSize: 87500 },
      { industry: 'Transportation', count: 8, value: 720000, avgDealSize: 90000 },
      { industry: 'Media', count: 7, value: 650000, avgDealSize: 92857 },
      { industry: 'Other', count: 25, value: 1680000, avgDealSize: 67200 },
    ],
    bySize: [
      { size: 'Enterprise ($100K+)', count: 18, value: 2850000, winRate: 68 },
      { size: 'Large ($50K-$100K)', count: 24, value: 1680000, winRate: 72 },
      { size: 'Medium ($25K-$50K)', count: 35, value: 1225000, winRate: 76 },
      { size: 'Small ($10K-$25K)', count: 42, value: 735000, winRate: 78 },
      { size: 'Startup (<$10K)', count: 28, value: 196000, winRate: 82 },
    ],
    topDeals: [
      { company: 'TechCorp Inc.', deal: 'Enterprise Software License', value: 285000, stage: 'Closed Won', closeDate: '2026-02-15' },
      { company: 'GlobalTech Solutions', deal: 'Global Implementation', value: 250000, stage: 'Closed Won', closeDate: '2026-01-28' },
      { company: 'Innovate Co', deal: 'Cloud Migration Project', value: 225000, stage: 'Negotiation', closeDate: '2026-03-15' },
      { company: 'HealthFirst Medical', deal: 'Healthcare Platform', value: 210000, stage: 'Proposal', closeDate: '2026-03-20' },
      { company: 'FinanceHub Capital', deal: 'Trading Platform License', value: 195000, stage: 'Closed Won', closeDate: '2026-02-10' },
      { company: 'RetailMax Stores', deal: 'Customer Analytics Suite', value: 185000, stage: 'Negotiation', closeDate: '2026-03-25' },
      { company: 'SecureNet Cyber', deal: 'Security Package', value: 175000, stage: 'Closed Won', closeDate: '2026-01-20' },
      { company: 'EduTech Learning', deal: 'Learning Management System', value: 165000, stage: 'Proposal', closeDate: '2026-04-01' },
    ],
  },

  // Team performance - expanded
  team: [
    { member: 'John Doe', role: 'Senior Sales Rep', dealsCreated: 52, dealsWon: 38, revenue: 4250000, activities: 245, winRate: 73, avgDealSize: 111842, quota: 3800000, quotaAttainment: 112 },
    { member: 'Sarah Johnson', role: 'Senior Sales Rep', dealsCreated: 38, dealsWon: 28, revenue: 2850000, activities: 198, winRate: 74, avgDealSize: 101786, quota: 2600000, quotaAttainment: 110 },
    { member: 'Michael Chen', role: 'Sales Rep', dealsCreated: 42, dealsWon: 30, revenue: 3100000, activities: 220, winRate: 71, avgDealSize: 103333, quota: 2800000, quotaAttainment: 111 },
    { member: 'Emily Davis', role: 'Sales Rep', dealsCreated: 35, dealsWon: 26, revenue: 2650000, activities: 185, winRate: 74, avgDealSize: 101923, quota: 2400000, quotaAttainment: 110 },
    { member: 'David Wilson', role: 'Sales Rep', dealsCreated: 28, dealsWon: 20, revenue: 2100000, activities: 165, winRate: 71, avgDealSize: 105000, quota: 2000000, quotaAttainment: 105 },
    { member: 'Jennifer Martinez', role: 'Junior Sales Rep', dealsCreated: 22, dealsWon: 15, revenue: 1450000, activities: 142, winRate: 68, avgDealSize: 96667, quota: 1500000, quotaAttainment: 97 },
    { member: 'Robert Taylor', role: 'Junior Sales Rep', dealsCreated: 18, dealsWon: 12, revenue: 1180000, activities: 128, winRate: 67, avgDealSize: 98333, quota: 1200000, quotaAttainment: 98 },
    { member: 'Amanda White', role: 'Sales Development', dealsCreated: 15, dealsWon: 10, revenue: 850000, activities: 195, winRate: 67, avgDealSize: 85000, quota: 900000, quotaAttainment: 94 },
  ],

  // Activity metrics - expanded
  activities: {
    byType: [
      { type: 'Calls', count: 485, completed: 445, completionRate: 92, avgDuration: 18 },
      { type: 'Emails', count: 1250, completed: 1180, completionRate: 94, avgResponseTime: 4.2 },
      { type: 'Meetings', count: 185, completed: 172, completionRate: 93, avgDuration: 45 },
      { type: 'Demos', count: 95, completed: 88, completionRate: 93, avgDuration: 60 },
      { type: 'Follow-ups', count: 320, completed: 285, completionRate: 89, avgResponseTime: 2.1 },
      { type: 'Proposals', count: 68, completed: 62, completionRate: 91, avgTimeToSend: 2.5 },
      { type: 'Negotiations', count: 42, completed: 38, completionRate: 90, avgDuration: 12 },
    ],
    byDay: [
      { day: 'Mon', count: 145, calls: 45, emails: 65, meetings: 18, demos: 8, followups: 9 },
      { day: 'Tue', count: 168, calls: 52, emails: 72, meetings: 22, demos: 10, followups: 12 },
      { day: 'Wed', count: 175, calls: 55, emails: 75, meetings: 24, demos: 11, followups: 10 },
      { day: 'Thu', count: 162, calls: 48, emails: 70, meetings: 20, demos: 9, followups: 15 },
      { day: 'Fri', count: 138, calls: 42, emails: 58, meetings: 16, demos: 7, followups: 15 },
      { day: 'Sat', count: 25, calls: 8, emails: 12, meetings: 2, demos: 1, followups: 2 },
      { day: 'Sun', count: 12, calls: 3, emails: 6, meetings: 0, demos: 0, followups: 3 },
    ],
    byHour: [
      { hour: '8AM', count: 45 },
      { hour: '9AM', count: 85 },
      { hour: '10AM', count: 125 },
      { hour: '11AM', count: 110 },
      { hour: '12PM', count: 65 },
      { hour: '1PM', count: 55 },
      { hour: '2PM', count: 95 },
      { hour: '3PM', count: 115 },
      { hour: '4PM', count: 105 },
      { hour: '5PM', count: 75 },
      { hour: '6PM', count: 35 },
      { hour: '7PM+', count: 18 },
    ],
    trends: [
      { week: 'Week 1', activities: 485, target: 450 },
      { week: 'Week 2', activities: 520, target: 450 },
      { week: 'Week 3', activities: 495, target: 450 },
      { week: 'Week 4', activities: 545, target: 450 },
      { week: 'Week 5', activities: 510, target: 450 },
      { week: 'Week 6', activities: 535, target: 450 },
      { week: 'Week 7', activities: 580, target: 450 },
      { week: 'Week 8', activities: 565, target: 450 },
    ],
  },

  // Contacts & Companies analytics
  contacts: {
    total: 37,
    newThisMonth: 8,
    bySource: [
      { source: 'Website', count: 12 },
      { source: 'Referral', count: 9 },
      { source: 'Event', count: 6 },
      { source: 'LinkedIn', count: 5 },
      { source: 'Cold Outreach', count: 5 },
    ],
    byStatus: [
      { status: 'Active', count: 28 },
      { status: 'Inactive', count: 5 },
      { status: 'Prospect', count: 4 },
    ],
    engagement: [
      { level: 'High', count: 15, percentage: 41 },
      { level: 'Medium', count: 14, percentage: 38 },
      { level: 'Low', count: 8, percentage: 21 },
    ],
  },

  companies: {
    total: 23,
    newThisMonth: 4,
    byIndustry: [
      { industry: 'Technology', count: 6 },
      { industry: 'Healthcare', count: 4 },
      { industry: 'Finance', count: 3 },
      { industry: 'Manufacturing', count: 3 },
      { industry: 'Retail', count: 2 },
      { industry: 'Other', count: 5 },
    ],
    bySize: [
      { size: 'Enterprise (1000+)', count: 5 },
      { size: 'Large (250-999)', count: 7 },
      { size: 'Mid-Market (50-249)', count: 6 },
      { size: 'Small (10-49)', count: 3 },
      { size: 'Startup (<10)', count: 2 },
    ],
    byStatus: [
      { status: 'Customer', count: 12 },
      { status: 'Prospect', count: 8 },
      { status: 'Partner', count: 3 },
    ],
  },

  // Tasks analytics
  tasks: {
    total: 58,
    completed: 12,
    pending: 38,
    overdue: 7,
    completionRate: 78,
    byType: [
      { type: 'Call', count: 15, completed: 12 },
      { type: 'Email', count: 12, completed: 10 },
      { type: 'Meeting', count: 10, completed: 8 },
      { type: 'Demo', count: 8, completed: 6 },
      { type: 'Follow-up', count: 13, completed: 10 },
    ],
    byPriority: [
      { priority: 'High', count: 22, completed: 16 },
      { priority: 'Medium', count: 26, completed: 20 },
      { priority: 'Low', count: 10, completed: 8 },
    ],
  },

  // Forecasting - expanded
  forecast: {
    currentQuarter: {
      committed: 1250000,
      bestCase: 1850000,
      pipeline: 2850000,
      target: 2100000,
      probability: 89,
      deals: 18,
    },
    nextQuarter: {
      committed: 450000,
      bestCase: 950000,
      pipeline: 1850000,
      target: 2400000,
      probability: 65,
      deals: 12,
    },
    scenarios: {
      optimistic: { revenue: 2450000, probability: 25 },
      realistic: { revenue: 1980000, probability: 60 },
      pessimistic: { revenue: 1650000, probability: 15 },
    },
  },

  // Cohort analysis
  cohorts: {
    acquisition: [
      { cohort: 'Jan 2025', month0: 100, month1: 85, month2: 78, month3: 72, month6: 65 },
      { cohort: 'Nov 2024', month0: 100, month1: 88, month2: 82, month3: 76, month6: 70 },
      { cohort: 'Sep 2024', month0: 100, month1: 82, month2: 75, month3: 70, month6: 62 },
      { cohort: 'Jul 2024', month0: 100, month1: 80, month2: 74, month3: 68, month6: 60 },
      { cohort: 'May 2024', month0: 100, month1: 78, month2: 72, month3: 65, month6: 58 },
    ],
  },

  // Key metrics summary - updated
  summary: {
    totalRevenue: 2103000,
    revenueGrowth: 18.5,
    totalDeals: 52,
    dealsGrowth: 24,
    avgDealSize: 81730,
    dealSizeGrowth: 12,
    winRate: 74,
    winRateChange: 3,
    pipelineValue: 8150000,
    pipelineGrowth: 28,
    avgSalesCycle: 42,
    salesCycleChange: -5,
    activitiesCompleted: 2170,
    activitiesGrowth: 15,
    contactsTotal: 37,
    contactsGrowth: 19,
    companiesTotal: 23,
    companiesGrowth: 15,
    tasksCompleted: 12,
    tasksPending: 38,
    forecastAttainment: 89,
  },
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const analyticsApi = {
  // Get all analytics data
  getAnalytics: async (timeRange = '12m') => {
    await delay(600);
    return { data: { data: mockAnalytics } };
  },

  // Get revenue data only
  getRevenue: async (period = 'monthly') => {
    await delay(400);
    return { data: { data: mockAnalytics.revenue[period] } };
  },

  // Get pipeline data
  getPipeline: async () => {
    await delay(400);
    return { data: { data: mockAnalytics.pipeline } };
  },

  // Get deals analytics
  getDealsAnalytics: async () => {
    await delay(400);
    return { data: { data: mockAnalytics.deals } };
  },

  // Get team performance
  getTeamPerformance: async () => {
    await delay(400);
    return { data: { data: mockAnalytics.team } };
  },

  // Get activity metrics
  getActivities: async () => {
    await delay(400);
    return { data: { data: mockAnalytics.activities } };
  },

  // Get forecast
  getForecast: async () => {
    await delay(400);
    return { data: { data: mockAnalytics.forecast } };
  },

  // Get summary metrics
  getSummary: async () => {
    await delay(300);
    return { data: { data: mockAnalytics.summary } };
  },
};

export default analyticsApi;
