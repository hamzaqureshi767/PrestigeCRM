import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import dealsApi from '../../api/dealsApi';

// Async thunks
export const fetchDeals = createAsyncThunk(
  'deals/fetchDeals',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await dealsApi.getDeals(filters);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch deals');
    }
  }
);

export const fetchDeal = createAsyncThunk(
  'deals/fetchDeal',
  async (id, { rejectWithValue }) => {
    try {
      const response = await dealsApi.getDeal(id);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch deal');
    }
  }
);

export const createDeal = createAsyncThunk(
  'deals/createDeal',
  async (data, { rejectWithValue }) => {
    try {
      const response = await dealsApi.createDeal(data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to create deal');
    }
  }
);

export const updateDeal = createAsyncThunk(
  'deals/updateDeal',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await dealsApi.updateDeal(id, data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update deal');
    }
  }
);

export const deleteDeal = createAsyncThunk(
  'deals/deleteDeal',
  async (id, { rejectWithValue }) => {
    try {
      await dealsApi.deleteDeal(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to delete deal');
    }
  }
);

export const fetchDealStats = createAsyncThunk(
  'deals/fetchDealStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await dealsApi.getDealStats();
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch stats');
    }
  }
);

export const moveDealStage = createAsyncThunk(
  'deals/moveDealStage',
  async ({ id, stage }, { rejectWithValue }) => {
    try {
      const response = await dealsApi.moveDealStage(id, stage);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to move deal');
    }
  }
);

// Initial state
const initialState = {
  deals: [],
  currentDeal: null,
  stats: {
    total: 0,
    totalValue: 0,
    weightedValue: 0,
    won: 0,
    wonValue: 0,
    lost: 0,
    active: 0,
    byStage: {
      lead: 0,
      qualified: 0,
      proposal: 0,
      negotiation: 0,
      closed_won: 0,
      closed_lost: 0,
    },
  },
  isLoading: false,
  isSubmitting: false,
  error: null,
  filters: {
    stage: '',
    search: '',
  },
  draggedDeal: null,
};

// Slice
const dealsSlice = createSlice({
  name: 'deals',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = { stage: '', search: '' };
    },
    clearCurrentDeal: (state) => {
      state.currentDeal = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setDraggedDeal: (state, action) => {
      state.draggedDeal = action.payload;
    },
    clearDraggedDeal: (state) => {
      state.draggedDeal = null;
    },
    // Optimistic update for drag and drop
    updateDealStageOptimistic: (state, action) => {
      const { id, stage } = action.payload;
      const deal = state.deals.find(d => d._id === id);
      if (deal) {
        deal.stage = stage;
        const stageProbabilities = {
          lead: 10,
          qualified: 25,
          proposal: 50,
          negotiation: 75,
          closed_won: 100,
          closed_lost: 0,
        };
        deal.probability = stageProbabilities[stage] || deal.probability;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch deals
      .addCase(fetchDeals.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDeals.fulfilled, (state, action) => {
        state.isLoading = false;
        state.deals = action.payload;
      })
      .addCase(fetchDeals.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Fetch single deal
      .addCase(fetchDeal.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDeal.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentDeal = action.payload;
      })
      .addCase(fetchDeal.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Create deal
      .addCase(createDeal.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(createDeal.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.deals.push(action.payload);
      })
      .addCase(createDeal.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Update deal
      .addCase(updateDeal.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(updateDeal.fulfilled, (state, action) => {
        state.isSubmitting = false;
        const index = state.deals.findIndex(d => d._id === action.payload._id);
        if (index !== -1) {
          state.deals[index] = action.payload;
        }
        state.currentDeal = action.payload;
      })
      .addCase(updateDeal.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Delete deal
      .addCase(deleteDeal.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(deleteDeal.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.deals = state.deals.filter(d => d._id !== action.payload);
      })
      .addCase(deleteDeal.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload;
      })
      
      // Fetch stats
      .addCase(fetchDealStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      
      // Move deal stage
      .addCase(moveDealStage.fulfilled, (state, action) => {
        const index = state.deals.findIndex(d => d._id === action.payload._id);
        if (index !== -1) {
          state.deals[index] = action.payload;
        }
      });
  },
});

export const { 
  setFilters, 
  clearFilters, 
  clearCurrentDeal, 
  clearError, 
  setDraggedDeal, 
  clearDraggedDeal,
  updateDealStageOptimistic,
} = dealsSlice.actions;

export default dealsSlice.reducer;
