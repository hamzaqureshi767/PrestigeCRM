// Mock data for settings (frontend-only implementation)
const mockSettings = {
  // User profile settings
  profile: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    jobTitle: 'Sales Manager',
    department: 'Sales',
    timezone: 'America/New_York',
    language: 'en',
    avatar: null,
    bio: 'Experienced sales professional with 8+ years in B2B software sales.',
  },

  // Organization settings
  organization: {
    name: 'Acme Corporation',
    legalName: 'Acme Corporation Inc.',
    taxId: '12-3456789',
    industry: 'Technology',
    size: '51-200',
    website: 'https://acme.example.com',
    phone: '+1 (555) 987-6543',
    email: 'contact@acme.example.com',
    address: {
      street: '123 Business Ave',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'US',
    },
    logo: null,
    description: 'Leading provider of innovative software solutions for enterprise customers.',
    founded: '2015',
    fiscalYearEnd: 'December',
  },

  // User preferences
  preferences: {
    theme: 'light',
    sidebarCollapsed: false,
    defaultDashboard: 'overview',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    currency: 'USD',
    numberFormat: 'en-US',
    itemsPerPage: 25,
    autoSave: true,
    autoSaveInterval: 30,
  },

  // Notification settings
  notifications: {
    email: {
      dailyDigest: true,
      weeklyReport: true,
      dealUpdates: true,
      taskReminders: true,
      mentions: true,
      teamActivity: false,
      marketing: false,
    },
    inApp: {
      dealUpdates: true,
      taskReminders: true,
      mentions: true,
      teamActivity: true,
      systemAlerts: true,
    },
    push: {
      dealUpdates: false,
      taskReminders: true,
      mentions: true,
      teamActivity: false,
    },
  },

  // Security settings
  security: {
    twoFactorEnabled: false,
    twoFactorMethod: null,
    lastPasswordChange: '2026-01-15T10:00:00Z',
    passwordExpiryDays: 90,
    loginNotifications: true,
    trustedDevices: [
      { id: '1', name: 'MacBook Pro', lastUsed: '2026-03-02T14:30:00Z', location: 'New York, NY' },
      { id: '2', name: 'iPhone 15', lastUsed: '2026-03-02T09:15:00Z', location: 'New York, NY' },
    ],
    activeSessions: [
      { id: '1', device: 'MacBook Pro', browser: 'Chrome', ip: '192.168.1.1', started: '2026-03-02T08:00:00Z', current: true },
      { id: '2', device: 'iPhone 15', browser: 'Safari', ip: '192.168.1.2', started: '2026-03-01T18:30:00Z', current: false },
    ],
  },

  // Integration settings
  integrations: {
    email: { provider: 'gmail', connected: true, email: 'john.doe@acme.example.com' },
    calendar: { provider: 'google', connected: true, email: 'john.doe@acme.example.com' },
    storage: { provider: 'google_drive', connected: true },
    communication: { provider: 'slack', connected: false },
    marketing: { provider: 'mailchimp', connected: false },
  },

  // Billing settings
  billing: {
    plan: 'Professional',
    status: 'active',
    billingCycle: 'monthly',
    nextBillingDate: '2026-04-01',
    amount: 99,
    currency: 'USD',
    paymentMethod: {
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expiryMonth: 12,
      expiryYear: 2027,
    },
    usage: {
      users: { used: 8, limit: 10 },
      contacts: { used: 2450, limit: 10000 },
      storage: { used: 2.5, limit: 10, unit: 'GB' },
      apiCalls: { used: 45000, limit: 100000 },
    },
    invoices: [
      { id: 'INV-2026-001', date: '2026-03-01', amount: 99, status: 'paid' },
      { id: 'INV-2026-002', date: '2026-02-01', amount: 99, status: 'paid' },
      { id: 'INV-2026-003', date: '2026-01-01', amount: 99, status: 'paid' },
    ],
  },

  // Team settings
  team: {
    roles: [
      { id: 'admin', name: 'Administrator', description: 'Full access to all features', userCount: 2 },
      { id: 'manager', name: 'Sales Manager', description: 'Manage team and view reports', userCount: 3 },
      { id: 'rep', name: 'Sales Rep', description: 'Manage own deals and contacts', userCount: 5 },
      { id: 'viewer', name: 'Viewer', description: 'View-only access', userCount: 1 },
    ],
    inviteSettings: {
      requireApproval: true,
      defaultRole: 'rep',
      allowExternalDomains: false,
      allowedDomains: ['acme.example.com'],
    },
  },

  // Data & Privacy settings
  dataPrivacy: {
    dataRetentionDays: 365,
    autoArchive: true,
    archiveAfterDays: 90,
    exportFormat: 'csv',
    gdprCompliance: true,
    dataProcessingAgreement: true,
    lastBackup: '2026-03-01T02:00:00Z',
    backupFrequency: 'daily',
  },
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const settingsApi = {
  // Get all settings
  getSettings: async () => {
    await delay(500);
    return { data: { data: mockSettings } };
  },

  // Get specific setting section
  getProfile: async () => {
    await delay(300);
    return { data: { data: mockSettings.profile } };
  },

  getOrganization: async () => {
    await delay(300);
    return { data: { data: mockSettings.organization } };
  },

  getPreferences: async () => {
    await delay(300);
    return { data: { data: mockSettings.preferences } };
  },

  getNotifications: async () => {
    await delay(300);
    return { data: { data: mockSettings.notifications } };
  },

  getSecurity: async () => {
    await delay(300);
    return { data: { data: mockSettings.security } };
  },

  getIntegrations: async () => {
    await delay(300);
    return { data: { data: mockSettings.integrations } };
  },

  getBilling: async () => {
    await delay(300);
    return { data: { data: mockSettings.billing } };
  },

  // Update settings
  updateProfile: async (data) => {
    await delay(500);
    Object.assign(mockSettings.profile, data);
    return { data: { data: mockSettings.profile } };
  },

  updateOrganization: async (data) => {
    await delay(500);
    Object.assign(mockSettings.organization, data);
    return { data: { data: mockSettings.organization } };
  },

  updatePreferences: async (data) => {
    await delay(500);
    Object.assign(mockSettings.preferences, data);
    return { data: { data: mockSettings.preferences } };
  },

  updateNotifications: async (data) => {
    await delay(500);
    Object.assign(mockSettings.notifications, data);
    return { data: { data: mockSettings.notifications } };
  },

  updateSecurity: async (data) => {
    await delay(500);
    Object.assign(mockSettings.security, data);
    return { data: { data: mockSettings.security } };
  },

  // Password change
  changePassword: async (currentPassword, newPassword) => {
    await delay(800);
    return { data: { success: true, message: 'Password updated successfully' } };
  },

  // Upload avatar/logo
  uploadAvatar: async (file) => {
    await delay(1000);
    return { data: { url: URL.createObjectURL(file) } };
  },

  uploadLogo: async (file) => {
    await delay(1000);
    return { data: { url: URL.createObjectURL(file) } };
  },

  // Revoke session
  revokeSession: async (sessionId) => {
    await delay(300);
    mockSettings.security.activeSessions = mockSettings.security.activeSessions.filter(
      s => s.id !== sessionId
    );
    return { data: { success: true } };
  },

  // Remove trusted device
  removeTrustedDevice: async (deviceId) => {
    await delay(300);
    mockSettings.security.trustedDevices = mockSettings.security.trustedDevices.filter(
      d => d.id !== deviceId
    );
    return { data: { success: true } };
  },

  // Connect/disconnect integration
  connectIntegration: async (integration, config) => {
    await delay(800);
    mockSettings.integrations[integration].connected = true;
    Object.assign(mockSettings.integrations[integration], config);
    return { data: { success: true } };
  },

  disconnectIntegration: async (integration) => {
    await delay(500);
    mockSettings.integrations[integration].connected = false;
    return { data: { success: true } };
  },

  // Export data
  exportData: async (format) => {
    await delay(2000);
    return { data: { downloadUrl: '#', expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() } };
  },

  // Delete account
  deleteAccount: async (password) => {
    await delay(1000);
    return { data: { success: true, message: 'Account scheduled for deletion' } };
  },
};

export default settingsApi;
