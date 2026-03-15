import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

const featured = products.filter((p) => p.featured);

const categoryData = [
  { name: "Phones", icon: "📱", color: "from-blue-500 to-cyan-500" },
  { name: "Laptops", icon: "💻", color: "from-purple-500 to-pink-500" },
  { name: "Audio", icon: "🎧", color: "from-orange-500 to-red-500" },
  { name: "Accessories", icon: "⌚", color: "from-green-500 to-emerald-500" },
];

const trustBadges = [
  { icon: "🚚", title: "Free Shipping", desc: "On orders over $99" },
  { icon: "🔒", title: "Secure Payment", desc: "256-bit encryption" },
  { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
  { icon: "💬", title: "24/7 Support", desc: "Always here to help" },
];

export default function Home() {
  return (
    <div>
      <HeroSection />

      {/* Featured Products */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Hand-picked selections of our best-selling tech products
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-100 dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categoryData.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?category=${cat.name}`}
                className="group relative overflow-hidden rounded-2xl p-8 text-center text-white hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                <div className="relative z-10">
                  <span className="text-4xl mb-3 block">{cat.icon}</span>
                  <h3 className="font-semibold text-lg">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustBadges.map((badge) => (
            <div key={badge.title} className="text-center p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-sm">
              <span className="text-4xl mb-4 block">{badge.icon}</span>
              <h3 className="font-semibold mb-2">{badge.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{badge.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-4 sm:mx-8 lg:mx-auto max-w-7xl mb-20">
        <div className="bg-gradient-to-r from-primary-600 to-violet-600 rounded-2xl p-10 sm:p-16 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
            Subscribe to our newsletter for exclusive deals and the latest tech news.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-primary-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
