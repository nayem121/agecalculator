import { getTranslations } from 'next-intl/server'
import { Calendar, Globe } from 'lucide-react'
import Link from 'next/link'
import HeaderMenu from './HeaderMenu'

// Server component: only the mobile menu toggle needs client JS, so the
// header itself ships no JavaScript (helps INP/TBT on low-end phones).
export default async function Header({ locale }: { locale: string }) {
    const t = await getTranslations({ locale })
    const otherLocale = locale === 'en' ? 'bn' : 'en'
    return (
        <header className="bg-[#0F4C75] border-b border-white/20 shadow-lg sticky top-0 z-50" role="banner">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="bg-white/20 p-2 rounded-lg" aria-hidden="true">
                            <Calendar className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">
                                {locale === 'en' ? 'Age Calculator' : t('ageCalculator')}
                            </p>
                            <p className="text-sm text-white/95 hidden sm:block">
                                {locale === 'bn'
                                    ? 'বাংলাদেশের জন্য বিশেষায়িত বয়স ক্যালকুলেটর'
                                    : 'Calculate age in years, months, days, hours, minutes, and seconds'}
                            </p>
                        </div>
                    </div>
                    <nav className="hidden md:flex items-center space-x-6" role="navigation" aria-label={locale === 'bn' ? 'প্রধান নেভিগেশন' : 'Main navigation'}>
                        <Link href={`/${locale}`} className="text-white hover:text-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-white/70 rounded">
                            {t('ageCalculator')}
                        </Link>
                        <Link
                            href={`/${otherLocale}`}
                            className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                            aria-label={locale === 'bn' ? 'ভাষা পরিবর্তন করুন ইংরেজিতে' : 'Switch language to Bengali'}
                        >
                            <Globe className="h-4 w-4" aria-hidden="true" />
                            <span className="text-white font-medium">{locale === 'bn' ? 'EN' : 'বাং'}</span>
                        </Link>
                    </nav>
                    <HeaderMenu locale={locale} ageCalculatorLabel={t('ageCalculator')} />
                </div>
            </div>
        </header>
    )
}
