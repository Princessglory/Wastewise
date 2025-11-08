import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Async thunks
export const createPickupRequest = createAsyncThunk(
  'request/createPickupRequest',
  async (requestData, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const response = await axios.post(`${API_URL}/requests`, requestData, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getUserRequests = createAsyncThunk(
  'request/getUserRequests',
  async (_, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const response = await axios.get(`${API_URL}/requests/user`, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getAvailableRequests = createAsyncThunk(
  'request/getAvailableRequests',
  async (_, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const response = await axios.get(`${API_URL}/requests/available`, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const acceptRequest = createAsyncThunk(
  'request/acceptRequest',
  async (requestId, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const response = await axios.put(`${API_URL}/requests/${requestId}/accept`, {}, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const updateRequestStatus = createAsyncThunk(
  'request/updateRequestStatus',
  async ({ requestId, status, location }, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const response = await axios.put(`${API_URL}/requests/${requestId}/status`, {
        status,
        location
      }, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const initialState = {
  requests: [],
  currentRequest: null,
  isLoading: false,
  error: null,
  filters: {
    status: 'all',
    type: 'all',
    dateRange: null,
  },
};

const requestSlice = createSlice({
  name: 'request',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearCurrentRequest: (state) => {
      state.currentRequest = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPickupRequest.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createPickupRequest.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests.unshift(action.payload.request);
        state.currentRequest = action.payload.request;
      })
      .addCase(createPickupRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(getUserRequests.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = action.payload.requests;
      })
      .addCase(getUserRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(getAvailableRequests.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAvailableRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requests = action.payload.requests;
      })
      .addCase(getAvailableRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(acceptRequest.fulfilled, (state, action) => {
        const index = state.requests.findIndex(req => req._id === action.payload.request._id);
        if (index !== -1) {
          state.requests[index] = action.payload.request;
        }
      })
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        const index = state.requests.findIndex(req => req._id === action.payload.request._id);
        if (index !== -1) {
          state.requests[index] = action.payload.request;
        }
      });
  },
});

export const { clearError, setFilters, clearCurrentRequest } = requestSlice.actions;
export default requestSlice.reducer;