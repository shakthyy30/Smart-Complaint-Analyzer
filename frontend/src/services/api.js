import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Complaint APIs
export const submitComplaint = (data) => api.post('/complaints', data);
export const getComplaints = (params) => api.get('/complaints', { params });
export const updateComplaintStatus = (id, status) => api.patch(`/complaints/${id}/status`, { status });
export const getAnalytics = () => api.get('/complaints/analytics');

// Auth APIs
export const loginAdmin = (credentials) => api.post('/auth/login', credentials);
export const setupAdmin = (credentials) => api.post('/auth/setup', credentials);

export default api;
