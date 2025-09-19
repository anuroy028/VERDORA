import React from "react";
import Heroimage from "../images/Heroimage.png";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

const Homepage = () => {
  return (
    <>
      <section className="w-full h-auto min-h-screen bg-white">
        <div className="w-full h-auto min-h-screen flex flex-col md:flex-row items-center justify-center gap-6 px-7">
          
          {/* Image Section */}
          <div className="h-[40%] md:h-[70%] w-full md:w-[50%] flex justify-center">
            <img src={Heroimage} alt="heroimage" className="rounded-md max-w-full h-auto" />
          </div>
          
          {/* Text Section */}
          <div className="h-auto md:h-[70%] w-full md:w-[50%] flex flex-col gap-4 mt-10 md:mt-30 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-green-600">Verdora</h1>
            <h2 className="text-xl md:text-2xl font-black text-black">
              Welcome to Verdora: Where you can Green up your space.
            </h2>
            <p className="text-lg md:text-2xl text-gray-700">
              Explore our lush collection of plants to elevate your living
              space. From vibrant succulents to elegant ferns, find the perfect
              green companions to breathe life into your home.
            </p>
            <h2 className="text-2xl md:text-3xl text-black">Let's grow together!</h2>

            {/* Button */}
            <div className="flex justify-center md:justify-start">
              <Link to={'/product'} className="group flex items-center gap-2 rounded-md p-4 bg-green-700 text-black text-xl md:text-2xl cursor-pointer hover:text-white transition-colors">
                <span>Our Products</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
        <ProductCard/>
      </section>
    </>
  );
};

export default Homepage;
