import axios from 'axios';

// Check if running in Capacitor native environment
const isNative = (): boolean => {
  return (window as any).Capacitor?.isNativePlatform?.() ?? false;
};

// Determine the correct API base URL
const getBaseUrl = (): string => {
  if (isNative()) {
    // When running as native Android app
    // Use your actual backend server URL
    // For development with Android emulator, 10.0.2.2 maps to host machine's localhost
    // For physical device testing, use your computer's IP address
    return 'http://10.0.2.2:5000/api';
  }
  
  // Web browser mode
  return 'http://localhost:5000/api';
};

// Create axios instance with dynamic base URL
const API = axios.create({
  baseURL: getBaseUrl(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token in headers
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/#/auth';
    }
    return Promise.reject(error);
  }
);

export default API;

// Export base URL for socket connection
export const getSocketUrl = (): string => {
  if (isNative()) {
    return 'http://10.0.2.2:5000';
  }
  return 'http://localhost:5000';
};
