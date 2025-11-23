// src/components/layout/Footer.tsx
import React from "react";
import { Link } from "react-router-dom";
import Icon from "../ui/Icon";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white mt-auto">
      <div className="container mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 pb-2 border-b border-white/10">
              EduCart
            </h3>
            <p className="text-white/80">
              Your smart learning resources marketplace. Find everything you
              need for your educational journey.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 pb-2 border-b border-white/10">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-white/80 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <Icon name="home" size={20} className="h-5 w-5" />
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-white/80 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <Icon name="bookOpen" size={20} className="h-5 w-5" />
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-white/80 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <Icon name="shoppingCart" size={20} className="h-5 w-5" />
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 pb-2 border-b border-white/10">
              Contact
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:info@educart.com"
                  className="text-white/80 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <Icon name="mail" size={20} className="h-5 w-5" />
                  info@educart.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="text-white/80 hover:text-white flex items-center gap-2 transition-colors"
                >
                  <Icon name="phone" size={20} className="h-5 w-5" />
                  (123) 456-7890
                </a>
              </li>
              <li>
                <div className="text-white/80 flex items-center gap-2">
                  <Icon name="mapPin" size={20} className="h-5 w-5" />
                  123 Learning St, EduCity
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          © {new Date().getFullYear()} EduCart. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
