"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from 'next/navigation';
import { getTranslation, getLocaleFromPathname, getPathWithoutLocale, getPathWithLocale, locales, Locale } from '@/lib/i18n';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  
  // Extract locale from pathname
  const currentLocale = pathname ? getLocaleFromPathname(pathname) : 'en';
  const t = getTranslation(currentLocale);

  useEffect(() => {
    setMounted(true);
  }, [pathname]);
  const changeLanguage = (newLocale: string) => {
    // Get current path without locale
    const pathWithoutLocale = getPathWithoutLocale(pathname);
    
    // Construct new path with new locale
    const newPath = getPathWithLocale(pathWithoutLocale, newLocale as Locale);
    
    router.push(newPath);
  };

  // Get path for navigation links (maintaining current locale)
  const getLocalizedPath = (path: string) => {
    return getPathWithLocale(path, currentLocale);
  };

  // 在客户端尚未完全挂载时，显示基本结构避免 hydration 错误
  if (!mounted) {
    return (
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-900">Insuremo</div>
            
            <div className="hidden md:flex items-center space-x-4">
              <select 
                className="border border-gray-300 rounded-md px-2 py-1" 
                name="language"
                value="en"
                onChange={() => {}}
              >
                <option value="en">English</option>
                <option value="zh">中文</option>
                <option value="zh-TW">繁體中文</option>
              </select>
            </div>
            
            <div className="md:hidden flex items-center">
              <div className="h-6 w-6"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }
  
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href={getLocalizedPath('/')} className="text-2xl font-bold text-blue-900">
            Insuremo
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href={getLocalizedPath('/products')} className="text-gray-700 hover:text-blue-900">
              {t('header.products')}
            </Link>
            <Link href={getLocalizedPath('/about')} className="text-gray-700 hover:text-blue-900">
              {t('header.about')}
            </Link>
            <Link href={getLocalizedPath('/contact')} className="text-gray-700 hover:text-blue-900">
              {t('header.contact')}
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition">
              {t('header.getQuote')}
            </button>
            <select 
              className="border border-gray-300 rounded-md px-2 py-1" 
              name="language"
              value={currentLocale}
              onChange={(e) => changeLanguage(e.target.value)}
            >
              <option value="en">English</option>
              <option value="zh">中文</option>
              <option value="zh-TW">繁體中文</option>
            </select>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-900 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <Link 
                href={getLocalizedPath('/products')} 
                className="text-gray-700 hover:text-blue-900"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('header.products')}
              </Link>
              <Link 
                href={getLocalizedPath('/about')} 
                className="text-gray-700 hover:text-blue-900"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('header.about')}
              </Link>
              <Link 
                href={getLocalizedPath('/contact')} 
                className="text-gray-700 hover:text-blue-900"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('header.contact')}
              </Link>
              <button className="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition w-full">
                {t('header.getQuote')}
              </button>
              <div className="pt-4">
                <label htmlFor="mobile-language" className="block text-sm font-medium text-gray-700 mb-1">
                  {t('header.language')}
                </label>
                <select 
                  id="mobile-language"
                  className="border border-gray-300 rounded-md px-2 py-1 w-full" 
                  name="language"
                  value={currentLocale}
                  onChange={(e) => {
                    changeLanguage(e.target.value);
                    setIsMenuOpen(false);
                  }}
                >
                  <option value="en">English</option>
                  <option value="zh">中文</option>
                  <option value="zh-TW">繁體中文</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;