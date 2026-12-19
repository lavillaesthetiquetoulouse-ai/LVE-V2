'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, ScanFace, Scissors, Target, CalendarClock, Sprout, Camera, ScanLine, Eye, Microscope, ZoomIn, RotateCcw } from 'lucide-react'
import Image from 'next/image'
import { portrait } from './portraits'
import { end, isDetail, shotAt, shots } from './journey'
import { createFilm } from './film'
import s from './story.module.css'

const stages = [
  [ScanFace, 'Avant · Face', 'Évaluer la perte de cheveux', 'De face, on repère le recul de la ligne frontale. Un bilan médical permet de rechercher la cause de la chute et de vérifier sa stabilité avant toute décision.'],
  [Eye, 'Avant · Trois quarts', 'Observer les tempes', 'La vue de trois quarts montre le creux des golfes. Le médecin tient compte de la forme du front et des cheveux voisins pour discuter du tracé.'],
  [Scissors, 'Avant · Profil', 'Préserver la zone donneuse', 'Le profil montre la continuité entre les tempes et les côtés du crâne. L’examen des côtés et de l’arrière permet d’estimer la réserve de greffons.'],
  [ScanLine, 'Avant · Dessus', 'Délimiter la zone à couvrir', 'Vue du dessus, la zone clairsemée s’étend derrière la mèche centrale. Le projet répartit les greffons en fonction de la réserve disponible et des priorités.'],
  [Microscope, 'Implantation', 'Un greffon dans le cuir chevelu', 'Le médecin place le greffon dans le cuir chevelu en suivant l’angle des cheveux voisins. Cette coupe montre un greffon contenant un seul follicule.'],
  [Target, 'J1', 'Le lendemain de la greffe', 'De petits points et des rougeurs peuvent être visibles sur la zone implantée. Les greffons sont fragiles. Suivez les consignes de lavage et évitez les frottements.'],
  [CalendarClock, '1 mois', 'Une chute souvent transitoire', 'Les tiges des cheveux greffés peuvent tomber dans les premières semaines. Il est encore trop tôt pour juger de la densité.'],
  [Microscope, 'Repousse', 'Comment le cheveu repousse', 'À la base du follicule, le bulbe produit une nouvelle tige qui progresse vers la surface. Cette vue accélérée montre en quelques secondes ce qui prend plusieurs mois.'],
  [Sprout, '4 mois', 'Les premiers signes de repousse', 'De nouveaux cheveux, souvent fins au début, peuvent commencer à apparaître. La repousse est progressive et son rythme varie d’une personne à l’autre.'],
  [Camera, '12 mois', 'Apprécier l’évolution', 'À un an, des photos prises sous le même angle aident à comparer la couverture. Dans certains cas, le résultat continue d’évoluer jusqu’à 18 mois.'],
] as const
const last=stages.length-1
const implantation=shots.findIndex(shot=>shot.id==='implantation')
const regrowth=shots.findIndex(shot=>shot.id==='repousse')

export default function Model({home=false}:{home?:boolean}) {
  const section=useRef<HTMLDivElement>(null)
  const canvas=useRef<HTMLCanvasElement>(null)
  const video=useRef<HTMLVideoElement>(null)
  const manual=useRef(0)
  const replay=useRef<{index:number,start:number | null,scrollY:number} | null>(null)
  const refresh=useRef(()=>{})
  const [active,setActive]=useState(0)
  const [near, setNear] = useState(false)
  const [ready,setReady]=useState(false)
  const [fallback,setFallback]=useState(false)
  const [StageIcon,step,title,text]=stages[active]
  const detail=isDetail(active)
  const zoomTarget=active<=implantation ? implantation : regrowth

  useEffect(()=>{
    const root=section.current!, element=canvas.current!
    const player=video.current!
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
    let model:ReturnType<typeof createFilm> | undefined
    let film=false
    let disposed=false, frame=0, previous=-1, lastTick=0
    const update=()=>{
      frame=0
      const {top,height}=root.getBoundingClientRect()
      const pin=root.firstElementChild as HTMLElement
      const offset=parseFloat(getComputedStyle(pin).top)||0
      const progress=height<=pin.offsetHeight+1 ? manual.current : Math.max(0,Math.min(end,end*(offset-top)/Math.max(1,height-pin.offsetHeight)))
      let value=progress
      const now=performance.now()
      const clip=replay.current
      if(clip){
        const stop=shots[clip.index].at
        const start=shots[clip.index-1].at
        if(model && clip.start===null) clip.start=now
        const t=clip.start===null ? 0 : (now-clip.start)/4200
        // A replay never drives the page scroll. Scrolling takes control back.
        if(motion.matches || Math.abs(window.scrollY-clip.scrollY)>2 || t>=1) replay.current=null
        else {
          value=start+(stop-start)*t
          if(model) schedule()
        }
      } else if(!motion.matches && previous>=0 && shotAt(progress).detail!==undefined){
        // Ease the gaps between mouse-wheel ticks without hijacking scroll.
        // Ignore jumps from the navigation or an anchor elsewhere on the page.
        const gap=progress-previous
        if(Math.abs(gap)>.003 && Math.abs(gap)<1.25){
          const elapsed=Math.min(48,now-lastTick)
          value=progress-gap*Math.exp(-elapsed/78)
          schedule()
        }
      }
      lastTick=now
      const shot=shotAt(value)
      const index=shot.index
      setActive(index)
      if(motion.matches) value=shots[index].at
      if(previous!==value){
        const annotate=motion.matches || (shot.detail!==undefined && shot.approach===1 && shot.action>.98)
        element.parentElement?.toggleAttribute('data-annotate',annotate)
        if(!film || !motion.matches) model?.render(value)
      }
      previous=value
    }
    const schedule=()=>{if(!frame) frame=requestAnimationFrame(update)}
    refresh.current=schedule
    const lost=()=>{
      if(disposed || film) return
      model?.dispose()
      film=true
      model=createFilm(player)
      setFallback(true)
      setReady(true)
      previous=-1
      schedule()
    }
    const changeMotion=()=>{previous=-1;schedule()}
    element.addEventListener('webglcontextlost',lost)
    const visible=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return
      visible.disconnect()
      setNear(true)
      import('./scene').then(async ({createScene})=>{
        if(disposed) return
        const scene=await createScene(element)
        if(disposed || film){scene.dispose();return}
        model=scene
        previous=-1
        schedule()
        setReady(true)
      }).catch(lost)
    },{rootMargin:'350px'})
    visible.observe(root)
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    motion.addEventListener('change',changeMotion)
    update()
    return ()=>{
      disposed=true
      element.removeEventListener("webglcontextlost",lost)
      visible.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',schedule)
      window.removeEventListener('resize',schedule)
      motion.removeEventListener('change',changeMotion)
      model?.dispose()
    }
  },[])
  function go(index:number){
    const root=section.current!, pin=root.firstElementChild as HTMLElement
    const offset=parseFloat(getComputedStyle(pin).top)||0
    const distance=shots[index].at
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    manual.current=distance
    if(root.offsetHeight>pin.offsetHeight+1){
      window.scrollTo({top:window.scrollY+root.getBoundingClientRect().top-offset+(root.offsetHeight-pin.offsetHeight)*distance/end,
        behavior:isDetail(index) || reduced ? 'instant' : 'smooth'})
    }
    replay.current=isDetail(index) && !reduced ? {index,start:null,scrollY:window.scrollY} : null
    refresh.current()
  }

  const nextSection=home?'#soins':'#suites'
  const number=String(active+1).padStart(2,'0')
  return <section id="greffe-cheveux" className={s.story} data-home={home} aria-labelledby="titre-parcours">
    <div className={s.intro}>
      {home && <div className={s.kicker}>Nouveau à La Villa Esthétique · Toulouse</div>}
      <h2 id="titre-parcours">La greffe de cheveux <span>en 10 étapes</span></h2>
      <p>Que se passe-t-il sous la peau après une greffe ? Suivez le parcours d’un greffon et l’évolution de la ligne frontale au fil des douze premiers mois.</p>
      <a href="#parcours-greffe" className={s.enter} aria-label="Découvrir les dix étapes de la greffe">
        <ArrowDown size={20} aria-hidden="true"/>
      </a>
    </div>
    <div id="parcours-greffe" className={s.reel} ref={section}>
      <div className={s.pin}>
        <div className={s.stage}>
          <div className={s.frame}>
            <canvas ref={canvas} role="img" aria-label={shots[active].alt} style={{opacity:ready && !fallback ? 1:0}}/>
            {(!ready || fallback) && <div className={s.poster} style={{backgroundImage:'url('+portrait(shots[active])+')'}}/>}
            <video ref={video} className={s.film} aria-hidden="true" muted playsInline/>
            {detail && <div aria-hidden="true" className={s.labels}>
              {active===implantation ? <span className={s.follicle}>Follicule</span> : <>
                <span className={s.shaft}>Tige</span><span className={s.bulb}>Bulbe</span>
              </>}
            </div>}
          </div>

          <a href={nextSection} className={s.skip} aria-label="Passer l’animation">
            <span>Passer l’animation</span><ArrowDown size={16} aria-hidden="true"/>
          </a>
          <div className={s.caption}>
            <div className={s.heading}>
              <span className={s.counter}>{number} <span>/ 10</span></span>
              <span className={s.moment}><StageIcon size={18} strokeWidth={1.7} aria-hidden="true"/>{step}</span>
            </div>
            <div className={s.copy} aria-live="polite" aria-atomic="true">
              <div key={active}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
            {(!detail || ready) && <button type="button" onClick={()=>go(zoomTarget)}
              className={detail?s.replay:s.zoom}
              aria-label={detail?'Rejouer le zoom sur le cuir chevelu':zoomTarget===implantation?'Voir l’implantation en gros plan':'Voir la repousse en gros plan'}>
              {detail ? <RotateCcw size={17}/> : <ZoomIn size={17}/>}
              <span>{detail?'Rejouer':zoomTarget===implantation?'Voir l’implantation':'Voir la repousse'}</span>
            </button>}
          </div>

          <div className={s.transport}>
            <div className={s.navigation}>
              <button type="button" disabled={!active} onClick={()=>go(active-1)} aria-label="Étape précédente"><ChevronLeft size={22}/></button>
              <div className={s.track} role="group" aria-label="Vues du crâne, implantation et repousse">
                {shots.map((view,i)=><button type="button" key={view.id} aria-current={active===i?'step':undefined}
                  aria-label={stages[i][1]} title={stages[i][1]} onClick={()=>go(i)}>
                  {near && <Image src={portrait(view)} width={54} height={54} alt={view.alt} unoptimized/>}
                </button>)}
              </div>
              <button type="button" disabled={active===last} onClick={()=>go(active+1)} aria-label="Étape suivante"><ChevronRight size={22}/></button>
            </div>
            <small>{detail?'Coupe 3D · Illustration simplifiée':'Simulation IA · Résultats variables'}</small>
          </div>
        </div>
      </div>
    </div>
    {!home && <details className={s.transcript}>
      <summary>Lire les 10 étapes de la greffe et de la repousse</summary>
      <ol>{stages.map(([,moment,heading,copy]) => <li key={moment}>
        <strong>{moment} · {heading}</strong><p>{copy}</p>
      </li>)}</ol>
    </details>}
    <div className={s.links}>
      <a className="btn-primary-villa" href={home?'/greffe-cheveux-toulouse/':'#consultation'}>{home?'Découvrir la greffe':'Prendre rendez-vous'} <ArrowRight size={16}/></a>
      <a href={nextSection}>{home?'Autres soins':'Suites et risques'} <ArrowDown size={16}/></a>
    </div>
  </section>
}
