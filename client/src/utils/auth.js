import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

// Get token from localStorage
export const getToken = () => {
  return localStorage.getItem('token');
};

// Set token in localStorage
export const setToken = (token) => {
  localStorage.setItem('token', token);
};

// Remove token from localStorage
export const removeToken = () => {
  localStorage.removeItem('token');
};

// Get auth header with token
export const getAuthHeader = () => {
  const token = getToken();
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// API functions
export const register = async (name, email, password) => {
  const response = await axios.post(`${API_URL}/register`, {
    name,
    email,
    password,
  });
  if (response.data.token) {
    setToken(response.data.token);
  }
  return response.data;
};

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, {
    email,
    password,
  });
  if (response.data.token) {
    setToken(response.data.token);
  }
  return response.data;
};

export const getProfile = async () => {
  const response = await axios.get(`${API_URL}/profile`, getAuthHeader());
  return response.data;
};

export const logout = () => {
  removeToken();
};

