'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales/translations';
import LanguageToggle from './LanguageToggle';

export default function Header() {
  const pathname = usePathname();
  const { cartItemCount } = useCart();
  const { language } = useLanguage();
  const t = translations[language];

  const handleScroll = (sectionId) => {
    if (pathname !== '/') {
      // If not on home page, navigate to home first
      window.location.href = '/#' + sectionId;
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-4 left-4 right-4 z-50">
      <nav className="container mx-auto bg-white rounded-2xl shadow-lg px-6 py-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* Left: Logo and Brand Name */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => handleScroll('home')}
          >
            <div className="w-10 h-10 bg-maroon rounded-full flex items-center justify-center">
              <img
                src="/logo2.png"
                alt="Logo"
                className="w-8 h-8 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="text-white text-lg font-bold">S</div>';
                }}
              />
            </div>
            <span className="text-xl md:text-2xl font-bold text-black">SRI LAKSHMI</span>
          </div>

          {/* Middle: Navigation Links */}
          <ul className="flex items-center gap-6 lg:gap-8 mx-auto">
            <li>
              <button
                onClick={() => handleScroll('home')}
                className="text-gray-700 hover:text-black transition-colors text-sm md:text-base"
              >
                {t.home}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScroll('about')}
                className="text-gray-700 hover:text-black transition-colors text-sm md:text-base"
              >
                {t.aboutUs}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScroll('services')}
                className="text-gray-700 hover:text-black transition-colors text-sm md:text-base"
              >
                {t.services}
              </button>
            </li>
            <li>
              <Link
                href="/products"
                className="text-gray-700 hover:text-black transition-colors text-sm md:text-base"
              >
                {t.products}
              </Link>
            </li>
            <li>
              <button
                onClick={() => handleScroll('gallery')}
                className="text-gray-700 hover:text-black transition-colors text-sm md:text-base"
              >
                {t.gallery}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScroll('contact')}
                className="text-gray-700 hover:text-black transition-colors text-sm md:text-base"
              >
                {t.contact}
              </button>
            </li>
          </ul>

          {/* Right: Action Buttons */}
          <div className="flex items-center gap-4">
            <Link
              href="/cart"
              className="relative text-black hover:text-gray-700 transition-colors text-sm md:text-base font-medium"
            >
              {t.cart}
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-maroon text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {cartItemCount}
                </span>
              )}
            </Link>
            {/* Language Toggle Switch */}
            <LanguageToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
