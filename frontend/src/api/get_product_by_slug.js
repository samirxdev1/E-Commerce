import axios from 'axios';

const getProductBySlug = async (slug) => {
    try {
        const response = await axios.get(`https://e-commerce-production-ba09.up.railway.app/v1/product/${slug}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching product by slug:', error);
        throw error;
    }
};

export default getProductBySlug;
