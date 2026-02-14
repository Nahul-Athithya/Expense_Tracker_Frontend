import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// Income API
export const incomeAPI = {
  getAll: () => api.get('/incomes'),
  getById: (id) => api.get(`/incomes/${id}`),
  create: (data) => api.post('/incomes', data),
  update: (id, data) => api.put(`/incomes/${id}`, data),
  delete: (id) => api.delete(`/incomes/${id}`),
  getTotal: () => api.get('/incomes/total'),
  getByDateRange: (startDate, endDate) => 
    api.get(`/incomes/date-range?startDate=${startDate}&endDate=${endDate}`),
};

// Expense API
export const expenseAPI = {
  getAll: () => api.get('/expenses'),
  getById: (id) => api.get(`/expenses/${id}`),
  create: (data) => api.post('/expenses', data),
  update: (id, data) => api.put(`/expenses/${id}`, data),
  delete: (id) => api.delete(`/expenses/${id}`),
  getTotal: () => api.get('/expenses/total'),
  getCategoryWise: () => api.get('/expenses/category-wise'),
  getByDateRange: (startDate, endDate) => 
    api.get(`/expenses/date-range?startDate=${startDate}&endDate=${endDate}`),
};

// Dashboard API
export const dashboardAPI = {
  getSummary: () => api.get('/dashboard/summary'),
};

// Export API
export const exportAPI = {
  exportIncome: () => api.get('/export/income', { responseType: 'blob' }),
  exportExpense: () => api.get('/export/expense', { responseType: 'blob' }),
  exportSummary: () => api.get('/export/summary', { responseType: 'blob' }),
};

export default api;
