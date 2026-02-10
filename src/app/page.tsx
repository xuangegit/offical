import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import Testimonial from "@/components/Testimonial";
import QuoteCalculator from "@/components/QuoteCalculator";
import { getTranslation } from '@/lib/i18n';

export default function Home() {
  // In a real app, we would get the locale from the URL or context
  // For now, we'll default to English
  const locale = 'en';
  const t = getTranslation(locale);
  
  const products = [
    {
      title: "Health Insurance",
      description: "Comprehensive health coverage for you and your family with flexible plans.",
      icon: "🏥",
      link: "/products#health",
      translationKey: "health"
    },
    {
      title: "Auto Insurance",
      description: "Protect your vehicle with competitive rates and 24/7 roadside assistance.",
      icon: "🚗",
      link: "/products#auto",
      translationKey: "auto"
    },
    {
      title: "Home Insurance",
      description: "Safeguard your home and belongings with customizable coverage options.",
      icon: "🏠",
      link: "/products#home",
      translationKey: "home"
    },
    {
      title: "Life Insurance",
      description: "Secure your family's financial future with our term and whole life policies.",
      icon: "💼",
      link: "/products#life",
      translationKey: "life"
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Customer",
      company: "Insuremo",
      content: "The process was so simple and quick. I got my health insurance quote in minutes and the coverage is exactly what I needed.",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    },
    {
      name: "Michael Chen",
      role: "Business Owner",
      company: "TechStart Inc.",
      content: "As a small business owner, finding affordable group insurance was challenging until I found Insuremo. Their team helped me save 30% on our premiums.",
      avatar: "https://randomuser.me/api/portraits/men/54.jpg",
    },
    {
      name: "Emily Rodriguez",
      role: "Homeowner",
      company: "",
      content: "After comparing multiple insurers, Insuremo offered the best value for our home insurance. The claims process was smooth when we had our incident.",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6">
      <HeroSection locale={locale} />
      
      {/* Products Section */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('products.title')}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
      </section>
      
      {/* Quote Calculator Section */}
      <section className="py-16 bg-gray-50 rounded-lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('calculator.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('calculator.description')}
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8">
            <QuoteCalculator locale={locale} />
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('testimonials.title')}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Testimonial
              key={index}
              name={testimonial.name}
              role={testimonial.role}
              company={testimonial.company}
              content={testimonial.content}
              avatar={testimonial.avatar}
              locale={locale}
            />
          ))}
        </div>
      </section>
    </div>
  );
}