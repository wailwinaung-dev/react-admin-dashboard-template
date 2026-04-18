import { useAuthStore } from '@/stores/auth-store';
import axios from 'axios';

// Create an instance of axios with default settings
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    const { accessToken: token, expiredAt, logout } = useAuthStore.getState();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    if (expiredAt && new Date(expiredAt) < new Date()) {
      logout();

      const controller = new AbortController();
      controller.abort();
      return { ...config, signal: controller.signal };
    }
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data

    return response;
  },
  function (error) {
    console.log('Axios error interceptor:', error);
    if (error.response && error.response.status === 401) {
      // Unauthorized, log out the user
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
