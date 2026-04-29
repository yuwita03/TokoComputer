import Products from "../data/products.json";
import ProductCard from "../features/products/ProductCard";
import React, { useRef } from "react";

import { useState } from "react";
export default function PurchaseList({ onAddToCart}){
  const scrollRef = useRef(null);
  return  (
    <>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
      >
        {Products.map((product) => (
          <div key={product.id} className="min-w-[250px] h-[320px] flex-shrink-0 snap-start">
            <ProductCard product={product} onAddToCart={onAddToCart} />
          </div>
        ))}
    </div>
    </>
  )
}