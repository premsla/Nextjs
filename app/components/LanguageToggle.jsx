'use client';

import { useLanguage } from '../context/LanguageContext';

export default function LanguageToggle() {
    const { language, toggleLanguage } = useLanguage();
    const isEnglish = language === 'en';

    return (
        <div className="flex items-center gap-3">
            <span className={`text-sm font-medium transition-colors ${!isEnglish ? 'text-black' : 'text-gray-400'}`}>
                தமிழ்
            </span>
            <button
                onClick={toggleLanguage}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 ${isEnglish ? 'bg-gray-300' : 'bg-maroon'
                    }`}
                role="switch"
                aria-checked={!isEnglish}
                aria-label="Toggle language"
            >
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${isEnglish ? 'translate-x-1' : 'translate-x-6'
                        }`}
                />
            </button>
            <span className={`text-sm font-medium transition-colors ${isEnglish ? 'text-black' : 'text-gray-400'}`}>
                English
            </span>
        </div>
    );
}

