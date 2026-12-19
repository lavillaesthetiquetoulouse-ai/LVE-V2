import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ArrowRight, BookOpen, TrendingUp, Award, CheckCircle } from 'lucide-react';
import { getBlogPosts } from '@/lib/supabase';
import BlogClientFilters from './blog-client-filters';

import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('/blog/',
  'Conseils en médecine esthétique | La Villa Esthétique Toulouse',
  'Retrouvez les guides de La Villa Esthétique sur la peau, le vieillissement cutané, les injections et le laser. Préparation, indications et suites des soins.')


// ISR : revalidation toutes les heures (réduit l'egress Supabase)
export const revalidate = 3600;

export default async function BlogPage() {
  const posts = await getBlogPosts()
  const categories = ['Tous les articles', ...Array.from(new Set(posts.map(post => post.category))).sort()]

  const blog = {
    '@context': 'https://schema.org', '@type': 'Blog',
    url: 'https://lavillaesthetique-toulouse.com/blog/', name: 'Le blog de La Villa Esthétique',
    inLanguage: 'fr-FR', publisher: { '@id': 'https://lavillaesthetique-toulouse.com/#organization' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blog) }} />
      <Navbar />

      <main id="main-content" className="pt-16 sm:pt-20">
        {/* Hero avec E-A-T indicators */}
        <section className="py-12 bg-gradient-to-br from-neutral-50 to-brand-subtle">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              {/* Medical Expertise Badge */}
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-neutral-200 mb-6">
                <Award className="w-4 h-4 text-brand" />
                <span className="text-sm font-medium text-neutral-700">
                  La Villa Esthétique · Dr Nadine Baron
                </span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>

              <h1 className="apple-title-hero">
                <span className="bg-gradient-to-r from-neutral-900 via-brand to-laser bg-clip-text text-transparent">
                  Blog Médecine Esthétique
                </span>
              </h1>

              <p className="text-xl text-neutral-700 leading-relaxed mb-6">
                Comment préparer une séance de laser, choisir un soin du visage ou comprendre les suites d’une injection ?
                Retrouvez les guides du <a href="/a-propos/" className="underline">Dr Nadine Baron</a> à Toulouse.
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm text-neutral-600">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-brand" />
                  <span><strong>{posts.length}</strong> articles</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand" />
                  <span>Mis à jour régulièrement</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-brand" />
                  <span>Cabinet de Toulouse Lardenne</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client-side filters and content */}
        <BlogClientFilters posts={posts} categories={categories} />

        {/* Newsletter CTA */}
        <section className="py-16 bg-gradient-to-br from-brand-subtle to-neutral-50">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-outfit font-bold text-neutral-900 mb-6">
                Restez informée des dernières actualités
              </h2>
              <p className="text-lg text-neutral-600 mb-8">
                Recevez nos conseils d&apos;expert et nos derniers articles directement dans votre boîte mail.
              </p>
              <a
                href="/contact/"
                className="btn-primary-villa"
              >
                Nous contacter
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>
        <div className="container pb-12">
          <details className="max-w-4xl mx-auto bg-white rounded-2xl p-6 border border-neutral-200">
            <summary className="cursor-pointer font-semibold">Tous les articles par thème</summary>
            {categories.filter(category => category !== 'Tous les articles').map(category => (
              <section key={category} className="mt-6">
                <h2 className="font-outfit font-semibold text-xl mb-2">{category}</h2>
                <ul className="space-y-2">
                  {posts.filter(post => post.category === category).map(post =>
                    <li key={post.id}><a className="underline underline-offset-4" href={`/blog/${encodeURIComponent(post.slug)}/`}>{post.title}</a></li>)}
                </ul>
              </section>
            ))}
          </details>
        </div>
      </main>

      <Footer />
    </>
  );
}