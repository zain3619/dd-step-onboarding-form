'use client';

import { useState, useEffect } from 'react';
import { useLanguage, LANGUAGES } from '@/contexts/LanguageContext';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { t } from '@/lib/translations';

const languageOptions = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'fil', name: 'Filipino', nativeName: 'Filipino', flag: '🇵🇭' },
  { code: 'ceb', name: 'Cebuano', nativeName: 'Cebuano', flag: '🇵🇭' },
  // { code: 'mny', name: 'Manobo', nativeName: 'Manobo', flag: '🇵🇭' },
];

const LanguageSelectorDropdown = ({ className = '' }) => {
  const { language: currentLanguage, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  
  const currentLang = languageOptions.find(lang => lang.code === currentLanguage) || languageOptions[0];
  
  const handleLanguageChange = (code) => {
    changeLanguage(code);
    setIsOpen(false);
  };
  
  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    
    const handleClickOutside = () => setIsOpen(false);
    document.addEventListener('click', handleClickOutside);
    
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen]);
  
  return (
    <div className={`relative inline-block text-left ${className}`}>
      <div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-[5px] bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3056D3] dark:focus:ring-offset-gray-800 transition-all duration-200 hover:shadow-md"
          id="language-menu"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <Globe className="w-4 h-4 text-[#3056D3]" />
          <span className="text-lg">{currentLang?.flag}</span>
          <span className="hidden sm:inline font-medium">{currentLang?.nativeName}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown menu */}
        <div className={`${
          isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
        } transition-all duration-300 ease-out origin-top-right absolute right-0 mt-3 w-64 rounded-xl shadow-xl bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700 focus:outline-none z-50 border border-gray-100 dark:border-gray-700`}>
          <div className="py-2" role="menu" aria-orientation="vertical" aria-labelledby="language-menu">
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700">
              {t('select_language') || 'Select Language'}
            </div>
            {languageOptions.map((language, index) => (
              <button
                key={language.code}
                onClick={(e) => {
                  e.stopPropagation();
                  handleLanguageChange(language.code);
                }}
                className={`${
                  currentLanguage === language.code
                    ? 'bg-[#3056D3]/10 text-[#3056D3] dark:bg-[#3056D3]/20'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
                } group flex items-center px-4 py-3 text-sm w-full text-left transition-all duration-200 hover:pl-6 ${index === 0 ? 'mt-1' : ''}`}
                role="menuitem"
              >
                <span className="mr-3 text-xl transition-transform duration-200 group-hover:scale-110">{language.flag}</span>
                <div className="flex-1">
                  <div className="font-medium">{language.nativeName}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{language.name}</div>
                </div>
                {currentLanguage === language.code && (
                  <Check className="ml-auto h-4 w-4 text-[#3056D3] animate-pulse" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectorDropdown;