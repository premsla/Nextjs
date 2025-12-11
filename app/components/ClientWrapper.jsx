'use client';

import Header from './Header';
import Footer from './Footer';
import { CartProvider } from '../context/CartContext';
import { LanguageProvider } from '../context/LanguageContext';

export default function ClientWrapper({ children }) {
    return (
        <LanguageProvider>
            <CartProvider>
                <Header />
                <main className="pt-28 min-h-screen">
                    {children}
                </main>
                <Footer />
            </CartProvider>
        </LanguageProvider>
    );
}

