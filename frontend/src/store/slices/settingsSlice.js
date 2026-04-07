import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import settingsApi from '../../api/settingsApi';

// Async thunks
export const fetchSettings = createAsyncThunk(
  'settings/fetchSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getSettings();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch settings');
    }
  }
);

export const fetchProfile = createAsyncThunk(
  'settings/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getProfile();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch profile');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'settings/updateProfile',
  async (data, { rejectWithValue }) => {
    try {
      const response = await settingsApi.updateProfile(data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update profile');
    }
  }
);

export const fetchOrganization = createAsyncThunk(
  'settings/fetchOrganization',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getOrganization();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch organization');
    }
  }
);

export const updateOrganization = createAsyncThunk(
  'settings/updateOrganization',
  async (data, { rejectWithValue }) => {
    try {
      const response = await settingsApi.updateOrganization(data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update organization');
    }
  }
);

export const fetchPreferences = createAsyncThunk(
  'settings/fetchPreferences',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getPreferences();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch preferences');
    }
  }
);

export const updatePreferences = createAsyncThunk(
  'settings/updatePreferences',
  async (data, { rejectWithValue }) => {
    try {
      const response = await settingsApi.updatePreferences(data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update preferences');
    }
  }
);

export const fetchNotifications = createAsyncThunk(
  'settings/fetchNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getNotifications();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch notifications');
    }
  }
);

export const updateNotifications = createAsyncThunk(
  'settings/updateNotifications',
  async (data, { rejectWithValue }) => {
    try {
      const response = await settingsApi.updateNotifications(data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update notifications');
    }
  }
);

export const fetchSecurity = createAsyncThunk(
  'settings/fetchSecurity',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getSecurity();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch security settings');
    }
  }
);

export const changePassword = createAsyncThunk(
  'settings/changePassword',
  async ({ currentPassword, newPassword }, { rejectWithValue }) => {
    try {
      const response = await settingsApi.changePassword(currentPassword, newPassword);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to change password');
    }
  }
);

export const revokeSession = createAsyncThunk(
  'settings/revokeSession',
  async (sessionId, { rejectWithValue }) => {
    try {
      await settingsApi.revokeSession(sessionId);
      return sessionId;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to revoke session');
    }
  }
);

export const removeTrustedDevice = createAsyncThunk(
  'settings/removeTrustedDevice',
  async (deviceId, { rejectWithValue }) => {
    try {
      await settingsApi.removeTrustedDevice(deviceId);
      return deviceId;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to remove device');
    }
  }
);

export const fetchBilling = createAsyncThunk(
  'settings/fetchBilling',
  async (_, { rejectWithValue }) => {
    try {
      const response = await settingsApi.getBilling();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch billing');
    }
  }
);

// Initial state
const initialState = {
  profile: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    jobTitle: '',
    department: '',
    timezone: 'America/New_York',
    language: 'en',
    avatar: null,
    bio: '',
  },
  organization: {
    name: '',
    legalName: '',
    taxId: '',
    industry: '',
    size: '',
    website: '',
    phone: '',
    email: '',
    address: {
      street: '',
      city: '',
      state: '',
      zip: '',
      country: 'US',
    },
    logo: null,
    description: '',
    founded: '',
    fiscalYearEnd: '',
  },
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
  security: {
    twoFactorEnabled: false,
    twoFactorMethod: null,
    lastPasswordChange: '',
    passwordExpiryDays: 90,
    loginNotifications: true,
    trustedDevices: [],
    activeSessions: [],
  },
  billing: {
    plan: 'Free',
    status: 'active',
    billingCycle: 'monthly',
    nextBillingDate: '',
    amount: 0,
    currency: 'USD',
    paymentMethod: null,
    usage: {
      users: { used: 0, limit: 1 },
      contacts: { used: 0, limit: 100 },
      storage: { used: 0, limit: 1, unit: 'GB' },
      apiCalls: { used: 0, limit: 1000 },
    },
    invoices: [],
  },
  isLoading: false,
  isSaving: false,
  error: null,
  successMessage: null,
};

// Slice
const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all settings
      .addCase(fetchSettings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload.profile;
        state.organization = action.payload.organization;
        state.preferences = action.payload.preferences;
        state.notifications = action.payload.notifications;
        state.security = action.payload.security;
        state.billing = action.payload.billing;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Profile
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      .addCase(updateProfile.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isSaving = false;
        state.profile = action.payload;
        state.successMessage = 'Profile updated successfully';
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload;
      })

      // Organization
      .addCase(fetchOrganization.fulfilled, (state, action) => {
        state.organization = action.payload;
      })
      .addCase(updateOrganization.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updateOrganization.fulfilled, (state, action) => {
        state.isSaving = false;
        state.organization = action.payload;
        state.successMessage = 'Organization updated successfully';
      })
      .addCase(updateOrganization.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload;
      })

      // Preferences
      .addCase(fetchPreferences.fulfilled, (state, action) => {
        state.preferences = action.payload;
      })
      .addCase(updatePreferences.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updatePreferences.fulfilled, (state, action) => {
        state.isSaving = false;
        state.preferences = action.payload;
        state.successMessage = 'Preferences updated successfully';
      })
      .addCase(updatePreferences.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload;
      })

      // Notifications
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload;
      })
      .addCase(updateNotifications.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updateNotifications.fulfilled, (state, action) => {
        state.isSaving = false;
        state.notifications = action.payload;
        state.successMessage = 'Notification settings updated';
      })
      .addCase(updateNotifications.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload;
      })

      // Security
      .addCase(fetchSecurity.fulfilled, (state, action) => {
        state.security = action.payload;
      })
      .addCase(changePassword.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isSaving = false;
        state.successMessage = 'Password changed successfully';
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload;
      })
      .addCase(revokeSession.fulfilled, (state, action) => {
        state.security.activeSessions = state.security.activeSessions.filter(
          s => s.id !== action.payload
        );
      })
      .addCase(removeTrustedDevice.fulfilled, (state, action) => {
        state.security.trustedDevices = state.security.trustedDevices.filter(
          d => d.id !== action.payload
        );
      })

      // Billing
      .addCase(fetchBilling.fulfilled, (state, action) => {
        state.billing = action.payload;
      });
  },
});

export const { clearError, clearSuccessMessage } = settingsSlice.actions;

export default settingsSlice.reducer;
