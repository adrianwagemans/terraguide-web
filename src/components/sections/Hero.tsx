'use client'
import { useTranslations } from 'next-intl'

export default function Hero() {
  const t = useTranslations('hero')

  return (
    <section className="pt-24 pb-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          {t('badge')}
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
          {t('title')}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          {t('subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors text-lg shadow-lg shadow-green-200"
          >
            {t('ctaPrimary')}
          </a>
          <a
            href="#how-it-works"
            className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-green-600 hover:text-green-600 transition-colors text-lg"
          >
            {t('ctaSecondary')}
          </a>
        </div>

        {/* App store badges + CMS demo */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="text-sm text-gray-400 font-medium uppercase tracking-wide">Descarga la app</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {/* App Store */}
            <a
              href="#"
              className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs leading-none opacity-70">Próximamente en</div>
                <div className="text-sm font-semibold leading-tight">App Store</div>
              </div>
            </a>

            {/* Google Play */}
            <a
              href="#"
              className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.76c.3.17.64.24.99.19l12.4-7.17-2.58-2.59-10.81 9.57zm16.7-10.29L17 11.97l-2.85 2.85 2.85 2.85 2.9-1.67c.83-.48.83-1.76-.02-2.23zM2.14.44C1.83.73 1.64 1.18 1.64 1.76v20.48c0 .58.19 1.03.5 1.32l.07.06 11.46-11.46v-.27L2.21.38l-.07.06zm10.41 10.83L2.14.44l10.41 10.83z"/>
              </svg>
              <div className="text-left">
                <div className="text-xs leading-none opacity-70">Próximamente en</div>
                <div className="text-sm font-semibold leading-tight">Google Play</div>
              </div>
            </a>
          </div>

          <a
            href="https://terraguide-cms.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-sm text-green-600 font-medium hover:underline flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Probar panel de gestión (CMS)
          </a>
        </div>
      </div>
    </section>
  )
}
