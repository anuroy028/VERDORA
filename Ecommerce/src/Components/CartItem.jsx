import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "./Cart";
import { Link } from "react-router-dom";

const CartItem = () => {
  const [cartTotal, setCartTotal] = useState(0);
  const { cartItems, removeFromCart, addToCart, getCartTotal } =
    useContext(CartContext);

  useEffect(() => {
    const cartTotal = getCartTotal();
    setCartTotal(cartTotal);
  }, [cartItems]);

  return (
    <div className="p-6">
      {cartItems.length === 0 ? (
        <div>
          <p className="text-black font-bold items-center flex justify-center text-4xl">
            Your cart is empty 🛒
          </p>
          <Link
            to="/product"
            className="flex items-center justify-center mt-6 p-4 bg-black text-white text-3xl rounded-md"
          >
            Continue Shopping...
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              {/* Product Image */}
              <img
                className="p-4 rounded-t-lg w-full h-56 object-contain"
                src={item.image}
                alt={item.title}
              />

              {/* Card Body */}
              <div className="px-5 pb-5">
                <h5 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                  {item.title}
                </h5>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                  {item.description}
                </p>

                {/* Ratings */}
                <div className="flex items-center mt-3">
                  {Array.from({ length: Math.floor(item.rating) }).map(
                    (_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-yellow-400"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                      >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                      </svg>
                    )
                  )}
                  <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    {item.rating}
                  </span>
                </div>

                {/* Price + Add to Cart */}
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    ${item.price}
                  </span>

                  {/* Cart Controls */}
                  {item.quantity === 0 ? (
                    <button
                      onClick={() => addToCart(item)}
                      className="px-4 py-2 text-sm font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                    >
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => removeFromCart(item)}
                        className="px-3 py-1 text-lg font-bold bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                      >
                        −
                      </button>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => addToCart(item)}
                        className="px-3 py-1 text-lg font-bold bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div>
            <button
              onClick={() => getCartTotal(item)}
              className="w-full px-6 py-3 mt-4 text-lg font-semibold text-white bg-blue-600 rounded-2xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300 ease-in-out"
            >
              Order Summary: ₹{cartTotal}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItem;
