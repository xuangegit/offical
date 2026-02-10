"use client";

import { useState } from "react";
import { getTranslation } from '@/lib/i18n';

const QuoteCalculator = ({ locale = 'en' }: { locale?: 'en' | 'zh' | 'zh-TW' }) => {
  const t = getTranslation(locale);
  const [formData, setFormData] = useState({
    age: "",
    coverage: "basic",
    insuranceType: "health",
  });
  const [quote, setQuote] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple calculation logic for demo purposes
    const basePrice = 100;
    const ageFactor = parseInt(formData.age) || 0;
    const coverageMultiplier = formData.coverage === "premium" ? 1.5 : 1;
    const typeMultiplier = formData.insuranceType === "health" ? 1.2 : 
                          formData.insuranceType === "auto" ? 1.0 : 0.8;
    
    const calculatedQuote = basePrice + (ageFactor * 2) * coverageMultiplier * typeMultiplier;
    setQuote(Math.round(calculatedQuote));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('calculator.title')}</h3>
      <form onSubmit={calculateQuote} className="space-y-4">
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
            {t('calculator.age')}
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            placeholder={t('calculator.age')}
            min="18"
            max="100"
          />
        </div>

        <div>
          <label htmlFor="insuranceType" className="block text-sm font-medium text-gray-700 mb-1">
            {t('calculator.insuranceType')}
          </label>
          <select
            id="insuranceType"
            name="insuranceType"
            value={formData.insuranceType}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
          >
            <option value="health">{t('calculator.health')}</option>
            <option value="auto">{t('calculator.auto')}</option>
            <option value="home">{t('calculator.home')}</option>
          </select>
        </div>

        <div>
          <label htmlFor="coverage" className="block text-sm font-medium text-gray-700 mb-1">
            {t('calculator.coverageLevel')}
          </label>
          <select
            id="coverage"
            name="coverage"
            value={formData.coverage}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
          >
            <option value="basic">{t('calculator.basic')}</option>
            <option value="premium">{t('calculator.premium')}</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-900 text-white font-semibold py-3 rounded-md hover:bg-blue-800 transition"
        >
          {t('calculator.calculate')}
        </button>
      </form>

      {quote !== null && (
        <div className="mt-6 p-4 bg-blue-50 rounded-md border border-blue-200">
          <h4 className="text-lg font-semibold text-gray-900 mb-2">{t('calculator.resultTitle')}</h4>
          <p className="text-3xl font-bold text-blue-900">${quote}</p>
          <p className="text-sm text-gray-600 mt-2">
            {t('calculator.resultDisclaimer')}
          </p>
        </div>
      )}
    </div>
  );
};

export default QuoteCalculator;