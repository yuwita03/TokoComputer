import React from "react";
import Label from "../utils/Label";
import { useCart } from "../features/cart/CartContext";

export default function Navba() {
  const { cart, setIsOpen } = useCart();

  return (
    <>
      <Label className="bg-black text-white" />

      <nav className="w-full border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <div className="text-xl font-bold">
            MyStore
          </div>

          {/* Menu */}
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            <li className="cursor-pointer hover:text-gray-500">Menu</li>
            <li className="cursor-pointer hover:text-gray-500">About Us</li>
            <li className="cursor-pointer hover:text-gray-500">Contact</li>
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