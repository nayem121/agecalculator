import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Metadata, Viewport } from 'next'
import { Inter, Noto_Sans_Bengali } from 'next/font/google'

const locales = ['en', 'bn']

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }))
}

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
    preload: true,
    fallback: ['system-ui', 'arial'],
    adjustFontFallback: false
})

const notoSansBengali = Noto_Sans_Bengali({
    subsets: ['bengali'],
    variable: '--font-bengali',
    display: 'swap',
    preload: false,
    fallback: ['system-ui', 'arial'],
    adjustFontFallback: false
})

// Bengali pages render their LCP heading in Noto Sans Bengali, so on /bn
// that font must be preloaded or the heading paints late (field LCP).
// next/font preloads only fonts actually used in the rendered tree, so
// applying this variant only for bn keeps /en free of the extra preload.
const notoSansBengaliPreload = Noto_Sans_Bengali({
    subsets: ['bengali'],
    variable: '--font-bengali',
    display: 'swap',
    preload: true,
    fallback: ['system-ui', 'arial'],
    adjustFontFallback: false
})

export const viewport: Viewport = {
    themeColor: '#0F4C75',
}

export async function generateMetadata({
    params: { locale }
}: {
    params: { locale: string }
}): Promise<Metadata> {
    const baseUrl = 'https://agecalculator.yec.org.bd'
    const currentUrl = `${baseUrl}/${locale}`

    if (locale === 'bn') {
        return {
            title: 'বয়স ক্যাকুলেটর বাংলাদেশ — সঠিক বয়স বের করুন',
            description: 'জন্ম তারিখ দিয়ে আপনার সঠিক বয়স বের করুন — বছর, মাস ও দিনে। ভোট, বিয়ে, বিসিএস, স্কুল ভর্তি ও অবসরের বয়সসীমা সহ বাংলাদেশের বিনামূল্যের বয়স ক্যালকুলেটর।',
            alternates: {
                canonical: currentUrl,
                languages: {
                    'en-US': `${baseUrl}/en`,
                    'bn-BD': `${baseUrl}/bn`,
                },
                types: {
                    'text/markdown': `${baseUrl}/index.md`,
                    'text/plain': `${baseUrl}/llms.txt`,
                },
            },
            openGraph: {
                url: currentUrl,
                locale: 'bn_BD',
                title: 'বয়স ক্যাকুলেটর বাংলাদেশ — সঠিক বয়স বের করুন',
                description: 'জন্ম তারিখ দিয়ে আপনার সঠিক বয়স বের করুন — বছর, মাস ও দিনে। ভোট, বিয়ে, বিসিএস, স্কুল ভর্তি ও অবসরের বয়সসীমা সহ বাংলাদেশের বিনামূল্যের বয়স ক্যালকুলেটর।',
                siteName: 'বয়স ক্যালকুলেটর বাংলাদেশ',
            },
            twitter: {
                title: 'বয়স ক্যাকুলেটর বাংলাদেশ — সঠিক বয়স বের করুন',
                description: 'জন্ম তারিখ দিয়ে আপনার সঠিক বয়স বের করুন — বছর, মাস ও দিনে। ভোট, বিয়ে, বিসিএস, স্কুল ভর্তি ও অবসরের বয়সসীমা সহ বাংলাদেশের বিনামূল্যের বয়স ক্যালকুলেটর।',
            },
        }
    }

    return {
        title: 'Age Calculator Bangladesh — Calculate Your Exact Age',
        description: 'Free age calculator for Bangladesh. Enter your date of birth to find your exact age in years, months and days — plus BCS, voting and marriage age limits.',
        alternates: {
            canonical: currentUrl,
            languages: {
                'en-US': `${baseUrl}/en`,
                'bn-BD': `${baseUrl}/bn`,
            },
            types: {
                'text/markdown': `${baseUrl}/index.md`,
                'text/plain': `${baseUrl}/llms.txt`,
            },
        },
        openGraph: {
            url: currentUrl,
            locale: 'en_US',
            title: 'Age Calculator Bangladesh — Calculate Your Exact Age',
            description: 'Free age calculator for Bangladesh. Enter your date of birth to find your exact age in years, months and days — plus BCS, voting and marriage age limits.',
            siteName: 'Age Calculator',
        },
        twitter: {
            title: 'Age Calculator Bangladesh — Calculate Your Exact Age',
            description: 'Free age calculator for Bangladesh. Enter your date of birth to find your exact age in years, months and days — plus BCS, voting and marriage age limits.',
        },
    }
}

export default async function LocaleLayout({
    children,
    params: { locale }
}: {
    children: React.ReactNode
    params: { locale: string }
}) {
    // Validate that the incoming `locale` parameter is valid
    if (!locales.includes(locale as any)) notFound()

    // Enable static rendering
    setRequestLocale(locale)

    // Only ship messages client components actually read. The seo and
    // metadata namespaces are server-only (SeoContent/metadata) and were
    // adding ~9 KB to every page's HTML/RSC payload, delaying LCP on
    // slow mobile connections.
    const allMessages = await getMessages()
    const { seo: _seo, metadata: _metadata, ...rest } = allMessages as Record<string, unknown>
    const messages = rest as typeof allMessages

    return (
        <html lang={locale} className={`${inter.variable} ${(locale === 'bn' ? notoSansBengaliPreload : notoSansBengali).variable}`}>
            <link rel="manifest" href="/site.webmanifest" />
            <meta name="msapplication-TileColor" content="#0F4C75" />
            <body className={`${inter.className} antialiased`}>
            {/* Locale-specific JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(locale === 'bn' ? {
                        "@context": "https://schema.org",
                        "@type": ["WebApplication", "SoftwareApplication"],
                        "name": "বয়স ক্যালকুলেটর বাংলাদেশ - বয়স ক্যালকুলেটর",
                        "description": "বাংলাদেশের মানুষের জন্য বিনামূল্যে বয়স ক্যালকুলেটর অ্যাপ। বাংলা ও ইংরেজিতে বয়স গণনা করুন ইসলামিক ক্যালেন্ডার, রাশিচক্র, টিকা সময়সূচী এবং আইনি অধিকার সহ।",
                        "applicationCategory": "UtilityApplication",
                        "operatingSystem": "Web",
                        "url": "https://agecalculator.yec.org.bd/bn",
                        "inLanguage": "bn-BD",
                        "isAccessibleForFree": true,
                        "browserRequirements": "Requires JavaScript",
                        "offers": {
                            "@type": "Offer",
                            "price": "0",
                            "priceCurrency": "BDT"
                        },
                        "featureList": [
                            "বয়স গণনা",
                            "বাংলা ভাষা সমর্থন",
                            "ইংরেজি ভাষা সমর্থন",
                            "ইসলামিক ক্যালেন্ডার (হিজরি)",
                            "রাশিচক্র",
                            "টিকা সময়সূচী",
                            "আইনি অধিকার তথ্য",
                            "জীবনের অগ্রগতি ট্র্যাকিং",
                            "জন্মদিন কাউন্টডাউন",
                            "মজার তথ্য ও পরিসংখ্যান",
                            "অফলাইন কার্যকারিতা",
                            "তারিখ পার্থক্য ক্যালকুলেটর",
                            "বছর, মাস, দিনে বয়স",
                            "বাংলাদেশ-নির্দিষ্ট বৈশিষ্ট্য"
                        ],
                        "author": {
                            "@type": "Organization",
                            "name": "Youth Empowerment Center (YEC)",
                            "url": "https://yec.org.bd"
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "Youth Empowerment Center (YEC)",
                            "url": "https://yec.org.bd"
                        }
                    } : {
                        "@context": "https://schema.org",
                        "@type": ["WebApplication", "SoftwareApplication"],
                        "name": "Age Calculator - Calculate Age in Years, Months, Days, Hours, Minutes, Seconds",
                        "description": "Free online age calculator. Calculate your exact age in years, months, weeks, days, hours, minutes, and seconds. Find your zodiac sign and convert dates across different calendar systems.",
                        "applicationCategory": "UtilityApplication",
                        "operatingSystem": "Web",
                        "url": "https://agecalculator.yec.org.bd/en",
                        "inLanguage": "en-US",
                        "isAccessibleForFree": true,
                        "browserRequirements": "Requires JavaScript",
                        "offers": {
                            "@type": "Offer",
                            "price": "0",
                            "priceCurrency": "USD"
                        },
                        "featureList": [
                            "Age Calculation",
                            "Multi-Language Support",
                            "Zodiac Signs",
                            "Calendar Conversions",
                            "Birthday Countdown",
                            "Fun Facts & Statistics",
                            "Date Difference Calculator",
                            "Age in Years, Months, Days, Hours, Minutes, Seconds",
                            "Global Calendar Support",
                            "Hebrew Calendar",
                            "Chinese Calendar",
                            "Hindu Calendar"
                        ],
                        "author": {
                            "@type": "Organization",
                            "name": "Youth Empowerment Center (YEC)",
                            "url": "https://yec.org.bd"
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "Youth Empowerment Center (YEC)",
                            "url": "https://yec.org.bd"
                        }
                    })
                }}
            />
            <NextIntlClientProvider messages={messages}>
                {children}
            </NextIntlClientProvider>
            </body>
        </html>
    )
}