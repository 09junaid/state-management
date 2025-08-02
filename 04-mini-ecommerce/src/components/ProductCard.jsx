import React from 'react'
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slice/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <>
    <div className="bg-white shadow rounded p-4">
      <img src={product.thumbnail} alt={product.title} className="w-full h-40 object-cover rounded" />
      <h2 className="text-lg font-semibold mt-2">{product.title}</h2>
      <p className="text-sm text-gray-600">${product.price}</p>
      <button
        onClick={() => dispatch(addToCart(product))}
        className="mt-2 px-4 py-1 bg-[#e5570f] text-white rounded hover:opacity-90"
      >
        Add to Cart
      </button>
    </div>
      
    </>
  )
}
