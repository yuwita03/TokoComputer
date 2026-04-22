import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Strawberry Dream", desc: "Fresh strawberries on vanilla sponge", price: 85000, cat: "cake", icon: "🍓", tag: "Best Seller" },
  { id: 2, name: "Choco Fudge Cake", desc: "Rich dark chocolate layers", price: 95000, cat: "cake", icon: "🍫", tag: "Popular" },
  { id: 3, name: "Matcha Cheese", desc: "Japanese matcha meets cream cheese", price: 110000, cat: "cake", icon: "🍵", tag: "New" },
  { id: 4, name: "Caramel Toast", desc: "Buttery caramel on artisan bread", price: 42000, cat: "bread", icon: "🍞", tag: "Daily" },
  { id: 5, name: "Club Sandwich", desc: "Triple-decker with veggies & mayo", price: 55000, cat: "sandwich", icon: "🥪", tag: "Fresh" },
  { id: 6, name: "Choco Chip Cookies", desc: "Classic crispy-chewy cookies", price: 38000, cat: "cookie", icon: "🍪", tag: "Favorite" },
  { id: 7, name: "Muffin Blueberry", desc: "Bursting with fresh blueberries", price: 32000, cat: "cake", icon: "🫐", tag: "Fresh" },
  { id: 8, name: "Croissant Almond", desc: "Flaky pastry with almond cream", price: 48000, cat: "bread", icon: "🥐", tag: "Premium" },
];

const CATEGORIES = [
  { id: "all", label: "All", icon: "🍽️" },
  { id: "cake", label: "Cakes", icon: "🎂" },
  { id: "sandwich", label: "Sandwich", icon: "🥪" },
  { id: "cookie", label: "Cookies", icon: "🍪" },
  { id: "bread", label: "Bread", icon: "🍞" },
];

const fmt = (n) => "Rp " + n.toLocaleString("id-ID");

// ─── Navbar ───────────────────────────────────────────────


// ─── Hero ─────────────────────────────────────────────────
function Hero() {
  return (
    <section className="bg-gradient-to-br from-orange-50 to-rose-50 px-6 py-12 flex items-center gap-8">
      <div className="flex-1">
        <p className="text-xs text-rose-400 font-semibold tracking-widest uppercase mb-2">✦ Fresh Every Day</p>
        <h1 className="font-serif text-4xl font-bold text-stone-800 leading-tight mb-3">
          The Perfect <span className="text-rose-400">Baked</span>
          <br />Cake Everyday!
        </h1>
        <p className="text-sm text-stone-500 leading-relaxed mb-5 max-w-xs">
          Handcrafted with love using only the finest ingredients. From our oven to your table.
        </p>
        <button
          onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
          className="bg-rose-400 hover:bg-rose-500 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
        >
          Shop Now
        </button>
      </div>
      <div className="text-8xl hidden md:block select-none">🎂</div>
    </section>
  );
}

// ─── Category Filter ──────────────────────────────────────
function CategoryFilter({ active, onChange }) {
  return (
    <div className="bg-white border-b border-rose-100 px-6 py-4">
      <h2 className="font-serif text-lg font-semibold text-stone-800 mb-3">Browse by Category</h2>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => onChange(c.id)}
            className={`flex-none flex flex-col items-center gap-1 px-4 py-2 rounded-xl border-2 text-xs font-medium transition-all min-w-[72px]
              ${active === c.id
                ? "border-rose-400 bg-rose-50 text-rose-500"
                : "border-rose-100 bg-orange-50 text-stone-400 hover:border-rose-300"
              }`}
          >
            <span className="text-2xl">{c.icon}</span>
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Product Card ─────────────────────────────────────────
function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="bg-white border border-rose-100 rounded-2xl overflow-hidden hover:border-rose-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
      <div className="w-full h-32 bg-orange-50 flex items-center justify-center text-5xl select-none">
        {product.icon}
      </div>
      <div className="p-3">
        <p className="text-xs uppercase tracking-widest text-rose-400 font-semibold mb-0.5">{product.tag}</p>
        <p className="font-serif text-sm font-semibold text-stone-800 leading-snug mb-1">{product.name}</p>
        <p className="text-xs text-stone-400 leading-relaxed mb-2">{product.desc}</p>
        <p className="text-base font-semibold text-rose-400 mb-3">{fmt(product.price)}</p>
        <button
          onClick={handleAdd}
          className={`w-full py-2.5 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2 transition-all duration-200
            ${added ? "bg-emerald-500 scale-95" : "bg-rose-400 hover:bg-rose-500 active:scale-95"}`}
        >
          {added ? "✓ Ditambahkan!" : "🛒 Tambah ke Cart"}
        </button>
      </div>
    </div>
  );
}

// ─── Product List ─────────────────────────────────────────
function ProductList({ onAdd }) {
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("default");

  const filtered = PRODUCTS
    .filter((p) => cat === "all" || p.cat === cat)
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div>
      <CategoryFilter active={cat} onChange={setCat} />
      <section id="products" className="px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-lg font-semibold text-stone-800">Our Products</h2>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-xs border border-rose-100 rounded-lg px-3 py-1.5 text-stone-500 bg-white outline-none cursor-pointer"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Harga: Termurah</option>
            <option value="price-desc">Harga: Termahal</option>
            <option value="name">Nama A–Z</option>
          </select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Cart Item ────────────────────────────────────────────
function CartItem({ item, onRemove, onQty }) {
  return (
    <div className="flex gap-3 py-3 border-b border-rose-50 items-start">
      <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
        {item.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-stone-800 truncate">{item.name}</p>
        <p className="text-xs text-rose-400 font-semibold mb-1">{fmt(item.price)}</p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onQty(item.id, -1)}
            className="w-6 h-6 rounded-full bg-orange-50 text-rose-400 font-bold text-sm flex items-center justify-center hover:bg-rose-100 transition-colors"
          >
            −
          </button>
          <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
          <button
            onClick={() => onQty(item.id, 1)}
            className="w-6 h-6 rounded-full bg-orange-50 text-rose-400 font-bold text-sm flex items-center justify-center hover:bg-rose-100 transition-colors"
          >
            +
          </button>
        </div>
      </div>
      <button
        onClick={() => onRemove(item.id)}
        className="text-stone-300 hover:text-rose-400 transition-colors text-lg leading-none mt-0.5"
      >
        ✕
      </button>
    </div>
  );
}

// ─── Cart Sidebar ─────────────────────────────────────────
function CartSidebar({ open, cart, onClose, onRemove, onQty }) {
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const delivery = cart.length > 0 ? 15000 : 0;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-stone-900/40 z-40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />
      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-80 bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-rose-100">
          <h2 className="font-serif text-xl font-semibold text-stone-800">🛒 Your Cart</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center border border-rose-100 rounded-lg text-stone-400 hover:text-rose-400 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center pb-12">
              <span className="text-5xl mb-3">🛒</span>
              <p className="text-stone-500 text-sm font-medium">Cart masih kosong</p>
              <p className="text-stone-400 text-xs mt-1">Yuk pilih produk favorit kamu!</p>
            </div>
          ) : (
            <div>
              {cart.map((item) => (
                <CartItem key={item.id} item={item} onRemove={onRemove} onQty={onQty} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-5 py-4 border-t border-rose-100">
            <div className="flex justify-between text-sm text-stone-500 mb-1">
              <span>Subtotal</span>
              <span>{fmt(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-stone-500 mb-3">
              <span>Ongkir</span>
              <span>{fmt(delivery)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-stone-800 mb-4">
              <span>Total</span>
              <span className="text-rose-400">{fmt(subtotal + delivery)}</span>
            </div>
            <button className="w-full bg-rose-400 hover:bg-rose-500 text-white text-sm font-semibold py-3 rounded-2xl transition-colors">
              Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── Toast ────────────────────────────────────────────────
function Toast({ message }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-800 text-white text-sm font-medium px-5 py-2.5 rounded-full z-50 whitespace-nowrap shadow-lg transition-all duration-300 ${
        message ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {message}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────
export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  const cartCount = cart.reduce((s, x) => s + x.qty, 0);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === product.id);
      if (existing) return prev.map((x) => x.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...product, qty: 1 }];
    });
    setToast(`${product.icon} ${product.name} ditambahkan!`);
    setTimeout(() => setToast(""), 2000);
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((x) => x.id !== id));

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((x) => x.id === id ? { ...x, qty: x.qty + delta } : x)
        .filter((x) => x.qty > 0)
    );
  };

  return (
    <div className="min-h-screen bg-orange-50 font-sans">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <Hero />
      <ProductList onAdd={addToCart} />
      <CartSidebar
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onQty={changeQty}
      />
      <Toast message={toast} />
    </div>
  );
}
