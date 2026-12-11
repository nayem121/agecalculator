import { getTranslations } from 'next-intl/server'
import Link from 'next/link'

const PAGES = [
    { slug: 'age-on-a-specific-date', labelKey: 'toolAgeOnDate' },
    { slug: 'age-in-days', labelKey: 'toolAgeInDays' },
    { slug: 'date-difference', labelKey: 'toolDateDiff' },
    { slug: 'bangladesh-age-limits', labelKey: 'toolLimits' },
] as const

/**
 * "Related tools" link block shared by the topic-cluster pages. The current
 * page is left out; the homepage calculator is always linked first.
 */
export default async function ClusterLinks({ locale, current }: { locale: string; current: string }) {
    const t = await getTranslations({ locale, namespace: 'seo' })
    const tHome = await getTranslations({ locale })

    return (
        <nav aria-label={t('moreToolsTitle')} className="mt-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{t('moreToolsTitle')}</h2>
            <ul className="flex flex-wrap gap-3">
                <li>
                    <Link
                        href={`/${locale}`}
                        className="inline-block rounded-full bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
                    >
                        {tHome('ageCalculator')}
                    </Link>
                </li>
                {PAGES.filter((page) => page.slug !== current).map((page) => (
                    <li key={page.slug}>
                        <Link
                            href={`/${locale}/${page.slug}`}
                            className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50"
                        >
                            {t(page.labelKey)}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
