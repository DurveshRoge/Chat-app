import axios from 'axios';
import { Platform } from 'react-native';

// Use hardcoded URL since environment variables are causing issues
const API_URL = 'http://172.20.10.2:4000';

export function createClient(token) {
  const instance = axios.create({ baseURL: API_URL, timeout: 15000 });
  instance.interceptors.request.use((config) => {
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
  return instance;
}


