import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import analyticsApi from '../../api/analyticsApi';

// Async thunks
export const fetchAnalytics = createAsyncThunk(
  'analytics/fetchAnalytics',
  async (timeRange = '12m', { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getAnalytics(timeRange);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch analytics');
    }
  }
);

export const fetchSummary = createAsyncThunk(
  'analytics/fetchSummary',
  async (_, { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getSummary();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch summary');
    }
  }
);

export const fetchRevenue = createAsyncThunk(
  'analytics/fetchRevenue',
  async (period = 'monthly', { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getRevenue(period);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch revenue');
    }
  }
);

export const fetchPipeline = createAsyncThunk(
  'analytics/fetchPipeline',
  async (_, { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getPipeline();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch pipeline');
    }
  }
);

export const fetchTeamPerformance = createAsyncThunk(
  'analytics/fetchTeamPerformance',
  async (_, { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getTeamPerformance();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch team performance');
    }
  }
);

export const fetchActivities = createAsyncThunk(
  'analytics/fetchActivities',
  async (_, { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getActivities();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch activities');
    }
  }
);

export const fetchForecast = createAsyncThunk(
  'analytics/fetchForecast',
  async (_, { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getForecast();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch forecast');
    }
  }
);

// Initial state
const initialState = {
  data: {
    revenue: { monthly: [], quarterly: [], yearly: [] },
    pipeline: { stages: [], conversionRates: {}, velocity: {} },
    deals: { byMonth: [], bySource: [], byIndustry: [] },
    team: [],
    activities: { byType: [], byDay: [] },
    forecast: { currentQuarter: {}, nextQuarter: {} },
    summary: {},
  },
  summary: {},
  isLoading: false,
  error: null,
  timeRange: '12m',
};

// Slice
const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    setTimeRange: (state, action) => {
      state.timeRange = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all analytics
      .addCase(fetchAnalytics.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Fetch summary
      .addCase(fetchSummary.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.isLoading = false;
        state.summary = action.payload;
      })
      .addCase(fetchSummary.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Fetch revenue
      .addCase(fetchRevenue.fulfilled, (state, action) => {
        state.data.revenue = action.payload;
      })
      
      // Fetch pipeline
      .addCase(fetchPipeline.fulfilled, (state, action) => {
        state.data.pipeline = action.payload;
      })
      
      // Fetch team performance
      .addCase(fetchTeamPerformance.fulfilled, (state, action) => {
        state.data.team = action.payload;
      })
      
      // Fetch activities
      .addCase(fetchActivities.fulfilled, (state, action) => {
        state.data.activities = action.payload;
      })
      
      // Fetch forecast
      .addCase(fetchForecast.fulfilled, (state, action) => {
        state.data.forecast = action.payload;
      });
  },
});

export const { setTimeRange, clearError } = analyticsSlice.actions;

export default analyticsSlice.reducer;
