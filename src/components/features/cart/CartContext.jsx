import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // ADD
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // REMOVE
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // INCREMENT
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  // DECREMENT
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // CLEAR
  const clearCart = () => {
    setCart([]);
  };

const getFinalPrice = (item) =>{
    if(!item.discount) return item.price
    if(item.discount.type === 'fixed'){
        return item.price - item.discount.value
    }
    if(item.discount.type === 'percent'){
        return item.price-(item.price * item.discount.value)/100
    }
}



//   kalo g ada discount balik full price
//   kalo discount tyoe nya percent balik 
//   discountnya fiexd


  // TOTAL
  const totalPrice = cart.reduce(
    (acc, item) => acc + getFinalPrice(item) * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        totalPrice,
        isOpen,
        setIsOpen,
        getFinalPrice, // 👈 penting biar bisa dipakai di UI
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);