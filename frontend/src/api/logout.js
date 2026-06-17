import axios from 'axios';
const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';

const logoutUser = async () => {
    try {
        const response = await axios.post(`${BASE_SERVER_URL}api/auth/logout`, {}, {
            withCredentials: true, // cookie clear karne ke liye zaroori
        });
        return response.data;
    } catch (error) {
        console.error('Error logging out:', error);
        throw error;
    }
};

export default logoutUser;