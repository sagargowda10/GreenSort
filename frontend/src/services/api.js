import axios from 'axios';

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || 'https://greensort.onrender.com').replace(/\/$/, ''),
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  try {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    if (userInfo.token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
  } catch {
    localStorage.removeItem('userInfo');
  }
  return config;
});

export default api;
