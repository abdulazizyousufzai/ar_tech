import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent mb-4">
              AR Tech Shop
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md">
              Your premium destination for the latest tech gadgets. Quality products, fast shipping, and exceptional customer service.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-gray-600 dark:text-gray-400">
              <Link to="/" className="block hover:text-primary-400 transition-colors">Home</Link>
              <Link to="/products" className="block hover:text-primary-400 transition-colors">Products</Link>
              <Link to="/cart" className="block hover:text-primary-400 transition-colors">Cart</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <p>support@artechshop.com</p>
              <p>+1 (555) 123-4567</p>
              <p>123 Tech Street, Silicon Valley</p>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} AR Tech Shop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
