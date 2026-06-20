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

     
    </div>
    
  )
}

export default Home