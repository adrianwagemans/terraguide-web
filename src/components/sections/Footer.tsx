'use client'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function Footer() {
  const t = useTranslations('footer')
  const { locale } = useParams<{ locale: string }>()

  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="text-2xl font-bold text-white mb-1">TerraGuide</div>
            <div className="text-sm">{t('tagline')}</div>
            <div className="text-xs mt-2 text-green-500">{t('madeIn')}</div>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href={`/${locale}/privacy`} className="hover:text-white transition-colors">
              {t('privacy')}
            </Link>
            <a href="#contact" className="hover:text-white transition-colors">
              {t('contact')}
            </a>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} TerraGuide. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
