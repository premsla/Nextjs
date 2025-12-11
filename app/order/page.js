'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../locales/translations';

export default function OrderPage() {
    const router = useRouter();
    const { cart, totalAmount, clearCart } = useCart();
    const { language } = useLanguage();
    const t = translations[language];
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        address: '',
    });
    const [errors, setErrors] = useState({});

    // Redirect to cart if cart is empty
    useEffect(() => {
        if (cart.length === 0) {
            router.push('/cart');
        }
    }, [cart, router]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = language === 'ta' ? 'முழு பெயர் தேவை' : 'Full name is required';
        }

        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = language === 'ta' ? 'தொலைபேசி எண் தேவை' : 'Phone number is required';
        } else if (!/^[0-9]{10,15}$/.test(formData.phoneNumber.replace(/[\s-]/g, ''))) {
            newErrors.phoneNumber = language === 'ta' ? 'சரியான தொலைபேசி எண்ணை உள்ளிடவும்' : 'Please enter a valid phone number';
        }

        if (!formData.address.trim()) {
            newErrors.address = language === 'ta' ? 'முகவரி தேவை' : 'Address is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        // Build WhatsApp message
        const cartItemsText = cart
            .map((item) => `• ${item.title} (Qty: ${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`)
            .join('\n');

        const message = `New Order Received!

Customer Details:
Name: ${formData.fullName}
Phone: ${formData.phoneNumber}
Address: ${formData.address}

Order Items:
${cartItemsText}

Total Amount: $${totalAmount.toFixed(2)}

Thank you!`;

        // WhatsApp number - Replace 91XXXXXXXXXX with your actual WhatsApp number
        // Format: country code + number (e.g., 911234567890 for India)
        const whatsappNumber = '91XXXXXXXXXX'; // ⚠️ IMPORTANT: Replace with your actual WhatsApp number

        // Redirect to WhatsApp
        window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    };

    if (cart.length === 0) {
        return null; // Will redirect via useEffect
    }

    return (
        <div className="min-h-screen bg-grey py-12 px-4">
            <div className="container mx-auto max-w-2xl">
                <h1 className="text-4xl font-bold text-center mb-12 text-black">{t.placeYourOrder}</h1>

                {/* Order Summary */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h2 className="text-2xl font-bold mb-4 text-black">{t.orderSummary}</h2>
                    <div className="space-y-3 mb-4">
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-center border-b border-gray-200 pb-2">
                                <span className="text-black">
                                    {item.title} × {item.quantity}
                                </span>
                                <span className="text-maroon font-semibold">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t-2 border-gray-300">
                        <span className="text-2xl font-bold text-black">{t.totalAmount}:</span>
                        <span className="text-2xl font-bold text-maroon">
                            ${totalAmount.toFixed(2)}
                        </span>
                    </div>
                </div>

                {/* Order Form */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold mb-6 text-black">{t.deliveryInfo}</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="fullName" className="block text-black font-semibold mb-2">
                                {t.fullName} *
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon ${errors.fullName ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder={language === 'ta' ? 'உங்கள் முழு பெயரை உள்ளிடவும்' : 'Enter your full name'}
                            />
                            {errors.fullName && (
                                <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="phoneNumber" className="block text-black font-semibold mb-2">
                                {t.phoneNumber} *
                            </label>
                            <input
                                type="tel"
                                id="phoneNumber"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder={language === 'ta' ? 'உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்' : 'Enter your phone number'}
                            />
                            {errors.phoneNumber && (
                                <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="address" className="block text-black font-semibold mb-2">
                                {t.address} *
                            </label>
                            <textarea
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                rows={4}
                                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon resize-none ${errors.address ? 'border-red-500' : 'border-gray-300'
                                    }`}
                                placeholder={language === 'ta' ? 'உங்கள் விநியோக முகவரியை உள்ளிடவும்' : 'Enter your delivery address'}
                            />
                            {errors.address && (
                                <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                            )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="flex-1 bg-gray-300 text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                            >
                                {t.backToCart}
                            </button>
                            <button
                                type="submit"
                                className="flex-1 bg-maroon text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-900 transition-colors"
                            >
                                {t.placeOrderSend}
                            </button>
                        </div>
                    </form>
                </div>

                <p className="text-center text-gray-600 mt-6 text-sm">
                    {t.orderNote}
                </p>
            </div>
        </div>
    );
}

