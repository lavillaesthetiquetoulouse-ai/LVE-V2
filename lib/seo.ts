import type { Metadata } from 'next'
import { mediaUrl } from './media'
import { soins } from './soins'

export const site = 'https://lavillaesthetique-toulouse.com'
export function pageMetadata(path: string, title: string, description: string,
  image = mediaUrl('/greffe/accueil-la-villa-esthetique-toulouse.webp'),
  alt = 'Accueil de La Villa Esthétique à Toulouse Lardenne'): Metadata {
  const url = site + path
  const images = [{ url: new URL(image, site).href, alt }]
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'La Villa Esthétique', locale: 'fr_FR', url, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function treatmentMetadata(slug: string): Metadata {
  if (!Object.prototype.hasOwnProperty.call(soins, slug)) return { robots: { index: false } }
  const { name, description, file, alt } = soins[slug]
  return pageMetadata('/actes/' + slug + '/', name + ' à Toulouse | Dr Nadine Baron', description, mediaUrl('/soins/' + file), alt)
}
