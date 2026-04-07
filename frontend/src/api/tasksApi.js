// Mock data for tasks (frontend-only implementation) - 58 tasks
const mockTasks = [
  // Due Today (March 2, 2026) - 8 tasks
  { _id: '1', title: 'Follow up with TechCorp proposal', description: 'Send updated pricing and timeline', type: 'call', priority: 'high', status: 'pending', dueDate: '2026-03-02T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '1', name: 'Enterprise Software License' }, tags: ['Follow-up', 'TechCorp'], createdAt: '2026-03-01T08:00:00Z', completedAt: null },
  { _id: '2', title: 'Prepare demo for Innovate Co', description: 'Cloud migration demo presentation', type: 'demo', priority: 'high', status: 'in_progress', dueDate: '2026-03-02T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '7', name: 'DevOps Consulting' }, tags: ['Demo', 'Innovate'], createdAt: '2026-02-28T09:00:00Z', completedAt: null },
  { _id: '3', title: 'Send contract to GlobalTech', description: 'Q2 consulting services agreement', type: 'email', priority: 'medium', status: 'pending', dueDate: '2026-03-02T16:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '11', name: 'Consulting Services Q2' }, tags: ['Contract'], createdAt: '2026-03-01T10:00:00Z', completedAt: null },
  { _id: '4', title: 'Review StartupIO requirements', description: 'Technical evaluation for growth plan', type: 'follow_up', priority: 'medium', status: 'pending', dueDate: '2026-03-02T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '15', name: 'Growth Plan' }, tags: ['Review'], createdAt: '2026-03-01T14:00:00Z', completedAt: null },
  { _id: '5', title: 'Call Enterprise Solutions', description: 'Discuss operations platform timeline', type: 'call', priority: 'high', status: 'in_progress', dueDate: '2026-03-02T09:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '18', name: 'Operations Platform' }, tags: ['Call', 'Enterprise'], createdAt: '2026-02-28T11:00:00Z', completedAt: null },
  { _id: '6', title: 'Email proposal to Sarah Johnson', description: 'Send cloud migration proposal', type: 'email', priority: 'high', status: 'pending', dueDate: '2026-03-02T15:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '1', name: 'Sarah Johnson' }, tags: ['Proposal'], createdAt: '2026-03-01T09:00:00Z', completedAt: null },
  { _id: '7', title: 'Team standup meeting', description: 'Daily team sync on pipeline status', type: 'meeting', priority: 'medium', status: 'pending', dueDate: '2026-03-02T09:30:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: null, tags: ['Internal'], createdAt: '2026-03-01T08:00:00Z', completedAt: null },
  { _id: '8', title: 'Update CRM records', description: 'Clean up and update contact information', type: 'follow_up', priority: 'low', status: 'pending', dueDate: '2026-03-02T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: null, tags: ['Admin'], createdAt: '2026-03-01T10:00:00Z', completedAt: null },
  
  // Overdue Tasks - 7 tasks
  { _id: '9', title: 'Follow up with David Wilson', description: 'LinkedIn connection and intro', type: 'follow_up', priority: 'low', status: 'pending', dueDate: '2026-02-28T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '4', name: 'David Wilson' }, tags: ['Social'], createdAt: '2026-02-25T08:00:00Z', completedAt: null },
  { _id: '10', title: 'Schedule Innovate Co demo', description: 'Coordinate with product team', type: 'call', priority: 'high', status: 'pending', dueDate: '2026-02-27T12:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'company', id: '2', name: 'Innovate Co' }, tags: ['Scheduling'], createdAt: '2026-02-24T11:00:00Z', completedAt: null },
  { _id: '11', title: 'Review TechCorp expansion plan', description: 'Identify new departments to target', type: 'follow_up', priority: 'medium', status: 'in_progress', dueDate: '2026-02-26T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'company', id: '1', name: 'TechCorp Inc.' }, tags: ['Research'], createdAt: '2026-02-23T10:00:00Z', completedAt: null },
  { _id: '12', title: 'Call Amanda White', description: 'HR expansion project scope discussion', type: 'call', priority: 'medium', status: 'pending', dueDate: '2026-02-25T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '9', name: 'Amanda White' }, tags: ['Review'], createdAt: '2026-02-22T09:00:00Z', completedAt: null },
  { _id: '13', title: 'Prepare SecureNet contract', description: 'SaaS platform agreement draft', type: 'follow_up', priority: 'high', status: 'pending', dueDate: '2026-02-24T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '28', name: 'SaaS Platform' }, tags: ['Contract'], createdAt: '2026-02-21T08:00:00Z', completedAt: null },
  { _id: '14', title: 'MediaStream CDN performance review', description: 'CDN performance discussion', type: 'call', priority: 'low', status: 'pending', dueDate: '2026-02-23T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '46', name: 'Content Delivery' }, tags: ['Technical'], createdAt: '2026-02-20T09:00:00Z', completedAt: null },
  { _id: '15', title: 'Update sales forecast Q1', description: 'Pipeline review and forecast update', type: 'follow_up', priority: 'high', status: 'in_progress', dueDate: '2026-02-22T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: null, tags: ['Forecast'], createdAt: '2026-02-19T09:00:00Z', completedAt: null },
  
  // Tomorrow's tasks (March 3) - 3 tasks
  { _id: '16', title: 'Meeting with FastGrowth team', description: 'Analytics package presentation', type: 'meeting', priority: 'medium', status: 'pending', dueDate: '2026-03-03T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '22', name: 'Analytics Package' }, tags: ['Meeting'], createdAt: '2026-03-01T09:00:00Z', completedAt: null },
  { _id: '17', title: 'Update NextLevel proposal', description: 'Security package pricing revision', type: 'follow_up', priority: 'medium', status: 'pending', dueDate: '2026-03-03T15:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '27', name: 'Security Package' }, tags: ['Proposal'], createdAt: '2026-03-02T08:00:00Z', completedAt: null },
  { _id: '18', title: 'Email SecureNet contract', description: 'Compliance package terms', type: 'email', priority: 'high', status: 'pending', dueDate: '2026-03-03T13:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '33', name: 'Compliance Package' }, tags: ['Contract'], createdAt: '2026-03-02T10:00:00Z', completedAt: null },
  
  // This week's tasks (March 4-8) - 4 tasks
  { _id: '19', title: 'HealthFirst demo preparation', description: 'Patient management system demo', type: 'demo', priority: 'high', status: 'pending', dueDate: '2026-03-04T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '35', name: 'Patient Management' }, tags: ['Demo', 'Healthcare'], createdAt: '2026-03-01T11:00:00Z', completedAt: null },
  { _id: '20', title: 'FinanceHub proposal review', description: 'Risk management solution review', type: 'follow_up', priority: 'medium', status: 'pending', dueDate: '2026-03-05T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '37', name: 'Risk Management' }, tags: ['Review'], createdAt: '2026-03-03T09:00:00Z', completedAt: null },
  { _id: '21', title: 'RetailMax customer analytics demo', description: 'Present analytics dashboard', type: 'demo', priority: 'medium', status: 'pending', dueDate: '2026-03-06T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '41', name: 'Customer Analytics' }, tags: ['Demo', 'Retail'], createdAt: '2026-03-04T08:00:00Z', completedAt: null },
  { _id: '22', title: 'AutoTech IoT presentation', description: 'IoT platform technical presentation', type: 'demo', priority: 'high', status: 'pending', dueDate: '2026-03-06T15:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '52', name: 'IoT Platform' }, tags: ['Demo', 'Automotive'], createdAt: '2026-03-05T09:00:00Z', completedAt: null },
  
  // Contact tasks
  { _id: '23', title: 'Call Sarah Johnson', description: 'Follow up on cloud migration questions', type: 'call', priority: 'high', status: 'pending', dueDate: '2026-03-04T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '1', name: 'Sarah Johnson' }, tags: ['Follow-up'], createdAt: '2026-03-02T08:00:00Z', completedAt: null },
  { _id: '24', title: 'Email Michael Chen', description: 'Send AI platform documentation', type: 'email', priority: 'medium', status: 'completed', dueDate: '2026-03-01T16:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '2', name: 'Michael Chen' }, tags: ['Documentation'], createdAt: '2026-02-28T10:00:00Z', completedAt: '2026-03-01T14:00:00Z' },
  { _id: '25', title: 'Meeting with Emily Davis', description: 'Q2 renewal discussion', type: 'meeting', priority: 'high', status: 'pending', dueDate: '2026-03-05T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '3', name: 'Emily Davis' }, tags: ['Renewal'], createdAt: '2026-03-03T09:00:00Z', completedAt: null },
  { _id: '26', title: 'LinkedIn message to David Wilson', description: 'Connect and introduce services', type: 'follow_up', priority: 'low', status: 'pending', dueDate: '2026-03-05T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '4', name: 'David Wilson' }, tags: ['Social'], createdAt: '2026-03-03T08:00:00Z', completedAt: null },
  
  // Company tasks
  { _id: '27', title: 'Research TechCorp expansion', description: 'Identify new departments to target', type: 'follow_up', priority: 'medium', status: 'in_progress', dueDate: '2026-03-07T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'company', id: '1', name: 'TechCorp Inc.' }, tags: ['Research'], createdAt: '2026-03-04T10:00:00Z', completedAt: null },
  { _id: '28', title: 'Schedule Innovate Co demo', description: 'Coordinate with product team', type: 'call', priority: 'high', status: 'pending', dueDate: '2026-03-04T12:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'company', id: '2', name: 'Innovate Co' }, tags: ['Scheduling'], createdAt: '2026-03-02T11:00:00Z', completedAt: null },
  { _id: '29', title: 'Prepare GlobalTech quarterly review', description: 'Account health and expansion opportunities', type: 'meeting', priority: 'high', status: 'pending', dueDate: '2026-03-08T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'company', id: '3', name: 'GlobalTech Solutions' }, tags: ['QBR'], createdAt: '2026-03-05T09:00:00Z', completedAt: null },
  { _id: '30', title: 'Email Enterprise Solutions stakeholders', description: 'Project status update', type: 'email', priority: 'medium', status: 'completed', dueDate: '2026-03-01T15:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'company', id: '5', name: 'Enterprise Solutions' }, tags: ['Update'], createdAt: '2026-02-28T14:00:00Z', completedAt: '2026-03-01T13:00:00Z' },
  
  // More tasks for variety
  { _id: '31', title: 'Update CRM data', description: 'Clean up duplicate contacts', type: 'follow_up', priority: 'low', status: 'pending', dueDate: '2026-03-08T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: null, tags: ['Admin'], createdAt: '2026-03-05T08:00:00Z', completedAt: null },
  { _id: '32', title: 'Team sync meeting', description: 'Weekly pipeline review', type: 'meeting', priority: 'medium', status: 'pending', dueDate: '2026-03-04T09:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: null, tags: ['Internal'], createdAt: '2026-03-02T08:00:00Z', completedAt: null },
  { _id: '33', title: 'Call Robert Taylor', description: 'Demo scheduling confirmation', type: 'call', priority: 'medium', status: 'completed', dueDate: '2026-02-28T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '6', name: 'Robert Taylor' }, tags: ['Scheduling'], createdAt: '2026-02-25T10:00:00Z', completedAt: '2026-02-28T13:00:00Z' },
  { _id: '34', title: 'Send proposal to Jennifer Martinez', description: 'Executive dashboard proposal', type: 'email', priority: 'high', status: 'in_progress', dueDate: '2026-03-03T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '5', name: 'Jennifer Martinez' }, tags: ['Proposal'], createdAt: '2026-03-01T11:00:00Z', completedAt: null },
  { _id: '35', title: 'Review Amanda White requirements', description: 'HR expansion project scope', type: 'follow_up', priority: 'medium', status: 'pending', dueDate: '2026-03-05T16:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '9', name: 'Amanda White' }, tags: ['Review'], createdAt: '2026-03-03T09:00:00Z', completedAt: null },
  { _id: '36', title: 'Demo for Jessica Garcia', description: 'CFO dashboard presentation', type: 'demo', priority: 'high', status: 'pending', dueDate: '2026-03-07T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '11', name: 'Jessica Garcia' }, tags: ['Demo', 'CFO'], createdAt: '2026-03-04T10:00:00Z', completedAt: null },
  { _id: '37', title: 'Follow up with Ashley Thompson', description: 'Operations platform feedback', type: 'call', priority: 'medium', status: 'pending', dueDate: '2026-03-05T15:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '13', name: 'Ashley Thompson' }, tags: ['Follow-up'], createdAt: '2026-03-03T11:00:00Z', completedAt: null },
  { _id: '38', title: 'Email Daniel Moore', description: 'Marketing automation pricing', type: 'email', priority: 'medium', status: 'completed', dueDate: '2026-03-01T12:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '14', name: 'Daniel Moore' }, tags: ['Pricing'], createdAt: '2026-02-28T09:00:00Z', completedAt: '2026-03-01T10:00:00Z' },
  { _id: '39', title: 'Call Ryan Lewis', description: 'DevOps tools technical discussion', type: 'call', priority: 'high', status: 'pending', dueDate: '2026-03-06T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '16', name: 'Ryan Lewis' }, tags: ['Technical'], createdAt: '2026-03-04T09:00:00Z', completedAt: null },
  { _id: '40', title: 'Meeting with Rebecca Green', description: 'Sales director strategy session', type: 'meeting', priority: 'high', status: 'pending', dueDate: '2026-03-08T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '25', name: 'Rebecca Green' }, tags: ['Strategy'], createdAt: '2026-03-05T10:00:00Z', completedAt: null },
  
  // More deal-related tasks
  { _id: '41', title: 'Prepare CloudNine contract', description: 'SaaS platform agreement', type: 'follow_up', priority: 'medium', status: 'pending', dueDate: '2026-03-08T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '28', name: 'SaaS Platform' }, tags: ['Contract'], createdAt: '2026-03-05T08:00:00Z', completedAt: null },
  { _id: '42', title: 'DataFlow Analytics demo', description: 'AI analytics platform walkthrough', type: 'demo', priority: 'medium', status: 'pending', dueDate: '2026-03-09T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '30', name: 'AI Analytics' }, tags: ['Demo'], createdAt: '2026-03-06T09:00:00Z', completedAt: null },
  { _id: '43', title: 'SecureNet penetration testing review', description: 'Review test results with team', type: 'follow_up', priority: 'high', status: 'in_progress', dueDate: '2026-03-04T16:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '32', name: 'Penetration Testing' }, tags: ['Review'], createdAt: '2026-03-02T10:00:00Z', completedAt: null },
  { _id: '44', title: 'HealthFirst integration call', description: 'Technical integration discussion', type: 'call', priority: 'medium', status: 'pending', dueDate: '2026-03-07T13:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '34', name: 'Healthcare Platform' }, tags: ['Integration'], createdAt: '2026-03-05T11:00:00Z', completedAt: null },
  { _id: '45', title: 'FinanceHub trading platform demo', description: 'Live trading demo session', type: 'demo', priority: 'high', status: 'pending', dueDate: '2026-03-08T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '36', name: 'Trading Platform' }, tags: ['Demo'], createdAt: '2026-03-06T09:00:00Z', completedAt: null },
  { _id: '46', title: 'RetailMax POS integration scope', description: 'Define integration requirements', type: 'meeting', priority: 'medium', status: 'pending', dueDate: '2026-03-10T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '40', name: 'POS Integration' }, tags: ['Scoping'], createdAt: '2026-03-07T10:00:00Z', completedAt: null },
  { _id: '47', title: 'EduTech proposal follow-up', description: 'Learning platform pricing discussion', type: 'call', priority: 'medium', status: 'pending', dueDate: '2026-03-08T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '42', name: 'Learning Platform' }, tags: ['Follow-up'], createdAt: '2026-03-06T09:00:00Z', completedAt: null },
  { _id: '48', title: 'LogisticsPlus fleet demo', description: 'Fleet management system demo', type: 'demo', priority: 'medium', status: 'pending', dueDate: '2026-03-09T15:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '44', name: 'Fleet Management' }, tags: ['Demo'], createdAt: '2026-03-07T11:00:00Z', completedAt: null },
  { _id: '49', title: 'MediaStream content delivery call', description: 'CDN performance discussion', type: 'call', priority: 'low', status: 'pending', dueDate: '2026-03-10T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '46', name: 'Content Delivery' }, tags: ['Technical'], createdAt: '2026-03-08T09:00:00Z', completedAt: null },
  { _id: '50', title: 'GreenEnergy proposal review', description: 'Energy management solution review', type: 'follow_up', priority: 'high', status: 'in_progress', dueDate: '2026-03-05T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '47', name: 'Energy Management' }, tags: ['Review'], createdAt: '2026-03-03T10:00:00Z', completedAt: null },
  
  // Additional tasks
  { _id: '51', title: 'TravelBooking integration meeting', description: 'API integration planning', type: 'meeting', priority: 'medium', status: 'pending', dueDate: '2026-03-11T11:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '48', name: 'Travel Booking' }, tags: ['Integration'], createdAt: '2026-03-08T10:00:00Z', completedAt: null },
  { _id: '52', title: 'GamingStudio X follow-up', description: 'Mobile game platform discussion', type: 'call', priority: 'low', status: 'pending', dueDate: '2026-03-12T14:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '49', name: 'Mobile Game Platform' }, tags: ['Follow-up'], createdAt: '2026-03-09T09:00:00Z', completedAt: null },
  { _id: '53', title: 'AutoTech manufacturing demo prep', description: 'Prepare manufacturing suite demo', type: 'demo', priority: 'high', status: 'pending', dueDate: '2026-03-08T09:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '50', name: 'Manufacturing Suite' }, tags: ['Demo'], createdAt: '2026-03-05T08:00:00Z', completedAt: null },
  { _id: '54', title: 'PropTech demo scheduling', description: 'Schedule property platform demo', type: 'call', priority: 'medium', status: 'pending', dueDate: '2026-03-09T10:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '51', name: 'Property Platform' }, tags: ['Scheduling'], createdAt: '2026-03-07T09:00:00Z', completedAt: null },
  { _id: '55', title: 'FoodDelivery contract review', description: 'Review partnership agreement', type: 'follow_up', priority: 'medium', status: 'completed', dueDate: '2026-03-02T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'deal', id: '52', name: 'Food Delivery' }, tags: ['Contract'], createdAt: '2026-02-28T10:00:00Z', completedAt: '2026-03-02T15:00:00Z' },
  { _id: '56', title: 'Update sales forecast', description: 'Q1 pipeline review and forecast', type: 'follow_up', priority: 'high', status: 'in_progress', dueDate: '2026-03-04T17:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: null, tags: ['Forecast'], createdAt: '2026-03-02T09:00:00Z', completedAt: null },
  { _id: '57', title: 'Prepare board presentation', description: 'Monthly sales performance deck', type: 'meeting', priority: 'high', status: 'pending', dueDate: '2026-03-05T09:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: null, tags: ['Board'], createdAt: '2026-03-03T10:00:00Z', completedAt: null },
  { _id: '58', title: 'Email Victoria Campbell', description: 'VP Engineering technical specs', type: 'email', priority: 'medium', status: 'pending', dueDate: '2026-03-06T16:00:00Z', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, relatedTo: { type: 'contact', id: '35', name: 'Victoria Campbell' }, tags: ['Technical'], createdAt: '2026-03-04T11:00:00Z', completedAt: null },
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const tasksApi = {
  // Get all tasks with optional filters
  getTasks: async (filters = {}) => {
    await delay(500);
    let tasks = [...mockTasks];
    
    if (filters.status) {
      tasks = tasks.filter(t => t.status === filters.status);
    }
    if (filters.priority) {
      tasks = tasks.filter(t => t.priority === filters.priority);
    }
    if (filters.type) {
      tasks = tasks.filter(t => t.type === filters.type);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      tasks = tasks.filter(t => 
        t.title.toLowerCase().includes(search) ||
        t.description.toLowerCase().includes(search)
      );
    }
    
    return { data: { data: tasks } };
  },

  // Get single task
  getTask: async (id) => {
    await delay(300);
    const task = mockTasks.find(t => t._id === id);
    if (!task) throw new Error('Task not found');
    return { data: { data: task } };
  },

  // Create task
  createTask: async (data) => {
    await delay(500);
    const newTask = {
      _id: String(mockTasks.length + 1),
      ...data,
      assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' },
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    mockTasks.push(newTask);
    return { data: { data: newTask } };
  },

  // Update task
  updateTask: async (id, data) => {
    await delay(500);
    const index = mockTasks.findIndex(t => t._id === id);
    if (index === -1) throw new Error('Task not found');
    mockTasks[index] = { ...mockTasks[index], ...data };
    return { data: { data: mockTasks[index] } };
  },

  // Delete task
  deleteTask: async (id) => {
    await delay(300);
    const index = mockTasks.findIndex(t => t._id === id);
    if (index === -1) throw new Error('Task not found');
    mockTasks.splice(index, 1);
    return { data: { success: true } };
  },

  // Complete task
  completeTask: async (id) => {
    await delay(300);
    const index = mockTasks.findIndex(t => t._id === id);
    if (index === -1) throw new Error('Task not found');
    mockTasks[index] = { 
      ...mockTasks[index], 
      status: 'completed',
      completedAt: new Date().toISOString(),
    };
    return { data: { data: mockTasks[index] } };
  },

  // Get task stats
  getTaskStats: async () => {
    await delay(300);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const stats = {
      total: mockTasks.length,
      pending: mockTasks.filter(t => t.status === 'pending').length,
      inProgress: mockTasks.filter(t => t.status === 'in_progress').length,
      completed: mockTasks.filter(t => t.status === 'completed').length,
      overdue: mockTasks.filter(t => 
        t.status !== 'completed' && 
        t.dueDate && 
        new Date(t.dueDate) < today
      ).length,
      dueToday: mockTasks.filter(t => {
        if (!t.dueDate || t.status === 'completed') return false;
        const due = new Date(t.dueDate);
        due.setHours(0, 0, 0, 0);
        return due.getTime() === today.getTime();
      }).length,
      highPriority: mockTasks.filter(t => t.priority === 'high' && t.status !== 'completed').length,
    };
    return { data: { data: stats } };
  },
};

export default tasksApi;
