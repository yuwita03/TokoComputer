import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="relative border p-4 rounded w-full h-full">
      <h3>{product.name}</h3>
      <p>{product.price}</p>

      {product.discount && (
      <p>DISKON : {product.discount.type === 'percent'
        ?`${product.discount.value}%`
      :`-Rp${product.discount.value}`}</p>
      )}

      <button className="absolute right-0 bottom-0 p-5" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}