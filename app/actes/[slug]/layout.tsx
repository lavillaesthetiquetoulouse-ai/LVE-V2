import { treatmentMetadata } from '@/lib/seo'

export function generateMetadata({ params }: { params: { slug: string } }) {
  return treatmentMetadata(params.slug)
}

export default function TreatmentLayout({ children }: { children: React.ReactNode }) {
  return children
}
