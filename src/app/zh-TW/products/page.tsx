import ProductCard from "@/components/ProductCard";
import { getTranslation } from '@/lib/i18n';

export default function Products() {
  // In a real app, we would get the locale from the URL or context
  // For now, we'll default to English
  const locale = 'zh-TW';
  const t = getTranslation(locale);
  
  const products = [
    {
      title: "Health Insurance",
      description: "Comprehensive health coverage for individuals and families with flexible plans including dental and vision. Choose from HMO, PPO, or HDHP options.",
      icon: "🏥",
      link: "/products/health",
      translationKey: "health"
    },
    {
      title: "Auto Insurance",
      description: "Protect your vehicle with competitive rates and 24/7 roadside assistance. Coverage includes liability, collision, comprehensive, and uninsured motorist protection.",
      icon: "🚗",
      link: "/products/auto",
      translationKey: "auto"
    },
    {
      title: "Home Insurance",
      description: "Safeguard your home and belongings with customizable coverage options. Protection against fire, theft, natural disasters, and liability coverage.",
      icon: "🏠",
      link: "/products/home",
      translationKey: "home"
    },
    {
      title: "Life Insurance",
      description: "Secure your family's financial future with our term and whole life policies. Coverage amounts from $50,000 to $1,000,000 with flexible payment options.",
      icon: "💼",
      link: "/products/life",
      translationKey: "life"
    },
    {
      title: "Travel Insurance",
      description: "Protect your adventures with coverage for trip cancellations, medical emergencies, lost luggage, and travel delays. Available for domestic and international travel.",
      icon: "✈️",
      link: "/products/travel",
      translationKey: "travel"
    },
    {
      title: "Business Insurance",
      description: "Comprehensive coverage for your business including general liability, professional liability, property insurance, and workers' compensation.",
      icon: "🏢",
      link: "/products/business",
      translationKey: "business"
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('products.title')}</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {t('products.subtitle')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            title={product.title}
            description={product.description}
            icon={product.icon}
            link={product.link}
            translationKey={product.translationKey}
            locale={locale}
          />
        ))}
      </div>
      
      <div className="mt-16 bg-blue-50 rounded-lg p-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('products.needHelp')}</h2>
          <p className="text-gray-700 mb-6">
            {t('products.expertHelp')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-blue-900 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-800 transition">
              {t('products.talkToExpert')}
            </button>
            <button className="bg-white text-blue-900 border border-blue-900 font-semibold px-6 py-3 rounded-md hover:bg-blue-50 transition">
              {t('products.comparePlans')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}