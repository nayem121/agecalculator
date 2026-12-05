import type { Metadata } from 'next'
import { Inter, Noto_Sans_Bengali } from 'next/font/google'
import '../globals.css'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'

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

const locales = ['en', 'bn']

export async function generateMetadata({
    params
}: {
    params: { locale: string }
}): Promise<Metadata> {
    const { locale } = params;
    const isBn = locale === 'bn';

    const title = isBn
        ? 'বয়স ক্যালকুলেটর বাংলাদেশ - জন্ম তারিখ দিয়ে বয়স বের করুন'
        : 'Age Calculator - Calculate Age in Years, Months, Days, Hours, Minutes, Seconds';

    const description = isBn
        ? 'বিনামূল্যে অনলাইন বয়স ক্যালকুলেটর। বছর, মাস, সপ্তাহ, দিন, ঘন্টা, মিনিট এবং সেকেন্ডে আপনার সঠিক বয়স গণনা করুন। রাশিচক্র এবং বাংলা ও ইসলামিক ক্যালেন্ডার রূপান্তর করুন।'
        : 'Free online age calculator. Calculate your exact age in years, months, weeks, days, hours, minutes, and seconds. Find your zodiac sign and convert dates across different calendar systems.';

    return {
        title: {
            default: title,
            template: '%s | Age Calculator'
        },
        description,
        metadataBase: new URL('https://yec.org.bd'),
        alternates: {
            canonical: `/${locale}`,
            languages: {
                'en': '/en',
                'bn': '/bn',
                'x-default': '/en',
            },
        },
        openGraph: {
            type: 'website',
            locale: isBn ? 'bn_BD' : 'en_US',
            url: `https://yec.org.bd{locale}`,
            siteName: 'Age Calculator',
            title,
            description,
            images: [
                {
                    url: '/og-image.jpg',
                    width: 1200,
                    height: 630,
                    alt: 'Age Calculator - Calculate Age in Years, Months, Days',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: ['/og-image.jpg'],
            creator: '@YEC_BD',
        },
        robots: {
            index: true,
            follow: true,
        },
    }
}

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode
    params: { locale: string }
}) {
    const { locale } = params;

    if (!locales.includes(locale)) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <html lang={locale} className={`${inter.variable} ${notoSansBengali.variable}`}>
            <head>
                <link rel="icon" href="/favicon.webp" type="image/webp" />
                <link rel="apple-touch-icon" sizes="180x180" href="/adaptive-icon.webp" />
                <link rel="icon" type="image/webp" sizes="192x192" href="/icon.webp" />
                <link rel="icon" type="image/webp" sizes="512x512" href="/adaptive-icon.webp" />
                <link rel="manifest" href="/site.webmanifest" />
                <meta name="theme-color" content="#0F4C75" />
                <meta name="msapplication-TileColor" content="#0F4C75" />
                <link rel="preconnect" href="https://googleapis.com" />
                <link rel="preconnect" href="https://gstatic.com" crossOrigin="anonymous" />
                <link rel="preload" href="/favicon.webp" as="image" type="image/webp" />
            </head>
            <body>
                <NextIntlClientProvider messages={messages}>
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
