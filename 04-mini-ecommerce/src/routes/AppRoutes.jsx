import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from '../pages/Home';
import CartPage from '../pages/CartPage';


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/cart" element={<CartPage/>} />
    </Routes>
  )
}
