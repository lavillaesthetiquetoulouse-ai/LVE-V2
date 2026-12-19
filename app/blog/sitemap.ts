import type { MetadataRoute } from 'next'
import { supabase } from '@/lib/supabase'
import { site } from '@/lib/seo'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data, error } = await supabase.from('blog_posts')
    .select('slug, updated_at, published_at')
    .eq('published', true)
    .order('published_at', { ascending: false })
  // Keep the previous ISR response if Supabase is temporarily unavailable.
  if (error) throw new Error('Lecture du plan des articles impossible')
  return data.map(post => ({
    url: site + '/blog/' + encodeURIComponent(post.slug) + '/',
    lastModified: post.updated_at || post.published_at || undefined,
  }))
}
