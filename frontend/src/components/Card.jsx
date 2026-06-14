import React, { useEffect, useState } from 'react';
import getAllProducts from '../api/get_all_products';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        
        const data = await getAllProducts({ isFeatured: true }); 
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="p-6 bg-gray-200 min-h-screen flex flex-wrap gap-6 justify-center items-center">
        

        <div className="w-full max-w-6xl text-center px-4 mt-4">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
          Featured Products
        </h1>
        <p className="text-gray-500 text-sm mt-1">Handpicked top products for you</p>
      </div>

      {products.map((product) => (

        <div key={product.id} className="p-4 bg-white rounded-lg shadow max-w-80 w-full">

          <p className="text-gray-900 text-xl font-semibold mt-1 truncate">{product.name}</p>
          
          <div className="flex items-center gap-2 mb-3 mt-1">
            <span className="text-gray-900 font-semibold text-base">₹{product.salePrice.toFixed(2)}</span>
            <del className="text-gray-400 text-xs">₹{product.price.toFixed(2)}</del>
          </div>

          <img className="rounded-md w-full h-48 object-cover" src={product.images} alt={product.name} />

        </div>
      ))}
    </div>
  );
};

export default Home;