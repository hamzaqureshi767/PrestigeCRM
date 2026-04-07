import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Building2,
  Bell,
  Shield,
  CreditCard,
  Palette,
  Globe,
  Lock,
  Smartphone,
  Mail,
  Moon,
  Sun,
  Check,
  X,
  Camera,
  Trash2,
  LogOut,
  Save,
  AlertTriangle,
  Download,
  RefreshCw,
} from 'lucide-react';
import {
  fetchSettings,
  updateProfile,
  updateOrganization,
  updatePreferences,
  updateNotifications,
  changePassword,
  revokeSession,
  removeTrustedDevice,
  clearError,
  clearSuccessMessage,
} from '../store/slices/settingsSlice';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';

const Settings = () => {
  const dispatch = useDispatch();
  const {
    profile,
    organization,
    preferences,
    notifications,
    security,
    billing,
    isLoading,
    isSaving,
    error,
    successMessage,
  } = useSelector((state) => state.settings);

  const [activeTab, setActiveTab] = useState('profile');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Form states
  const [profileForm, setProfileForm] = useState({});
  const [orgForm, setOrgForm] = useState({});
  const [prefForm, setPrefForm] = useState({});
  const [notifForm, setNotifForm] = useState({});
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    dispatch(fetchSettings());
  }, [dispatch]);

  useEffect(() => {
    setProfileForm(profile);
    setOrgForm(organization);
    setPrefForm(preferences);
    setNotifForm(notifications);
  }, [profile, organization, preferences, notifications]);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => dispatch(clearSuccessMessage()), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, dispatch]);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    dispatch(updateProfile(profileForm));
  };

  const handleOrgUpdate = (e) => {
    e.preventDefault();
    dispatch(updateOrganization(orgForm));
  };

  const handlePrefUpdate = (key, value) => {
    const updated = { ...prefForm, [key]: value };
    setPrefForm(updated);
    dispatch(updatePreferences(updated));
  };

  const handleNotifUpdate = (channel, key, value) => {
    const updated = {
      ...notifForm,
      [channel]: { ...notifForm[channel], [key]: value },
    };
    setNotifForm(updated);
    dispatch(updateNotifications(updated));
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    dispatch(changePassword({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword,
    }));
    setShowPasswordModal(false);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'organization', label: 'Organization', icon: Building2 },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-text-secondary">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account and preferences</p>
      </div>

      {/* Success Message */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3"
          >
            <Check className="w-5 h-5 text-green-600" />
            <span className="text-green-700">{successMessage}</span>
            <button
              onClick={() => dispatch(clearSuccessMessage())}
              className="ml-auto text-green-600 hover:text-green-700"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <span className="text-red-700">{error}</span>
          <button
            onClick={() => dispatch(clearError())}
            className="ml-auto text-red-600 hover:text-red-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <Card className="lg:w-64 p-4 h-fit">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                    ${activeTab === tab.id 
                      ? 'bg-primary-light text-primary' 
                      : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </Card>

        {/* Content */}
        <div className="flex-1">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-6">Profile Settings</h2>
              
              {/* Avatar */}
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 bg-primary-light rounded-full flex items-center justify-center text-3xl font-bold text-primary">
                  {profileForm.firstName?.[0]}{profileForm.lastName?.[0]}
                </div>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Change Photo
                    </Button>
                    <Button variant="ghost" size="sm" className="text-danger">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                  <p className="text-sm text-text-secondary">JPG, PNG or GIF. Max size 2MB.</p>
                </div>
              </div>

              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="First Name"
                    value={profileForm.firstName || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                  />
                  <Input
                    label="Last Name"
                    value={profileForm.lastName || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={profileForm.email || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  />
                  <Input
                    label="Phone"
                    value={profileForm.phone || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  />
                  <Input
                    label="Job Title"
                    value={profileForm.jobTitle || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, jobTitle: e.target.value })}
                  />
                  <Input
                    label="Department"
                    value={profileForm.department || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, department: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Bio</label>
                  <textarea
                    rows={4}
                    value={profileForm.bio || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                               text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2
                               focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="flex justify-end">
                  <Button type="submit" isLoading={isSaving}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Organization Tab */}
          {activeTab === 'organization' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-6">Organization Settings</h2>
              
              {/* Logo */}
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-slate-400" />
                </div>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Upload Logo
                    </Button>
                  </div>
                  <p className="text-sm text-text-secondary">PNG, SVG or JPG. Max size 5MB.</p>
                </div>
              </div>

              <form onSubmit={handleOrgUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Organization Name"
                    value={orgForm.name || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                  />
                  <Input
                    label="Legal Name"
                    value={orgForm.legalName || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, legalName: e.target.value })}
                  />
                  <Input
                    label="Tax ID"
                    value={orgForm.taxId || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, taxId: e.target.value })}
                  />
                  <Input
                    label="Industry"
                    value={orgForm.industry || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, industry: e.target.value })}
                  />
                  <Input
                    label="Company Size"
                    value={orgForm.size || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, size: e.target.value })}
                  />
                  <Input
                    label="Website"
                    value={orgForm.website || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, website: e.target.value })}
                  />
                  <Input
                    label="Phone"
                    value={orgForm.phone || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, phone: e.target.value })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={orgForm.email || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, email: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Street Address"
                    value={orgForm.address?.street || ''}
                    onChange={(e) => setOrgForm({ 
                      ...orgForm, 
                      address: { ...orgForm.address, street: e.target.value }
                    })}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      value={orgForm.address?.city || ''}
                      onChange={(e) => setOrgForm({ 
                        ...orgForm, 
                        address: { ...orgForm.address, city: e.target.value }
                      })}
                    />
                    <Input
                      label="State"
                      value={orgForm.address?.state || ''}
                      onChange={(e) => setOrgForm({ 
                        ...orgForm, 
                        address: { ...orgForm.address, state: e.target.value }
                      })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="ZIP Code"
                      value={orgForm.address?.zip || ''}
                      onChange={(e) => setOrgForm({ 
                        ...orgForm, 
                        address: { ...orgForm.address, zip: e.target.value }
                      })}
                    />
                    <Input
                      label="Country"
                      value={orgForm.address?.country || ''}
                      onChange={(e) => setOrgForm({ 
                        ...orgForm, 
                        address: { ...orgForm.address, country: e.target.value }
                      })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Description</label>
                  <textarea
                    rows={4}
                    value={orgForm.description || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, description: e.target.value })}
                    className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                               text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2
                               focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    placeholder="Describe your organization..."
                  />
                </div>

                <div className="flex justify-end">
                  <Button type="submit" isLoading={isSaving}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-6">Preferences</h2>
              
              <div className="space-y-8">
                {/* Theme */}
                <div>
                  <h3 className="text-sm font-medium text-text-primary mb-4">Theme</h3>
                  <div className="flex gap-4">
                    <button
                      onClick={() => handlePrefUpdate('theme', 'light')}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors
                        ${prefForm.theme === 'light' 
                          ? 'border-primary bg-primary-light text-primary' 
                          : 'border-border hover:border-primary/50'
                        }`}
                    >
                      <Sun className="w-5 h-5" />
                      <span>Light</span>
                      {prefForm.theme === 'light' && <Check className="w-4 h-4 ml-2" />}
                    </button>
                    <button
                      onClick={() => handlePrefUpdate('theme', 'dark')}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors
                        ${prefForm.theme === 'dark' 
                          ? 'border-primary bg-primary-light text-primary' 
                          : 'border-border hover:border-primary/50'
                        }`}
                    >
                      <Moon className="w-5 h-5" />
                      <span>Dark</span>
                      {prefForm.theme === 'dark' && <Check className="w-4 h-4 ml-2" />}
                    </button>
                  </div>
                </div>

                {/* Language & Region */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Language</label>
                    <select
                      value={prefForm.language || 'en'}
                      onChange={(e) => handlePrefUpdate('language', e.target.value)}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="zh">Chinese</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Timezone</label>
                    <select
                      value={prefForm.timezone || 'America/New_York'}
                      onChange={(e) => handlePrefUpdate('timezone', e.target.value)}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    >
                      <option value="America/New_York">Eastern Time (ET)</option>
                      <option value="America/Chicago">Central Time (CT)</option>
                      <option value="America/Denver">Mountain Time (MT)</option>
                      <option value="America/Los_Angeles">Pacific Time (PT)</option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="Europe/Paris">Paris (CET)</option>
                      <option value="Asia/Tokyo">Tokyo (JST)</option>
                    </select>
                  </div>
                </div>

                {/* Date & Time Format */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Date Format</label>
                    <select
                      value={prefForm.dateFormat || 'MM/DD/YYYY'}
                      onChange={(e) => handlePrefUpdate('dateFormat', e.target.value)}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    >
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Time Format</label>
                    <select
                      value={prefForm.timeFormat || '12h'}
                      onChange={(e) => handlePrefUpdate('timeFormat', e.target.value)}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    >
                      <option value="12h">12-hour</option>
                      <option value="24h">24-hour</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Currency</label>
                    <select
                      value={prefForm.currency || 'USD'}
                      onChange={(e) => handlePrefUpdate('currency', e.target.value)}
                      className="w-full px-3 py-2.5 bg-white border border-border rounded-lg text-sm
                                 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                                 focus:border-primary transition-all"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="JPY">JPY (¥)</option>
                    </select>
                  </div>
                </div>

                {/* Items Per Page */}
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Items Per Page: {prefForm.itemsPerPage || 25}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={prefForm.itemsPerPage || 25}
                    onChange={(e) => handlePrefUpdate('itemsPerPage', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-text-secondary mt-1">
                    <span>10</span>
                    <span>100</span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-6">Notification Settings</h2>
              
              <div className="space-y-8">
                {/* Email Notifications */}
                <div>
                  <h3 className="text-sm font-medium text-text-primary mb-4 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Notifications
                  </h3>
                  <div className="space-y-3">
                    {[
                      { key: 'dailyDigest', label: 'Daily Digest' },
                      { key: 'weeklyReport', label: 'Weekly Report' },
                      { key: 'dealUpdates', label: 'Deal Updates' },
                      { key: 'taskReminders', label: 'Task Reminders' },
                      { key: 'mentions', label: 'Mentions' },
                      { key: 'teamActivity', label: 'Team Activity' },
                      { key: 'marketing', label: 'Marketing & Updates' },
                    ].map((item) => (
                      <label key={item.key} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg cursor-pointer">
                        <span className="text-text-primary">{item.label}</span>
                        <input
                          type="checkbox"
                          checked={notifForm.email?.[item.key] || false}
                          onChange={(e) => handleNotifUpdate('email', item.key, e.target.checked)}
                          className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* In-App Notifications */}
                <div className="pt-6 border-t border-border">
                  <h3 className="text-sm font-medium text-text-primary mb-4 flex items-center gap-2">
                    <Smartphone className="w-4 h-4" />
                    In-App Notifications
                  </h3>
                  <div className="space-y-3">
                    {[
                      { key: 'dealUpdates', label: 'Deal Updates' },
                      { key: 'taskReminders', label: 'Task Reminders' },
                      { key: 'mentions', label: 'Mentions' },
                      { key: 'teamActivity', label: 'Team Activity' },
                      { key: 'systemAlerts', label: 'System Alerts' },
                    ].map((item) => (
                      <label key={item.key} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg cursor-pointer">
                        <span className="text-text-primary">{item.label}</span>
                        <input
                          type="checkbox"
                          checked={notifForm.inApp?.[item.key] || false}
                          onChange={(e) => handleNotifUpdate('inApp', item.key, e.target.checked)}
                          className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-text-primary mb-6">Security Settings</h2>
                
                {/* Password */}
                <div className="flex items-center justify-between py-4 border-b border-border">
                  <div>
                    <h3 className="font-medium text-text-primary">Password</h3>
                    <p className="text-sm text-text-secondary">Last changed 45 days ago</p>
                  </div>
                  <Button variant="secondary" onClick={() => setShowPasswordModal(true)}>
                    <Lock className="w-4 h-4 mr-2" />
                    Change Password
                  </Button>
                </div>

                {/* Two-Factor Authentication */}
                <div className="flex items-center justify-between py-4 border-b border-border">
                  <div>
                    <h3 className="font-medium text-text-primary">Two-Factor Authentication</h3>
                    <p className="text-sm text-text-secondary">
                      {security.twoFactorEnabled ? 'Enabled' : 'Not enabled'}
                    </p>
                  </div>
                  <Button variant={security.twoFactorEnabled ? 'ghost' : 'secondary'}>
                    {security.twoFactorEnabled ? 'Manage' : 'Enable'}
                  </Button>
                </div>

                {/* Login Notifications */}
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h3 className="font-medium text-text-primary">Login Notifications</h3>
                    <p className="text-sm text-text-secondary">Get notified of new sign-ins</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={security.loginNotifications}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 
                                    rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white 
                                    after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                                    after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 
                                    after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </Card>

              {/* Active Sessions */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Active Sessions</h3>
                <div className="space-y-4">
                  {security.activeSessions?.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                          <Globe className="w-5 h-5 text-text-secondary" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">
                            {session.device} • {session.browser}
                            {session.current && (
                              <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                Current
                              </span>
                            )}
                          </p>
                          <p className="text-sm text-text-secondary">{session.ip} • {session.started}</p>
                        </div>
                      </div>
                      {!session.current && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-danger"
                          onClick={() => dispatch(revokeSession(session.id))}
                        >
                          <LogOut className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Danger Zone */}
              <Card className="p-6 border-red-200">
                <h3 className="text-lg font-semibold text-red-600 mb-4">Danger Zone</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">Delete Account</p>
                    <p className="text-sm text-text-secondary">Permanently delete your account and all data</p>
                  </div>
                  <Button
                    variant="ghost"
                    className="text-danger border border-danger hover:bg-red-50"
                    onClick={() => setShowDeleteModal(true)}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Billing Tab */}
          {activeTab === 'billing' && (
            <div className="space-y-6">
              {/* Current Plan */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-text-primary">Current Plan</h2>
                    <p className="text-text-secondary">Manage your subscription and billing</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {billing.status}
                  </span>
                </div>

                <div className="bg-primary-light rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-primary">{billing.plan}</h3>
                      <p className="text-primary/80">${billing.amount}/{billing.billingCycle}</p>
                    </div>
                    <Button variant="secondary">Upgrade Plan</Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-text-primary">{billing.usage?.users?.used}/{billing.usage?.users?.limit}</p>
                    <p className="text-sm text-text-secondary">Users</p>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-text-primary">{billing.usage?.contacts?.used?.toLocaleString()}</p>
                    <p className="text-sm text-text-secondary">Contacts</p>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-text-primary">{billing.usage?.storage?.used}GB</p>
                    <p className="text-sm text-text-secondary">Storage</p>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-text-primary">{(billing.usage?.apiCalls?.used / 1000).toFixed(0)}K</p>
                    <p className="text-sm text-text-secondary">API Calls</p>
                  </div>
                </div>
              </Card>

              {/* Payment Method */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Payment Method</h3>
                {billing.paymentMethod ? (
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-white rounded border flex items-center justify-center">
                        <CreditCard className="w-6 h-4 text-text-secondary" />
                      </div>
                      <div>
                        <p className="font-medium text-text-primary capitalize">
                          {billing.paymentMethod.brand} •••• {billing.paymentMethod.last4}
                        </p>
                        <p className="text-sm text-text-secondary">
                          Expires {billing.paymentMethod.expiryMonth}/{billing.paymentMethod.expiryYear}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">Update</Button>
                  </div>
                ) : (
                  <Button variant="secondary">Add Payment Method</Button>
                )}
              </Card>

              {/* Billing History */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Billing History</h3>
                <div className="space-y-3">
                  {billing.invoices?.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                          <Download className="w-5 h-5 text-text-secondary" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">{invoice.id}</p>
                          <p className="text-sm text-text-secondary">{invoice.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-text-primary font-medium">${invoice.amount}</span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                          {invoice.status}
                        </span>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-modal w-full max-w-md p-6"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4">Change Password</h3>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                required
              />
              <Input
                label="New Password"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                required
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                required
              />
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="secondary" onClick={() => setShowPasswordModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" isLoading={isSaving}>
                  Change Password
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-modal w-full max-w-md p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">Delete Account</h3>
            </div>
            <p className="text-text-secondary mb-6">
              This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
            </p>
            <div className="flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => setShowDeleteModal(false)}>
                Cancel
              </Button>
              <Button variant="ghost" className="text-danger border border-danger hover:bg-red-50">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Settings;
