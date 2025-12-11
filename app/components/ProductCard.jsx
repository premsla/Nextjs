'use client';

import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales/translations';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { language } = useLanguage();
  const t = translations[language];

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="w-full h-64 bg-grey flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-400 text-4xl">📦</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-black mb-2">
          {product.title}
        </h3>
        <p className="text-maroon text-2xl font-bold mb-4">
          ${product.price.toFixed(2)}
        </p>
        <button
          onClick={handleAddToCart}
          className="w-full bg-maroon text-white py-2 px-4 rounded hover:bg-red-900 transition-colors font-medium"
        >
          {t.addToCart}
        </button>
      </div>
    </div>
  );
}
