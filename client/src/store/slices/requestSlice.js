import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { requestsAPI } from '../../utils/api';

// Async thunks
export const createRequest = createAsyncThunk(
  'requests/createRequest',
  async (requestData, { rejectWithValue }) => {
    try {
      const response = await requestsAPI.createRequest(requestData);
      return response.data.request;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create request');
    }
  }
);

export const fetchUserRequests = createAsyncThunk(
  'requests/fetchUserRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await requestsAPI.getUserRequests();
      return response.data.requests;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch requests');
    }
  }
);

export const fetchAvailableRequests = createAsyncThunk(
  'requests/fetchAvailableRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await requestsAPI.getAvailableRequests();
      return response.data.requests;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch available requests');
    }
  }
);

export const acceptRequest = createAsyncThunk(
  'requests/acceptRequest',
  async (requestId, { rejectWithValue }) => {
    try {
      const response = await requestsAPI.acceptRequest(requestId);
      return { requestId, request: response.data.request };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to accept request');
    }
  }
);

export const updateRequestStatus = createAsyncThunk(
  'requests/updateRequestStatus',
  async ({ requestId, status, location }, { rejectWithValue }) => {
    try {
      const response = await requestsAPI.updateRequestStatus(requestId, { status, location });
      return { requestId, request: response.data.request };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update request status');
    }
  }
);

export const fetchAllRequests = createAsyncThunk(
  'requests/fetchAllRequests',
  async (params, { rejectWithValue }) => {
    try {
      const response = await requestsAPI.getAllRequests(params);
      return response.data.requests;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch all requests');
    }
  }
);

// Initial state
const initialState = {
  requests: [],
  currentRequest: null,
  isLoading: false,
  error: null,
  filters: {
    status: 'all',
    wasteType: 'all',
    dateRange: 'all',
    location: '',
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

// Slice
const requestSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    setCurrentRequest: (state, action) => {
      state.currentRequest = action.payload;
    },
    updateRequestInList: (state, action) => {
      const { requestId, updatedRequest } = action.payload;
      const index = state.requests.findIndex(req => req._id === requestId);
      if (index !== -1) {
        state.requests[index] = { ...state.requests[index], ...updatedRequest };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Create request
      .addCase(createRequest.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests.unshift(action.payload);
      })
      .addCase(createRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch user requests
      .addCase(fetchUserRequests.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUserRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = action.payload;
      })
      .addCase(fetchUserRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch available requests
      .addCase(fetchAvailableRequests.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAvailableRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = action.payload;
      })
      .addCase(fetchAvailableRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Accept request
      .addCase(acceptRequest.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(acceptRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.requests.findIndex(req => req._id === action.payload.requestId);
        if (index !== -1) {
          state.requests[index] = action.payload.request;
        }
      })
      .addCase(acceptRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Update request status
      .addCase(updateRequestStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.requests.findIndex(req => req._id === action.payload.requestId);
        if (index !== -1) {
          state.requests[index] = action.payload.request;
        }
      })
      .addCase(updateRequestStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch all requests
      .addCase(fetchAllRequests.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = action.payload;
      })
      .addCase(fetchAllRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setFilters, clearFilters, setCurrentRequest, updateRequestInList } = requestSlice.actions;
export default requestSlice.reducer;