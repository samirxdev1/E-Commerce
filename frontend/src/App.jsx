import React from 'react'
import Button from './components/Button'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Card from './components/Card'
import Hero from './components/Hero'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';


const App = () => {
  return (
    <>
    <div className="min-h-screen bg-gray-300">
      <BrowserRouter>
      <Navbar />
      <Hero />
      <Card />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/products" element={<Home />} />
        <Route path="/cart" element={<Home />} />
        <Route path="/profile" element={<Home />} />
      </Routes>
      <Footer />
      </BrowserRouter>
      

      
    </div>
    </>
  )
}

export default App