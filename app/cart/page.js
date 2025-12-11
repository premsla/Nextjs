'use client';

import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales/translations';

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, totalAmount, clearCart } = useCart();
  const { language } = useLanguage();
  const t = translations[language];

  const handlePlaceOrder = () => {
    router.push('/order');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-grey py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold text-center mb-12 text-black">{t.yourCart}</h1>
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold mb-4 text-black">{t.cartEmpty}</h2>
            <p className="text-gray-700 mb-8">
              {t.emptyCartDesc}
            </p>
            <button
              onClick={() => router.push('/products')}
              className="bg-maroon text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-900 transition-colors"
            >
              {t.continueShopping}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-grey py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-12 text-black">{t.yourCart}</h1>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-200 pb-6 mb-6 last:border-0 last:pb-0 last:mb-0 gap-4"
            >
              <div className="flex gap-4 flex-1">
                <div className="w-24 h-24 bg-grey rounded-lg overflow-hidden flex-shrink-0">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">
                      📦
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-black mb-2">{item.title}</h3>
                  <p className="text-maroon text-lg font-bold">
                    ${item.price.toFixed(2)} each
                  </p>
                  <p className="text-gray-600 mt-1">{t.quantity}: {item.quantity}</p>
                  <p className="text-black font-semibold mt-2">
                    {t.subtotal}: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors font-medium"
              >
                {t.remove}
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-2xl font-bold text-black">{t.totalAmount}:</span>
            <span className="text-3xl font-bold text-maroon">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => router.push('/products')}
            className="flex-1 bg-gray-300 text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
          >
            {t.continueShopping}
          </button>
          <button
            onClick={clearCart}
            className="flex-1 bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            {t.clearCart}
          </button>
          <button
            onClick={handlePlaceOrder}
            className="flex-1 bg-maroon text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-900 transition-colors"
          >
            {t.placeOrder}
          </button>
        </div>
      </div>
    </div>
  );
}

