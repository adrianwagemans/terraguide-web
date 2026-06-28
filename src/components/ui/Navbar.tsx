'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import LanguageSwitcher from './LanguageSwitcher'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const t = useTranslations('nav')
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-2xl font-bold text-green-600">
            TerraGuide
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-gray-600 hover:text-green-600 transition-colors text-sm font-medium">
              {t('howItWorks')}
            </a>
            <a href="#features" className="text-gray-600 hover:text-green-600 transition-colors text-sm font-medium">
              {t('features')}
            </a>
            <a href="#plans" className="text-gray-600 hover:text-green-600 transition-colors text-sm font-medium">
              {t('plans')}
            </a>
            <a href="#contact" className="text-gray-600 hover:text-green-600 transition-colors text-sm font-medium">
              {t('contact')}
            </a>
            <LanguageSwitcher />
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden text-gray-600" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <a href="#how-it-works" className="text-gray-600 hover:text-green-600 text-sm font-medium" onClick={() => setOpen(false)}>
              {t('howItWorks')}
            </a>
            <a href="#features" className="text-gray-600 hover:text-green-600 text-sm font-medium" onClick={() => setOpen(false)}>
              {t('features')}
            </a>
            <a href="#plans" className="text-gray-600 hover:text-green-600 text-sm font-medium" onClick={() => setOpen(false)}>
              {t('plans')}
            </a>
            <a href="#contact" className="text-gray-600 hover:text-green-600 text-sm font-medium" onClick={() => setOpen(false)}>
              {t('contact')}
            </a>
            <LanguageSwitcher />
          </div>
        )}
      </div>
    </nav>
  )
}
