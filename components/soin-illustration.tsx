import Image from 'next/image'
import { soins } from '@/lib/soins'
import { mediaUrl } from '@/lib/media'

export function SoinIllustration({ slug, priority = false }: { slug: string; priority?: boolean }) {
  const { file, alt, original } = soins[slug]
  return (
    <figure className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
      <Image src={mediaUrl('/soins/' + file)} alt={alt} fill unoptimized priority={priority}
        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
      {!original && <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">Illustration IA</figcaption>}
    </figure>
  )
}
