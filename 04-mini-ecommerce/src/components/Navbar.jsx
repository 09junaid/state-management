import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from "react-redux";

export default function Navbar() {
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <>
    <nav className="bg-[#001e42] text-white px-6 py-4 flex justify-between items-center shadow">
    <Link to="/" className="text-2xl font-bold text-[#e5570f]">Ecommerce</Link>
     <Link to="/cart" className="relative">
        🛒
        {totalQuantity > 0 && (
          <span className="absolute -top-2 -right-2 text-xs bg-red-600 px-2 py-0.5 rounded-full">
            {totalQuantity}
          </span>
        )}
      </Link>
    </nav>
    </>
  )
}
