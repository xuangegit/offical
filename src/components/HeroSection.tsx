import { getTranslation } from '@/lib/i18n';

const HeroSection = ({ locale = 'en' }: { locale?: 'en' | 'zh' | 'zh-TW' }) => {
  const t = getTranslation(locale);

  return (
    <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 py-20 md:py-28">
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-xl text-blue-100 mb-10">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-900 font-semibold px-8 py-3 rounded-md hover:bg-gray-100 transition shadow-lg">
              {t('hero.getStarted')}
            </button>
            <button className="bg-transparent border-2 border-white text-white font-semibold px-8 py-3 rounded-md hover:bg-white hover:text-blue-900 transition">
              {t('hero.learnMore')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;