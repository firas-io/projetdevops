import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Add auth token to requests
API.interceptors.request.use((req) => {
  if (localStorage.getItem('userInfo')) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('userInfo')).token}`;
  }
  return req;
});

export const fetchProducts = () => API.get('/products');
export const createProduct = (product) => API.post('/products', product);
export const login = (userData) => API.post('/auth/login', userData);
export const signup = (userData) => API.post('/auth/signup', userData);