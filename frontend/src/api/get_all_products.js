import axios from 'axios';
const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';
const getAllProducts = async () => {
    try {
        const response = await axios.get(`${BASE_SERVER_URL}v1/products`);
        return response.data;
    } catch (error) {
        console.error('Error fetching all products:', error);
        throw error;
    }
};

export default getAllProducts;
