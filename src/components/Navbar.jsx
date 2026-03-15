import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";

export default function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            AR Tech Shop
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-primary-400 transition-colors">Home</Link>
            <Link to="/products" className="hover:text-primary-400 transition-colors">Products</Link>
            <Link to="/cart" className="relative hover:text-primary-400 transition-colors">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-5 bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <ThemeToggle />
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link to="/" onClick={() => setMenuOpen(false)} className="block hover:text-primary-400 transition-colors">Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)} className="block hover:text-primary-400 transition-colors">Products</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)} className="block hover:text-primary-400 transition-colors">
              Cart ({cartCount})
            </Link>
            <ThemeToggle />
          </div>
        )}
      </div>
    </nav>
  );
}
