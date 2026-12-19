import type { MetadataRoute } from 'next'
import { site } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    // Includes Googlebot, Bingbot, OAI-SearchBot and other search crawlers.
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/', '/private/'] },
    sitemap: ['/sitemap.xml', '/blog/sitemap.xml', '/sitemap-images.xml'].map(path => site + path),
  }
}
