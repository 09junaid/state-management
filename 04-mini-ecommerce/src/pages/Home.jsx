import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import axios from 'axios';

export default function Home() {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("");

  const fetchProducts = async () => {
  const response = await axios.get("https://dummyjson.com/products");
  setProducts(response.data.products); // get only the products array
};


  useEffect(()=>{
    fetchProducts();
  },[])

  // filter products by category
  const filteredProducts=category?products.filter((product)=>product.category===category):products;
  return (
    <>
      <div className="p-6">
        <h1 className="text-3xl font-semibold mb-4">All Products</h1>
        <div className="mb-4">
        <select onChange={(e) => setCategory(e.target.value)} className="p-2 rounded border">
          <option value="">All Categories</option>
          <option value="beauty">beauty</option>
          <option value="fragrances">fragrances</option>
          <option value="furniture">furniture</option>
        </select>
      </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      </div>
    </>
  )
}
