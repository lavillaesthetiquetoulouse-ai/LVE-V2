import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('/la-villa-esthetique/',
  'Le cabinet à Toulouse Lardenne | La Villa Esthétique',
  'Visitez La Villa Esthétique en images. Découvrez l’accueil, les salles de consultation et les équipements du cabinet du Dr Nadine Baron à Toulouse.')

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
