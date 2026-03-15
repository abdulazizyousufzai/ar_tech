import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";

export default function Cart() {
  const { cart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-2xl font-bold mb-3">Your cart is empty</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Looks like you haven't added any items yet.</p>
        <Link
          to="/products"
          className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div>
          <OrderSummary />
          <Link
            to="/checkout"
            className="block mt-4 bg-primary-500 hover:bg-primary-600 text-white text-center py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary-500/30"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
