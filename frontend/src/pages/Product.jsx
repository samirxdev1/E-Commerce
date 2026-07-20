import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaShoppingCart } from 'react-icons/fa';
import getProductBySlug from '../api/get_product_by_slug';
import getRelatedProducts from '../api/get_related_products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';   // 👈 add kiya
import { toast } from 'react-toastify';             // 👈 add kiya

const Product = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();               // 👈 add kiya

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [images, setImages] = useState([]);
    const [mainImage, setMainImage] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);

    const [relatedProducts, setRelatedProducts] = useState([]);
    const [relatedLoading, setRelatedLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await getProductBySlug(slug);
                setProduct(data);

                const imgList = data?.images?.length ? data.images : (data?.image ? [data.image] : []);
                setImages(imgList);
                setMainImage(imgList[0] || '');
                setSelectedSize('');
                setQuantity(1);
            } catch (err) {
                setError(err.response?.data?.error || 'Failed to load product.');
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchProduct();
            window.scrollTo(0, 0);
        }
    }, [slug]);

    useEffect(() => {
        const fetchRelated = async () => {
            try {
                setRelatedLoading(true);
                const data = await getRelatedProducts(slug);
                setRelatedProducts(Array.isArray(data) ? data : []);
            } catch (err) {
                setRelatedProducts([]);
            } finally {
                setRelatedLoading(false);
            }
        };

        if (slug) {
            fetchRelated();
        }
    }, [slug]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px] text-lg text-gray-600">
                Loading...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center min-h-[400px] text-lg text-red-600">
                Error: {error}
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex justify-center items-center min-h-[400px] text-lg text-gray-600">
                Product not found.
            </div>
        );
    }

    const sizes = product.sizes?.length ? product.sizes : ['S', 'M', 'L', 'XL', 'XXL'];
    const isOnSale = product.salePrice && product.salePrice < product.price;

    const handleBuyNow = () => {
        if (!selectedSize) {
            alert('Please select a size first');
            return;
        }
        navigate('/checkout', {
            state: {
                items: [{ ...product, size: selectedSize, quantity }],
            },
        });
    };

    // 👇 naya function add kiya
    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.error('Please select a size first');
            return;
        }
        addToCart({ ...product, size: selectedSize, quantity });
        toast.success(`${product.name} added to cart!`, {
            position: 'bottom-right',
            autoClose: 2000,
        });
    };

    return (
        <div className="mt-10 mb-50">
            <section className="flex flex-col md:flex-row gap-10 mt-5 px-4 md:px-12">
                {/* Image gallery */}
                <div className="w-full md:w-1/2">
                    <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                        <img
                            src={mainImage}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {images.length > 1 && (
                        <div className="flex gap-3 mt-4">
                            {images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setMainImage(img)}
                                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                                        mainImage === img
                                            ? 'border-[#088178] ring-2 ring-[#088178]/30'
                                            : 'border-gray-200 hover:border-gray-400'
                                    }`}
                                >
                                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product details */}
                <div className="w-full md:w-1/2 pt-[10px] md:pt-[30px]">
                    <h6 className="text-sm text-gray-500 mb-1">
                        Home / {product.category}
                    </h6>

                    <h4 className="text-2xl font-semibold mb-2">{product.name}</h4>

                    <div className="flex items-center gap-3 mb-3">
                        <h2 className="text-xl font-medium">
                            ₹{isOnSale ? product.salePrice : product.price}/-
                        </h2>
                        {isOnSale && (
                            <span className="text-gray-400 line-through text-base">
                                ₹{product.price}/-
                            </span>
                        )}
                    </div>

                    <p className={`text-sm mb-4 font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </p>

                    {/* Size selector */}
                    <div className="mb-5">
                        <p className="text-sm font-medium text-gray-700 mb-2">Select Size</p>
                        <div className="flex flex-wrap gap-2">
                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`min-w-[44px] h-11 px-3 rounded-lg border text-sm font-medium transition-all ${
                                        selectedSize === size
                                            ? 'bg-[#343434] text-white border-[#000000]'
                                            : 'bg-white text-gray-700 border-gray-300 hover:border-[#000000] hover:text-[#088178]'
                                    }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity selector */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                            <button
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                className="w-10 h-11 text-lg text-gray-600 hover:bg-gray-100"
                            >
                                −
                            </button>
                            <input
                                type="number"
                                min="1"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                                className="w-12 h-11 text-center focus:outline-none"
                            />
                            <button
                                onClick={() => setQuantity((q) => q + 1)}
                                className="w-10 h-11 text-lg text-gray-600 hover:bg-gray-100"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Buy Now + Add to Cart */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleBuyNow}
                            disabled={!product.inStock}
                            className="flex-1 flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <FaShoppingBag className="text-base" />
                            Buy Now
                        </button>

                        <button
                            onClick={handleAddToCart}      // 👈 connect kiya
                            disabled={!product.inStock}
                            className="flex-1 flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <FaShoppingCart className="text-base" />
                            Add to Cart
                        </button>
                    </div>

                    <h4 className="pt-10 pb-3 text-lg font-semibold">Product Details</h4>
                    <span className="text-sm leading-[25px] text-gray-700">
                        {product.description}
                    </span>
                </div>
            </section>

            {/* Related products */}
            {!relatedLoading && Array.isArray(relatedProducts) && relatedProducts.length > 0 && (
                <section className="mt-16 px-4 md:px-12">
                    <h2 className="text-xl font-semibold mb-1">You May Also Like</h2>
                    <p className="text-sm text-gray-500 mb-5">Check out these products too</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {relatedProducts.map((item) => (
                            <ProductCard key={item.slug} product={item} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default Product;