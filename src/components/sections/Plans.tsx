'use client'
import { useTranslations } from 'next-intl'
import { Check } from 'lucide-react'

export default function Plans() {
  const t = useTranslations('plans')

  const plans = [
    {
      name: t('p1Name'),
      price: t('p1Price'),
      period: t('p1Period'),
      features: [t('p1Features.0'), t('p1Features.1'), t('p1Features.2'), t('p1Features.3')],
      highlighted: false,
    },
    {
      name: t('p2Name'),
      price: t('p2Price'),
      period: t('p2Period'),
      features: [t('p2Features.0'), t('p2Features.1'), t('p2Features.2'), t('p2Features.3')],
      highlighted: true,
    },
    {
      name: t('p3Name'),
      price: t('p3Price'),
      period: t('p3Period'),
      features: [t('p3Features.0'), t('p3Features.1'), t('p3Features.2'), t('p3Features.3')],
      highlighted: false,
    },
  ]

  return (
    <section id="plans" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-white border-2 border-green-600 shadow-xl scale-105'
                  : 'bg-white border border-gray-200 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <div className="text-center mb-4">
                  <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {t('popular')}
                  </span>
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-4xl font-bold ${plan.highlighted ? 'text-green-600' : 'text-gray-900'}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-gray-700 text-sm">
                    <Check size={16} className="text-green-600 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-green-600 hover:text-green-600'
                }`}
              >
                {t('cta')}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
