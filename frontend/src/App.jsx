import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Sign_in from './pages/Sign_in';
import Product from './pages/Product';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-300">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Home />} />
          <Route path="/contact" element={<Home />} />
          <Route path="/products" element={<Home />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Sign_in" element={<Sign_in />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/cart" element={<Home />} />
          <Route path="/profile" element={<Home />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App