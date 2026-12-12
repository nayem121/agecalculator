import { MetadataRoute } from 'next'

// AI search/assistant crawlers are explicitly welcome: the site wants to be
// found and cited by AI answers (see /llms.txt). Listing them by name keeps
// that intent clear even if a crawler ignores the wildcard rule.
const aiCrawlers = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-User',
    'anthropic-ai',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'Meta-ExternalAgent',
    'CCBot',
    'cohere-ai',
    'DuckAssistBot',
    'YouBot',
    'Amazonbot',
]

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: '/private/',
            },
            ...aiCrawlers.map((userAgent) => ({
                userAgent,
                allow: '/',
                disallow: '/private/',
            })),
        ],
        sitemap: 'https://agecalculator.yec.org.bd/sitemap.xml',
    }
}
