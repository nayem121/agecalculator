'use client'

import { useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function HeaderMenu({ locale, ageCalculatorLabel }: { locale: string; ageCalculatorLabel: string }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const otherLocale = locale === 'en' ? 'bn' : 'en'
    return (
        <>
            <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-white p-2 focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
                aria-label={isMenuOpen ? (locale === 'bn' ? 'মেনু বন্ধ করুন' : 'Close menu') : (locale === 'bn' ? 'মেনু খুলুন' : 'Open menu')}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
            >
                {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
            {isMenuOpen && (
                <div id="mobile-menu" className="md:hidden absolute left-0 right-0 top-full bg-[#0F4C75] px-4 pb-4 pt-4 border-t border-white/20" role="navigation" aria-label={locale === 'bn' ? 'মোবাইল নেভিগেশন' : 'Mobile navigation'}>
                    <nav className="flex flex-col space-y-4">
                        <Link href={`/${locale}`} className="text-white hover:text-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-white/70 rounded" onClick={() => setIsMenuOpen(false)}>
                            {ageCalculatorLabel}
                        </Link>
                        <Link
                            href={`/${otherLocale}`}
                            className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors w-fit focus:outline-none focus:ring-2 focus:ring-white/50"
                            aria-label={locale === 'bn' ? 'ভাষা পরিবর্তন করুন ইংরেজিতে' : 'Switch language to Bengali'}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <Globe className="h-4 w-4" aria-hidden="true" />
                            <span className="text-white font-medium">{locale === 'bn' ? 'EN' : 'বাং'}</span>
                        </Link>
                    </nav>
                </div>
            )}
        </>
    )
}
