// Mock data for contacts (frontend-only implementation) - 37 contacts
const mockContacts = [
  { _id: '1', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah.johnson@techcorp.com', phone: '+1 (555) 123-4567', mobile: '+1 (555) 987-6543', jobTitle: 'VP of Sales', companyName: 'TechCorp Inc.', companyId: '1', status: 'customer', source: 'referral', tags: ['VIP', 'Enterprise'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-28T10:30:00Z', createdAt: '2026-01-15T08:00:00Z', notes: 'Key decision maker for the enterprise deal.' },
  { _id: '2', firstName: 'Michael', lastName: 'Chen', email: 'michael.chen@innovate.co', phone: '+1 (555) 234-5678', jobTitle: 'CTO', companyName: 'Innovate Co', companyId: '2', status: 'lead', source: 'website', tags: ['Hot Lead'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-03-01T14:00:00Z', createdAt: '2026-02-20T09:00:00Z', notes: 'Interested in cloud migration services.' },
  { _id: '3', firstName: 'Emily', lastName: 'Davis', email: 'emily.davis@globaltech.com', phone: '+1 (555) 345-6789', mobile: '+1 (555) 876-5432', jobTitle: 'Marketing Director', companyName: 'GlobalTech Solutions', companyId: '3', status: 'customer', source: 'event', tags: ['Referral'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-25T11:00:00Z', createdAt: '2025-12-10T10:00:00Z', notes: 'Renewal coming up in Q2.' },
  { _id: '4', firstName: 'David', lastName: 'Wilson', email: 'david.wilson@startup.io', phone: '+1 (555) 456-7890', jobTitle: 'CEO', companyName: 'StartupIO', companyId: '4', status: 'lead', source: 'social_media', tags: ['Startup', 'Small Business'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: null, createdAt: '2026-03-01T16:00:00Z', notes: 'New lead from LinkedIn campaign.' },
  { _id: '5', firstName: 'Jennifer', lastName: 'Martinez', email: 'jennifer.martinez@enterprise.com', phone: '+1 (555) 567-8901', mobile: '+1 (555) 765-4321', jobTitle: 'Procurement Manager', companyName: 'Enterprise Solutions', companyId: '5', status: 'customer', source: 'email', tags: ['Enterprise', 'Long-term'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-20T09:30:00Z', createdAt: '2025-11-05T14:00:00Z', notes: 'Handles all vendor relationships.' },
  { _id: '6', firstName: 'Robert', lastName: 'Taylor', email: 'robert.taylor@fastgrowth.com', phone: '+1 (555) 678-9012', jobTitle: 'Sales Manager', companyName: 'FastGrowth Inc', companyId: '6', status: 'lead', source: 'phone', tags: ['Follow-up'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-15T13:00:00Z', createdAt: '2026-01-25T11:00:00Z', notes: 'Requested demo next week.' },
  { _id: '7', firstName: 'Lisa', lastName: 'Anderson', email: 'lisa.anderson@digitalfirst.co', phone: '+1 (555) 789-0123', mobile: '+1 (555) 654-3210', jobTitle: 'Product Manager', companyName: 'Digital First Co', companyId: '7', status: 'inactive', source: 'website', tags: ['Cold Lead'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2025-12-20T10:00:00Z', createdAt: '2025-10-15T09:00:00Z', notes: 'Not responsive to outreach.' },
  { _id: '8', firstName: 'James', lastName: 'Brown', email: 'james.brown@nextlevel.tech', phone: '+1 (555) 890-1234', jobTitle: 'IT Director', companyName: 'NextLevel Technologies', companyId: '8', status: 'customer', source: 'referral', tags: ['VIP', 'Technical'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-03-02T15:00:00Z', createdAt: '2025-09-20T10:00:00Z', notes: 'Very technical, needs detailed specs.' },
  { _id: '9', firstName: 'Amanda', lastName: 'White', email: 'amanda.white@techcorp.com', phone: '+1 (555) 901-2345', jobTitle: 'HR Director', companyName: 'TechCorp Inc.', companyId: '1', status: 'customer', source: 'referral', tags: ['HR', 'Decision Maker'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-18T11:00:00Z', createdAt: '2025-08-15T10:00:00Z', notes: 'Manages team expansion projects.' },
  { _id: '10', firstName: 'Christopher', lastName: 'Lee', email: 'chris.lee@innovate.co', phone: '+1 (555) 012-3456', jobTitle: 'Product Owner', companyName: 'Innovate Co', companyId: '2', status: 'lead', source: 'website', tags: ['Product', 'Technical'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-28T09:00:00Z', createdAt: '2026-01-10T08:00:00Z', notes: 'Looking for agile tools.' },
  { _id: '11', firstName: 'Jessica', lastName: 'Garcia', email: 'jessica.garcia@globaltech.com', phone: '+1 (555) 111-2222', mobile: '+1 (555) 333-4444', jobTitle: 'CFO', companyName: 'GlobalTech Solutions', companyId: '3', status: 'customer', source: 'event', tags: ['C-Level', 'Finance'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-22T14:30:00Z', createdAt: '2025-07-20T09:00:00Z', notes: 'Budget approval authority.' },
  { _id: '12', firstName: 'Matthew', lastName: 'Rodriguez', email: 'matt.rodriguez@startup.io', phone: '+1 (555) 222-3333', jobTitle: 'Co-founder', companyName: 'StartupIO', companyId: '4', status: 'lead', source: 'social_media', tags: ['Founder', 'Startup'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: null, createdAt: '2026-02-15T10:00:00Z', notes: 'Technical co-founder, very hands-on.' },
  { _id: '13', firstName: 'Ashley', lastName: 'Thompson', email: 'ashley.thompson@enterprise.com', phone: '+1 (555) 333-4444', jobTitle: 'Operations Manager', companyName: 'Enterprise Solutions', companyId: '5', status: 'customer', source: 'email', tags: ['Operations'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-19T16:00:00Z', createdAt: '2025-06-10T11:00:00Z', notes: 'Coordinates implementation.' },
  { _id: '14', firstName: 'Daniel', lastName: 'Moore', email: 'dan.moore@fastgrowth.com', phone: '+1 (555) 444-5555', mobile: '+1 (555) 666-7777', jobTitle: 'Marketing Lead', companyName: 'FastGrowth Inc', companyId: '6', status: 'lead', source: 'phone', tags: ['Marketing'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-10T13:30:00Z', createdAt: '2025-12-01T09:00:00Z', notes: 'Interested in marketing automation.' },
  { _id: '15', firstName: 'Stephanie', lastName: 'Clark', email: 'steph.clark@digitalfirst.co', phone: '+1 (555) 555-6666', jobTitle: 'Creative Director', companyName: 'Digital First Co', companyId: '7', status: 'inactive', source: 'website', tags: ['Creative'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2025-11-15T10:00:00Z', createdAt: '2025-09-05T08:00:00Z', notes: 'Looking for design tools.' },
  { _id: '16', firstName: 'Ryan', lastName: 'Lewis', email: 'ryan.lewis@nextlevel.tech', phone: '+1 (555) 666-7777', jobTitle: 'DevOps Engineer', companyName: 'NextLevel Technologies', companyId: '8', status: 'customer', source: 'referral', tags: ['Technical', 'DevOps'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-03-01T11:00:00Z', createdAt: '2025-08-20T10:00:00Z', notes: 'Needs CI/CD solutions.' },
  { _id: '17', firstName: 'Nicole', lastName: 'Walker', email: 'nicole.walker@techcorp.com', phone: '+1 (555) 777-8888', jobTitle: 'Account Manager', companyName: 'TechCorp Inc.', companyId: '1', status: 'customer', source: 'referral', tags: ['Account Management'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-25T15:00:00Z', createdAt: '2025-10-10T09:00:00Z', notes: 'Day-to-day contact.' },
  { _id: '18', firstName: 'Kevin', lastName: 'Hall', email: 'kevin.hall@innovate.co', phone: '+1 (555) 888-9999', jobTitle: 'Data Scientist', companyName: 'Innovate Co', companyId: '2', status: 'lead', source: 'website', tags: ['Data', 'AI'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-20T10:00:00Z', createdAt: '2025-11-20T11:00:00Z', notes: 'Interested in analytics platform.' },
  { _id: '19', firstName: 'Rachel', lastName: 'Young', email: 'rachel.young@globaltech.com', phone: '+1 (555) 999-0000', mobile: '+1 (555) 123-4567', jobTitle: 'HR Manager', companyName: 'GlobalTech Solutions', companyId: '3', status: 'customer', source: 'event', tags: ['HR'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-15T09:00:00Z', createdAt: '2025-07-01T08:00:00Z', notes: 'Manages HR software.' },
  { _id: '20', firstName: 'Jason', lastName: 'King', email: 'jason.king@startup.io', phone: '+1 (555) 000-1111', jobTitle: 'Full Stack Developer', companyName: 'StartupIO', companyId: '4', status: 'lead', source: 'social_media', tags: ['Developer'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: null, createdAt: '2026-01-20T10:00:00Z', notes: 'Technical evaluator.' },
  { _id: '21', firstName: 'Michelle', lastName: 'Wright', email: 'michelle.wright@enterprise.com', phone: '+1 (555) 121-2121', jobTitle: 'Legal Counsel', companyName: 'Enterprise Solutions', companyId: '5', status: 'customer', source: 'email', tags: ['Legal'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-18T14:00:00Z', createdAt: '2025-05-15T09:00:00Z', notes: 'Reviews contracts.' },
  { _id: '22', firstName: 'Brandon', lastName: 'Lopez', email: 'brandon.lopez@fastgrowth.com', phone: '+1 (555) 232-3232', jobTitle: 'Customer Success', companyName: 'FastGrowth Inc', companyId: '6', status: 'lead', source: 'phone', tags: ['Support'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-05T11:00:00Z', createdAt: '2025-10-25T10:00:00Z', notes: 'Evaluating support tools.' },
  { _id: '23', firstName: 'Melissa', lastName: 'Hill', email: 'melissa.hill@digitalfirst.co', phone: '+1 (555) 343-4343', jobTitle: 'Content Strategist', companyName: 'Digital First Co', companyId: '7', status: 'inactive', source: 'website', tags: ['Content'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2025-10-20T09:00:00Z', createdAt: '2025-08-01T08:00:00Z', notes: 'Content management needs.' },
  { _id: '24', firstName: 'Justin', lastName: 'Scott', email: 'justin.scott@nextlevel.tech', phone: '+1 (555) 454-5454', jobTitle: 'Security Engineer', companyName: 'NextLevel Technologies', companyId: '8', status: 'customer', source: 'referral', tags: ['Security'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-28T16:00:00Z', createdAt: '2025-06-20T10:00:00Z', notes: 'Security compliance focus.' },
  { _id: '25', firstName: 'Rebecca', lastName: 'Green', email: 'rebecca.green@techcorp.com', phone: '+1 (555) 565-6565', mobile: '+1 (555) 767-6767', jobTitle: 'Sales Director', companyName: 'TechCorp Inc.', companyId: '1', status: 'customer', source: 'referral', tags: ['Sales', 'Decision Maker'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-03-01T10:00:00Z', createdAt: '2025-09-10T09:00:00Z', notes: 'Key stakeholder.' },
  { _id: '26', firstName: 'Tyler', lastName: 'Adams', email: 'tyler.adams@innovate.co', phone: '+1 (555) 676-7676', jobTitle: 'UX Designer', companyName: 'Innovate Co', companyId: '2', status: 'lead', source: 'website', tags: ['Design'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-22T13:00:00Z', createdAt: '2025-12-15T10:00:00Z', notes: 'Design tool evaluation.' },
  { _id: '27', firstName: 'Lauren', lastName: 'Baker', email: 'lauren.baker@globaltech.com', phone: '+1 (555) 787-8787', jobTitle: 'Project Manager', companyName: 'GlobalTech Solutions', companyId: '3', status: 'customer', source: 'event', tags: ['PM'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-20T11:30:00Z', createdAt: '2025-08-10T08:00:00Z', notes: 'Project management tools.' },
  { _id: '28', firstName: 'Kyle', lastName: 'Nelson', email: 'kyle.nelson@startup.io', phone: '+1 (555) 898-9898', jobTitle: 'Backend Developer', companyName: 'StartupIO', companyId: '4', status: 'lead', source: 'social_media', tags: ['Backend'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: null, createdAt: '2026-01-05T10:00:00Z', notes: 'API integration interest.' },
  { _id: '29', firstName: 'Samantha', lastName: 'Carter', email: 'sam.carter@enterprise.com', phone: '+1 (555) 909-0909', jobTitle: 'Business Analyst', companyName: 'Enterprise Solutions', companyId: '5', status: 'customer', source: 'email', tags: ['Analytics'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-17T15:00:00Z', createdAt: '2025-07-25T09:00:00Z', notes: 'Requirements gathering.' },
  { _id: '30', firstName: 'Eric', lastName: 'Mitchell', email: 'eric.mitchell@fastgrowth.com', phone: '+1 (555) 101-0101', jobTitle: 'Growth Hacker', companyName: 'FastGrowth Inc', companyId: '6', status: 'lead', source: 'phone', tags: ['Growth'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-01-30T10:00:00Z', createdAt: '2025-11-10T11:00:00Z', notes: 'Looking for growth tools.' },
  { _id: '31', firstName: 'Katherine', lastName: 'Perez', email: 'kat.perez@digitalfirst.co', phone: '+1 (555) 212-1212', jobTitle: 'SEO Specialist', companyName: 'Digital First Co', companyId: '7', status: 'inactive', source: 'website', tags: ['SEO'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2025-09-30T09:00:00Z', createdAt: '2025-06-15T08:00:00Z', notes: 'SEO tool evaluation.' },
  { _id: '32', firstName: 'Nathan', lastName: 'Roberts', email: 'nathan.roberts@nextlevel.tech', phone: '+1 (555) 323-2323', jobTitle: 'Cloud Architect', companyName: 'NextLevel Technologies', companyId: '8', status: 'customer', source: 'referral', tags: ['Cloud'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-26T14:00:00Z', createdAt: '2025-05-20T10:00:00Z', notes: 'Cloud infrastructure expert.' },
  { _id: '33', firstName: 'Alexandra', lastName: 'Turner', email: 'alex.turner@techcorp.com', phone: '+1 (555) 434-3434', jobTitle: 'Finance Manager', companyName: 'TechCorp Inc.', companyId: '1', status: 'customer', source: 'referral', tags: ['Finance'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-21T11:00:00Z', createdAt: '2025-08-25T09:00:00Z', notes: 'Budget owner.' },
  { _id: '34', firstName: 'Dylan', lastName: 'Phillips', email: 'dylan.phillips@innovate.co', phone: '+1 (555) 545-4545', jobTitle: 'Mobile Developer', companyName: 'Innovate Co', companyId: '2', status: 'lead', source: 'website', tags: ['Mobile'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-18T10:00:00Z', createdAt: '2025-10-05T10:00:00Z', notes: 'Mobile app needs.' },
  { _id: '35', firstName: 'Victoria', lastName: 'Campbell', email: 'vicky.campbell@globaltech.com', phone: '+1 (555) 656-5656', mobile: '+1 (555) 858-5858', jobTitle: 'VP Engineering', companyName: 'GlobalTech Solutions', companyId: '3', status: 'customer', source: 'event', tags: ['VP', 'Engineering'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-24T16:00:00Z', createdAt: '2025-07-10T08:00:00Z', notes: 'Technical decision maker.' },
  { _id: '36', firstName: 'Jordan', lastName: 'Parker', email: 'jordan.parker@startup.io', phone: '+1 (555) 767-6767', jobTitle: 'QA Engineer', companyName: 'StartupIO', companyId: '4', status: 'lead', source: 'social_media', tags: ['QA'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: null, createdAt: '2025-12-20T10:00:00Z', notes: 'Testing tools evaluation.' },
  { _id: '37', firstName: 'Olivia', lastName: 'Evans', email: 'olivia.evans@enterprise.com', phone: '+1 (555) 878-7878', jobTitle: 'COO', companyName: 'Enterprise Solutions', companyId: '5', status: 'customer', source: 'email', tags: ['C-Level', 'Operations'], assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, lastContactedAt: '2026-02-27T13:00:00Z', createdAt: '2025-06-01T09:00:00Z', notes: 'Executive sponsor.' },
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const contactsApi = {
  // Get all contacts with optional filters
  getContacts: async (filters = {}) => {
    await delay(500);
    let contacts = [...mockContacts];
    
    if (filters.status) {
      contacts = contacts.filter(c => c.status === filters.status);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      contacts = contacts.filter(c => 
        c.firstName.toLowerCase().includes(search) ||
        c.lastName.toLowerCase().includes(search) ||
        c.email.toLowerCase().includes(search) ||
        c.companyName.toLowerCase().includes(search)
      );
    }
    if (filters.assignedTo) {
      contacts = contacts.filter(c => c.assignedTo._id === filters.assignedTo);
    }
    
    return { data: { data: contacts } };
  },

  // Get single contact
  getContact: async (id) => {
    await delay(300);
    const contact = mockContacts.find(c => c._id === id);
    if (!contact) throw new Error('Contact not found');
    return { data: { data: contact } };
  },

  // Create contact
  createContact: async (data) => {
    await delay(500);
    const newContact = {
      _id: String(mockContacts.length + 1),
      ...data,
      assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' },
      createdAt: new Date().toISOString(),
      lastContactedAt: null,
    };
    mockContacts.push(newContact);
    return { data: { data: newContact } };
  },

  // Update contact
  updateContact: async (id, data) => {
    await delay(500);
    const index = mockContacts.findIndex(c => c._id === id);
    if (index === -1) throw new Error('Contact not found');
    mockContacts[index] = { ...mockContacts[index], ...data };
    return { data: { data: mockContacts[index] } };
  },

  // Delete contact
  deleteContact: async (id) => {
    await delay(300);
    const index = mockContacts.findIndex(c => c._id === id);
    if (index === -1) throw new Error('Contact not found');
    mockContacts.splice(index, 1);
    return { data: { success: true } };
  },

  // Get contact stats
  getContactStats: async () => {
    await delay(300);
    const stats = {
      total: mockContacts.length,
      leads: mockContacts.filter(c => c.status === 'lead').length,
      customers: mockContacts.filter(c => c.status === 'customer').length,
      inactive: mockContacts.filter(c => c.status === 'inactive').length,
    };
    return { data: { data: stats } };
  },
};

export default contactsApi;
