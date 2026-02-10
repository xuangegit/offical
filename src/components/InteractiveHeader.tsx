"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from 'next/navigation';
import { getTranslation, getLocaleFromPathname, getPathWithoutLocale, getPathWithLocale, Locale } from '@/lib/i18n';

interface InteractiveHeaderProps {
  currentPathname?: string;
}

const InteractiveHeader: React.FC<InteractiveHeaderProps> = ({ currentPathname }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  
  // 使用 Next.js 路由获取真实路径，传入的路径主要用于语言检测
  const pathname = usePathname() || currentPathname || '/';

  const currentLocale = pathname ? getLocaleFromPathname(pathname) : 'en';
  const t = getTranslation(currentLocale);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  // 在客户端尚未完全挂载时，不渲染任何内容以避免 hydration 错误
  if (!mounted) {
    return null;
  }

  return (
    <>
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
    </>
  );
};

export default InteractiveHeader;