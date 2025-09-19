import React, { useContext, useEffect, useState } from "react";
import Logo from "../images/verdoralogo.svg";
import { FaCartShopping } from "react-icons/fa6";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartContext } from "./Cart";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [Total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const { cartItems, totalCartItems, removeFromCart, addToCart } =
    useContext(CartContext);
  useEffect(() => {
    const total = totalCartItems();
    setTotal(total);
  }, [cartItems]);

  const itemIds = [];
  cartItems.map((item) => {
    itemIds.push(item.id);
  });

  const toggle = () => {
    console.log(open);

    setOpen((open) => !open);
  };
  return (
    <>
      <header className="sticky top-0 w-full h-[65px] bg-gray-900 z-50">
        <div className="flex justify-between items-center px-8 h-[65px] py-5">
          {/* Logo */}
          <Link to="" className="product">
            <img src={Logo} alt="logo" className="w-full h-18" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center gap-5">
            <div className="text-white text-2xl">
              <Link to={"/product"} className="cursor-pointer">
                Product
              </Link>
            </div>
            <div className="text-white text-2xl">
              <button className="cursor-pointer">Contact</button>
            </div>
            <div className="relative">
              <button className="cursor-pointer">
                <Link to="/Cart"><FaCartShopping size={30} color="white" /></Link>
              </button>
              {Total && (
                <p className="text-white absolute bottom-6 left-8">{Total}</p>
              )}
            </div>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? (
                <FaTimes size={28} color="white" />
              ) : (
                <FaBars size={28} color="white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden flex flex-col items-center gap-6 bg-gray-800 py-6">
            <div className="text-white text-2xl">
              <Link to={"/product"} className="cursor-pointer">
                Product
              </Link>
            </div>
            <div className="text-white text-2xl">
              <button className="cursor-pointer">Contact</button>
            </div>
            <div className="cursor-pointer">
              <FaCartShopping size={30} color="white" />
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
