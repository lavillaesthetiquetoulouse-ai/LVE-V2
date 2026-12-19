'use client';

import { soins } from '@/lib/soins'
import { site } from '@/lib/seo'
import { mediaUrl } from '@/lib/media'
import { SoinIllustration } from '@/components/soin-illustration'
import { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Calendar, ArrowRight, Zap, Droplets, Sparkles, Heart, Shield, Star, Scissors, Eye, Sun, Users, Clock, CheckCircle, Target, Thermometer, Search, Filter, ExternalLink } from 'lucide-react';

interface SoinData {
  title: string;
  description: string;
  details: string[];
  duree: string;
  seances: string;
  resultats: string;
  zones?: string[];
  categories?: string[];
  blogLink?: string;
}

const soinsData: Record<string, SoinData> = {
  // Tous les soins individualisés
  'injection-radiesse': {
    title: 'Injection de Radiesse',
    description: 'Inducteurs de collagène pour un rajeunissement naturel et durable',
    details: [
      'Stimulation naturelle de la production de collagène',
      'Comblement des rides profondes et restauration des volumes',
      'Résultats immédiats et amélioration progressive',
      'Effet lifting naturel sans chirurgie',
      'Durée d\'action prolongée (6-12 mois)',
      'Produit résorbable et biocompatible'
    ],
    duree: '30 à 45 minutes',
    seances: 'Renouvellement tous les 6-12 mois',
    resultats: 'Effet immédiat, amélioration progressive sur 3 mois',
  },
  'injection-acide-hyaluronique': {
    title: 'Injection d\'Acide Hyaluronique',
    description: 'Hydratation profonde et restauration des volumes pour un visage harmonieux',
    details: [
      'Comblement des rides et sillons nasogéniens',
      'Augmentation et redéfinition des lèvres',
      'Restauration des volumes des pommettes et du menton',
      'Hydratation profonde de la peau (skinboosters)',
      'Produits résorbables de haute qualité, certifiés CE',
      'Résultats immédiats avec amélioration progressive'
    ],
    duree: '30 à 45 minutes',
    seances: 'Durée 6 à 12 mois selon le produit',
    resultats: 'Effet immédiat, résultat optimal sous 15 jours',
  },
  'injection-polynucleotides': {
    title: 'Injection de Polynucléotides',
    description: 'Régénération cellulaire avancée pour une peau revitalisée',
    details: [
      'Stimulation de la régénération cellulaire naturelle',
      'Amélioration de la qualité et texture de la peau',
      'Hydratation profonde et durable',
      'Réduction des signes de vieillissement',
      'Traitement des cernes et de la fatigue cutanée',
      'Protocole personnalisé selon les besoins'
    ],
    duree: '30 à 45 minutes',
    seances: '3 à 4 séances espacées de 3-4 semaines',
    resultats: 'Amélioration progressive de la qualité de peau',
  },
  'injection-exosomes': {
    title: 'Injection d\'Exosomes',
    description: 'Thérapie régénérative de pointe pour un rajeunissement cellulaire optimal',
    details: [
      'Thérapie régénérative de dernière génération',
      'Stimulation intense de la régénération cellulaire',
      'Amélioration de l\'élasticité et fermeté de la peau',
      'Réduction des rides et ridules',
      'Éclat et luminosité retrouvés',
      'Traitement anti-âge révolutionnaire'
    ],
    duree: '45 à 60 minutes',
    seances: '3 à 6 séances selon les besoins',
    resultats: 'Régénération visible dès 2-3 semaines',
  },
  'injection-sculptra': {
    title: 'SCULPTRA® - Médecine Régénérative',
    description: 'Stimulation naturelle du collagène pour un rajeunissement progressif et durable',
    details: [
      'Acide poly-L-lactique (PLLA) biocompatible et biodégradable',
      'Stimulation de la production endogène de collagène',
      'Amélioration progressive et naturelle de la qualité des tissus',
      'Traitement de la perte de volume et du relâchement cutané',
      'Résultats durables jusqu\'à 2 ans ou plus',
      'Approche globale de médecine régénérative',
      'Visage : tempes, joues, pommettes, sillons, ovale',
      'Corps : cou, décolleté, fesses, hanches, cuisses'
    ],
    duree: '45 à 60 minutes',
    seances: '2 à 3 séances espacées de plusieurs semaines',
    resultats: 'Amélioration progressive sur plusieurs semaines, durée 2 ans+',
  },
  'morpheus-8': {
    title: 'Morpheus 8 Visage et Corps',
    description: 'Microneedling RF révolutionnaire pour raffermir et retendre la peau',
    details: [
      'Microneedling avec radiofréquence fractionnée',
      'Stimulation profonde du collagène et de l\'élastine',
      'Traitement visage et corps (3D pour le corps)',
      'Raffermissement et retension cutanée',
      'Amélioration de la texture et des cicatrices',
      'Résultats progressifs et durables'
    ],
    duree: '60 à 90 minutes',
    seances: '3 à 6 séances espacées de 4-6 semaines',
    resultats: 'Raffermissement progressif sur 3-6 mois',
  },
  'hifu-focus-dual': {
    title: 'HIFU Focus Dual DELEO',
    description: 'Lifting médical non chirurgical par ultrasons focalisés de haute intensité',
    details: [
      'Ultrasons focalisés de haute intensité (HIFU)',
      'Effet lifting sans chirurgie, sans cicatrice',
      'Action ciblée sur la qualité cutanée et la fermeté',
      'Stimulation des structures de soutien du visage',
      'Contraction immédiate + production progressive de collagène',
      'Traitement du relâchement : ovale, bajoues, cou',
      'Sans éviction sociale, reprise immédiate des activités',
      'Résultats naturels, subtils et évolutifs'
    ],
    duree: '30 à 90 minutes selon les zones',
    seances: '1 à 2 séances selon les besoins',
    resultats: 'Effet tenseur immédiat, résultats optimaux sous 2-3 mois',
  },
  'detatouage': {
    title: 'Détatouage Laser',
    description: 'Effacement progressif et sécurisé des tatouages par laser Q-switched',
    details: [
      'Laser Q-switched multi-longueurs d\'onde',
      'Traitement efficace sur toutes les couleurs d\'encre',
      'Protocole adapté selon la taille et l\'âge du tatouage',
      'Effacement progressif respectant l\'intégrité de la peau',
      'Suivi personnalisé tout au long du processus',
      'Conseils post-traitement pour optimiser la cicatrisation'
    ],
    duree: '15 à 45 minutes selon la taille',
    seances: '5 à 12 séances selon le tatouage',
    resultats: 'Éclaircissement progressif, effacement possible',
  },
  'hydrafacial': {
    title: 'HydraFacial',
    description: 'Soin révolutionnaire 3-en-1 : nettoyage, exfoliation et hydratation',
    details: [
      'Nettoyage en profondeur et exfoliation douce',
      'Extraction des impuretés par aspiration douce',
      'Infusion de sérums personnalisés selon votre peau',
      'Hydratation intense avec acide hyaluronique',
      'Résultats immédiats : peau éclatante et hydratée',
      'Aucune éviction sociale, reprise d\'activité immédiate'
    ],
    duree: '45 à 60 minutes',
    seances: 'Séance unique ou cure selon les besoins',
    resultats: 'Éclat immédiat, peau lissée et hydratée',
  },
  'cryolipolyse': {
    title: 'Cryolipolyse',
    description: 'Destruction des cellules graisseuses par le froid pour sculpter la silhouette',
    details: [
      'Destruction des cellules graisseuses par cristallisation à -10°C',
      'Traitement des bourrelets localisés : ventre, hanches, cuisses, bras',
      'Technique non invasive sans anesthésie ni éviction sociale',
      'Élimination naturelle des cellules détruites par le système lymphatique',
      'Résultats progressifs visibles dès 3 semaines',
      'Réduction de 20 à 25% de la masse graisseuse par séance'
    ],
    duree: '60 à 90 minutes par zone',
    seances: 'Une à quatre séances par zone selon les besoins',
    resultats: 'Réduction visible des bourrelets sous 2-3 mois',
  },
  'cristal-fit': {
    title: 'Cristal Fit',
    description: 'Remodelage corporel par ondes électromagnétiques pour tonifier et sculpter',
    details: [
      'Stimulation musculaire par ondes électromagnétiques',
      'Tonification et renforcement musculaire',
      'Remodelage de la silhouette sans effort',
      'Traitement des zones : abdomen, fessiers, bras, cuisses',
      'Équivalent à 20 000 contractions musculaires par séance',
      'Résultats visibles dès les premières séances'
    ],
    duree: '30 minutes par zone',
    seances: '6 à 8 séances espacées de 2-3 jours',
    resultats: 'Tonification visible dès 2-3 semaines',
  },
  'epilation-clarity-2': {
    title: 'Épilation Laser Clarity 2',
    description: 'Épilation définitive avec le laser Clarity 2, technologie de pointe',
    details: [
      'Laser Clarity 2 dernière génération',
      'Traitement de toutes les zones du corps',
      'Efficace sur tous les phototypes de peau (I à VI)',
      'Réduction progressive de 90-95% de la pilosité',
      'Refroidissement intégré pour un confort optimal',
      'Protocole personnalisé selon votre type de peau'
    ],
    duree: '15 minutes à 1 heure selon la zone',
    seances: '6 à 8 séances en moyenne',
    resultats: 'Réduction progressive visible dès la 2ème séance',
  },
  'epilation-apilus': {
    title: 'Épilation Électrique APILUS',
    description: 'Épilation définitive de précision par électrolyse médicale',
    details: [
      'Technique d\'épilation définitive par électrolyse',
      'Idéale pour les poils fins, blancs, blonds ou roux',
      'Traitement des zones sensibles : sourcils, lèvre supérieure',
      'Épilation des poils résiduels après traitement laser',
      'Précision maximale pour un résultat parfait',
      'Séances courtes et ciblées pour un confort optimal'
    ],
    duree: '15 à 30 minutes',
    seances: 'Variable selon la zone',
    resultats: 'Épilation définitive progressive',
  },
  'lumiere-pulsee-lumecca': {
    title: 'Lumière Pulsée LUMECCA',
    description: 'Traitement des taches pigmentaires et lésions vasculaires par IPL',
    details: [
      'IPL LUMECCA dernière génération',
      'Traitement des taches pigmentaires et lentigos',
      'Élimination des lésions vasculaires superficielles',
      'Amélioration de la texture et de l\'éclat de la peau',
      'Protocole adapté selon le type de lésions',
      'Résultats visibles dès la première séance'
    ],
    duree: '30 à 45 minutes',
    seances: '1 à 3 séances selon les lésions',
    resultats: 'Amélioration visible dès la première séance',
  },
  'laser-co2-deka': {
    title: 'Laser CO2 DEKA',
    description: 'Resurfaçage cutané et traitement des cicatrices par laser CO2 fractionné',
    details: [
      'Laser CO2 fractionné DEKA dernière génération',
      'Resurfaçage cutané pour rajeunissement',
      'Traitement des cicatrices d\'acné et chirurgicales',
      'Amélioration des rides et ridules',
      'Stimulation profonde du collagène',
      'Résultats durables et spectaculaires'
    ],
    duree: '45 à 60 minutes',
    seances: '1 à 3 séances selon les besoins',
    resultats: 'Amélioration progressive sur 3-6 mois',
  },
  'peelings-medicaux': {
    title: 'Peelings Médicaux',
    description: 'Renouvellement cellulaire par exfoliation contrôlée pour une peau éclatante',
    details: [
      'Peelings superficiels et moyens adaptés à votre peau',
      'Amélioration de la texture et de l\'éclat du teint',
      'Traitement des taches pigmentaires et cicatrices d\'acné',
      'Stimulation du renouvellement cellulaire',
      'Protocole personnalisé selon votre phototype',
      'Suivi post-peeling pour optimiser les résultats'
    ],
    duree: '30 à 45 minutes',
    seances: '1 à 3 séances selon le type de peeling',
    resultats: 'Peau plus lisse et éclatante sous 7-15 jours',
    zones: ['visage', 'cou', 'décolleté'],
    categories: ['soins-visage', 'anti-age'],
    blogLink: '/blog/peelings-superficiels-guide-complet/'
  },
  'echographie': {
    title: 'Échographie Esthétique',
    description: 'Diagnostic et suivi des traitements par échographie haute résolution',
    details: [
      'Échographie haute résolution pour diagnostic esthétique',
      'Évaluation de la qualité de la peau et des tissus',
      'Suivi de l\'évolution des traitements',
      'Mesure de l\'épaisseur cutanée et sous-cutanée',
      'Détection des zones à traiter en priorité',
      'Outil de précision pour optimiser les résultats'
    ],
    duree: '20 à 30 minutes',
    seances: 'Selon les besoins de diagnostic',
    resultats: 'Diagnostic précis pour traitement optimal',
  }
};

// Ajout des propriétés manquantes pour tous les soins
(Object.keys(soinsData) as Array<keyof typeof soinsData>).forEach(key => {
  if (!soinsData[key].zones) {
    soinsData[key].zones = ['visage', 'corps'];
  }
  if (!soinsData[key].categories) {
    soinsData[key].categories = ['tous'];
  }
  if (!soinsData[key].blogLink) {
    soinsData[key].blogLink = '/blog/';
  }
});

const categories = [
  { id: 'tous', label: 'Tous les soins', icon: <Users className="w-4 h-4" /> },
  { id: 'injections', label: 'Injections', icon: <Droplets className="w-4 h-4" /> },
  { id: 'lasers', label: 'Lasers', icon: <Zap className="w-4 h-4" /> },
  { id: 'soins-visage', label: 'Soins Visage', icon: <Heart className="w-4 h-4" /> },
  { id: 'soins-corps', label: 'Soins Corps', icon: <Shield className="w-4 h-4" /> },
  { id: 'anti-age', label: 'Anti-âge', icon: <Star className="w-4 h-4" /> },
];

export default function SoinsPage() {
  const [activeCategory, setActiveCategory] = useState('tous');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSoins = useMemo(() => {
    return Object.entries(soinsData).filter(([key, soin]) => {
      const filters: Record<string, boolean> = {
        injections: key.startsWith('injection-'),
        lasers: /^(laser-|epilation-|lumiere-|detatouage)/.test(key),
        'soins-visage': !['cryolipolyse', 'cristal-fit', 'detatouage'].includes(key),
        'soins-corps': /^(cristal|cryolipolyse|epilation|morpheus|hifu|detatouage|echographie)/.test(key),
        'anti-age': /^(morpheus|injection-|laser-|hifu|peelings|lumiere)/.test(key),
      }
      const matchesCategory = activeCategory === 'tous' || filters[activeCategory]
      const normalize = (str: string) => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      const matchesSearch = normalize([soin.title, soin.description, soins[key].name, ...(soin.zones || [])].join(' ')).includes(normalize(searchTerm.trim()))
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'Les soins à La Villa Esthétique',
        itemListElement: Object.entries(soinsData).map(([key, soin], index) => ({
          '@type': 'ListItem', position: index + 1, name: soin.title, url: site + '/actes/' + key + '/',
          image: new URL(mediaUrl('/soins/' + soins[key].file), site).href
        }))
      }) }} />
      <Navbar />

      <main id="main-content" className="pt-16 sm:pt-20">
        {/* Hero */}
        <section className="py-12 bg-gradient-to-br from-neutral-50 to-brand-subtle">
          <div className="container">
            <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
              <div>
                <h1 className="apple-title-hero">Nos soins de médecine esthétique <span className="text-brand">à Toulouse</span></h1>
                <p className="text-lg text-neutral-700 leading-relaxed mb-6">Du soin du visage à l’épilation laser, retrouvez les actes proposés à La Villa Esthétique. Le Dr Nadine Baron vous aide à choisir une approche adaptée à votre peau et à vos attentes.</p>
                <a className="btn-primary-villa" href="/contact/"><Calendar className="w-5 h-5" />Contacter le cabinet</a>
              </div>
              <SoinIllustration slug="hydrafacial" priority />
            </div>
          </div>
        </section>

        {/* Tabs Navigation */}
        <section className="py-8 bg-white">
          <div className="container">
            {/* Barre de recherche */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  aria-label="Rechercher un soin ou une zone du corps"
                  type="search"
                  placeholder="Rechercher un soin ou une zone du corps..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-lg"
                />
              </div>
            </div>

            {/* Filtres par catégorie */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {categories.map((category) => (
                <button
                  key={category.id}
                  aria-pressed={activeCategory === category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category.id
                    ? 'bg-brand text-white shadow-lg'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                >
                  {category.icon}
                  {category.label}
                </button>
              ))}
            </div>

            {/* Compteur de résultats */}
            <div className="text-center mb-8">
              <p role="status" className="text-neutral-600">
                <span className="font-semibold text-brand">{filteredSoins.length}</span> soin{filteredSoins.length > 1 ? 's' : ''} trouvé{filteredSoins.length > 1 ? 's' : ''}
                {searchTerm && (
                  <span> pour "<span className="font-medium">{searchTerm}</span>"</span>
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Tab Content */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-7xl mx-auto">
              <nav className="flex flex-wrap gap-3 mb-8" aria-label="Guides par soin">
                {[
                  ['/greffe-cheveux-toulouse/', 'Greffe de cheveux'],
                  ['/actes/injection-levres/', 'Injections des lèvres'],
                  ['/actes/epilation-laser-aisselles/', 'Épilation des aisselles'],
                  ['/docteur-laser/', 'Laser pas cher']
                ].map(([href, label]) => (
                  <a key={href} href={href} className="inline-flex items-center gap-2 rounded-full border border-brand/30 px-4 py-2 text-sm text-neutral-800 hover:border-brand">
                    {label} <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </nav>

              {/* Liste des soins filtrés - Format horizontal élargi */}
              <div className="space-y-6">
                {filteredSoins.map(([soinKey, soin], index) => (
                  <div
                    key={soinKey}
                    id={soinKey}
                    className="group scroll-mt-24 [content-visibility:auto] [contain-intrinsic-size:auto_1250px] md:[contain-intrinsic-size:auto_840px] bg-white rounded-2xl shadow-lg border border-neutral-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-brand/20 hover:-translate-y-1"
                  >
                    <div className="p-4 sm:p-6 lg:p-8">
                      <div className="grid md:grid-cols-2 items-center gap-6 lg:gap-10 mb-6">
                        <a href={`/actes/${soinKey}/`} className={index % 2 ? '' : 'md:order-last'}>
                          <SoinIllustration slug={soinKey} />
                        </a>
                        <div>
                          <h2 className="text-2xl sm:text-3xl font-outfit font-bold text-neutral-900 mb-3">
                            <a href={`/actes/${soinKey}/`}>{soin.title}</a>
                          </h2>
                          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-4">
                            {soin.description}
                          </p>

                          {/* Quick Info responsive */}
                          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6 text-sm">
                            <div className="flex items-center justify-center sm:justify-start gap-2">
                              <Clock className="w-4 h-4 text-brand flex-shrink-0" />
                              <span className="text-neutral-700"><strong>Durée:</strong> {soin.duree}</span>
                            </div>
                            <div className="flex items-center justify-center sm:justify-start gap-2">
                              <Target className="w-4 h-4 text-brand flex-shrink-0" />
                              <span className="text-neutral-700"><strong>Séances:</strong> {soin.seances}</span>
                            </div>
                            <div className="flex items-center justify-center sm:justify-start gap-2">
                              <CheckCircle className="w-4 h-4 text-brand flex-shrink-0" />
                              <span className="text-neutral-700"><strong>Résultats:</strong> {soin.resultats}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Détails complets */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6">
                        <div>
                          <h3 className="font-semibold text-lg text-neutral-900 mb-4 flex items-center gap-2">
                            <Star className="w-5 h-5 text-brand" />
                            Détails du traitement
                          </h3>
                          <div className="space-y-3">
                            {soin.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-start gap-3">
                                <CheckCircle className="w-4 h-4 text-success mt-1 flex-shrink-0" />
                                <span className="text-sm text-neutral-700 leading-relaxed">
                                  {detail}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          {/* Tarification avec animations de survol */}
                          <div className="group relative p-6 bg-gradient-to-br from-brand-subtle/20 to-laser-subtle/20 rounded-xl border border-brand/10 mb-6 transition-all duration-300 hover:from-brand-subtle/30 hover:to-laser-subtle/30 hover:border-brand/20 hover:shadow-lg hover:-translate-y-1 cursor-pointer overflow-hidden">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                                <Thermometer className="w-5 h-5 text-brand transition-colors duration-300 group-hover:text-brand-hover" />
                              </div>
                              <h3 className="font-semibold text-lg text-brand transition-colors duration-300 group-hover:text-brand-hover">
                                Tarification personnalisée
                              </h3>
                            </div>
                            <p className="text-sm text-neutral-700 leading-relaxed transition-colors duration-300 group-hover:text-neutral-800">
                              Les tarifs dépendent de la zone à traiter, de votre type de peau et du protocole personnalisé.
                              Un devis détaillé vous sera remis lors de votre consultation avec le Dr Nadine Baron.
                            </p>

                            {/* Effet de lueur au survol */}
                            <div className="absolute inset-0 bg-gradient-to-r from-brand/5 to-laser/5 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"></div>
                          </div>

                          {/* Actions optimisées pour mobile */}
                          <div className="flex flex-col sm:flex-row gap-3">
                            <a
                              href="https://www.doctolib.fr/medecine-morphologique-et-anti-age/toulouse/nadine-baron"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary-villa flex-1 justify-center py-4 sm:py-3 text-base sm:text-sm font-semibold"
                              style={{ minHeight: '48px' }}
                            >
                              <Calendar className="w-5 h-5 sm:w-4 sm:h-4" />
                              Prendre RDV
                            </a>
                            <a
                              href={`/actes/${soinKey}/`}
                              className="btn-secondary flex-1 justify-center py-4 sm:py-3 text-base sm:text-sm font-semibold"
                              style={{ minHeight: '48px' }}
                            >
                              <ExternalLink className="w-5 h-5 sm:w-4 sm:h-4" />
                              En savoir plus
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message si aucun résultat */}
              {filteredSoins.length === 0 && (
                <div

                  className="text-center py-16"
                >
                  <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-12 h-12 text-neutral-400" />
                  </div>
                  <h3 className="text-2xl font-outfit font-bold text-neutral-900 mb-4">
                    Aucun soin trouvé
                  </h3>
                  <p className="text-neutral-600 mb-6">
                    Essayez de modifier vos critères de recherche ou de sélectionner une autre catégorie.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setActiveCategory('tous');
                    }}
                    className="btn-secondary"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-brand-subtle to-neutral-50">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-outfit font-bold text-neutral-900 mb-6">
                Votre Consultation de Médecine Esthétique à Toulouse
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed mb-8">
                <strong>Consultation personnalisée</strong> avec le <strong>Dr Nadine Baron</strong> pour évaluer vos besoins esthétiques et définir le protocole de <strong>médecine esthétique</strong> le plus adapté.
                Notre expertise en <strong>injections anti-âge</strong>, <strong>épilation laser</strong> et <strong>soins du visage</strong> vous garantit des résultats naturels et durables.
                Prenez rendez-vous dès maintenant dans notre cabinet à <strong>Toulouse Lardenne</strong>.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="https://www.doctolib.fr/medecine-morphologique-et-anti-age/toulouse/nadine-baron"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-villa"
                >
                  <Calendar className="w-5 h-5" />
                  Prendre rendez-vous
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="/contact/"
                  className="btn-secondary"
                >
                  Poser une question
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Medical disclaimer */}
        <section className="py-12 bg-neutral-100">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl p-6 border border-neutral-200">
                <h3 className="font-outfit font-semibold text-lg text-neutral-900 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-info" />
                  Informations importantes
                </h3>
                <div className="space-y-3 text-sm text-neutral-700 leading-relaxed">
                  <p>
                    <strong>Consultation préalable obligatoire :</strong> Tout traitement de médecine esthétique
                    nécessite une consultation médicale avec le Dr Nadine Baron pour évaluer vos besoins
                    et déterminer le protocole le plus adapté.
                  </p>
                  <p>
                    <strong>Tarification personnalisée :</strong> Les tarifs varient selon la zone traitée,
                    votre type de peau et le protocole établi. Un devis détaillé vous sera remis lors de la consultation.
                  </p>
                  <p>
                    <strong>Délai de réflexion :</strong> Un délai minimum de 15 jours est respecté entre
                    la consultation et le premier traitement pour certains actes.
                  </p>
                  <p>
                    <strong>Contre-indications :</strong> Certaines conditions médicales peuvent contre-indiquer
                    les traitements. Merci de signaler tout problème de santé lors de la consultation.
                  </p>
                  <p className="pt-2 border-t border-neutral-200 text-xs text-neutral-500">
                    <strong>Informations générales :</strong> Les contenus de cette page sont informatifs
                    et ne remplacent pas une consultation médicale personnalisée.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}