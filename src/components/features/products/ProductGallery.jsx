import React, { useRef } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../products/ProductCard";
import ProductList from "../products/ProductList"
import Products from "../../data/products.json";

export default function ProductGallery({products,  onAddToCart }) {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <div className=" mt-8 flex gap-3">
      <div className="min-w-[250px] h-[320px] border flex-shrink-0">
        PROMO
      </div>
    <div className="relative w-full overflow-hidden">

      <button onClick={scrollLeft} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 p-3 rounded-full">
        ◀
      </button>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
      >
        {products.map((product) => (
          <div key={product.id} className="min-w-[250px] h-[320px] flex-shrink-0 snap-start">
            <ProductCard product={product} onAddToCart={onAddToCart} />
          </div>
        ))}

        <div className="min-w-[250px] h-[320px] flex-shrink-0 snap-start">
          <Link to="/catalog" className="h-full flex items-center justify-center border rounded-xl">
            See More →
          </Link>
        </div>
      </div>

      <button onClick={scrollRight} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full">
        ▶
      </button>
    </div>

    </div>
  );
}