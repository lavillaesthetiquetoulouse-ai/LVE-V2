import { views } from './portraits'

// Leave room on either side of each close-up for the camera move.
// Positions are relative scroll distances, not medical time intervals.
export const shots = [
  {at: 0, ...views[0]}, {at: 1, ...views[1]}, {at: 2, ...views[2]}, {at: 3, ...views[3]},
  {at: 5.25, id: 'implantation', alt: 'Coupe du cuir chevelu montrant la mise en place d’un greffon incliné comme les follicules voisins'},
  {at: 6.6, ...views[4]}, {at: 7.6, ...views[5]},
  {at: 9.85, id: 'repousse', alt: 'Coupe d’un follicule montrant le nouveau cheveu qui pousse depuis le bulbe et sort du cuir chevelu'},
  {at: 11.2, ...views[6]}, {at: 12.2, ...views[7]},
] as const

export const end = shots[shots.length-1].at
export const isDetail = (i: number) => shots[i].id === 'implantation' || shots[i].id === 'repousse'
const clamp = (x: number) => Math.min(1, Math.max(0, x))

export function shotAt(distance: number) {
  const i = shots.findIndex((shot,k) => k === shots.length-1 || shots[k+1].at > distance)
  const next = Math.min(shots.length-1, i+1)
  const t = clamp((distance-shots[i].at)/(shots[next].at-shots[i].at || 1))
  const entering = isDetail(next)
  if (entering || isDetail(i)) {
    const detail = entering ? next : i
    const outside = entering ? i : next
    const approach = entering ? clamp(t/.58) : clamp((1-t)/.8)
    const action = entering ? clamp((t-.49)/.44) : 1
    return { index: approach > .55 ? detail : outside, detail, approach, action,
      portrait: views.findIndex(view=>view.id===shots[outside].id), blend: 0 }
  }
  return {index: t<.5 ? i : next, portrait: views.findIndex(view=>view.id===shots[i].id), blend: t}
}
