// components/ProductCard.jsx
import { useCart } from "../cart/CartContext";
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 object-contain mb-3"
      />

      <h3 className="text-sm font-semibold line-clamp-2">
        {product.name}
      </h3>

      <p className="text-red-500 font-bold mt-2">
        Rp {product.price.toLocaleString()}
      </p>

      <button onClick={()=>addToCart(product)}className="mt-auto bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
        + Tambah
      </button>
    </div>
  );
}