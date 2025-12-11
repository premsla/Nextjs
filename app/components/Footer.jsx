'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales/translations';

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  const handleScroll = (sectionId) => {
    if (window.location.pathname !== '/') {
      window.location.href = '/#' + sectionId;
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-maroon text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <img
                  src="/logo2.png"
                  alt="Logo"
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="text-maroon text-lg font-bold">S</div>';
                  }}
                />
              </div>
              <span className="text-xl font-bold">SRI LAKSHMI</span>
            </div>
            <p className="text-gray-200 text-sm mb-4">
              {language === 'en' 
                ? 'Your trusted partner for quality rolling shutter spares and steel products.'
                : 'தரமான ரோலிங் ஷட்டர் பாகங்கள் மற்றும் எஃகு தயாரிப்புகளுக்கான நம்பகமான பங்குதாரர்.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">{language === 'en' ? 'Quick Links' : 'விரைவு இணைப்புகள்'}</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleScroll('home')}
                  className="text-gray-200 hover:text-white transition-colors text-sm"
                >
                  {t.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('about')}
                  className="text-gray-200 hover:text-white transition-colors text-sm"
                >
                  {t.aboutUs}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('services')}
                  className="text-gray-200 hover:text-white transition-colors text-sm"
                >
                  {t.services}
                </button>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-gray-200 hover:text-white transition-colors text-sm"
                >
                  {t.products}
                </Link>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('gallery')}
                  className="text-gray-200 hover:text-white transition-colors text-sm"
                >
                  {t.gallery}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll('contact')}
                  className="text-gray-200 hover:text-white transition-colors text-sm"
                >
                  {t.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t.contactUs}</h3>
            <ul className="space-y-3 text-sm text-gray-200">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{t.phoneNumber}</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="break-words">{t.emailAddress}</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{t.address}</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t.workingHours}</h3>
            <div className="text-sm text-gray-200 space-y-2">
              <p>{t.workingHoursText}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-red-900 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-200 text-sm text-center md:text-left">
              {language === 'en' 
                ? `© ${new Date().getFullYear()} Sri Lakshmi Steels. All rights reserved.`
                : `© ${new Date().getFullYear()} ஸ்ரீ லட்சுமி ஸ்டீல்ஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.`}
            </p>
            <div className="flex gap-4">
              <Link
                href="/products"
                className="text-gray-200 hover:text-white transition-colors text-sm"
              >
                {t.products}
              </Link>
              <Link
                href="/cart"
                className="text-gray-200 hover:text-white transition-colors text-sm"
              >
                {t.cart}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

