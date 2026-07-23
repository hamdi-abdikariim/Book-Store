import { createContext, useState } from "react";
export const CartContext = createContext();
export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);
  const addToCart = (book) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === book.id);
      if (exist) {
        return prev;
      }
      return [
        ...prev,
        {
          ...book,
          quantity: 1,
        },
      ];
    });
    setOpenCart(true);
  };
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(item.quantity - 1, 1),
            }
          : item
      )
    );
  };
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  return (
    <CartContext.Provider
      value={{
        cart,
        openCart,
        setOpenCart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
      }}>
      {children}
    </CartContext.Provider>
  );
}