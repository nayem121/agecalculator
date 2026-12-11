'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { Calendar, Calculator, Heart, Leaf, Star, Clock, Calendar as CalendarIcon } from 'lucide-react'
import { calculateAge, formatNumber, formatDate, convertToHijri, convertToBengali, getZodiacSign } from '@/lib/utils'
// AgeResult is only rendered after the user calculates, so load it on
// demand instead of shipping its ~21 KB in the initial bundle. While it
// loads, show a skeleton shaped like the result card instead of a spinner.
const AgeResult = dynamic(() => import('./AgeResult'), {
    ssr: true,
    loading: () => <AgeResultSkeleton />,
})
import AgeResultSkeleton from './AgeResultSkeleton'
import DatePicker from './DatePicker'

interface AgeCalculatorProps {
    locale: string
}

export default function AgeCalculator({ locale }: AgeCalculatorProps) {
    const t = useTranslations()
    const [birthDate, setBirthDate] = useState<Date | null>(new Date())
    const [targetDate, setTargetDate] = useState<Date | null>(new Date())
    const [ageResult, setAgeResult] = useState<any>(null)
    const [isCalculating, setIsCalculating] = useState(false)
    const nextYear = new Date().getFullYear() + 1

    const handleCalculate = async () => {
        if (!birthDate) {
            // Use a more accessible alert method
            const errorMessage = t('pleaseEnterBirthDate')
            // For better accessibility, we could use a toast notification instead of alert
            alert(errorMessage)
            return
        }

        setIsCalculating(true)

        try {
            const ageData = calculateAge(birthDate, targetDate || undefined)

            // Get zodiac information
            const zodiacData = getZodiacSign(birthDate, locale)

            // Load the ~55 KB Bangladesh legal/vaccination dataset only
            // when the user actually calculates, not on first paint.
            // If it fails to load, the core age calculation still works
            // — the legal and vaccination extras are simply omitted.
            let bangladeshData: typeof import('@/data/country-data').bangladeshData | null = null
            try {
                bangladeshData = (await import('@/data/country-data')).bangladeshData
            } catch (loadError) {
                console.error('Failed to load Bangladesh data:', loadError)
            }

            // Get legal info and vaccination schedule
            const legalInfo = bangladeshData ? bangladeshData.legalInfo(ageData.years) : {}
            const vaccinationSchedule = bangladeshData ? bangladeshData.vaccinationSchedule(ageData.totalWeeks, ageData.years) : []

            // Life expectancy and milestones (74 mirrors the fallback
            // value in src/data/country-data.ts)
            const lifeExpectancy = bangladeshData ? bangladeshData.lifeExpectancy : 74
            const yearsLeft = Math.max(0, lifeExpectancy - ageData.years)
            const lifeProgress = (ageData.years / lifeExpectancy) * 100

            // Calendar conversions
            const hijriDate = convertToHijri(birthDate, locale)
            const bengaliDate = convertToBengali(birthDate, locale)

            setAgeResult({
                ...ageData,
                zodiacData,
                legalInfo,
                vaccinationSchedule,
                yearsLeft,
                lifeProgress,
                hijriDate,
                bengaliDate,
                nextBirthday: new Date(new Date().getFullYear(), birthDate.getMonth(), birthDate.getDate()),
                targetDate: targetDate ? formatDate(targetDate, locale) : null,
                isTargetDateUsed: !!targetDate
            })
        } catch (error) {
            console.error('Calculation error:', error)
            alert(t('error'))
        } finally {
            setIsCalculating(false)
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">

            {/* Hero Section */}
            <div className="text-center space-y-6 animate-fade-in">
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                        {t('ageCalculator')}
                    </h1>
                    <p className="text-xl text-white max-w-2xl mx-auto">
                        {t('calculateAgeDescription')}
                    </p>
                </div>

                {/* SEO Keywords */}
                <div className="flex flex-wrap justify-center gap-2 text-sm text-white/90">
                    <span className="bg-white/20 px-3 py-1 rounded-full">
                        {locale === 'bn' ? 'বয়স ক্যালকুলেটর' : 'Age Calculator'}
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">
                        {locale === 'bn' ? 'জন্ম তারিখ দিয়ে বয়স বের করুন' : 'Date of Birth Calculator'}
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">
                        {locale === 'bn' ? 'ইসলামিক ক্যালেন্ডার' : 'Islamic Calendar'}
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">
                        {locale === 'bn' ? 'বাংলা ক্যালেন্ডার' : 'Bengali Calendar'}
                    </span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">
                        {locale === 'bn' ? 'রাশিচক্র' : 'Zodiac Signs'}
                    </span>
                </div>
            </div>

            {/* Input Card */}
            <div className="card-gradient rounded-3xl p-8 shadow-strong animate-slide-up">
                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        handleCalculate()
                    }}
                    className="space-y-6"
                    aria-label={locale === 'bn' ? 'বয়স গণনার ফর্ম' : 'Age calculation form'}
                >
                    {/* Card Header */}
                    <div className="flex items-center space-x-4 pb-6 border-b border-gray-200">
                        <div className="bg-primary-100 p-3 rounded-xl" aria-hidden="true">
                            <Calendar className="h-6 w-6 text-primary-600" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {t('enterBirthDate')}
                            </h2>
                            <p className="text-gray-600">
                                {t('selectCountryAndDate')}
                            </p>
                        </div>
                    </div>

                    {/* Date Inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col">
                            <DatePicker
                                value={birthDate}
                                onChange={setBirthDate}
                                locale={locale}
                                label={t('birthDate')}
                                placeholder={locale === 'bn' ? 'জন্ম তারিখ নির্বাচন করুন' : 'Select your birth date'}
                                required={true}
                                maxDate={new Date().toISOString().split('T')[0]}
                                showClearButton={true}
                            />
                        </div>

                        <div className="flex flex-col">
                            <DatePicker
                                value={targetDate}
                                onChange={setTargetDate}
                                locale={locale}
                                label={locale === 'bn' ? 'বয়স গণনার তারিখ' : 'Age at the Date of'}
                                placeholder={locale === 'bn' ? 'ঐচ্ছিক - বর্তমান তারিখ ব্যবহার করুন' : 'Optional - Use current date'}
                                required={false}
                                showClearButton={true}
                            />
                        </div>
                    </div>

                    {/* Quick target-date shortcuts */}
                    <div className="flex flex-wrap gap-2" aria-label={locale === 'bn' ? 'দ্রুত তারিখ' : 'Quick dates'}>
                        <button
                            type="button"
                            onClick={() => setTargetDate(new Date())}
                            className="px-3 py-1.5 text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-full transition-colors"
                        >
                            {locale === 'bn' ? 'আজ' : 'Today'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setTargetDate(new Date(nextYear, 0, 1))}
                            className="px-3 py-1.5 text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-full transition-colors"
                        >
                            {locale === 'bn'
                                ? `১ জানুয়ারি ${formatNumber(nextYear, locale)}`
                                : `1 Jan ${nextYear}`}
                        </button>
                    </div>

                    {/* Calculate Button */}
                    <button
                        type="submit"
                        disabled={!birthDate || isCalculating}
                        className="w-full btn-primary flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed focus:ring-4 focus:ring-primary-200 focus:outline-none"
                        aria-describedby={!birthDate ? 'date-required-message' : undefined}
                    >
                        {isCalculating ? (
                            <>
                                <div
                                    className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"
                                    aria-hidden="true"
                                ></div>
                                <span>{locale === 'bn' ? 'গণনা হচ্ছে...' : 'Calculating...'}</span>
                            </>
                        ) : (
                            <>
                                <Calculator className="h-5 w-5" aria-hidden="true" />
                                <span>{t('calculateAge')}</span>
                            </>
                        )}
                    </button>

                    {!birthDate && (
                        <p
                            id="date-required-message"
                            className="text-sm text-gray-500 text-center"
                            role="alert"
                        >
                            {locale === 'bn' ? 'বয়স গণনা করতে জন্ম তারিখ প্রয়োজন' : 'Birth date is required to calculate age'}
                        </p>
                    )}
                </form>
            </div>

            {/* Results */}
            {ageResult && (
                <AgeResult ageResult={ageResult} locale={locale} t={t} />
            )}

            {/* Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <article className="card-gradient rounded-2xl p-6 text-center animate-fade-in">
                    <div className="bg-primary-100 p-3 rounded-xl w-fit mx-auto mb-4" aria-hidden="true">
                        <Calendar className="h-8 w-8 text-primary-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {locale === 'bn' ? 'সঠিক বয়স গণনা' : 'Accurate Age Calculation'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                        {locale === 'bn'
                            ? 'বছর, মাস, দিন এবং সেকেন্ডে সঠিক বয়স গণনা করুন'
                            : 'Calculate exact age in years, months, days, and seconds'
                        }
                    </p>
                </article>

                <article className="card-gradient rounded-2xl p-6 text-center animate-fade-in">
                    <div className="bg-secondary-100 p-3 rounded-xl w-fit mx-auto mb-4" aria-hidden="true">
                        <Star className="h-8 w-8 text-secondary-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {locale === 'bn' ? 'রাশিচক্র চিহ্ন' : 'Zodiac Signs'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                        {locale === 'bn'
                            ? 'আপনার রাশিচক্র চিহ্ন এবং তার বৈশিষ্ট্য জানুন'
                            : 'Discover your zodiac sign and its characteristics'
                        }
                    </p>
                </article>

                <article className="card-gradient rounded-2xl p-6 text-center animate-fade-in">
                    <div className="bg-bengali-100 p-3 rounded-xl w-fit mx-auto mb-4" aria-hidden="true">
                        <Clock className="h-8 w-8 text-bengali-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {locale === 'bn' ? 'ক্যালেন্ডার রূপান্তর' : 'Calendar Conversion'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                        {locale === 'bn'
                            ? 'ইসলামিক এবং বাংলা ক্যালেন্ডারে তারিখ রূপান্তর করুন'
                            : 'Convert dates to Islamic and Bengali calendars'
                        }
                    </p>
                </article>

                {locale === 'bn' ? (
                    <article className="card-gradient rounded-2xl p-6 text-center animate-fade-in">
                        <div className="bg-accent-100 p-3 rounded-xl w-fit mx-auto mb-4" aria-hidden="true">
                            <Heart className="h-8 w-8 text-accent-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                            স্বাস্থ্য তথ্য
                        </h3>
                        <p className="text-gray-600 text-sm">
                            টিকাদান সময়সূচী এবং আইনি অধিকার সম্পর্কে জানুন
                        </p>
                    </article>
                ) : (
                    <article className="card-gradient rounded-2xl p-6 text-center animate-fade-in">
                        <div className="bg-accent-100 p-3 rounded-xl w-fit mx-auto mb-4" aria-hidden="true">
                            <Clock className="h-8 w-8 text-accent-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                            Detailed Time Stats
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Explore your age in seconds, minutes, hours, days, and months
                        </p>
                    </article>
                )}
            </div>
        </div>

    )
}