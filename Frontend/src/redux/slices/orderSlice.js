import axios from 'axios';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:5000/api';

// Async thunks
export const fetchClients = createAsyncThunk(
  'order/fetchClients',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/client`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch clients');
    }
  }
);

export const fetchItems = createAsyncThunk(
  'order/fetchItems',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/orders/items`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch items');
    }
  }
);

export const fetchClientById = createAsyncThunk(
  'order/fetchClientById',
  async (clientId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/client/${clientId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch client');
    }
  }
);

export const fetchOrders = createAsyncThunk(
  'order/fetchOrders',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders`);
      if (!response.ok) throw new Error('Failed to fetch orders');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchOrderById = createAsyncThunk(
  'order/fetchOrderById',
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${orderId}`);
      if (!response.ok) throw new Error('Failed to fetch order');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
      if (!response.ok) throw new Error('Failed to create order');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteOrder = createAsyncThunk(
  'order/deleteOrder',
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete order');
      return orderId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  clients: [],
  items: [],
  orders: [],
  selectedClient: null,
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Clients
      .addCase(fetchClients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.loading = false;
        // Support two shapes: array or { value: [...] }
        const rawClients = Array.isArray(action.payload)
          ? action.payload
          : action.payload && Array.isArray(action.payload.value)
          ? action.payload.value
          : [];

        // Normalize client fields to camelCase
        state.clients = (rawClients || []).map((c) => ({
          clientId: c.clientId ?? c.ClientId,
          clientName: c.clientName ?? c.ClientName,
          address1: c.address1 ?? c.Address1,
          address2: c.address2 ?? c.Address2,
          address3: c.address3 ?? c.Address3,
          suburb: c.suburb ?? c.Suburb,
          state: c.state ?? c.State,
          postCode: c.postCode ?? c.PostCode,
        }));
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Items
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        const rawItems = Array.isArray(action.payload)
          ? action.payload
          : action.payload && Array.isArray(action.payload.value)
          ? action.payload.value
          : [];

        // Normalize item fields to camelCase
        state.items = (rawItems || []).map((it) => ({
          itemId: it.itemId ?? it.ItemId,
          itemCode: it.itemCode ?? it.ItemCode,
          description: it.description ?? it.Description,
          price: it.price ?? it.Price,
        }));
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Client by ID
      .addCase(fetchClientById.fulfilled, (state, action) => {
        state.selectedClient = action.payload;
      })

      // Fetch Orders
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.push(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Order
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter((order) => order.orderId !== action.payload);
      });
  },
});

// Selectors
export const selectClients = (state) => state.order.clients;
export const selectItems = (state) => state.order.items;
export const selectOrders = (state) => state.order.orders;
export const selectSelectedClient = (state) => state.order.selectedClient;
export const selectLoading = (state) => state.order.loading;
export const selectError = (state) => state.order.error;
export { fetchOrderById as fetchOrderByIdAsync };

export const { clearError } = orderSlice.actions;
export default orderSlice.reducer;
