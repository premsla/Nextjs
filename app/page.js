'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import ProductCard from './components/ProductCard';
import { useLanguage } from './context/LanguageContext';
import { translations } from './locales/translations';

// Sample products data
const sampleProducts = [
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
        image: '/product 10.png',
    },
    {
        id: 3,
        title: 'Premium Product 3',
        price: 59.99,
        image: '/product 8.png',
    },
];


const galleryImages = [
    '/product 1.png',
    '/product 7.png',
    '/product 3.png',
    '/product 4.png',
    '/product 5.png',
    '/product 6.png',


];

export default function Home() {
    const { language } = useLanguage();
    const t = translations[language];

    // Handle hash-based scrolling on page load
    useEffect(() => {
        if (window.location.hash) {
            const hash = window.location.hash.substring(1);
            setTimeout(() => {
                const element = document.getElementById(hash);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        }
    }, []);

    // Services with translations
    const services = [
        {
            title: t.qualityAssurance,
            description: t.qualityDesc,
            icon: '✓',
        },
        {
            title: t.fastDelivery,
            description: t.deliveryDesc,
            icon: '🚚',
        },
        {
            title: t.support247,
            description: t.supportDesc,
            icon: '💬',
        },
        {
            title: t.easyReturns,
            description: t.returnsDesc,
            icon: '↩️',
        },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section id="home" className="min-h-[60vh] flex items-center justify-center bg-white px-4 py-12">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="mb-8 flex justify-center">
                        <img
                            src="/logo2.png"
                            alt="Sri Lakshmi Steels Rolling Shutter Spares"
                            className="max-w-full h-auto max-h-96 object-contain"
                            onError={(e) => {
                                // Fallback if image not found
                                e.target.style.display = 'none';
                            }}
                        />
                    </div>


                    <p className="text-xl md:text-2xl mb-8 text-gray-700">
                        {t.discover}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => {
                                const element = document.getElementById('products-preview');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                            }}
                            className="bg-maroon text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-900 transition-colors"
                        >
                            {t.shopNow}
                        </button>
                        <button
                            onClick={() => {
                                const element = document.getElementById('about');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                            }}
                            className="bg-transparent border-2 border-maroon text-maroon px-8 py-3 rounded-lg font-semibold hover:bg-maroon hover:text-white transition-colors"
                        >
                            {t.learnMore}
                        </button>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-12 px-4 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="text-4xl font-bold text-center mb-12 text-black">{t.aboutUsTitle}</h2>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <img
                                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop"
                                alt={t.aboutUsTitle}
                                className="w-full h-auto rounded-lg shadow-lg"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <h3 className="text-3xl font-semibold mb-4 text-black">{t.ourStory}</h3>
                            <p className="text-lg text-gray-700 mb-4">
                                {t.aboutText1}
                            </p>
                            <p className="text-lg text-gray-700 mb-4">
                                {t.aboutText2}
                            </p>
                            <p className="text-lg text-gray-700">
                                {t.aboutText3}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-20 px-4 bg-grey">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="text-4xl font-bold text-center mb-12 text-black">{t.ourServices}</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
                            >
                                <div className="text-4xl mb-4">{service.icon}</div>
                                <h3 className="text-xl font-semibold mb-3 text-black">{service.title}</h3>
                                <p className="text-gray-700">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="py-20 px-4 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="text-4xl font-bold text-center mb-12 text-black">{t.gallery}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {galleryImages.map((image, index) => (
                            <div
                                key={index}
                                className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow group"
                            >
                                <img
                                    src={image}
                                    alt={`Gallery image ${index + 1}`}
                                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Preview Section */}
            <section id="products-preview" className="py-20 px-4 bg-grey">
                <div className="container mx-auto max-w-6xl">
                    <h2 className="text-4xl font-bold text-center mb-12 text-black">{t.featuredProducts}</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                        {sampleProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div className="text-center">
                        <Link
                            href="/products"
                            className="inline-block bg-maroon text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-900 transition-colors"
                        >
                            {t.viewAllProducts}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Us Section */}
            <section id="contact" className="py-20 px-4 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-black mb-4">{t.contactUs}</h2>
                        <div className="w-20 h-1 bg-maroon mx-auto"></div>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Phone Card */}
                        <div className="bg-grey rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="flex justify-center mb-4">
                                <div className="w-14 h-14 bg-maroon rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-black text-center mb-2">{t.phone}</h3>
                            <p className="text-gray-700 text-center text-sm">{t.phoneNumber}</p>
                        </div>

                        {/* Email Card */}
                        <div className="bg-grey rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="flex justify-center mb-4">
                                <div className="w-14 h-14 bg-maroon rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-black text-center mb-2">{t.email}</h3>
                            <p className="text-gray-700 text-center text-sm break-words">{t.emailAddress}</p>
                        </div>

                        {/* Location Card */}
                        <div className="bg-grey rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="flex justify-center mb-4">
                                <div className="w-14 h-14 bg-maroon rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-black text-center mb-2">{t.location}</h3>
                            <p className="text-gray-700 text-center text-sm">{t.address}</p>
                        </div>

                        {/* Working Hours Card */}
                        <div className="bg-grey rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="flex justify-center mb-4">
                                <div className="w-14 h-14 bg-maroon rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-black text-center mb-2">{t.workingHours}</h3>
                            <p className="text-gray-700 text-center text-sm">{t.workingHoursText}</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

