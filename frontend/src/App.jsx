import React from 'react'
import Button from './components/Button'
import Navbar from './components/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';


const App = () => {
  return (
    <>
    <div className="h-screen bg-gray-300">
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/contact" element={<Home />} />
        <Route path="/products" element={<Home />} />
        <Route path="/cart" element={<Home />} />
        <Route path="/profile" element={<Home />} />
      </Routes>
      </BrowserRouter>
      
    </div>
    </>
  )
}

export default App