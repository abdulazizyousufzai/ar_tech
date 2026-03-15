import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="pt-24 pb-16 text-center min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link to="/products" className="text-primary-500 hover:underline">Back to Products</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    showToast(`${product.name} added to cart!`);
    setQuantity(1);
  };

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/products" className="text-primary-500 hover:underline text-sm mb-6 inline-block">&larr; Back to Products</Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-fade-in">
        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-primary-500 font-medium text-sm">{product.category}</span>
          <h1 className="text-3xl sm:text-4xl font-bold mt-2 mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-400">{"★".repeat(Math.round(product.rating))}</span>
            <span className="text-gray-500">{product.rating} / 5</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{product.description}</p>
          <p className="text-3xl font-bold mb-6">${product.price}</p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-lg">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-l-lg transition-colors">-</button>
              <span className="px-4 py-2 font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-r-lg transition-colors">+</button>
            </div>
            <button
              onClick={handleAdd}
              className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary-500/30"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
