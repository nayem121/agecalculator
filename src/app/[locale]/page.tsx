import { getTranslations, setRequestLocale } from 'next-intl/server'
import AgeCalculator from '@/components/AgeCalculator'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SeoContent from '@/components/SeoContent'

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
    const isEnglish = locale === 'en'

    if (isEnglish) {
        return {
            title: 'Age Calculator Bangladesh — Calculate Your Exact Age',
            description: 'Free age calculator for Bangladesh. Enter your date of birth to find your exact age in years, months and days — plus BCS, voting and marriage age limits.',
            openGraph: {
                title: 'Age Calculator Bangladesh — Calculate Your Exact Age',
                description: 'Free age calculator for Bangladesh. Enter your date of birth to find your exact age in years, months and days — plus BCS, voting and marriage age limits.',
                locale: 'en_US',
            },
        }
    }

    // Bengali version
    return {
        title: 'বয়স ক্যাকুলেটর বাংলাদেশ — সঠিক বয়স বের করুন',
        description: 'জন্ম তারিখ দিয়ে আপনার সঠিক বয়স বের করুন — বছর, মাস ও দিনে। ভোট, বিয়ে, বিসিএস, স্কুল ভর্তি ও অবসরের বয়সসীমা সহ বাংলাদেশের বিনামূল্যের বয়স ক্যালকুলেটর।',
        openGraph: {
            title: 'বয়স ক্যাকুলেটর বাংলাদেশ — সঠিক বয়স বের করুন',
            description: 'জন্ম তারিখ দিয়ে আপনার সঠিক বয়স বের করুন — বছর, মাস ও দিনে। ভোট, বিয়ে, বিসিএস, স্কুল ভর্তি ও অবসরের বয়সসীমা সহ বাংলাদেশের বিনামূল্যের বয়স ক্যালকুলেটর।',
            locale: 'bn_BD',
        },
    }
}

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
    // Enable static rendering
    setRequestLocale(locale)

    return (
        <div className="min-h-screen gradient-bg">
            <Header locale={locale} />
            <main className="container mx-auto px-4 py-8">
                <AgeCalculator locale={locale} />
                <SeoContent locale={locale} />
            </main>
            <Footer locale={locale} />
        </div>
    )
}