'use client'
import { useLocale } from 'next-intl'

const locales = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
]

export default function LanguageSwitcher() {
  const locale = useLocale()

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      {locales.map((l, i) => (
        <span key={l.code} className="flex items-center">
          {i > 0 && <span className="text-gray-300 mx-1">|</span>}
          <a
            href={`/${l.code}`}
            className={`transition-colors ${
              locale === l.code
                ? 'text-green-600 font-bold'
                : 'text-gray-500 hover:text-green-600'
            }`}
          >
            {l.label}
          </a>
        </span>
      ))}
    </div>
  )
}
