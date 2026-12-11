'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Calculator, Check, Copy } from 'lucide-react'
import { calculateAge, formatNumber } from '@/lib/utils'
import DatePicker from './DatePicker'

export type ClusterMode = 'age-on-date' | 'age-in-days' | 'date-difference'

interface ClusterCalculatorProps {
    mode: ClusterMode
    locale: string
    labels: {
        firstLabel: string
        secondLabel: string
        secondPlaceholder?: string
        button: string
        resultTitle: string
        error: string
    }
}

interface CalcResult {
    years: number
    months: number
    days: number
    totalDays: number
    totalWeeks: number
    totalMonths: number
}

/**
 * Small focused calculator for the topic-cluster pages. It reuses the same
 * calculateAge() math as the homepage calculator, so results always agree
 * with it. Birth dates are capped at today; the second date is optional for
 * the age modes (blank = today) and required for date difference.
 */
export default function ClusterCalculator({ mode, locale, labels }: ClusterCalculatorProps) {
    const t = useTranslations()
    const today = new Date().toISOString().split('T')[0]
    const [firstDate, setFirstDate] = useState<Date | null>(null)
    const [secondDate, setSecondDate] = useState<Date | null>(null)
    const [result, setResult] = useState<CalcResult | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [copied, setCopied] = useState(false)

    const copyText = result
        ? locale === 'bn'
            ? `আমার বয়স: ${formatNumber(result.years, locale)} বছর, ${formatNumber(result.months, locale)} মাস, ${formatNumber(result.days, locale)} দিন (${formatNumber(result.totalDays, locale)} দিন মোট)`
            : `My age: ${formatNumber(result.years, locale)} years, ${formatNumber(result.months, locale)} months, ${formatNumber(result.days, locale)} days (${formatNumber(result.totalDays, locale)} days total)`
        : ''

    const copyResult = async () => {
        if (!copyText) return
        try {
            await navigator.clipboard.writeText(copyText)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
        } catch {
            // Clipboard unavailable — the button simply does nothing.
        }
    }

    const isDateDiff = mode === 'date-difference'

    const handleCalculate = () => {
        setError(null)
        setResult(null)
        if (!firstDate) {
            setError(labels.error)
            return
        }
        const end = secondDate ?? new Date()
        if (end.getTime() < firstDate.getTime()) {
            setError(labels.error)
            return
        }
        const age = calculateAge(firstDate, end)
        setResult({
            years: age.years,
            months: age.months,
            days: age.days,
            totalDays: age.totalDays,
            totalWeeks: age.totalWeeks,
            totalMonths: age.totalMonths,
        })
    }

    const stats = result
        ? [
              { value: formatNumber(result.totalDays, locale), label: t('totalDays') },
              { value: formatNumber(result.totalWeeks, locale), label: t('totalWeeks') },
              { value: formatNumber(result.totalMonths, locale), label: t('totalMonths') },
          ]
        : []

    return (
        <div className="card-gradient rounded-3xl p-6 md:p-8 shadow-strong">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DatePicker
                    value={firstDate}
                    onChange={setFirstDate}
                    locale={locale}
                    label={labels.firstLabel}
                    placeholder={locale === 'bn' ? 'তারিখ নির্বাচন করুন' : 'Select a date'}
                    required={true}
                    maxDate={isDateDiff ? undefined : today}
                    showClearButton={true}
                />
                <DatePicker
                    value={secondDate}
                    onChange={setSecondDate}
                    locale={locale}
                    label={labels.secondLabel}
                    placeholder={labels.secondPlaceholder ?? (locale === 'bn' ? 'তারিখ নির্বাচন করুন' : 'Select a date')}
                    required={isDateDiff}
                    showClearButton={true}
                />
            </div>

            <button
                type="button"
                onClick={handleCalculate}
                disabled={!firstDate}
                className="mt-6 w-full btn-primary flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed focus:ring-4 focus:ring-primary-200 focus:outline-none"
            >
                <Calculator className="h-5 w-5" aria-hidden="true" />
                <span>{labels.button}</span>
            </button>

            {error && (
                <p className="mt-4 text-sm text-red-600 text-center" role="alert">
                    {error}
                </p>
            )}

            {result && (
                <div className="mt-6 rounded-2xl bg-primary-50 p-6 text-center" aria-live="polite">
                    <p className="text-sm font-medium text-gray-600 mb-2">{labels.resultTitle}</p>
                    {mode === 'age-in-days' || isDateDiff ? (
                        <p className="text-4xl md:text-5xl font-bold text-gray-900">
                            {formatNumber(result.totalDays, locale)}{' '}
                            <span className="text-2xl md:text-3xl font-semibold text-gray-700">{t('totalDays')}</span>
                        </p>
                    ) : (
                        <p className="text-4xl md:text-5xl font-bold text-gray-900">
                            {formatNumber(result.years, locale)} {t('years')},{' '}
                            {formatNumber(result.months, locale)} {t('months')},{' '}
                            {formatNumber(result.days, locale)} {t('days')}
                        </p>
                    )}
                    <div className="grid grid-cols-3 gap-3 mt-6">
                        {stats.map((stat) => (
                            <div key={stat.label} className="rounded-xl bg-white px-2 py-3 shadow-sm">
                                <p className="text-lg md:text-xl font-bold text-gray-900">{stat.value}</p>
                                <p className="text-xs md:text-sm text-gray-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                    {(mode === 'age-in-days' || isDateDiff) && (
                        <p className="mt-4 text-sm text-gray-600">
                            {formatNumber(result.years, locale)} {t('years')}, {formatNumber(result.months, locale)}{' '}
                            {t('months')}, {formatNumber(result.days, locale)} {t('days')}
                        </p>
                    )}
                    <button
                        type="button"
                        onClick={copyResult}
                        className="mt-6 inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-primary-700 bg-white border border-primary-200 hover:bg-primary-50 rounded-full transition-colors"
                    >
                        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                        <span>{copied ? (locale === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (locale === 'bn' ? 'ফলাফল কপি করুন' : 'Copy result')}</span>
                    </button>
                </div>
            )}
        </div>
    )
}
