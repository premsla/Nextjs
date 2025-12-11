'use client';

import ProductCard from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales/translations';

// Full products list
const products = [
    {
        id: 1,
        title: 'Premium Product 1',
        price: 49.99,
        image: '/product 1.png',
    },
    {
        id: 2,
        title: 'Premium Product 2',
        price: 79.99,
        image: '/product 2.avif',
    },
    {
        id: 3,
        title: 'Premium Product 3',
        price: 59.99,
        image: '/product 3.png',
    },
    {
        id: 4,
        title: 'Premium Product 4',
        price: 89.99,
        image: '/product 4.png',
    },
    {
        id: 5,
        title: 'Premium Product 5',
        price: 69.99,
        image: '/product 5.png',
    },
    {
        id: 6,
        title: 'Premium Product 6',
        price: 99.99,
        image: '/product 6.png',
    },
    {
        id: 7,
        title: 'Premium Product 7',
        price: 54.99,
        image: '/product 7.png',
    },
    {
        id: 8,
        title: 'Premium Product 8',
        price: 64.99,
        image: '/product 8.png',
    },
    {
        id: 9,
        title: 'Premium Product 9',
        price: 74.99,
        image: '/product 9.png',
    },
    {
        id: 10,
        title: 'Premium Product 10',
        price: 84.99,
        image: '/product 10.png',
    },
];

export default function ProductsPage() {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <div className="min-h-screen bg-grey py-12 px-4">
            <div className="container mx-auto max-w-6xl">
                <h1 className="text-4xl font-bold text-center mb-12 text-black">{t.allProducts}</h1>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
}

