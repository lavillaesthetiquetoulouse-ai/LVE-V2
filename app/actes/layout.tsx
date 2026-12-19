import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('/actes/',
  'Soins de médecine esthétique à Toulouse | La Villa Esthétique',
  'Découvrez les soins du Dr Nadine Baron à Toulouse Lardenne. Injections, épilation laser, HydraFacial, peelings, soins de la silhouette et bilan capillaire.')

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
