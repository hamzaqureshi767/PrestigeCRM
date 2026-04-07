import api from './axiosConfig';

const authApi = {
  // Authentication
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: (refreshToken) => api.post('/auth/logout', { refreshToken }),
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
  
  // Email verification
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  
  // Password reset
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data) => api.post('/auth/reset-password', data),
  
  // User
  getMe: () => api.get('/auth/me'),
};

export default authApi;
