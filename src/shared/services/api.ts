const API_BASE = '/api';

export const api = {
  // Products
  getProducts: async () => {
    const response = await fetch();
    return response.json();
  },

  // Group Buys
  getGroupBuys: async () => {
    const response = await fetch();
    return response.json();
  },

  createGroupBuy: async (data: any) => {
    const response = await fetch(, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Orders
  createOrder: async (data: any) => {
    const response = await fetch(, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Suppliers
  getSuppliers: async () => {
    const response = await fetch();
    return response.json();
  }
};
