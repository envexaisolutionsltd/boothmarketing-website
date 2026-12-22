import type { MetadataRoute } from 'next'
import maintenance from '@/lib/maintenance-config.json'

export default function robots(): MetadataRoute.Robots {
  if (maintenance.enabled || process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true') return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://www.boothmarketing.co.uk/sitemap.xml',
    host: 'https://www.boothmarketing.co.uk',
  }
}
