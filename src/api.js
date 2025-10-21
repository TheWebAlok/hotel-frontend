import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://hotel-backend-rho.vercel.app/api'
});

export default api;
