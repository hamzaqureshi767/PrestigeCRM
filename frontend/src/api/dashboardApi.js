import api from './axiosConfig';

const dashboardApi = {
  getOverview: (period = 'month') => api.get(`/dashboard/overview?period=${period}`),
  getFunnelData: () => api.get('/dashboard/funnel'),
  getRecentActivity: (limit = 10) => api.get(`/dashboard/activity?limit=${limit}`),
  getTasksDue: () => api.get('/dashboard/tasks'),
  getLeaderboard: (period = 'month') => api.get(`/dashboard/leaderboard?period=${period}`),
};

export default dashboardApi;
