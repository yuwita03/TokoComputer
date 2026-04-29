import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import ProductItem from "./ProductCard";
import SearchBar from "../../utils/SearchBar";
import Products from '../../data/products.json'
import ProductGallery from "./ProductGallery";

export default function ProductList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // category unik
  const categories = ["All", ...new Set(Products.map(p => p.category))];

  // filter
  const filteredProducts = Products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || product.category === category;

    return matchSearch && matchCategory;
  });

  // limit
  const limitedProducts = filteredProducts.slice(0, 5);


  return (
    <section className="w-full py-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* FILTER & SEARCH */}
        <div className="flex flex-wrap gap-4 items-center">
          <p className="font-semibold">Categories:</p>

          <div className="flex gap-2 flex-wrap">
            {categories.map((cart) => (
              <button
                key={cart}
                onClick={() => setCategory(cart)}
                className={`px-3 py-1 rounded-md border ${
                  category === cart
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                {cart}
              </button>
            ))}
          </div>

          <div className="ml-auto">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>

      <ProductGallery 
        products={limitedProducts}
      />

      </div>
    </section>
  );
}