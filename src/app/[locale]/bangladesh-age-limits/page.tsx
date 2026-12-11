import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ClusterLinks from '@/components/ClusterLinks'

type LimitRow = { milestone: string; age: string; note: string }

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: 'clusterLimits' })
    const baseUrl = 'https://agecalculator.yec.org.bd'
    const currentUrl = `${baseUrl}/${locale}/bangladesh-age-limits`

    return {
        title: t('metaTitle'),
        description: t('metaDescription'),
        alternates: {
            canonical: currentUrl,
            languages: {
                'en-US': `${baseUrl}/en/bangladesh-age-limits`,
                'bn-BD': `${baseUrl}/bn/bangladesh-age-limits`,
            },
        },
        openGraph: {
            url: currentUrl,
            locale: locale === 'bn' ? 'bn_BD' : 'en_US',
            title: t('metaTitle'),
            description: t('metaDescription'),
            siteName: 'Age Calculator',
        },
        twitter: {
            title: t('metaTitle'),
            description: t('metaDescription'),
        },
    }
}

export default async function BangladeshAgeLimitsPage({ params: { locale } }: { params: { locale: string } }) {
    setRequestLocale(locale)
    const t = await getTranslations({ locale, namespace: 'clusterLimits' })
    const seo = await getTranslations({ locale, namespace: 'seo' })
    const limitRows = seo.raw('limitRows') as LimitRow[]

    return (
        <div className="min-h-screen gradient-bg">
            <Header locale={locale} />
            <main className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-white">{t('h1')}</h1>
                        <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">{t('intro')}</p>
                    </div>

                    <div className="bg-white rounded-3xl shadow-strong p-6 md:p-8 space-y-6 text-gray-700 leading-relaxed">
                        {/* Same 14 rows as the homepage table — desktop table, stacked cards on mobile */}
                        <section aria-labelledby="limits-table-heading">
                            <h2 id="limits-table-heading" className="text-2xl font-bold text-gray-900 mb-4">
                                {seo('limitsTitle')}
                            </h2>
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full border-collapse text-left">
                                    <thead>
                                        <tr className="border-b border-gray-200">
                                            <th scope="col" className="py-3 pr-4 font-bold text-gray-900">{seo('limitsColMilestone')}</th>
                                            <th scope="col" className="py-3 pr-4 font-bold text-gray-900">{seo('limitsColAge')}</th>
                                            <th scope="col" className="py-3 font-bold text-gray-900">{seo('limitsColNote')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {limitRows.map((row) => (
                                            <tr key={row.milestone} className="border-b border-gray-100">
                                                <td className="py-3 pr-4 font-medium text-gray-900">{row.milestone}</td>
                                                <td className="py-3 pr-4 whitespace-nowrap">{row.age}</td>
                                                <td className="py-3">{row.note}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="md:hidden space-y-3">
                                {limitRows.map((row) => (
                                    <div key={row.milestone} className="rounded-xl bg-gray-50 px-4 py-3">
                                        <p className="font-medium text-gray-900">{row.milestone}</p>
                                        <p className="mt-1">
                                            <span className="font-bold text-gray-900">{seo('limitsColAge')}: </span>
                                            {row.age}
                                        </p>
                                        <p className="mt-1">{row.note}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm leading-relaxed mt-4">{seo('limitsNote')}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('voteTitle')}</h2>
                            <p>{t('vote')}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('workTitle')}</h2>
                            <p>{t('work')}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('eduTitle')}</h2>
                            <p>{t('edu')}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('retireTitle')}</h2>
                            <p>{t('retire')}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('findDateTitle')}</h2>
                            <p>
                                {t('findDate')}{' '}
                                <Link href={`/${locale}/age-on-a-specific-date`} className="text-primary-700 font-medium underline hover:text-primary-800">
                                    {seo('toolAgeOnDate')}
                                </Link>
                            </p>
                        </section>

                        <ClusterLinks locale={locale} current="bangladesh-age-limits" />
                    </div>
                </div>
            </main>
            <Footer locale={locale} />
        </div>
    )
}
