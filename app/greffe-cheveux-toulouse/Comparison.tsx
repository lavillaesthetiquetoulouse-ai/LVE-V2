'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { followUp, views, portrait } from './portraits'
import s from './page.module.css'

export default function Comparison() {
  const [split, setSplit] = useState(50)
  const [phase, setPhase] = useState(followUp.length - 1)
  const [interactive, setInteractive] = useState(false)
  const selected = followUp[phase]
  useEffect(() => setInteractive(true), [])

  return <figure className={s.comparison}>
    <div className={s.portraits}>
      <Image key={selected.id} src={portrait(selected)} alt={selected.alt} fill unoptimized priority/>
      <div style={{clipPath:'inset(0 '+(100-split)+'% 0 0)'}}>
        <Image src={portrait(views[0])} alt={views[0].alt} fill unoptimized priority/>
      </div>
      <span style={{opacity:split < 18 ? 0 : 1}}>Avant</span>
      <span style={{opacity:split > 80 ? 0 : 1}}>{selected.label}</span>
      {interactive && <i style={{left:split+'%'}}><ChevronsLeftRight aria-hidden="true"/></i>}
      {interactive && <input type="range" min="0" max="100" value={split}
        aria-label={'Comparer avant la greffe et à '+selected.label}
        aria-valuetext={split+' % du portrait avant la greffe'}
        onChange={e=>setSplit(Number(e.target.value))}/>}
    </div>
    {interactive && <div className={s.periods} role="group" aria-label="Choisir la date de comparaison">
      {followUp.map((view,i)=><button type="button" key={view.id} aria-pressed={i===phase}
        onClick={()=>{setPhase(i); if(split>80) setSplit(50)}}>{view.label}</button>)}
    </div>}
    <figcaption>Simulation IA · Évolution illustrative, résultats variables</figcaption>
  </figure>
}
