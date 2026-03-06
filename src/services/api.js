import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  timeout: 10000
});

// Public Endpoints
export async function fetchMarriages(params = {}) {
  const res = await api.get('/api/marriages', { params });
  return res.data;
}

export async function searchMarriages(params = {}) {
  const res = await api.get('/api/marriages/search', { params });
  return res.data;
}

export async function fetchMarriageById(id) {
  const res = await api.get(`/api/marriages/${id}`);
  return res.data;
}

export async function submitObjection(id, payload) {
  const res = await api.post(`/api/marriages/${id}/objection`, payload);
  return res.data;
}

// Auth Endpoints
export async function adminLogin(payload) {
  const res = await api.post('/api/auth/admin-login', payload);
  if (res.data.token) localStorage.setItem('adminToken', res.data.token);
  return res.data;
}

export function logout() {
  localStorage.removeItem('adminToken');
}

// Interceptor for auth
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Admin Marriage Management
export async function fetchAdminMarriages(params = {}) {
  const res = await api.get('/api/admin/marriages', { params });
  return res.data;
}

export async function createAdminMarriage(formData) {
  const res = await api.post('/api/admin/marriages', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data;
}

export async function updateAdminMarriage(id, formData) {
  const res = await api.put(`/api/admin/marriages/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data;
}

export async function deleteAdminMarriage(id) {
  const res = await api.delete(`/api/admin/marriages/${id}`);
  return res.data;
}

export async function approveAdminMarriage(id) {
  const res = await api.patch(`/api/admin/marriages/${id}/approve`);
  return res.data;
}

// Admin Objections
export async function fetchAdminObjections(params = {}) {
  const res = await api.get('/api/admin/objections', { params });
  return res.data;
}

// Analytics
export async function fetchAnalyticsOverview() {
  const res = await api.get('/api/admin/analytics/overview');
  return res.data;
}

export async function fetchAnalyticsCharts() {
  const res = await api.get('/api/admin/analytics/charts');
  return res.data;
}

export default api;

