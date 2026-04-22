import { useCart } from "../context/CartContext";

export default function CartSidebar() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
    isOpen,
    setIsOpen,
    getFinalPrice,
  } = useCart();

  return (
    <>
      {/* OVERLAY */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/30"
        />
      )}

      <div
        className={`fixed top-0 right-0 w-80 h-full bg-white shadow 
        flex flex-col
        transition-transform duration-300
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="p-4 flex justify-between border-b">
          <h2 className="font-semibold">Cart</h2>
          <button onClick={() => setIsOpen(false)}>X</button>
        </div>

        {/* CONTENT */}
        <div className="p-4 flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <p>Cart kosong</p>
          ) : (
            cart.map((item) => {
              const finalPrice = getFinalPrice(item);

              return (
                <div key={item.id} className="border p-3 mb-3 rounded">
                  <h3 className="font-medium">{item.name}</h3>

                  {/* Harga coret */}
                  {item.discount && (
                    <p className="text-gray-400 text-sm line-through">
                      Rp {item.price}
                    </p>
                  )}

                  {/* Harga final */}
                  <p className="font-semibold">
                    Rp {finalPrice}
                  </p>

                  {/* Diskon */}
                  {item.discount && (
                    <span className="text-red-500 text-sm">
                      {item.discount.type === "percent"
                        ? `-${item.discount.value}%`
                        : `-Rp ${item.discount.value}`}
                    </span>
                  )}

                  {/* QTY */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 border"
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-2 border"
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm mt-2"
                  >
                    Remove
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 border-t">
            <form action="">
                <input type="text" name="" id="" className="border"/>
                <button>CHECK</button>
            </form>
          <p className="font-semibold mb-2">
            Total: Rp {totalPrice}
          </p>

          <button className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">
            BELI SEKARANG
          </button>
        </div>
      </div>
    </>
  );
}