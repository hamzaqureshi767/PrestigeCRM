import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import contactsApi from '../../api/contactsApi';

// Async thunks
export const fetchContacts = createAsyncThunk(
  'contacts/fetchContacts',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await contactsApi.getContacts(filters);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch contacts');
    }
  }
);

export const fetchContact = createAsyncThunk(
  'contacts/fetchContact',
  async (id, { rejectWithValue }) => {
    try {
      const response = await contactsApi.getContact(id);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch contact');
    }
  }
);

export const createContact = createAsyncThunk(
  'contacts/createContact',
  async (data, { rejectWithValue }) => {
    try {
      const response = await contactsApi.createContact(data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to create contact');
    }
  }
);

export const updateContact = createAsyncThunk(
  'contacts/updateContact',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await contactsApi.updateContact(id, data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update contact');
    }
  }
);

export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (id, { rejectWithValue }) => {
    try {
      await contactsApi.deleteContact(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to delete contact');
    }
  }
);

export const fetchContactStats = createAsyncThunk(
  'contacts/fetchContactStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await contactsApi.getContactStats();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch stats');
    }
  }
);

// Initial state
const initialState = {
  contacts: [],
  currentContact: null,
  stats: {
    total: 0,
    leads: 0,
    customers: 0,
    inactive: 0,
  },
  isLoading: false,
  isSubmitting: false,
  error: null,
  filters: {
    status: '',
    search: '',
  },
};

// Slice
const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = { status: '', search: '' };
    },
    clearCurrentContact: (state) => {
      state.currentContact = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch contacts
      .addCase(fetchContacts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.contacts = action.payload;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Fetch single contact
      .addCase(fetchContact.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchContact.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentContact = action.payload;
      })
      .addCase(fetchContact.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Create contact
      .addCase(createContact.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(createContact.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.contacts.unshift(action.payload);
      })
      .addCase(createContact.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Update contact
      .addCase(updateContact.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        state.isSubmitting = false;
        const index = state.contacts.findIndex(c => c._id === action.payload._id);
        if (index !== -1) {
          state.contacts[index] = action.payload;
        }
        state.currentContact = action.payload;
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Delete contact
      .addCase(deleteContact.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.contacts = state.contacts.filter(c => c._id !== action.payload);
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Fetch stats
      .addCase(fetchContactStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      });
  },
});

export const { setFilters, clearFilters, clearCurrentContact, clearError } = contactsSlice.actions;

export default contactsSlice.reducer;
