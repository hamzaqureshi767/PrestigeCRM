import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import companiesApi from '../../api/companiesApi';

// Async thunks
export const fetchCompanies = createAsyncThunk(
  'companies/fetchCompanies',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await companiesApi.getCompanies(filters);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch companies');
    }
  }
);

export const fetchCompany = createAsyncThunk(
  'companies/fetchCompany',
  async (id, { rejectWithValue }) => {
    try {
      const response = await companiesApi.getCompany(id);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch company');
    }
  }
);

export const createCompany = createAsyncThunk(
  'companies/createCompany',
  async (data, { rejectWithValue }) => {
    try {
      const response = await companiesApi.createCompany(data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to create company');
    }
  }
);

export const updateCompany = createAsyncThunk(
  'companies/updateCompany',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await companiesApi.updateCompany(id, data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update company');
    }
  }
);

export const deleteCompany = createAsyncThunk(
  'companies/deleteCompany',
  async (id, { rejectWithValue }) => {
    try {
      await companiesApi.deleteCompany(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to delete company');
    }
  }
);

export const fetchCompanyStats = createAsyncThunk(
  'companies/fetchCompanyStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await companiesApi.getCompanyStats();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch stats');
    }
  }
);

export const fetchIndustries = createAsyncThunk(
  'companies/fetchIndustries',
  async (_, { rejectWithValue }) => {
    try {
      const response = await companiesApi.getIndustries();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch industries');
    }
  }
);

// Initial state
const initialState = {
  companies: [],
  currentCompany: null,
  industries: [],
  stats: {
    total: 0,
    customers: 0,
    prospects: 0,
    leads: 0,
    inactive: 0,
    totalRevenue: 0,
  },
  isLoading: false,
  isSubmitting: false,
  error: null,
  filters: {
    status: '',
    industry: '',
    type: '',
    search: '',
  },
};

// Slice
const companiesSlice = createSlice({
  name: 'companies',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = { status: '', industry: '', type: '', search: '' };
    },
    clearCurrentCompany: (state) => {
      state.currentCompany = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch companies
      .addCase(fetchCompanies.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.companies = action.payload;
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Fetch single company
      .addCase(fetchCompany.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCompany.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentCompany = action.payload;
      })
      .addCase(fetchCompany.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Create company
      .addCase(createCompany.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(createCompany.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.companies.unshift(action.payload);
      })
      .addCase(createCompany.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Update company
      .addCase(updateCompany.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(updateCompany.fulfilled, (state, action) => {
        state.isSubmitting = false;
        const index = state.companies.findIndex(c => c._id === action.payload._id);
        if (index !== -1) {
          state.companies[index] = action.payload;
        }
        state.currentCompany = action.payload;
      })
      .addCase(updateCompany.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Delete company
      .addCase(deleteCompany.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(deleteCompany.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.companies = state.companies.filter(c => c._id !== action.payload);
      })
      .addCase(deleteCompany.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Fetch stats
      .addCase(fetchCompanyStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      
      // Fetch industries
      .addCase(fetchIndustries.fulfilled, (state, action) => {
        state.industries = action.payload;
      });
  },
});

export const { setFilters, clearFilters, clearCurrentCompany, clearError } = companiesSlice.actions;

export default companiesSlice.reducer;
