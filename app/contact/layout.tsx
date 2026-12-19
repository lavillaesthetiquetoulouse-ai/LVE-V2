import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('/contact/',
  'Contact et rendez-vous à Toulouse | La Villa Esthétique',
  'Prenez rendez-vous avec le Dr Nadine Baron au 286 avenue de Lardenne à Toulouse. Horaires, accès au cabinet, Doctolib et téléphone au 05 62 14 04 10.')

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
