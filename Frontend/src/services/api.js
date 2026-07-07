import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Client API Calls
export const clientAPI = {
  getAllClients: async () => {
    const response = await axios.get(`${API_BASE_URL}/client`);
    return response.data;
  },

  getClientById: async (clientId) => {
    const response = await axios.get(`${API_BASE_URL}/client/${clientId}`);
    return response.data;
  },
};

// Item API Calls
export const itemAPI = {
  getAllItems: async () => {
    const response = await fetch(`${API_BASE_URL}/orders/items`);
    if (!response.ok) throw new Error('Failed to fetch items');
    return await response.json();
  },
};

// Order API Calls
export const orderAPI = {
  getAllOrders: async () => {
    const response = await fetch(`${API_BASE_URL}/orders`);
    if (!response.ok) throw new Error('Failed to fetch orders');
    return await response.json();
  },

  getOrderById: async (orderId) => {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`);
    if (!response.ok) throw new Error('Failed to fetch order');
    return await response.json();
  },

  createOrder: async (orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!response.ok) throw new Error('Failed to create order');
    return await response.json();
  },

  updateOrder: async (orderId, orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!response.ok) throw new Error('Failed to update order');
    return await response.json();
  },

  deleteOrder: async (orderId) => {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete order');
    return orderId;
  },

  printOrder: async (orderId) => {
    window.open(`${API_BASE_URL}/orders/${orderId}/print`, '_blank');
  },
};

export default {
  clientAPI,
  itemAPI,
  orderAPI,
};
