import * as T from 'three'
import { portrait, views } from './portraits'
import { shotAt, shots } from './journey'
import { createScalp } from './scalp'

// One registered surface per observation. Depths are in portrait pixels.
// Only a small rotation around each measured view is supported.
const side = 93
const count = side * side
const span = 623

export async function createScene(canvas: HTMLCanvasElement) {
  const loader = new T.TextureLoader()
  const buffer = await fetch('/greffe/reliefs.bin').then(response => response.arrayBuffer())
  const depths = new Int16Array(buffer)
  if (depths.length !== count * views.length) throw new Error('Données 3D incomplètes')
  const textures = await Promise.all(views.map(view => loader.loadAsync(portrait(view))))
  const renderer = new T.WebGLRenderer({canvas, alpha: true, antialias: true})
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-307, 307, 307, -307, 1, 1800)
  camera.position.z = 900
  const heads = textures.map((texture, index) => {
    texture.colorSpace = T.SRGBColorSpace
    const geometry = new T.PlaneGeometry(span, span, side - 1, side - 1)
    const points = geometry.getAttribute('position')
    const uv = geometry.getAttribute('uv')
    for (let i=0; i<count; i++) {
      points.setZ(i, depths[index * count + i])
      // Extend the neutral studio backdrop outside the registered face.
      // Leave the central 80% of each photograph at its original proportions.
      const x=points.getX(i)
      const edge=Math.max(0,Math.abs(x)*2/span-.8)*5
      if(edge>0){
        points.setX(i,x+Math.sign(x)*Math.pow(edge,4)*3400)
        const v=uv.getY(i)
        uv.setY(i,v+Math.max(0,.35-v)*edge*edge)
      }
    }
    geometry.computeVertexNormals()
    const material = new T.MeshBasicMaterial({map: texture, side: T.DoubleSide})
    const head = new T.Mesh(geometry, material)
    scene.add(head)
    return head
  })

  const scalp = createScalp()
  let current = 0
  let yaw = 0
  let pitch = 0
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

  function closeUp(index:number, growth:boolean, approach:number, action:number) {
    const reveal=T.MathUtils.smoothstep(approach,.37,.73)
    if(reveal>0) {
      scalp.render(renderer,approach,action,growth,yaw,pitch)
      if(reveal===1) return
      renderer.clearDepth()
      renderer.autoClear=false
    }
    // Track a point inside the thinning hairline. Keep the top of the
    // photograph out of shot while moving towards the scalp.
    const travel=T.MathUtils.smoothstep(approach,0,.81)
    const head=heads[index]
    const [x,y]=index===3 ? [59,121] : index===4 ? [2,201] : [42,212]
    camera.zoom=Math.pow(8,travel)
    camera.updateProjectionMatrix()
    const shift=1-1/camera.zoom
    head.rotation.set(pitch*(1-travel)-.063*travel,yaw*(1-travel),0)
    head.position.set(-x*shift-65*head.rotation.y,-y*shift*1.14+65*head.rotation.x,0)
    head.visible=true
    head.material.transparent=true
    head.material.opacity=1-reveal
    renderer.render(scene,camera)
    head.material.opacity=1
    head.material.transparent=false
    head.visible=false
    renderer.autoClear=true
  }

  function render(value: number) {
    current = value
    heads.forEach(head => {head.visible = false})
    const shot=shotAt(value)
    if(shot.detail!==undefined) {
      closeUp(shot.portrait,shots[shot.detail].id==='repousse',shot.approach,shot.action)
      return
    }
    const left = shot.portrait
    const t = T.MathUtils.smoothstep(shot.blend, .24, .76)
    // A sliding comparison between two independent meshes preserves the
    // individual hairlines. Never interpolate clinical stages into new faces.
    const width = canvas.clientWidth
    const split = Math.round(width * (1 - t))
    const changingAngle = left < 4
    const turn = Math.sin(Math.PI * t)
    camera.zoom = 1 + .055 * turn
    camera.updateProjectionMatrix()
    renderer.setScissorTest(true)
    function draw(index:number, x:number, w:number, direction:number) {
      if (!w) return
      const head = heads[index]
      head.visible = true
      head.rotation.set(pitch, yaw + direction * turn * .095, 0)
      // Slide different camera angles as complete portraits. Use a split
      // comparison only between registered frontal portraits after surgery.
      const pane = direction < 0 ? -t : 1 - t
      const slide = changingAngle ? pane * (camera.right-camera.left) / camera.zoom : 0
      head.position.x = slide - 65 * head.rotation.y
      head.position.y = 65 * pitch
      renderer.setScissor(x, 0, w, canvas.clientHeight)
      renderer.render(scene, camera)
      head.visible = false
    }
    draw(left, 0, split, -1)
    if (split < width && left + 1 < heads.length) {
      draw(left+1, split, width-split, 1)
    }
    renderer.setScissorTest(false)
  }

  function pointer(event: PointerEvent) {
    if (motion.matches || event.pointerType !== 'mouse') return
    const rect = canvas.getBoundingClientRect()
    yaw = ((event.clientX - rect.x)/rect.width - .5) * .17
    pitch = ((event.clientY - rect.y)/rect.height - .5) * .11
    render(current)
  }
  function reset() {
    yaw = pitch = 0
    render(current)
  }
  canvas.addEventListener('pointermove',pointer)
  canvas.addEventListener('pointerleave',reset)
  motion.addEventListener('change',reset)
  // Both lenses place the same square field of view around the subject.
  // Only horizontal coverage changes, so heads and follicles stay in register.
  const resize = new ResizeObserver(()=>{
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h) return
    const focus=parseFloat(getComputedStyle(canvas).getPropertyValue('--focus'))/100
    const aspect=w/h
    camera.left=-614*aspect*focus
    camera.right=614*aspect*(1-focus)
    scalp.setFraming(aspect,focus)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2,Math.sqrt(2350000/(w*h))))
    renderer.setSize(w,h,false)
    render(current)
  })
  resize.observe(canvas)
  return {render,dispose(){
    resize.disconnect()
    canvas.removeEventListener('pointermove',pointer)
    canvas.removeEventListener('pointerleave',reset)
    motion.removeEventListener('change',reset)
    scalp.dispose()
    heads.forEach(head=>{head.geometry.dispose();head.material.dispose()})
    textures.forEach(texture=>texture.dispose())
    renderer.dispose()
  }}
}
