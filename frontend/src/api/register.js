import axios from 'axios';
const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';

const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${BASE_SERVER_URL}api/auth/register`, userData, {
            withCredentials: true,
        });
        return response.data;
    } catch (error) {
        console.error('Error registering user:', error.response?.data || error.message);
        throw error;
    }
};

export default registerUser;
