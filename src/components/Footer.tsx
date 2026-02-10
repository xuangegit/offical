import Link from "next/link";

const Footer = () => {
  // For simplicity, we'll use English translations in the footer
  // In a real app, you would pass the locale as a prop or use context
  
  const t = (key: string) => {
    const translations: Record<string, string> = {
      'footer.companyInfo': 'Providing modern insurance solutions for your life, home, and future.',
      'footer.quickLinks': 'Quick Links',
      'pages.home': 'Home',
      'pages.products': 'Products',
      'pages.about': 'About Us',
      'pages.contact': 'Contact',
      'footer.products': 'Products',
      'footer.healthInsurance': 'Health Insurance',
      'footer.autoInsurance': 'Auto Insurance',
      'footer.homeInsurance': 'Home Insurance',
      'footer.lifeInsurance': 'Life Insurance',
      'footer.contactUs': 'Contact Us',
      'footer.address': '123 Insurance St, New York, NY 10001',
      'footer.phone': '+1 (555) 123-4567',
      'footer.email': 'info@insuremo.com',
      'footer.copyright': '© {{year}} Insuremo. All rights reserved.',
      'footer.privacyPolicy': 'Privacy Policy',
      'footer.termsOfService': 'Terms of Service'
    };
    return translations[key] || key;
  };

  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Insuremo</h3>
            <p className="text-gray-600 mb-4">
              {t('footer.companyInfo')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-900">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-900">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-900">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-blue-900">
                  {t('pages.home')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-600 hover:text-blue-900">
                  {t('pages.products')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-blue-900">
                  {t('pages.about')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-blue-900">
                  {t('pages.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('footer.products')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products#health" className="text-gray-600 hover:text-blue-900">
                  {t('footer.healthInsurance')}
                </Link>
              </li>
              <li>
                <Link href="/products#auto" className="text-gray-600 hover:text-blue-900">
                  {t('footer.autoInsurance')}
                </Link>
              </li>
              <li>
                <Link href="/products#home" className="text-gray-600 hover:text-blue-900">
                  {t('footer.homeInsurance')}
                </Link>
              </li>
              <li>
                <Link href="/products#life" className="text-gray-600 hover:text-blue-900">
                  {t('footer.lifeInsurance')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('footer.contactUs')}</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <svg className="h-5 w-5 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex items-center">
                <svg className="h-5 w-5 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>{t('footer.phone')}</span>
              </li>
              <li className="flex items-center">
                <svg className="h-5 w-5 mr-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>{t('footer.email')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">
            {t('footer.copyright').replace('{{year}}', new Date().getFullYear().toString())}
          </p>
          <div className="mt-2 flex justify-center space-x-6">
            <Link href="/privacy" className="text-gray-500 hover:text-gray-700 text-sm">
              {t('footer.privacyPolicy')}
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-gray-700 text-sm">
              {t('footer.termsOfService')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;