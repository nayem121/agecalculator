import { getTranslations } from 'next-intl/server'
import Link from 'next/link'

type FaqItem = { q: string; a: string; detail: string }
type LimitRow = { milestone: string; age: string; note: string }

export default async function SeoContent({ locale }: { locale: string }) {
    const t = await getTranslations({ locale, namespace: 'seo' })
    const faqItems = t.raw('faqItems') as FaqItem[]
    const limitRows = t.raw('limitRows') as LimitRow[]
    const steps = t.raw('howSteps') as string[]
    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: `${item.a} ${item.detail}`,
            },
        })),
    }

    return (
        <div className="max-w-4xl mx-auto space-y-12 mt-12">
            {/* How age is counted */}
            <section id="how-age-is-counted" aria-labelledby="how-age-heading" className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8">
                <h2 id="how-age-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {t('howTitle')}
                </h2>
                <p className="text-white/90 leading-relaxed mb-4">{t('howAnswer')}</p>
                <ol className="list-decimal list-inside space-y-2 text-white/90 leading-relaxed mb-4">
                    {steps.map((step) => (
                        <li key={step}>{step}</li>
                    ))}
                </ol>
                <p className="text-white/90 leading-relaxed">
                    <strong className="text-white">{t('workedExampleTitle')} </strong>
                    {t('workedExample')}
                </p>
                <nav className="flex flex-wrap gap-4 mt-6 text-sm" aria-label="Page sections">
                    <a href="#age-limits-bangladesh" className="text-white underline hover:text-white/80">
                        {t('linksToLimits')}
                    </a>
                    <a href="#faq" className="text-white underline hover:text-white/80">
                        {t('linksToFaq')}
                    </a>
                </nav>
            </section>

            {/* Bangladesh age-limits table */}
            <section id="age-limits-bangladesh" aria-labelledby="age-limits-heading" className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8">
                <h2 id="age-limits-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {t('limitsTitle')}
                </h2>
                <p className="text-white/90 leading-relaxed mb-4">{t('limitsIntro')}</p>
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full border-collapse text-left text-white/90">
                        <thead>
                            <tr className="border-b border-white/20">
                                <th scope="col" className="py-3 pr-4 font-bold text-white">{t('limitsColMilestone')}</th>
                                <th scope="col" className="py-3 pr-4 font-bold text-white">{t('limitsColAge')}</th>
                                <th scope="col" className="py-3 font-bold text-white">{t('limitsColNote')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {limitRows.map((row) => (
                                <tr key={row.milestone} className="border-b border-white/10">
                                    <td className="py-3 pr-4 font-medium text-white">{row.milestone}</td>
                                    <td className="py-3 pr-4 whitespace-nowrap">{row.age}</td>
                                    <td className="py-3">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Stacked cards on mobile — same rows, no horizontal clipping */}
                <div className="md:hidden space-y-3">
                    {limitRows.map((row) => (
                        <div key={row.milestone} className="rounded-xl bg-white/10 px-4 py-3">
                            <p className="font-medium text-white">{row.milestone}</p>
                            <p className="text-white/90 mt-1">
                                <span className="font-bold text-white">{t('limitsColAge')}: </span>
                                {row.age}
                            </p>
                            <p className="text-white/90 mt-1">{row.note}</p>
                        </div>
                    ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mt-4">{t('limitsNote')}</p>
                <p className="mt-4 text-sm">
                    <a href="#faq" className="text-white underline hover:text-white/80">
                        {t('linksToFaq')}
                    </a>
                </p>
            </section>

            {/* FAQ */}
            <section id="faq" aria-labelledby="faq-heading" className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8">
                <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {t('faqTitle')}
                </h2>
                <p className="text-white/90 leading-relaxed mb-6">{t('faqIntro')}</p>
                <div className="space-y-6">
                    {faqItems.map((item) => (
                        <div key={item.q} className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
                            <h3 className="text-lg md:text-xl font-bold text-white mb-2">{item.q}</h3>
                            <p className="text-white/90 leading-relaxed mb-2">{item.a}</p>
                            <p className="text-white/90 leading-relaxed">{item.detail}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-6 text-sm">
                    <Link href={`/${locale}/privacy-policy`} className="text-white underline hover:text-white/80">
                        {t('linksToPrivacy')}
                    </Link>
                </p>
            </section>

            {/* More age tools — topic-cluster pages */}
            <section aria-labelledby="more-tools-heading" className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8">
                <h2 id="more-tools-heading" className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {t('moreToolsTitle')}
                </h2>
                <p className="text-white/90 leading-relaxed mb-4">{t('moreToolsIntro')}</p>
                <ul className="flex flex-wrap gap-3">
                    <li>
                        <Link href={`/${locale}/age-on-a-specific-date`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50">
                            {t('toolAgeOnDate')}
                        </Link>
                    </li>
                    <li>
                        <Link href={`/${locale}/age-in-days`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50">
                            {t('toolAgeInDays')}
                        </Link>
                    </li>
                    <li>
                        <Link href={`/${locale}/date-difference`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50">
                            {t('toolDateDiff')}
                        </Link>
                    </li>
                    <li>
                        <Link href={`/${locale}/bangladesh-age-limits`} className="inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50">
                            {t('toolLimits')}
                        </Link>
                    </li>
                </ul>
            </section>

            {/* FAQPage structured data — text matches the visible FAQ exactly */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
        </div>
    )
}
