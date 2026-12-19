import s from './page.module.css'

// Simplified views of the donor area. The surrounding follicles stay in place.
export default function HarvestDiagram({ technique }: { technique: 'FUE' | 'FUT' }) {
  const individual = technique === 'FUE'
  return <svg className={s.diagram} viewBox="0 0 310 116" role="img"
    aria-label={individual ? 'Prélèvement de quelques unités espacées dans la zone donneuse' : 'Prélèvement d’une fine bande continue dans la zone donneuse'}>
    <rect x="10" y="12" width="290" height="92" rx="22" fill="#fff1ed"/>
    {Array.from({ length: 44 }, (_, i) => {
      const row = Math.floor(i / 11)
      const x = 33 + (i % 11) * 24 + row % 2 * 5
      const y = 31 + row * 20
      const selected = individual ? [2,8,16,23,31,37,40].includes(i) : row===2
      return <g key={i} transform={`translate(${x} ${y})`}>
        {selected && individual && <circle r="9" fill="#ede9fe" stroke="#8855c4" strokeWidth="1.5"/>}
        <circle r="3" fill={selected?'#8959ba':'#e0ad9e'}/>
        <path d="M0 0 Q1 -6 6 -10 M0 0 Q0 -5 -1 -7" stroke={selected?'#562883':'#785a57'} fill="none" strokeWidth="1.8" strokeLinecap="round"/>
      </g>
    })}
    {!individual && <rect x="24" y="59" width="262" height="21" rx="10" fill="#bba0f4" fillOpacity=".28" stroke="#8855c4" strokeWidth="1.7"/>}
  </svg>
}
