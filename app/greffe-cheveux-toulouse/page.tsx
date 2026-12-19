import { hairImage } from './images'
import type { Metadata } from 'next'
import Comparison from './Comparison'
import Link from 'next/link'
import { ArrowDown, Calendar, Phone, Plus, MapPin, Stethoscope, Microscope, HeartPulse, Euro, MessageCircle, AlertTriangle, FileText, Users, Search, CheckCircle2, Clock, Sprout, Camera } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import Model from './Model'
import Techniques from './Techniques'
import Image from 'next/image'
import s from './page.module.css'

const site = 'https://lavillaesthetique-toulouse.com/'
const url = site+'greffe-cheveux-toulouse/'
const title = 'Greffe de cheveux à Toulouse | La Villa Esthétique'
const description = 'Greffe de cheveux à Toulouse Lardenne. Bilan avec le Dr Nadine Baron, FUE Devroye, implantation à la pince ou au stylo de Choi, suivi et devis.'
const booking = 'https://www.doctolib.fr/medecine-morphologique-et-anti-age/toulouse/nadine-baron'
const images = [new URL(hairImage('m12'), site).href]
const preview = [{ url: images[0], alt: 'Simulation de la ligne frontale douze mois après une greffe de cheveux' }]
export const metadata: Metadata = {
  title, description, alternates: { canonical: url }, keywords: null, other: {},
  openGraph: { title, description, url, images: preview, locale: 'fr_FR', type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: preview },
}

const sections = [
  { id: 'indications', label: 'Pour qui ?', icon: Stethoscope },
  { id: 'techniques', label: 'Techniques', icon: Microscope },
  { id: 'suites', label: 'Suites et risques', icon: HeartPulse },
  { id: 'prix', label: 'Prix et devis', icon: Euro },
  { id: 'questions', label: 'Questions fréquentes', icon: MessageCircle },
  { id: 'consultation', label: 'Accès au cabinet', icon: MapPin },
] as const

function GuideTitle({id, children}: {id: typeof sections[number]['id'], children: string}) {
  const Icon = sections.find(item=>item.id===id)!.icon
  return <h2 className={s.guideTitle}><span><Icon size={25} strokeWidth={1.7} aria-hidden="true"/></span>{children}</h2>
}

const questions = [
  ['Combien de greffons faut-il pour les golfes ou le sommet du crâne ?', 'La surface seule ne suffit pas. Le nombre dépend aussi de la densité existante, du calibre des cheveux, du nombre de cheveux par greffon et de la réserve disponible. Une estimation sur photo reste approximative.'],
  ['Faut-il se raser la tête avant une greffe ?', 'La préparation dépend du mode de prélèvement et de la taille de la zone à traiter. Le rasage peut être localisé ou plus étendu. Attendez les consignes de l’équipe avant de couper vos cheveux.'],
  ['La greffe de cheveux est-elle douloureuse ?', 'Une anesthésie locale est généralement utilisée. Les injections peuvent être inconfortables et des tiraillements sont possibles après le geste. Une douleur importante ou qui augmente doit être signalée rapidement.'],
  ['Quand peut-on reprendre le travail et le sport ?', 'Certaines personnes prévoient une à deux semaines avant de reprendre le travail. L’effort physique, le port d’un casque et l’exposition au soleil demandent des précautions particulières. La reprise se décide avec le praticien selon la cicatrisation.'],
  ['Quand les premiers résultats sont-ils visibles ?', 'Les premiers cheveux peuvent apparaître vers le quatrième mois. Beaucoup de personnes constatent une différence entre six et neuf mois. La densité peut encore évoluer entre dix et dix-huit mois.'],
  ['Une deuxième greffe sera-t-elle nécessaire ?', 'La greffe ne stoppe pas la perte des cheveux non greffés. Une autre séance peut parfois être discutée après évaluation du résultat et de la réserve restante. Elle n’est ni systématique ni toujours possible.'],
  ['La greffe capillaire est-elle remboursée ?', 'Une intervention à visée purement esthétique reste en principe à votre charge. En cas de reconstruction après une brûlure ou une cicatrice, renseignez-vous auprès de votre médecin et de votre caisse avant toute décision.'],
]

const schema = {
  '@context':'https://schema.org',
  '@graph':[
    { '@type':'MedicalWebPage','@id':url+'#page',name:title,url,description,inLanguage:'fr-FR',
      isPartOf:{'@id':site+'#website'},publisher:{'@id':site+'#organization'},
      breadcrumb:{'@id':url+'#fil'},about:{'@type':'SurgicalProcedure',name:'Greffe de cheveux',alternateName:'Transplantation capillaire'} },
    { '@type':'BreadcrumbList','@id':url+'#fil',itemListElement:[
      {'@type':'ListItem',position:1,name:'Accueil',item:site},
      {'@type':'ListItem',position:2,name:'Greffe de cheveux à Toulouse',item:url},
    ]},
  ]
}

export default function Page(){
  return <>
    <Navbar/>
    <main id="main-content" className="pt-16 sm:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <section className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="container grid items-center gap-8 lg:gap-14 md:grid-cols-2 py-10 lg:py-20">
          <div>
            <h1 className="text-5xl lg:text-6xl font-outfit font-light leading-tight text-slate-900">Greffe de cheveux <span className={s.gradient}>à Toulouse</span></h1>
            <p className="my-6 text-lg text-slate-600 leading-relaxed">Vos tempes se dégarnissent ou votre ligne frontale recule ? À Toulouse Lardenne, le Dr Nadine Baron vous accueille à La Villa Esthétique pour un bilan personnalisé. Ensemble, vous évaluez si une greffe FUE peut redonner de la densité à vos cheveux tout en préservant l’harmonie de votre visage.</p>
            <div className="flex flex-wrap gap-3">
              <a className="btn-primary-villa" href={booking}><Calendar size={17}/> Prendre RDV</a>
              <a className="btn-secondary" href="#greffe-cheveux">Voir les étapes en 3D <ArrowDown size={16}/></a>
            </div>
          </div>
          <Comparison/>
        </div>
      </section>
      <nav aria-label="Sommaire" className={s.index}>
        {sections.map(({id,label,icon: Icon})=>
          <a key={id} href={'#'+id}><Icon size={21} strokeWidth={1.7} aria-hidden="true"/>{label}</a>
        )}
      </nav>

      <div className={s.guide}>
        <section id="indications" className={s.blue}>
          <div className={s.split}>
          <div>
          <GuideTitle id="indications">Dans quels cas envisager une greffe capillaire ?</GuideTitle>
          <p>La greffe déplace de petits groupes de follicules, appelés greffons, depuis une zone dense vers une zone dégarnie. Chaque greffon peut donner un ou plusieurs cheveux.</p>
          <p>La réserve à l’arrière du crâne est limitée. Si elle ne permet pas de couvrir toutes les zones, le bilan aide à choisir une priorité, par exemple redessiner les tempes ou densifier le sommet.</p>
          <h3><Users aria-hidden="true"/>Chez l’homme et chez la femme</h3>
          <p>Une alopécie androgénétique stabilisée peut être une indication si la zone donneuse est suffisamment dense. Chez l’homme, les golfes temporaux et le sommet du crâne sont souvent concernés. Chez la femme, une raie qui s’élargit peut traduire une raréfaction plus diffuse qui touche aussi la zone donneuse.</p>
          <h3><Search aria-hidden="true"/>Quand faut-il d’abord rechercher une autre cause ?</h3>
          <p>Une chute brutale, des plaques ou un cuir chevelu inflammatoire justifient un avis médical avant tout projet de greffe. Selon le diagnostic, une surveillance, le traitement de la cause ou un traitement médical de l’alopécie peuvent être proposés.</p>
          </div>
          <figure className={s.zones}>
            <div className={s.faces}>
              <Image src={hairImage('etape-1')} unoptimized width={560} height={560} alt="Zone donneuse délimitée en violet à l’arrière de la tête"/>
              <Image src={hairImage('etape-2')} unoptimized width={560} height={560} alt="Zone d’implantation en rose au niveau des tempes"/>
            </div>
            <figcaption><span>Zone donneuse</span><span>Zone receveuse</span></figcaption>
            <small>Simulation IA · Exemple de tracé à adapter au bilan</small>
          </figure>
          </div>
        </section>
        <section id="techniques" className={s.lilac}>
          <div className={s.wrap}>
            <GuideTitle id="techniques">Les techniques prévues à La Villa Esthétique</GuideTitle>
            <p className={s.lead}>La greffe comporte deux temps. Le système WAW de Devroye sert à prélever les greffons par FUE. Pour les implanter, deux instruments sont envisagés selon les zones et la nature des greffons.</p>
            <p className={s.hint}>Sélectionnez une carte pour découvrir le geste et ses limites.</p>
            <Techniques/>
          </div>
        </section>
      </div>
      <Model/>
      <div className={s.guide}>
        <section id="suites" className={s.peach}>
          <div className={s.split}>
          <div>
          <GuideTitle id="suites">Après la greffe, à quoi s’attendre ?</GuideTitle>
          <p>Les greffons restent fragiles pendant les deux premières semaines. Suivez les consignes de lavage et de reprise des activités. Évitez les frottements et ne retirez pas les croûtes vous-même.</p>
          <div className={s.notice}><h3><AlertTriangle aria-hidden="true"/>Quand contacter l’équipe médicale ?</h3>
          <p>Un gonflement, de petites croûtes ou une modification de la sensibilité peuvent survenir. Les risques incluent aussi saignement, infection, réaction à l’anesthésie, cicatrices visibles ou repousse insuffisante. </p><p>Une douleur croissante, une rougeur qui s’étend, de la fièvre ou un écoulement justifient de contacter rapidement l’équipe médicale.</p></div>
          </div>
          <ol className={s.timeline} aria-label="Délais habituels, variables selon les personnes">
            <li><Clock aria-hidden="true"/><div><strong>Premières semaines</strong><p>Une chute des tiges greffées est fréquente. Elle ne signifie pas forcément que les follicules sont perdus.</p></div></li>
            <li><Sprout aria-hidden="true"/><div><strong>Vers le 4ᵉ mois</strong><p>Les premières repousses peuvent apparaître. Les cheveux sont souvent fins et leur croissance progressive.</p></div></li>
            <li><Camera aria-hidden="true"/><div><strong>Entre 10 et 18 mois</strong><p>Des photos prises dans les mêmes conditions aident à évaluer la couverture obtenue. Les délais et la densité varient.</p></div></li>
          </ol>
          </div>
        </section>
        <section id="prix" className={s.mint}>
          <div className={s.split}>
            <div>
              <GuideTitle id="prix">Quel est le prix d’une greffe de cheveux à Toulouse ?</GuideTitle>
              <p>Deux personnes ayant des tempes dégarnies peuvent avoir besoin de nombres de greffons différents. La surface à couvrir, le calibre des cheveux, la réserve disponible et les séances nécessaires influencent le devis.</p>
              <p>Lors du bilan, demandez quelles zones peuvent être traitées et quelle densité est réaliste. Pour comparer des devis, vérifiez que les quantités sont exprimées en greffons ou en cheveux sur les deux documents.</p>
              <a className="btn-primary-villa mt-4" href="#consultation">Préparer ma consultation <ArrowDown size={16}/></a>
            </div>
            <div className={s.checklist}>
              <h3><FileText aria-hidden="true"/>Mon devis en quatre points</h3>
              {['Zones à traiter et nombre estimé de greffons','Technique et nombre de séances','Honoraires et frais d’anesthésie','Consultations de suivi incluses'].map(item=><div key={item}><CheckCircle2 size={20} aria-hidden="true"/>{item}</div>)}
            </div>
          </div>
        </section>
        <section id="questions" className={s.faq}>
          <div className={s.wrap}>
          <GuideTitle id="questions">Questions fréquentes sur la greffe de cheveux</GuideTitle>
          {questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={19}/></summary><p>{a}</p></details>)}
          </div>
        </section>
      </div>
      <section id="consultation" className="scroll-mt-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16 text-center">
        <div className={s.split}><div>
          <GuideTitle id="consultation">Votre bilan capillaire à Toulouse Lardenne</GuideTitle>
          <p className="my-6 text-neutral-700">Pour préparer votre consultation avec le <Link className="underline" href="/a-propos/">Dr Nadine Baron</Link>, notez depuis quand vous perdez vos cheveux et les traitements déjà essayés. Apportez vos ordonnances et, si possible, des photos plus anciennes.</p>
          <a className="inline-flex items-center gap-2" href="/contact/"><MapPin size={18}/> La Villa Esthétique, 286 avenue de Lardenne, 31100 Toulouse</a>
          <div className="flex flex-wrap gap-4 mt-7">
            <a className="btn-primary-villa" href={booking}><Calendar size={18}/> Prendre RDV sur Doctolib</a>
            <a className="btn-secondary" href="tel:+33562140410"><Phone size={17}/>05 62 14 04 10</a>
          </div>
          </div>
          <figure className={s.room}>
            <Image src={hairImage('accueil-villa')} alt="Accueil de La Villa Esthétique à Toulouse Lardenne" width={1360} height={907} unoptimized/>
            <figcaption>La Villa Esthétique · Toulouse Lardenne</figcaption>
          </figure>
        </div>
      </section>
    </main>
    <Footer/>
  </>
}
