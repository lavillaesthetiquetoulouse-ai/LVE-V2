import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://fbslsxzirjpyzgqbdkfe.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZic2xzeHppcmpweXpncWJka2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0MTA4MDYsImV4cCI6MjA3Mjk4NjgwNn0.jdpyXOc-LI7g0icL2BHVLb8likh8WnQ67gMUNdDVksw'

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing Supabase environment variables, using fallback values')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false
  }
})

// Fonction de test de connexion
export async function testSupabaseConnection() {
  try {
    console.log('🔍 Testing Supabase connection...')
    console.log('URL:', supabaseUrl)
    console.log('Key provided:', !!supabaseAnonKey)

    const { data, error, count } = await supabase
      .from('blog_posts')
      .select('id, title, slug', { count: 'exact' })
      .limit(1)

    if (error) {
      console.error('❌ Supabase connection failed:', error)
      return {
        success: false,
        error: error,
        message: error.message
      }
    }

    console.log('✅ Supabase connection successful')
    console.log('Data sample:', data)
    console.log('Total count:', count)

    return {
      success: true,
      count: count || 0,
      sampleTitle: data?.[0]?.title || null,
      data: data
    }

  } catch (err: any) {
    console.error('❌ Supabase test exception:', err)
    return {
      success: false,
      error: err,
      message: err.message
    }
  }
}

// Types pour les articles de blog
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content?: string
  image_url?: string
  category: string
  author: string
  published_at: string
  read_time: number
  featured: boolean
  meta_title?: string
  meta_description?: string
  keywords?: string
  created_at: string
  updated_at: string
}

// The archive, recommendations and RSS need summaries only.
export async function getBlogPosts(category?: string): Promise<BlogPost[]> {
  let query = supabase.from('blog_posts')
    .select('id,title,slug,excerpt,image_url,category,author,published_at,read_time,featured,created_at,updated_at')
    .eq('published', true)
    .order('published_at', { ascending: false })
  if (category && category !== 'Tous les articles') query = query.eq('category', category)
  const { data, error } = await query
  if (error) throw new Error('Lecture de la liste des articles impossible')
  return data
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  // Some older links contain a space (encoded as %20 by Next 13).
  try {
    slug = decodeURIComponent(slug)
  } catch {
    return null
  }
  const { data, error } = await supabase.from('blog_posts')
    .select('*')
    .eq('published', true)
    .eq('slug', slug)
    .maybeSingle()
  if (error) throw new Error('Lecture de l’article impossible')
  return data
}

// Fonction pour récupérer les catégories
export async function getBlogCategories() {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('category')
    .eq('published', true)

  if (error) {
    console.error('Error fetching categories:', error)
    return []
  }

  const uniqueCategories = Array.from(new Set(data.map(post => post.category)))
  return ['Tous les articles', ...uniqueCategories]
}