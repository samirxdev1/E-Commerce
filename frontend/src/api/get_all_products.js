import axios from 'axios';
const getAllProducts = async () => {
    try {
        const response = await axios.get('https://e-commerce-production-ba09.up.railway.app/v1/products');
        return response.data;
    } catch (error) {
        console.error('Error fetching all products:', error);
        throw error;
    }
};

export default getAllProducts;