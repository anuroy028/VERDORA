import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { CartContext } from "./Cart";

const ProductCard = () => {
  const [data, setData] = useState([]);
  const [cart, setcart] = useState([]);
  const { cartItems, addToCart,removeFromCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/products");
        setData(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);

  const itemIds = [];
  cartItems.map((item) => {
    itemIds.push(item.id);
  });
  return (
    <>
      <h1 className="flex items-center justify-center text-4xl text-black font-bold mb-5">
        Available Plants for Sell
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
          >
            <a href="#">
              <img
                className="p-4 rounded-t-lg w-full h-48 object-contain"
                src={item.image}
                alt={item.title}
              />
            </a>
            <div className="px-5 pb-5">
              <a href="#">
                <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                  {item.title}
                </h5>
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                {item.description}
              </p>
              <div className="flex items-center mt-2.5 mb-5">
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.floor(item.rating) }).map(
                    (_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-yellow-300"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                      >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                      </svg>
                    )
                  )}
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-sm ms-3">
                  {item.rating}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  ${item.price}
                </span>

                {!itemIds.includes(item.id) ? (
                  <button
                    onClick={() => addToCart(item)}
                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700"
                  >
                    Add to cart
                  </button>
                ) : (
                  <div className="flex items-center space-x-3">
                     <button
                      onClick={() => addToCart(item)}
                      className="px-3 py-1 text-lg font-bold bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      +
                    </button>
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      {
                        cartItems.find((cartItem) => cartItem.id === item.id)
                          ?.quantity
                      }
                    </span>
                   <button
                      onClick={() => removeFromCart(item)}
                      className="px-3 py-1 text-lg font-bold bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      -
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductCard;
