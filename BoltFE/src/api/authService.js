import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: `${API_URL}/auth`
});

// login and store JWT
const login = async (username, password) => {
  try {
    const response = await api.post('/login', { name: username, password });
    localStorage.setItem('token', response.data.token);
    return response.data;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};


// logout remove token
const logout = () => {
  localStorage.removeItem('token');
};

// get token
const getToken = () => localStorage.getItem('token');

// check if logged in
const isLoggedIn = () => !!localStorage.getItem('token');

// decoder
const getDecodedToken = () => {
  const token = localStorage.getItem('token');
  if (!token || token.split('.').length !== 3) return null; 

  try {
    const decoded = jwtDecode(token);
    return decoded;
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
};

export default {
  login,
  logout,
  getToken,
  isLoggedIn,
  getDecodedToken
};