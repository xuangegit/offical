import { getTranslation } from '@/lib/i18n';

export default function About() {
  // In a real app, we would get the locale from the URL or context
  // For now, we'll default to English
  const locale = 'zh-TW';
  const t = getTranslation(locale);
  
  const values = [
    {
      title: t('about.values.transparency.title'),
      description: t('about.values.transparency.description'),
    },
    {
      title: t('about.values.innovation.title'),
      description: t('about.values.innovation.description'),
    },
    {
      title: t('about.values.customerFocus.title'),
      description: t('about.values.customerFocus.description'),
    },
    {
      title: t('about.values.integrity.title'),
      description: t('about.values.integrity.description'),
    },
  ];

  const stats = [
    { 
      value: t('about.stats.years.value'), 
      label: t('about.stats.years.label') 
    },
    { 
      value: t('about.stats.customers.value'), 
      label: t('about.stats.customers.label') 
    },
    { 
      value: t('about.stats.satisfaction.value'), 
      label: t('about.stats.satisfaction.label') 
    },
    { 
      value: t('about.stats.support.value'), 
      label: t('about.stats.support.label') 
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('about.title')}</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          {t('about.subtitle')}
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md border border-gray-200">
            <div className="text-3xl font-bold text-blue-900 mb-2">{stat.value}</div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Story Section */}
      <div className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('about.story.title')}</h2>
            <p className="text-gray-700 mb-4">
              {t('about.story.content1')}
            </p>
            <p className="text-gray-700 mb-4">
              {t('about.story.content2')}
            </p>
            <p className="text-gray-700">
              {t('about.story.content3')}
            </p>
          </div>
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center">
            <span className="text-gray-500">Company Image</span>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('about.values.title')}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('about.values.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-700">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('about.team.title')}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('about.team.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900">{t('about.team.alex.name')}</h3>
            <p className="text-blue-900 mb-2">{t('about.team.alex.title')}</p>
            <p className="text-gray-700 text-sm">
              {t('about.team.alex.bio')}
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900">{t('about.team.maria.name')}</h3>
            <p className="text-blue-900 mb-2">{t('about.team.maria.title')}</p>
            <p className="text-gray-700 text-sm">
              {t('about.team.maria.bio')}
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32 mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900">{t('about.team.david.name')}</h3>
            <p className="text-blue-900 mb-2">{t('about.team.david.title')}</p>
            <p className="text-gray-700 text-sm">
              {t('about.team.david.bio')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}