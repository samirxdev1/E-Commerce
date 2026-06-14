import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import getProductBySlug from '../api/get_product_by_slug';

const Product = () => {
    const { slug } = useParams(); // Get slug from URL: /product/:slug

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const data = await getProductBySlug(slug);
                setProduct(data);
            } catch (err) {
                setError(err.response?.data?.error || 'Failed to load product.');
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchProduct();
        }
    }, [slug]); // Re-fetch if slug changes

    if (loading) return <div>Loading...</div>;
    if (error)   return <div>Error: {error}</div>;
    if (!product) return <div>Product not found.</div>;

    return (
        <div>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p>Price: ₹{product.price}</p>
            {product.salePrice && product.salePrice < product.price && (
                <p>Sale Price: ₹{product.salePrice}</p>
            )}
            <p>Category: {product.category}</p>
            <p>In Stock: {product.inStock ? 'Yes' : 'No'}</p>
            {product.images?.map((img, i) => (
                <img key={i} src={img} alt={product.name} />
            ))}
        </div>
    );
};

export default Product;