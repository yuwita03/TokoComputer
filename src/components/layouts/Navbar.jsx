import React from "react";
import Label from "../utils/Label";
import { useCart } from "../features/cart/CartContext";
import { Link, Route } from "react-router-dom";

export default function Navbar() {
  const { cart, setIsOpen } = useCart();

  return (
    <>
      <Label className="bg-black text-white" />

      <nav className="w-full border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="text-xl font-bold">
            MyStore
          </Link>

          {/* Menu */}
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            <li className="cursor-pointer hover:text-gray-500"><Link to="/catalog">Catalog</Link></li>
            <li className="cursor-pointer hover:text-gray-500"><Link to="/about">About Us</Link></li>
            <li className="cursor-pointer hover:text-gray-500"><Link to="/contact">Contact</Link></li>
          </ul>

          {/* Right */}
          <div className="flex gap-5 items-center">
            
            {/* Cart */}
            <button 
              onClick={() => setIsOpen(true)}
              className="relative"
            >
              Cart 🛒
              <span className="absolute -top-2 -right-3 text-xs bg-red-500 text-white rounded-full px-2">
                {cart.length}
              </span>
            </button>

            {/* Login */}
            <button className="text-sm font-medium hover:text-gray-500">
              Login
            </button>
          </div>

        </div>
      </nav>
    </>
  );
}