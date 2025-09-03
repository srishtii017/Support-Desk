import axios from 'axios';

// Use environment variable so it works in dev + prod
// Fallback to localhost:5000 if not set
const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:5000';
const API_URL = `${API_BASE_URL}/api/users`;

// Register user
const register = async (userData) => {
  try {
    const response = await axios.post(API_URL, userData);

    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }

    return response.data;
  } catch (error) {
    // Throw a readable error for Redux slice
    throw error.response?.data?.message || error.message || 'Network Error';
  }
};

// Login user
const login = async (userData) => {
  try {
    console.log(API_URL)
    const response = await axios.post(`${API_URL}/login`, userData);

    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.message || 'Network Error';
  }
};

// Logout
const logout = () => {
  localStorage.removeItem('user');
};

const authService = { register, login, logout };

export default authService;
