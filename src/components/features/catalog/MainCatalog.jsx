import { useState } from "react";
import Products from "../../data/products.json";
import ProductCard from "../catalog/ProductCard";
import CategorySidebar from "../catalog/CategorySideBar";

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(Products.map(p => p.category))];

  const filteredProducts = Products.filter((product) => {
    return selectedCategory === "All" || product.category === selectedCategory;
  });

  return (
    <div className="flex gap-6 p-6 bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <CategorySidebar
        categories={categories}
        selected={selectedCategory}
        setSelected={setSelectedCategory}
      />

      {/* Product Grid */}
      <div className="flex-1">
        <div className="grid grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}