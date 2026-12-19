import type { MetadataRoute } from 'next'
import { site } from '@/lib/seo'
import { soins } from '@/lib/soins'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/actes/', '/greffe-cheveux-toulouse/', '/docteur-laser/', '/la-villa-esthetique/',
    '/blog/', '/a-propos/', '/on-parle-de-nous/', '/contact/',
    ...Object.keys(soins).map(slug => '/actes/' + slug + '/'),
    '/mentions-legales/', '/politique-de-confidentialite/', '/cookies/', '/cgv/', '/accessibilite/',
  ]
  return paths.map(path => ({ url: site + path }))
}
