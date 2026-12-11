import type { Metadata } from 'next'
import './globals.css'


export const metadata: Metadata = {
    title: {
        default: 'Age Calculator - Calculate Age in Years, Months, Days, Hours, Minutes, Seconds',
        template: '%s | Age Calculator'
    },
    description: 'Free online age calculator. Calculate your exact age in years, months, weeks, days, hours, minutes, and seconds. Find your zodiac sign and convert dates across different calendar systems.',
    keywords: [
        'age calculator',
        'date of birth calculator',
        'how old am I',
        'DOB to age calculator',
        'calculate my age',
        'age checker',
        'birthday countdown',
        'date difference calculator',
        'age in years',
        'age in days',
        'age in months',
        'age in hours',
        'age in minutes',
        'age in seconds',
        'zodiac sign',
        'calendar converter',
        'free calculator',
        'online calculator',
        'age calculation',
        'birth date calculator',
        'age finder',
        'birthday finder'
    ],
    authors: [{ name: 'Youth Empowerment Center (YEC)' }],
    creator: 'Youth Empowerment Center (YEC)',
    publisher: 'Youth Empowerment Center (YEC)',
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL('https://agecalculator.yec.org.bd'),
    icons: {
        icon: [
            { url: '/favicon.svg', type: 'image/svg+xml' },
            { url: '/favicon.webp', type: 'image/webp', sizes: '64x64' },
        ],
        shortcut: '/favicon.svg',
        apple: '/icon-192x192.webp',
    },
    alternates: {
        languages: {
            'en-US': '/en',
            'bn-BD': '/bn',
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://agecalculator.yec.org.bd',
        siteName: 'Age Calculator',
        title: 'Age Calculator - Calculate Age in Years, Months, Days, Hours, Minutes, Seconds',
        description: 'Free online age calculator. Calculate your exact age in years, months, weeks, days, hours, minutes, and seconds. Find your zodiac sign and convert dates across different calendar systems.',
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
        title: 'Age Calculator - Calculate Age in Years, Months, Days',
        description: 'Free online age calculator. Calculate your exact age in years, months, weeks, days, hours, minutes, and seconds.',
        images: ['/og-image.jpg'],
        creator: '@YEC_BD',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
}

// The root layout is a bare pass-through: the [locale] layout renders
// <html lang={locale}> and <body>, so Bengali pages get lang="bn" instead
// of the hardcoded lang="en" this file used to set. The metadata export
// stays here so it applies to every page; locale pages override it with
// their own generateMetadata.
export default function RootLayout({
    children
}: {
    children: React.ReactNode
}) {
    return children
}
