import axios from 'axios';

const ENV_API_ORIGIN = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace(/\/$/, '')
  : '';

const RUNTIME_API_ORIGIN =
  !ENV_API_ORIGIN &&
  typeof window !== 'undefined' &&
  /^(www\.)?prikshitainteriors\.com$/i.test(window.location.hostname)
    ? `${window.location.protocol}//api.prikshitainteriors.com`
    : '';

const API_ORIGIN = ENV_API_ORIGIN || RUNTIME_API_ORIGIN;

const api = axios.create({
  baseURL: API_ORIGIN ? `${API_ORIGIN}/api` : '/api',
  withCredentials: true,
});

export const resolveMediaUrl = (url) => {
  if (!API_ORIGIN || typeof url !== 'string') return url;
  if (url.startsWith('/uploads/brand/') || url.startsWith('/uploads/seed/')) {
    return url;
  }
  return url.startsWith('/uploads/') ? `${API_ORIGIN}${url}` : url;
};

function resolveMediaUrls(payload) {
  if (!API_ORIGIN || payload === null || payload === undefined) return payload;
  if (typeof payload === 'string') {
    return resolveMediaUrl(payload);
  }
  if (Array.isArray(payload)) {
    return payload.map(resolveMediaUrls);
  }
  if (typeof payload === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(payload)) {
      out[k] = resolveMediaUrls(v);
    }
    return out;
  }
  return payload;
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('prikshita_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use((response) => {
  if (API_ORIGIN && response?.data) {
    response.data = resolveMediaUrls(response.data);
  }
  return response;
});

export default api;
