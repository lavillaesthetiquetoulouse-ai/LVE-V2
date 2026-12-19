'use client'
import { hairImage } from './images'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowUpRight, X, type LucideIcon, Scissors, ScanLine, Gem, PenTool, Fingerprint, Cpu, Waves, CircleDot, Crosshair, Blend, Timer, Hand } from 'lucide-react'
import HarvestDiagram from './HarvestDiagram'
import s from './techniques.module.css'

type Method = {
  title: string
  phase: string
  icon: LucideIcon
  text: string
  note: string
  drawing?: 'punch' | 'forceps' | 'choi' | 'FUE' | 'FUT'
}

const cabinet: Method[] = [
  {
    title:'FUE Devroye',phase:'Prélèvement',icon:Waves,drawing:'punch',
    text:'Le système WAW de Devroye utilise un petit instrument circulaire motorisé, appelé punch. Son mouvement oscillant permet au praticien d’isoler les unités folliculaires une à une avant de les retirer de la zone donneuse.',
    note:'La répartition des prélèvements compte autant que leur nombre. L’objectif est de conserver une densité homogène à l’arrière du crâne. De petites cicatrices ponctuelles restent possibles.',
  },
  {
    title:'Pince fine',phase:'Implantation',icon:Crosshair,drawing:'forceps',
    text:'Le praticien prépare des ouvertures dans la zone à regarnir puis place chaque greffon à l’aide d’une pince fine. Les ouvertures guident l’angle, le sens et la répartition des cheveux.',
    note:'Cette méthode permet de planifier les emplacements avant la pose. La manipulation doit rester délicate pour protéger les greffons.',
  },
  {
    title:'Stylo de Choi',phase:'Implantation',icon:PenTool,drawing:'choi',
    text:'Le greffon est chargé dans l’aiguille creuse du stylo implanteur. Le praticien oriente la pointe puis actionne le poussoir pour déposer le greffon. Avec une aiguille tranchante, ouverture et implantation peuvent se faire dans le même geste.',
    note:'Le stylo peut être utilisé après une FUE. Le choix entre pince et stylo dépend notamment du calibre des greffons et des cheveux déjà présents dans la zone.',
  },
]

const others: Method[] = [
  {title:'FUE manuelle',phase:'Prélèvement',icon:Hand,drawing:'FUE',
    text:'Le praticien fait tourner le punch à la main pour isoler chaque unité folliculaire. La FUE motorisée reprend le même principe avec un mouvement assisté.',
    note:'Dans les deux cas, le prélèvement laisse de petites cicatrices dispersées.'},
  {title:'FUE robotisée',phase:'Prélèvement',icon:Cpu,
    text:'Un bras robotisé et un système d’imagerie assistent certaines étapes du prélèvement. Le praticien définit les zones et supervise le geste.',
    note:'L’assistance robotique ne change pas la quantité de cheveux disponible dans la zone donneuse.'},
  {title:'FUT',phase:'Prélèvement',icon:Scissors,drawing:'FUT',
    text:'Une bandelette de cuir chevelu est prélevée à l’arrière du crâne puis séparée en unités folliculaires sous grossissement.',
    note:'La fermeture de la zone donneuse laisse une cicatrice linéaire qui peut se voir avec une coupe courte.'},
  {title:'DHI',phase:'Implantation',icon:CircleDot,
    text:'Le terme DHI, pour Direct Hair Implantation, désigne couramment une implantation directe avec un stylo, par exemple un implanteur de Choi.',
    note:'FUE et DHI peuvent faire partie de la même intervention. La première décrit le prélèvement et la seconde la façon d’implanter les greffons.'},
  {title:'Lame saphir',phase:'Ouvertures',icon:Gem,
    text:'Le mot saphir désigne le matériau de la lame utilisée pour préparer les sites receveurs. D’autres instruments, notamment des lames en acier ou des aiguilles, peuvent aussi servir.',
    note:'Le matériau seul ne permet pas de prédire la densité finale ni la cicatrisation.'},
  {title:'Stick and place',phase:'Implantation',icon:Timer,
    text:'Le praticien crée une ouverture et y insère immédiatement un greffon avant de passer au suivant, au lieu de préparer tous les sites au préalable.',
    note:'Cette expression décrit l’ordre des gestes. La pose peut notamment se faire à la pince.'},
  {title:'Sans rasage',phase:'Préparation',icon:ScanLine,
    text:'Dans certains cas, une FUE peut se faire avec une tonte partielle, dissimulée sous les cheveux voisins, ou avec des cheveux laissés longs.',
    note:'La faisabilité dépend de la longueur des cheveux, de la surface à traiter et de la méthode de prélèvement.'},
  {title:'BHT',phase:'Zone donneuse',icon:Fingerprint,
    text:'La greffe de poils corporels, ou Body Hair Transplant, utilise dans des indications particulières des follicules de barbe ou du corps pour compléter les ressources du cuir chevelu.',
    note:'Le calibre, la texture et le cycle de croissance peuvent différer de ceux des cheveux.'},
  {title:'Implanteur émoussé',phase:'Implantation',icon:Blend,
    text:'Un implanteur à pointe non tranchante peut déposer les greffons dans des ouvertures déjà préparées par le médecin.',
    note:'Le recours à un stylo ne signifie donc pas toujours que l’ouverture et le placement ont lieu en même temps.'},
]

function Instrument({kind}: {kind: 'punch'|'forceps'|'choi'}) {
  const labels = {
    punch: 'Embout circulaire creux de prélèvement FUE',
    forceps: 'Extrémités fines d’une pince à greffons',
    choi: 'Aiguille et poussoir d’un stylo implanteur',
  }
  return <span className={s.tool}>
    <Image src={hairImage(kind)} width={887} height={584} unoptimized alt={labels[kind]}/>
  </span>
}

function Card({method}: {method:Method}) {
  const box=useRef<HTMLDialogElement>(null)
  const {title,phase,icon:Icon,text,note,drawing}=method
  const body=<><p>{text}</p><p>{note}</p></>
  return <div className={s.item}>
    <details>
      <summary className={s.tile} aria-haspopup="dialog" onClick={e=>{
        if(box.current?.showModal){
          e.preventDefault()
          box.current.showModal()
        }
      }}>
        <ArrowUpRight size={17} className={s.arrow} aria-hidden="true"/>
        {drawing && drawing!=='FUE' && drawing!=='FUT' ? <Instrument kind={drawing}/> : <Icon size={28} strokeWidth={1.6} aria-hidden="true"/>}
        <small>{phase}</small>
        <strong>{title}</strong>
      </summary>
      {body}
    </details>
    <dialog ref={box} aria-label={title} className={s.panel} onClick={e=>{if(e.target===box.current) box.current.close()}}>
      <div>
        <button type="button" aria-label="Fermer" onClick={()=>box.current?.close()}><X size={20}/></button>
        <small>{phase}</small>
        <h3>{title}</h3>
        {drawing==='FUT'||drawing==='FUE'?<HarvestDiagram technique={drawing}/>:drawing?<Instrument kind={drawing}/>:null}
        {drawing && drawing!=='FUE' && drawing!=='FUT' && <small className={s.caption}>Illustration générée par IA</small>}
        {body}
      </div>
    </dialog>
  </div>
}

export default function Techniques(){
  return <>
    <div className={s.featured}>{cabinet.map(m=><Card key={m.title} method={m}/>)}</div>
    <div className={s.caption}>Visuels générés par IA à titre illustratif. L’aspect des instruments du cabinet peut varier.</div>
    <div className={s.more}>
      <h3>Comprendre les autres termes de la greffe</h3>
      <p>Ces repères permettent de comparer les approches. Seuls les choix présentés plus haut sont prévus à La Villa Esthétique.</p>
      <div className={s.tiles}>{others.map(m=><Card key={m.title} method={m}/>)}</div>
    </div>
  </>
}
