import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeToCart, incrementQty, decrementQty} from "../redux/slice/cartSlice";

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white shadow p-4 mb-2 rounded">
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p>${item.price} x {item.quantity}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => dispatch(decrementQty(item.id))} className="px-2">-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(incrementQty(item.id))} className="px-2">+</button>
              <button
                onClick={() => dispatch(removeToCart(item.id))}
                className="text-red-600 ml-4"
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
      <div className="mt-4 text-xl font-semibold">Total: ${total.toFixed(2)}</div>
    </div>
  );
};

export default CartPage;
