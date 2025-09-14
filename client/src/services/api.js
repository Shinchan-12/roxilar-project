// client/src/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  aithCredentials: false,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (err) => Promise.reject(err));

// convenience wrappers
export const submitRating = (payload) => api.post('/ratings', payload);
export const getRatingsForStore = (storeId) => api.get(`/ratings/store/${storeId}`);
export const updateRatingById = (id, payload) => api.put(`/ratings/${id}`, payload);
export const deleteRatingById = (id) => api.delete(`/ratings/${id}`);

export default api;
