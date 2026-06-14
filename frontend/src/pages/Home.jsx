import React, { useEffect, useState } from 'react'
import getAllProducts from '../api/get_all_products';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
        console.log('Fetched products:', data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="h-screen bg-zinc-800 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-white">Hero Section</h1>
      </div>

      {/* Block 1 */}
      <div className="h-screen bg-zinc-800 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 1</h2>
      </div>

      {/* Block 2 */}
      <div className="h-screen bg-zinc-800 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 2</h2>
      </div>

      {/* Block 3 */}
      <div className="h-screen bg-zinc-800 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 3</h2>
      </div>

      {/* Block 4 */}
      <div className="h-screen bg-zinc-800 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 4</h2>
      </div>

      {/* Block 5 */}
      <div className="h-screen bg-zinc-800 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 5</h2>
      </div>

      <div className="h-full  bg-zinc-800 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">
          {products.map((product, i) => (
            <div key={product.id}>
              <span>{i + 1}</span>
              <img src={product.images} alt={product.name} className="w-32 h-32 object-cover" />
              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <del>₹{product.price.toFixed(2)}</del>
              <span className="text-green-500 font-bold p-3">₹{product.salePrice.toFixed(2)}</span>
            </div>
          ))}
        </h2>
      </div>
    </div>
    
  )
}

export default Home