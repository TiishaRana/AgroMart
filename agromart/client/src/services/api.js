import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('agromart_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('agromart_token');
      localStorage.removeItem('agromart_user');
    }
    return Promise.reject(err);
  }
);

// Auth
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
  updatePassword: (data) => API.put('/auth/password', data),
};

// Products
export const productAPI = {
  getAll: (params) => API.get('/products', { params }),
  getFeatured: () => API.get('/products/featured'),
  getMy: () => API.get('/products/my'),
  getOne: (id) => API.get(`/products/${id}`),
  create: (formData) => API.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) => API.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id) => API.delete(`/products/${id}`),
};

// Orders
export const orderAPI = {
  create: (data) => API.post('/orders', data),
  getMy: () => API.get('/orders/my'),
  getFarmer: () => API.get('/orders/farmer'),
  getAnalytics: () => API.get('/orders/analytics'),
  getOne: (id) => API.get(`/orders/${id}`),
  updateStatus: (id, data) => API.put(`/orders/${id}/status`, data),
  cancel: (id, data) => API.put(`/orders/${id}/cancel`, data),
  dispute: (id, data) => API.put(`/orders/${id}/dispute`, data),
};

// Users
export const userAPI = {
  getFarmers: (params) => API.get('/users/farmers', { params }),
  getFarmer: (id) => API.get(`/users/farmers/${id}`),
  updateProfile: (formData) => API.put('/users/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

// Cart
export const cartAPI = {
  get: () => API.get('/cart'),
  add: (data) => API.post('/cart', data),
  update: (productId, data) => API.put(`/cart/${productId}`, data),
  remove: (productId) => API.delete(`/cart/${productId}`),
  clear: () => API.delete('/cart'),
};

// Reviews
export const reviewAPI = {
  createProduct: (productId, data) => API.post(`/reviews/product/${productId}`, data),
  createUser: (userId, data) => API.post(`/reviews/user/${userId}`, data),
  getProduct: (productId) => API.get(`/reviews/product/${productId}`),
  getUser: (userId) => API.get(`/reviews/user/${userId}`),
};

// Messages
export const messageAPI = {
  send: (data) => API.post('/messages', data),
  getConversations: () => API.get('/messages/conversations'),
  getConversation: (userId) => API.get(`/messages/${userId}`),
};

// Admin
export const adminAPI = {
  getStats: () => API.get('/admin/stats'),
  getUsers: (params) => API.get('/admin/users', { params }),
  toggleUser: (id) => API.put(`/admin/users/${id}/toggle`),
  verifyFarmer: (id) => API.put(`/admin/users/${id}/verify`),
  getProducts: (params) => API.get('/admin/products', { params }),
  toggleFeatured: (id) => API.put(`/admin/products/${id}/feature`),
  getOrders: (params) => API.get('/admin/orders', { params }),
  resolveDispute: (id, data) => API.put(`/admin/orders/${id}/dispute`, data),
};

export default API;
