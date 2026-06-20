import getAllProducts from './get_all_products';

const getRelatedProducts = async (currentSlug, limit = 4) => {
    try {
        const allProducts = await getAllProducts();

        if (!Array.isArray(allProducts)) return [];

        return allProducts
            .filter((product) => product.slug !== currentSlug)
            .slice(0, limit);
    } catch (error) {
        console.error('Error fetching related products:', error);
        return [];
    }
};

export default getRelatedProducts;