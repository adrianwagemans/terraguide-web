'use client'
import { useTranslations } from 'next-intl'

export default function Features() {
  const t = useTranslations('features')

  const features = [
    { icon: '🗺️', title: t('f1Title'), desc: t('f1Desc') },
    { icon: '🎙️', title: t('f2Title'), desc: t('f2Desc') },
    { icon: '📱', title: t('f3Title'), desc: t('f3Desc') },
    { icon: '⚙️', title: t('f4Title'), desc: t('f4Desc') },
    { icon: '🌍', title: t('f5Title'), desc: t('f5Desc') },
    { icon: '📊', title: t('f6Title'), desc: t('f6Desc') },
  ]

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
