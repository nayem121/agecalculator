import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ClusterCalculator from '@/components/ClusterCalculator'
import ClusterLinks from '@/components/ClusterLinks'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: 'clusterAgeOnDate' })
    const baseUrl = 'https://agecalculator.yec.org.bd'
    const currentUrl = `${baseUrl}/${locale}/age-on-a-specific-date`

    return {
        title: t('metaTitle'),
        description: t('metaDescription'),
        alternates: {
            canonical: currentUrl,
            languages: {
                'en-US': `${baseUrl}/en/age-on-a-specific-date`,
                'bn-BD': `${baseUrl}/bn/age-on-a-specific-date`,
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

export default async function AgeOnSpecificDatePage({ params: { locale } }: { params: { locale: string } }) {
    setRequestLocale(locale)
    const t = await getTranslations({ locale, namespace: 'clusterAgeOnDate' })
    const steps = t.raw('steps') as string[]
    const uses = t.raw('uses') as string[]

    const howToJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: t('h1'),
        description: t('metaDescription'),
        step: steps.map((text, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            text,
        })),
    }

    return (
        <div className="min-h-screen gradient-bg">
            <Header locale={locale} />
            <main className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-white">{t('h1')}</h1>
                        <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">{t('intro')}</p>
                    </div>

                    <ClusterCalculator
                        mode="age-on-date"
                        locale={locale}
                        labels={{
                            firstLabel: t('toolBirthLabel'),
                            secondLabel: t('toolTargetLabel'),
                            button: t('toolButton'),
                            resultTitle: t('resultTitle'),
                            error: t('dateError'),
                        }}
                    />

                    <div className="bg-white rounded-3xl shadow-strong p-6 md:p-8 space-y-6 text-gray-700 leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('howTitle')}</h2>
                            <p className="mb-3">{t('howIntro')}</p>
                            <ol className="list-decimal list-inside space-y-2">
                                {steps.map((step) => (
                                    <li key={step}>{step}</li>
                                ))}
                            </ol>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('exampleTitle')}</h2>
                            <p>{t('example')}</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('usesTitle')}</h2>
                            <ul className="list-disc list-inside space-y-2">
                                {uses.map((use) => (
                                    <li key={use}>{use}</li>
                                ))}
                            </ul>
                        </section>

                        <ClusterLinks locale={locale} current="age-on-a-specific-date" />
                    </div>

                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
                    />
                </div>
            </main>
            <Footer locale={locale} />
        </div>
    )
}
