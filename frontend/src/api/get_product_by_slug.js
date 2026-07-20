import axios from 'axios';
const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://localhost:3000/';

const getProductBySlug = async (slug) => {
    try {
        const response = await axios.get(`${BASE_SERVER_URL}v1/product/${slug}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching product by slug:', error);
        throw error;
    }
};

export default getProductBySlug;
