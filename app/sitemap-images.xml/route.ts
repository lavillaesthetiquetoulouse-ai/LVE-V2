import { mediaUrl } from '@/lib/media'
import { site } from '@/lib/seo'
import { soins } from '@/lib/soins'
import { files } from '../greffe-cheveux-toulouse/images'

function entry(path: string, paths: string[]) {
  const images = paths.map(src => {
    const url = new URL(mediaUrl(src), site).href.replaceAll('&', '&amp;')
    return `<image:image><image:loc>${url}</image:loc></image:image>`
  })
  return `<url><loc>${site}${path}</loc>${images.join('')}</url>`
}

export function GET() {
  const entries = [
    ...Object.entries(soins).map(([slug, soin]) => entry('/actes/' + slug + '/', ['/soins/' + soin.file])),
    entry('/greffe-cheveux-toulouse/', Object.values(files).map(file => '/greffe/' + file)),
  ]
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
