import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Public endpoints ────────────────────────────────────
export const fetchNews    = (params = {}) => API.get('/news',    { params });
export const fetchNewsById = (id)         => API.get(`/news/${id}`);
export const fetchGallery  = (category)  => API.get('/gallery',  { params: category ? { category } : {} });
export const fetchStats    = ()          => API.get('/stats');
export const submitContact = (data)      => API.post('/contact', data);

// ── Admin endpoints (require x-admin-key header) ────────
const adminRequest = (key) => axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
});

export const adminCreateNews    = (key, data) => adminRequest(key).post('/news', data);
export const adminUpdateNews    = (key, id, data) => adminRequest(key).put(`/news/${id}`, data);
export const adminDeleteNews    = (key, id) => adminRequest(key).delete(`/news/${id}`);
export const adminAddGallery    = (key, data) => adminRequest(key).post('/gallery', data);
export const adminDeleteGallery = (key, id) => adminRequest(key).delete(`/gallery/${id}`);
export const adminGetContacts   = (key, params) => adminRequest(key).get('/contact', { params });
export const adminMarkRead      = (key, id) => adminRequest(key).patch(`/contact/${id}/read`);
export const adminUpdateStat    = (key, statKey, data) => adminRequest(key).put(`/stats/${statKey}`, data);

export default API;
