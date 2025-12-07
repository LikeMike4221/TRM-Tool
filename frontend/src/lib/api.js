import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', new URLSearchParams({
    username: data.email,
    password: data.password
  }), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }),
  getMe: () => api.get('/auth/me'),
};

export const analysisAPI = {
  runAnalysis: (data) => api.post('/analysis/run', data),
  runCustomAnalysis: (data) => api.post('/analysis/run-custom', data),
  getHistory: (limit = 20) => api.get(`/analysis/history?limit=${limit}`),
  getAnalysis: (id) => api.get(`/analysis/${id}`),
};

export const dataAPI = {
  getTodaysRaces: (track) => api.get(`/data/todays-races${track ? `?track=${track}` : ''}`),
  getRaceCard: (track, raceNumber) => api.get(`/data/race-card/${track}/${raceNumber}`),
  autoFetchRace: (track, raceNumber) => api.get(`/data/auto-fetch/${track}/${raceNumber}`),
  getTodaysMeetings: () => api.get('/data/todays-meetings'),
  getTomorrowsMeetings: () => api.get('/data/tomorrows-meetings'),
  getMeetingRaces: (track, date) => api.get(`/data/meeting/${track}${date ? `?date=${date}` : ''}`),
  runFullMeeting: (data) => api.post('/analysis/run-meeting', data),
};

export const subscriptionAPI = {
  getPlans: () => api.get('/subscription/plans'),
  getInfo: () => api.get('/subscription/info'),
  createCheckout: (data) => api.post('/subscription/create-checkout', data),
};

export const statsAPI = {
  getDashboard: () => api.get('/stats/dashboard'),
};

export default api;
