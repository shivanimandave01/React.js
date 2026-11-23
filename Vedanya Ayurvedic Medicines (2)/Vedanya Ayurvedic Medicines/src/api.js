// API Communication service for Vedanya Ayurvedic Medicines

const API_BASE = 'http://localhost:5000/api';

export function getAuthToken() {
  return localStorage.getItem('vedanya_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('vedanya_token', token);
  } else {
    localStorage.removeItem('vedanya_token');
  }
}

export function getStoredUser() {
  const user = localStorage.getItem('vedanya_user');
  return user ? JSON.parse(user) : null;
}

export function setStoredUser(user) {
  if (user) {
    localStorage.setItem('vedanya_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('vedanya_user');
  }
}

export function logoutUser() {
  localStorage.removeItem('vedanya_token');
  localStorage.removeItem('vedanya_user');
}

// Helper fetch method with Authorization header
async function request(endpoint, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

// Authentication API
export const authAPI = {
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  getMe: () => request('/auth/me'),
  getAllUsers: () => request('/users'),
};

// Products API
export const productAPI = {
  getAll: () => request('/products'),
  add: (productData) => request('/products', { method: 'POST', body: JSON.stringify(productData) }),
  update: (id, productData) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(productData) }),
  delete: (id) => request(`/products/${id}`, { method: 'DELETE' }),
};

// Orders API
export const orderAPI = {
  placeOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  getMyOrders: () => request('/orders/my-orders'),
  getAllOrders: () => request('/orders/all'),
};
