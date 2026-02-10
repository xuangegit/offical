import Link from "next/link";
import { getTranslation } from '@/lib/i18n';

interface ProductCardProps {
  title: string;
  description: string;
  icon: string;
  link: string;
  translationKey?: string;
  locale?: 'en' | 'zh' | 'zh-TW';
}

const ProductCard = ({ title, description, icon, link, translationKey, locale = 'en' }: ProductCardProps) => {
  const t = getTranslation(locale);
  
  // Use translated text if translationKey is provided, otherwise use props
  const displayTitle = translationKey ? t(`products.${translationKey}.title`) : title;
  const displayDescription = translationKey ? t(`products.${translationKey}.description`) : description;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition">
      <div className="p-6">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{displayTitle}</h3>
        <p className="text-gray-600 mb-4">{displayDescription}</p>
        <Link 
          href={link} 
          className="text-blue-900 font-medium hover:text-blue-700 inline-flex items-center"
        >
          {t('products.learnMore')}
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;