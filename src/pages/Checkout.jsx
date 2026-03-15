import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import OrderSummary from "../components/OrderSummary";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "", email: "", address: "", city: "", zip: "",
  });
  const [payment, setPayment] = useState("credit");

  if (cart.length === 0) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-2xl font-bold mb-3">Nothing to checkout</h1>
        <Link to="/products" className="text-primary-500 hover:underline">Browse Products</Link>
      </div>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    showToast("Order placed successfully!");
    navigate("/");
  };

  const paymentMethods = [
    { id: "credit", label: "Credit Card", icon: "💳" },
    { id: "paypal", label: "PayPal", icon: "🅿️" },
    { id: "cod", label: "Cash on Delivery", icon: "💵" },
  ];

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Info */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Delivery Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "name", label: "Full Name", type: "text", full: false },
                { name: "email", label: "Email", type: "email", full: false },
                { name: "address", label: "Address", type: "text", full: true },
                { name: "city", label: "City", type: "text", full: false },
                { name: "zip", label: "ZIP Code", type: "text", full: false },
              ].map((field) => (
                <div key={field.name} className={field.full ? "sm:col-span-2" : ""}>
                  <label className="block text-sm font-medium mb-1.5">{field.label}</label>
                  <input
                    required
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Payment Method</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPayment(method.id)}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${
                    payment === method.id
                      ? "border-primary-500 bg-primary-50 dark:bg-primary-950"
                      : "border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                  }`}
                >
                  <span className="text-2xl block mb-1">{method.icon}</span>
                  <span className="text-sm font-medium">{method.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <OrderSummary />
          <button
            type="submit"
            className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary-500/30"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}
