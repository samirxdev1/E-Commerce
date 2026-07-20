// api/login.js
import axios from 'axios';
const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-4d1c.up.railway.app/';

const loginUser = async (userData) => {
    try {
        const response = await axios.post(`${BASE_SERVER_URL}api/auth/login`, userData, {
            withCredentials: true, // refreshToken cookie ke liye zaroori
        });
        return response.data;
    } catch (error) {
        console.error('Error logging in user:', error);
        throw error;
    }
};

export default loginUser;