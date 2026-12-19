import { shotAt, shots } from './journey'

// Only requested on devices without WebGL. Each silent export from the same
// scene has 66 frames on the way in, the close-up, then 34 frames going out.
export function createFilm(player:HTMLVideoElement) {
  let target=0
  let visible=false
  const hide=()=>{player.style.visibility='hidden'}
  const seek=()=>{
    if(!visible || player.readyState<1 || player.seeking) return
    if(Math.abs(player.currentTime-target)>.021) player.currentTime=target
    else if(player.readyState>=2) player.style.visibility='visible'
  }
  player.onloadedmetadata=player.onloadeddata=player.onseeked=seek
  player.onerror=hide
  return {
    render(distance:number){
      const shot=shotAt(distance)
      visible=shot.detail!==undefined
      if(shot.detail===undefined){hide();return}
      const i=shot.detail
      const delta=distance-shots[i].at
      const frame=delta<=0 ? 66*(1+delta/(shots[i].at-shots[i-1].at)) :
        66+34*delta/(shots[i+1].at-shots[i].at)
      target=Math.round(frame)/20
      const url='/greffe/'+shots[i].id+'.mp4'
      if(player.getAttribute('src')!==url){
        hide()
        player.src=url
      } else seek()
    },
    dispose(){
      player.onloadedmetadata=player.onloadeddata=player.onseeked=player.onerror=null
      player.removeAttribute('src')
      player.load()
    }
  }
}
