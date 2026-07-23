import { useContext } from "react";
import { CartContext } from "../Books/CartProvider";
export default function Cart() {
  const {
    cart,
    openCart,
    setOpenCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);
  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price.replace("$", "")) * item.quantity,
    0
  );
  const totalBooks = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 p-6 transition-transform duration-300
      ${openCart ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          Your Cart
        </h2>
        <button
          onClick={() => setOpenCart(false)}
          className="text-xl">
          ✕
        </button>
      </div>
      {cart.length === 0 ? (
        <p className="text-gray-500">
          Cart is empty
        </p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="border-b py-5">
            <h3 className="font-bold text-lg">
              {item.title}
            </h3>
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="w-8 h-8 bg-gray-200 rounded-lg">
                -
              </button>
              <span className="font-bold">
                {item.quantity}
              </span>
              <button
                onClick={() => increaseQuantity(item.id)}
                className="w-8 h-8 bg-primary text-white rounded-lg">
                +
              </button>
              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-auto text-red-600 text-sm">
                Remove
              </button>
            </div>
          </div>
        ))
      )}
      <div className="mt-6 border-t pt-5">
        <h3 className="text-lg font-bold">
          Total Books: {totalBooks}
        </h3>
        <h2 className="text-xl font-bold mt-2">
          Total Price: ${total}
        </h2>
        <button
          className="mt-5 w-full bg-primary text-white py-3 rounded-lg">
          Checkout
        </button>
      </div>
    </div>
  );
}