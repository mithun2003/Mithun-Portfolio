import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const gptBotDisallowed = process.env.GPTBOT_ACCESS?.toLowerCase() === 'disallow'

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: '/api/' },
      gptBotDisallowed
        ? { userAgent: 'GPTBot', disallow: '/' }
        : { userAgent: 'GPTBot', allow: '/', disallow: '/api/' },
    ],
    sitemap: 'https://mithunthomas.vercel.app/sitemap.xml',
  }
}
