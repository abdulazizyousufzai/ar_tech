import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();
  const { showToast } = useToast();

  return (
    <div className="flex gap-4 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold truncate">{item.name}</h3>
        <p className="text-primary-500 font-bold">${item.price}</p>
        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            -
          </button>
          <span className="font-medium w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={() => {
            removeFromCart(item.id);
            showToast(`${item.name} removed from cart`, "error");
          }}
          className="text-red-500 hover:text-red-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
    </div>
  );
}
