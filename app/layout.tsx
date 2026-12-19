import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local'
import { pageMetadata, site } from '@/lib/seo'
import { mediaUrl } from '@/lib/media'
import { BrandProvider } from '@/components/brand-provider';
import { CookieBanner } from '@/components/cookie-banner';
import { StickyCTA } from '@/components/sticky-cta';

const outfit = localFont({ src: './fonts/outfit.woff2', weight: '100 900', display: 'swap', variable: '--font-outfit' })
const inter = localFont({ src: './fonts/inter.woff2', weight: '100 900', display: 'swap', variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(site),
  ...pageMetadata('/', 'Médecine esthétique à Toulouse | Dr Nadine Baron',
    'La Villa Esthétique à Toulouse Lardenne. Découvrez les soins du visage et du corps, les injections, l’épilation laser et le bilan capillaire avec le Dr Nadine Baron.'),
  robots: process.env.LVE_PREVIEW === '1' ? { index: false, follow: false } : { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
  themeColor: '#1d1d1f',
  icons: {
    icon: [
      { url: '/favicon/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    shortcut: '/favicon.ico'
  },
}

const organization = site + '/#organization'
const doctor = site + '/a-propos/#nadine-baron'
const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite', '@id': site + '/#website', url: site + '/', name: 'La Villa Esthétique',
      inLanguage: 'fr-FR', publisher: { '@id': organization },
    },
    {
      '@type': 'MedicalBusiness', '@id': organization, name: 'La Villa Esthétique',
      url: site + '/', logo: site + '/logo-villa-esthetique.png',
      image: new URL(mediaUrl('/greffe/accueil-la-villa-esthetique-toulouse.webp'), site).href,
      telephone: '+33562140410', email: 'dr.baron.nadine@gmail.com',
      address: {
        '@type': 'PostalAddress', streetAddress: '286 avenue de Lardenne',
        addressLocality: 'Toulouse', postalCode: '31100', addressRegion: 'Occitanie', addressCountry: 'FR',
      },
      openingHours: 'Mo-Fr 08:00-19:00',
      areaServed: { '@type': 'City', name: 'Toulouse' },
      hasMap: 'https://maps.google.com/?q=286+Avenue+de+Lardenne,+31100+Toulouse',
      founder: { '@id': doctor },
      sameAs: ['https://www.instagram.com/la_villa_esthetique', 'https://www.facebook.com/lavillaesthetiquetoulouse/'],
    },
    {
      '@type': 'Person', '@id': doctor, name: 'Dr Nadine Baron', jobTitle: 'Médecin esthétique',
      url: site + '/a-propos/', worksFor: { '@id': organization },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        {/* CSP de fallback - les en-têtes Netlify prennent la priorité */}
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.google.com https://www.gstatic.com https://www.youtube.com https://s.ytimg.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https: blob:; connect-src 'self' https:; frame-src 'self' https://www.google.com https://www.doctolib.fr https://www.youtube.com https://youtube.com; object-src 'none'; base-uri 'self';" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta name="permissions-policy" content="camera=(), microphone=(), geolocation=(), payment=()" />

        {/* Preconnect ressources tierces - limité aux origines critiques */}
        <link rel="preconnect" href="https://fbslsxzirjpyzgqbdkfe.supabase.co" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />
        <link rel="dns-prefetch" href="https://fbslsxzirjpyzgqbdkfe.supabase.co" />
        <link rel="dns-prefetch" href="https://www.doctolib.fr" />
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://www.gstatic.com" />
        
        {/* PWA et manifest pour installation sur mobile */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="La Villa Esthétique" />

        {/* Microsoft Tiles */}
        <meta name="msapplication-TileColor" content="#1d1d1f" />
        <meta name="msapplication-TileImage" content="/favicon/mstile-150x150.png" />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <BrandProvider brand="villa">
          {children}
          <StickyCTA />
          <CookieBanner />
        </BrandProvider>
        
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      </body>
    </html>
  );
}