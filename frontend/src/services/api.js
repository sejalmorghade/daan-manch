import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

const getCookie = (name) => {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : null;
};

let csrfTokenCache = null;

export const ensureCsrfToken = async () => {
  const fromCookie = getCookie('XSRF-TOKEN');
  if (fromCookie) {
    csrfTokenCache = fromCookie;
    return fromCookie;
  }
  if (csrfTokenCache) return csrfTokenCache;

  const res = await api.get('/auth/csrf-token');
  csrfTokenCache = res.data?.data?.csrfToken || getCookie('XSRF-TOKEN');
  return csrfTokenCache;
};

api.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toUpperCase();
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    let token = getCookie('XSRF-TOKEN') || csrfTokenCache;
    if (!token && !config.url?.includes('/auth/csrf-token')) {
      try {
        token = await ensureCsrfToken();
      } catch {
        // Let backend handle if unavailable
      }
    }
    if (token) {
      config.headers['X-CSRF-Token'] = token;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'An unexpected error occurred.';
    return Promise.reject({
      ...error,
      message,
      status: error.response?.status
    });
  }
);

export default api;
