import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import dashboardApi from '../../api/dashboardApi';

// Async thunks
export const fetchOverview = createAsyncThunk(
  'dashboard/fetchOverview',
  async (period = 'month', { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getOverview(period);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overview');
    }
  }
);

export const fetchFunnelData = createAsyncThunk(
  'dashboard/fetchFunnelData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getFunnelData();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch funnel data');
    }
  }
);

export const fetchRecentActivity = createAsyncThunk(
  'dashboard/fetchRecentActivity',
  async (limit = 10, { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getRecentActivity(limit);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch activity');
    }
  }
);

export const fetchTasksDue = createAsyncThunk(
  'dashboard/fetchTasksDue',
  async (_, { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getTasksDue();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tasks');
    }
  }
);

export const fetchLeaderboard = createAsyncThunk(
  'dashboard/fetchLeaderboard',
  async (period = 'month', { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getLeaderboard(period);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch leaderboard');
    }
  }
);

// Initial state
const initialState = {
  overview: {
    totalRevenue: 0,
    revenueChange: 0,
    closedDeals: 0,
    totalDeals: 0,
    openDeals: 0,
    pipelineValue: 0,
    conversionRate: 0,
    tasksDueToday: 0,
    period: 'month',
  },
  funnelData: [],
  recentActivity: [],
  tasksDue: [],
  leaderboard: [],
  isLoading: {
    overview: false,
    funnel: false,
    activity: false,
    tasks: false,
    leaderboard: false,
  },
  error: null,
};

// Slice
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearDashboardError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Overview
      .addCase(fetchOverview.pending, (state) => {
        state.isLoading.overview = true;
        state.error = null;
      })
      .addCase(fetchOverview.fulfilled, (state, action) => {
        state.isLoading.overview = false;
        state.overview = action.payload;
      })
      .addCase(fetchOverview.rejected, (state, action) => {
        state.isLoading.overview = false;
        state.error = action.payload;
      })
      
      // Funnel Data
      .addCase(fetchFunnelData.pending, (state) => {
        state.isLoading.funnel = true;
        state.error = null;
      })
      .addCase(fetchFunnelData.fulfilled, (state, action) => {
        state.isLoading.funnel = false;
        state.funnelData = action.payload;
      })
      .addCase(fetchFunnelData.rejected, (state, action) => {
        state.isLoading.funnel = false;
        state.error = action.payload;
      })
      
      // Recent Activity
      .addCase(fetchRecentActivity.pending, (state) => {
        state.isLoading.activity = true;
        state.error = null;
      })
      .addCase(fetchRecentActivity.fulfilled, (state, action) => {
        state.isLoading.activity = false;
        state.recentActivity = action.payload;
      })
      .addCase(fetchRecentActivity.rejected, (state, action) => {
        state.isLoading.activity = false;
        state.error = action.payload;
      })
      
      // Tasks Due
      .addCase(fetchTasksDue.pending, (state) => {
        state.isLoading.tasks = true;
        state.error = null;
      })
      .addCase(fetchTasksDue.fulfilled, (state, action) => {
        state.isLoading.tasks = false;
        state.tasksDue = action.payload;
      })
      .addCase(fetchTasksDue.rejected, (state, action) => {
        state.isLoading.tasks = false;
        state.error = action.payload;
      })
      
      // Leaderboard
      .addCase(fetchLeaderboard.pending, (state) => {
        state.isLoading.leaderboard = true;
        state.error = null;
      })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => {
        state.isLoading.leaderboard = false;
        state.leaderboard = action.payload;
      })
      .addCase(fetchLeaderboard.rejected, (state, action) => {
        state.isLoading.leaderboard = false;
        state.error = action.payload;
      });
  },
});

export const { clearDashboardError } = dashboardSlice.actions;

export default dashboardSlice.reducer;
