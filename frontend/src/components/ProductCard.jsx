import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/product/${product.slug}`)}
            className="group cursor-pointer bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden"
        >
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                    src={product.images?.[0] || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                    onClick={(e) => e.stopPropagation()}
                        className="absolute bottom-3 right-3 bg-white text-[#088178] w-9 h-9 rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <FaShoppingCart className="text-sm" />
                </button>
            </div>

            <div className="p-3">
                <span className="text-xs text-gray-400 uppercase tracking-wide">
                    {product.brand || 'SportZY'}
                </span>
                <h5 className="text-sm font-medium text-gray-800 mt-1 line-clamp-2">
                    {product.name}
                </h5>
                <div className="flex text-yellow-400 text-xs my-1.5 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                    ))}
                </div>
                <h4 className="text-base font-semibold text-gray-900">
                    ₹{product.salePrice && product.salePrice < product.price ? product.salePrice : product.price}/-
                </h4>
            </div>
        </div>
    );
};

export default ProductCard;