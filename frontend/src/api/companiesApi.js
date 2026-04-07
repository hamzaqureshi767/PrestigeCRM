// Mock data for companies (frontend-only implementation) - 23 companies
const mockCompanies = [
  { _id: '1', name: 'TechCorp Inc.', domain: 'techcorp.com', industry: 'Technology', size: '201-500', revenue: '$10M - $50M', website: 'https://techcorp.com', phone: '+1 (555) 100-1000', email: 'info@techcorp.com', status: 'customer', type: 'enterprise', address: { street: '123 Innovation Drive', city: 'San Francisco', state: 'CA', zipCode: '94105', country: 'USA' }, description: 'Leading enterprise software solutions provider.', linkedin: 'linkedin.com/company/techcorp', twitter: '@techcorp', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Enterprise', 'VIP', 'Software'], createdAt: '2025-08-15T08:00:00Z', lastActivityAt: '2026-02-28T10:30:00Z', contactsCount: 5, dealsCount: 3, dealsValue: 125000 },
  { _id: '2', name: 'Innovate Co', domain: 'innovate.co', industry: 'Technology', size: '51-200', revenue: '$5M - $10M', website: 'https://innovate.co', phone: '+1 (555) 200-2000', email: 'hello@innovate.co', status: 'prospect', type: 'mid-market', address: { street: '456 Startup Ave', city: 'Austin', state: 'TX', zipCode: '78701', country: 'USA' }, description: 'Fast-growing startup focused on AI solutions.', linkedin: 'linkedin.com/company/innovateco', twitter: '@innovateco', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Startup', 'AI', 'Hot Lead'], createdAt: '2026-01-20T09:00:00Z', lastActivityAt: '2026-03-01T14:00:00Z', contactsCount: 3, dealsCount: 1, dealsValue: 45000 },
  { _id: '3', name: 'GlobalTech Solutions', domain: 'globaltech.com', industry: 'Consulting', size: '1001-5000', revenue: '$100M+', website: 'https://globaltech.com', phone: '+1 (555) 300-3000', email: 'contact@globaltech.com', status: 'customer', type: 'enterprise', address: { street: '789 Corporate Blvd', city: 'New York', state: 'NY', zipCode: '10001', country: 'USA' }, description: 'Global consulting and technology services firm.', linkedin: 'linkedin.com/company/globaltech', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Enterprise', 'Consulting', 'Long-term'], createdAt: '2025-06-10T10:00:00Z', lastActivityAt: '2026-02-25T11:00:00Z', contactsCount: 12, dealsCount: 5, dealsValue: 280000 },
  { _id: '4', name: 'StartupIO', domain: 'startup.io', industry: 'Software', size: '11-50', revenue: '$1M - $5M', website: 'https://startup.io', phone: '+1 (555) 400-4000', email: 'team@startup.io', status: 'lead', type: 'smb', address: { street: '321 Garage Lane', city: 'Palo Alto', state: 'CA', zipCode: '94301', country: 'USA' }, description: 'Early-stage startup building developer tools.', twitter: '@startupio', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Startup', 'Developer Tools'], createdAt: '2026-02-15T16:00:00Z', lastActivityAt: null, contactsCount: 2, dealsCount: 0, dealsValue: 0 },
  { _id: '5', name: 'Enterprise Solutions', domain: 'enterprise.com', industry: 'Manufacturing', size: '5001-10000', revenue: '$500M+', website: 'https://enterprise.com', phone: '+1 (555) 500-5000', email: 'sales@enterprise.com', status: 'customer', type: 'enterprise', address: { street: '555 Industrial Way', city: 'Chicago', state: 'IL', zipCode: '60601', country: 'USA' }, description: 'Fortune 500 manufacturing company.', linkedin: 'linkedin.com/company/enterprise-solutions', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Fortune 500', 'Manufacturing', 'Strategic'], createdAt: '2025-03-05T14:00:00Z', lastActivityAt: '2026-02-20T09:30:00Z', contactsCount: 8, dealsCount: 4, dealsValue: 520000 },
  { _id: '6', name: 'FastGrowth Inc', domain: 'fastgrowth.com', industry: 'E-commerce', size: '201-500', revenue: '$25M - $50M', website: 'https://fastgrowth.com', phone: '+1 (555) 600-6000', email: 'info@fastgrowth.com', status: 'prospect', type: 'mid-market', address: { street: '888 Commerce St', city: 'Miami', state: 'FL', zipCode: '33101', country: 'USA' }, description: 'Rapidly growing e-commerce platform.', linkedin: 'linkedin.com/company/fastgrowth', twitter: '@fastgrowth', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['E-commerce', 'Growth', 'Mid-Market'], createdAt: '2026-01-10T11:00:00Z', lastActivityAt: '2026-02-15T13:00:00Z', contactsCount: 4, dealsCount: 2, dealsValue: 85000 },
  { _id: '7', name: 'Digital First Co', domain: 'digitalfirst.co', industry: 'Marketing', size: '51-200', revenue: '$5M - $10M', website: 'https://digitalfirst.co', phone: '+1 (555) 700-7000', email: 'hello@digitalfirst.co', status: 'inactive', type: 'mid-market', address: { street: '777 Media Row', city: 'Los Angeles', state: 'CA', zipCode: '90028', country: 'USA' }, description: 'Digital marketing agency.', linkedin: 'linkedin.com/company/digitalfirst', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Agency', 'Marketing'], createdAt: '2025-09-20T09:00:00Z', lastActivityAt: '2025-12-20T10:00:00Z', contactsCount: 3, dealsCount: 1, dealsValue: 15000 },
  { _id: '8', name: 'NextLevel Technologies', domain: 'nextlevel.tech', industry: 'Technology', size: '501-1000', revenue: '$50M - $100M', website: 'https://nextlevel.tech', phone: '+1 (555) 800-8000', email: 'info@nextlevel.tech', status: 'customer', type: 'enterprise', address: { street: '999 Tech Parkway', city: 'Seattle', state: 'WA', zipCode: '98109', country: 'USA' }, description: 'Cloud infrastructure and DevOps solutions.', linkedin: 'linkedin.com/company/nextlevel-tech', twitter: '@nextleveltech', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Cloud', 'DevOps', 'Enterprise'], createdAt: '2025-07-15T10:00:00Z', lastActivityAt: '2026-03-02T15:00:00Z', contactsCount: 6, dealsCount: 3, dealsValue: 195000 },
  { _id: '9', name: 'CloudNine Systems', domain: 'cloudnine.io', industry: 'Technology', size: '201-500', revenue: '$20M - $50M', website: 'https://cloudnine.io', phone: '+1 (555) 111-1111', email: 'info@cloudnine.io', status: 'prospect', type: 'mid-market', address: { street: '100 Cloud Way', city: 'Denver', state: 'CO', zipCode: '80202', country: 'USA' }, description: 'Cloud-native application development.', linkedin: 'linkedin.com/company/cloudnine', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Cloud', 'SaaS'], createdAt: '2025-10-10T09:00:00Z', lastActivityAt: '2026-02-18T11:00:00Z', contactsCount: 4, dealsCount: 1, dealsValue: 35000 },
  { _id: '10', name: 'DataFlow Analytics', domain: 'dataflow.ai', industry: 'Software', size: '51-200', revenue: '$5M - $15M', website: 'https://dataflow.ai', phone: '+1 (555) 222-2222', email: 'sales@dataflow.ai', status: 'lead', type: 'smb', address: { street: '200 Data Drive', city: 'Boston', state: 'MA', zipCode: '02101', country: 'USA' }, description: 'AI-powered business intelligence platform.', linkedin: 'linkedin.com/company/dataflow', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['AI', 'Analytics'], createdAt: '2026-01-15T10:00:00Z', lastActivityAt: null, contactsCount: 2, dealsCount: 0, dealsValue: 0 },
  { _id: '11', name: 'SecureNet Corp', domain: 'securenet.com', industry: 'Technology', size: '1001-5000', revenue: '$100M+', website: 'https://securenet.com', phone: '+1 (555) 333-3333', email: 'contact@securenet.com', status: 'customer', type: 'enterprise', address: { street: '300 Security Blvd', city: 'Washington', state: 'DC', zipCode: '20001', country: 'USA' }, description: 'Enterprise cybersecurity solutions.', linkedin: 'linkedin.com/company/securenet', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Security', 'Enterprise'], createdAt: '2025-04-20T09:00:00Z', lastActivityAt: '2026-02-22T14:00:00Z', contactsCount: 7, dealsCount: 3, dealsValue: 180000 },
  { _id: '12', name: 'HealthFirst Medical', domain: 'healthfirst.med', industry: 'Healthcare', size: '501-1000', revenue: '$75M - $150M', website: 'https://healthfirst.med', phone: '+1 (555) 444-4444', email: 'info@healthfirst.med', status: 'prospect', type: 'enterprise', address: { street: '400 Health Plaza', city: 'Phoenix', state: 'AZ', zipCode: '85001', country: 'USA' }, description: 'Healthcare technology and services.', linkedin: 'linkedin.com/company/healthfirst', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Healthcare', 'Enterprise'], createdAt: '2025-11-05T10:00:00Z', lastActivityAt: '2026-02-10T13:00:00Z', contactsCount: 5, dealsCount: 2, dealsValue: 95000 },
  { _id: '13', name: 'FinanceHub Pro', domain: 'financehub.com', industry: 'Finance', size: '201-500', revenue: '$30M - $60M', website: 'https://financehub.com', phone: '+1 (555) 555-5555', email: 'contact@financehub.com', status: 'customer', type: 'mid-market', address: { street: '500 Finance St', city: 'Charlotte', state: 'NC', zipCode: '28202', country: 'USA' }, description: 'Financial services technology.', linkedin: 'linkedin.com/company/financehub', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Finance', 'Fintech'], createdAt: '2025-06-15T09:00:00Z', lastActivityAt: '2026-02-28T10:00:00Z', contactsCount: 4, dealsCount: 2, dealsValue: 75000 },
  { _id: '14', name: 'RetailMax', domain: 'retailmax.com', industry: 'E-commerce', size: '1001-5000', revenue: '$200M+', website: 'https://retailmax.com', phone: '+1 (555) 666-6666', email: 'partners@retailmax.com', status: 'customer', type: 'enterprise', address: { street: '600 Retail Row', city: 'Dallas', state: 'TX', zipCode: '75201', country: 'USA' }, description: 'Omnichannel retail platform.', linkedin: 'linkedin.com/company/retailmax', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Retail', 'Enterprise'], createdAt: '2025-02-10T10:00:00Z', lastActivityAt: '2026-03-01T15:00:00Z', contactsCount: 9, dealsCount: 4, dealsValue: 320000 },
  { _id: '15', name: 'EduTech Solutions', domain: 'edutech.io', industry: 'Education', size: '51-200', revenue: '$3M - $8M', website: 'https://edutech.io', phone: '+1 (555) 777-7777', email: 'info@edutech.io', status: 'lead', type: 'smb', address: { street: '700 Education Ave', city: 'Atlanta', state: 'GA', zipCode: '30301', country: 'USA' }, description: 'EdTech platform for K-12 schools.', linkedin: 'linkedin.com/company/edutech', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Education', 'EdTech'], createdAt: '2025-12-20T09:00:00Z', lastActivityAt: null, contactsCount: 3, dealsCount: 0, dealsValue: 0 },
  { _id: '16', name: 'LogisticsPlus', domain: 'logisticsplus.com', industry: 'Logistics', size: '501-1000', revenue: '$100M+', website: 'https://logisticsplus.com', phone: '+1 (555) 888-8888', email: 'sales@logisticsplus.com', status: 'prospect', type: 'enterprise', address: { street: '800 Logistics Lane', city: 'Memphis', state: 'TN', zipCode: '38101', country: 'USA' }, description: 'Supply chain and logistics management.', linkedin: 'linkedin.com/company/logisticsplus', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Logistics', 'Supply Chain'], createdAt: '2025-08-01T10:00:00Z', lastActivityAt: '2026-02-15T11:00:00Z', contactsCount: 6, dealsCount: 1, dealsValue: 65000 },
  { _id: '17', name: 'MediaStream', domain: 'mediastream.tv', industry: 'Media', size: '201-500', revenue: '$25M - $50M', website: 'https://mediastream.tv', phone: '+1 (555) 999-9999', email: 'biz@mediastream.tv', status: 'customer', type: 'mid-market', address: { street: '900 Media Mile', city: 'Nashville', state: 'TN', zipCode: '37201', country: 'USA' }, description: 'Streaming media platform.', linkedin: 'linkedin.com/company/mediastream', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Media', 'Streaming'], createdAt: '2025-05-25T09:00:00Z', lastActivityAt: '2026-02-25T16:00:00Z', contactsCount: 4, dealsCount: 2, dealsValue: 85000 },
  { _id: '18', name: 'GreenEnergy Co', domain: 'greenenergy.co', industry: 'Energy', size: '1001-5000', revenue: '$150M+', website: 'https://greenenergy.co', phone: '+1 (555) 101-0101', email: 'info@greenenergy.co', status: 'prospect', type: 'enterprise', address: { street: '1000 Green Way', city: 'Portland', state: 'OR', zipCode: '97201', country: 'USA' }, description: 'Renewable energy solutions.', linkedin: 'linkedin.com/company/greenenergy', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Energy', 'Green Tech'], createdAt: '2025-09-10T10:00:00Z', lastActivityAt: '2026-02-20T10:00:00Z', contactsCount: 5, dealsCount: 1, dealsValue: 120000 },
  { _id: '19', name: 'AutoTech Motors', domain: 'autotech.motors', industry: 'Automotive', size: '5001-10000', revenue: '$1B+', website: 'https://autotech.motors', phone: '+1 (555) 202-0202', email: 'enterprise@autotech.motors', status: 'customer', type: 'enterprise', address: { street: '1100 Auto Ave', city: 'Detroit', state: 'MI', zipCode: '48201', country: 'USA' }, description: 'Automotive technology and manufacturing.', linkedin: 'linkedin.com/company/autotech', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Automotive', 'Manufacturing'], createdAt: '2025-01-15T09:00:00Z', lastActivityAt: '2026-02-28T14:00:00Z', contactsCount: 11, dealsCount: 5, dealsValue: 450000 },
  { _id: '20', name: 'PropTech Ventures', domain: 'proptech.vc', industry: 'Real Estate', size: '51-200', revenue: '$10M - $25M', website: 'https://proptech.vc', phone: '+1 (555) 303-0303', email: 'hello@proptech.vc', status: 'lead', type: 'mid-market', address: { street: '1200 Property Plaza', city: 'Miami', state: 'FL', zipCode: '33131', country: 'USA' }, description: 'Real estate technology platform.', linkedin: 'linkedin.com/company/proptech', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Real Estate', 'PropTech'], createdAt: '2026-01-25T10:00:00Z', lastActivityAt: null, contactsCount: 2, dealsCount: 0, dealsValue: 0 },
  { _id: '21', name: 'FoodDelivery Pro', domain: 'fooddelivery.pro', industry: 'Food & Beverage', size: '201-500', revenue: '$50M - $100M', website: 'https://fooddelivery.pro', phone: '+1 (555) 404-0404', email: 'partners@fooddelivery.pro', status: 'customer', type: 'mid-market', address: { street: '1300 Food Lane', city: 'Chicago', state: 'IL', zipCode: '60611', country: 'USA' }, description: 'Food delivery platform.', linkedin: 'linkedin.com/company/fooddelivery', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Food', 'Delivery'], createdAt: '2025-07-20T09:00:00Z', lastActivityAt: '2026-02-22T12:00:00Z', contactsCount: 5, dealsCount: 2, dealsValue: 110000 },
  { _id: '22', name: 'TravelBooking Inc', domain: 'travelbooking.com', industry: 'Travel', size: '1001-5000', revenue: '$300M+', website: 'https://travelbooking.com', phone: '+1 (555) 505-0505', email: 'enterprise@travelbooking.com', status: 'prospect', type: 'enterprise', address: { street: '1400 Travel Trail', city: 'Orlando', state: 'FL', zipCode: '32801', country: 'USA' }, description: 'Online travel booking platform.', linkedin: 'linkedin.com/company/travelbooking', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Travel', 'Booking'], createdAt: '2025-04-15T10:00:00Z', lastActivityAt: '2026-02-18T15:00:00Z', contactsCount: 7, dealsCount: 1, dealsValue: 145000 },
  { _id: '23', name: 'GamingStudio X', domain: 'gamingstudiox.com', industry: 'Gaming', size: '51-200', revenue: '$15M - $30M', website: 'https://gamingstudiox.com', phone: '+1 (555) 606-0606', email: 'biz@gamingstudiox.com', status: 'inactive', type: 'mid-market', address: { street: '1500 Game Street', city: 'Los Angeles', state: 'CA', zipCode: '90045', country: 'USA' }, description: 'Mobile game development studio.', linkedin: 'linkedin.com/company/gamingstudiox', assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' }, tags: ['Gaming', 'Mobile'], createdAt: '2025-10-30T09:00:00Z', lastActivityAt: '2025-12-15T10:00:00Z', contactsCount: 3, dealsCount: 1, dealsValue: 25000 },
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const companiesApi = {
  // Get all companies with optional filters
  getCompanies: async (filters = {}) => {
    await delay(500);
    let companies = [...mockCompanies];
    
    if (filters.status) {
      companies = companies.filter(c => c.status === filters.status);
    }
    if (filters.industry) {
      companies = companies.filter(c => c.industry === filters.industry);
    }
    if (filters.type) {
      companies = companies.filter(c => c.type === filters.type);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      companies = companies.filter(c => 
        c.name.toLowerCase().includes(search) ||
        c.domain.toLowerCase().includes(search) ||
        c.industry.toLowerCase().includes(search)
      );
    }
    
    return { data: { data: companies } };
  },

  // Get single company
  getCompany: async (id) => {
    await delay(300);
    const company = mockCompanies.find(c => c._id === id);
    if (!company) throw new Error('Company not found');
    return { data: { data: company } };
  },

  // Create company
  createCompany: async (data) => {
    await delay(500);
    const newCompany = {
      _id: String(mockCompanies.length + 1),
      ...data,
      assignedTo: { _id: '1', firstName: 'John', lastName: 'Doe' },
      createdAt: new Date().toISOString(),
      lastActivityAt: null,
      contactsCount: 0,
      dealsCount: 0,
      dealsValue: 0,
    };
    mockCompanies.push(newCompany);
    return { data: { data: newCompany } };
  },

  // Update company
  updateCompany: async (id, data) => {
    await delay(500);
    const index = mockCompanies.findIndex(c => c._id === id);
    if (index === -1) throw new Error('Company not found');
    mockCompanies[index] = { ...mockCompanies[index], ...data };
    return { data: { data: mockCompanies[index] } };
  },

  // Delete company
  deleteCompany: async (id) => {
    await delay(300);
    const index = mockCompanies.findIndex(c => c._id === id);
    if (index === -1) throw new Error('Company not found');
    mockCompanies.splice(index, 1);
    return { data: { success: true } };
  },

  // Get company stats
  getCompanyStats: async () => {
    await delay(300);
    const stats = {
      total: mockCompanies.length,
      customers: mockCompanies.filter(c => c.status === 'customer').length,
      prospects: mockCompanies.filter(c => c.status === 'prospect').length,
      leads: mockCompanies.filter(c => c.status === 'lead').length,
      inactive: mockCompanies.filter(c => c.status === 'inactive').length,
      totalRevenue: mockCompanies.reduce((sum, c) => sum + (c.dealsValue || 0), 0),
    };
    return { data: { data: stats } };
  },

  // Get industries list
  getIndustries: async () => {
    await delay(200);
    const industries = [...new Set(mockCompanies.map(c => c.industry))];
    return { data: { data: industries } };
  },
};

export default companiesApi;
