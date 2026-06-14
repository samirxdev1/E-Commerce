import React, { useEffect, useState } from 'react'
import getAllProducts from '../api/get_all_products';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Banner from '../components/Banner';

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
      <Hero />
      <Card />
      <Banner />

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
    </div>
    
  )
}

export default Home