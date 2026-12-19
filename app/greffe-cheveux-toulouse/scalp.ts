import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const {smoothstep, lerp} = T.MathUtils
const vec = (x:number,y:number,z:number) => new T.Vector3(x,y,z)

// The visible section is the plane z=0. Surface, follicles and hair shafts
// share the same coordinates so the camera can travel over and into the cut.
const tissue = `
varying vec3 p;
uniform float seated;
float hash(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main() {
  vec2 uv=vec2(p.x,p.y-p.z);
  float large=noise(uv*4.);
  float fine=noise(uv*56.);
  float grit=hash(floor(uv*165.));
  float top=smoothstep(-.046,.003,p.y);
  float depth=-p.y+(.5-large)*.052;
  // Superficial keratin, undulating epidermis, vascular dermis.
  float ridge=sin(uv.x*19.+large*4.)*.018+sin(uv.x*31.)*.009+sin(uv.x*57.)*.006;
  vec3 tissue=mix(vec3(.96,.72,.62),vec3(.86,.43,.37),smoothstep(.028,.075,depth));
  tissue=mix(tissue,vec3(.99,.75,.66),smoothstep(.13,.16,depth+ridge));
  tissue=mix(tissue,vec3(.90,.52,.49),smoothstep(.20,1.9,depth));
  // Softer connective tissue towards the base of the follicles.
  float base=smoothstep(1.76,2.4,depth+.2*large+.07*sin(p.x*3.));
  tissue=mix(tissue,vec3(.99,.78,.54),base);
  float fibres=noise(uv*vec2(13.,48.)+large*5.);
  tissue+=.073*(large-.5)+.045*(fibres-.5)+.033*(fine-.5)+.028*(grit-.5);
  float axis=p.x-.29*p.y;
  float groove=(1.-smoothstep(.025,.16,abs(axis)))*(1.-smoothstep(1.67,1.93,depth));
  tissue=mix(tissue,vec3(.49,.17,.13),groove*(.24+.65*(1.-seated))*(1.-top));
  // Contact shadows of the follicle sheaths on the cut surface.
  float adjacent=min(abs(p.x+1.34-.23*p.y),abs(p.x-1.42-.34*p.y));
  float contact=min(adjacent,abs(axis)+1.-seated);
  tissue*=1.-.42*(1.-smoothstep(.06,.32,contact))*(1.-top)*(1.-smoothstep(1.56,2.28,depth));
  vec3 skin=mix(vec3(.84,.51,.405),vec3(1.,.795,.68),large*.45+.36);
  skin+=.065*(noise(uv*20.)-.5)+.07*(fine-.5)+.035*(grit-.5);
  skin+=.08*pow(fine,5.)+.035*cos(p.x*2.+p.z);
  skin*=1.-.19*(1.-smoothstep(.0,.24,length(vec2(p.x,p.z)))) ;
  vec3 color=mix(tissue,skin,top);
  color+=.06*exp(-abs(depth-.018)*100.);
  color=mix(color,vec3(.96,.835,.78),smoothstep(.4,6.,-p.z)*.99);
  color*=1.-.055*min(1.,abs(p.x)*.5);
  gl_FragColor=vec4(color,1.);
}`

// Revolve a series of (height, radius) pairs around an inclined follicle.
// A partial revolution opens the root sheath to show the shaft inside.
function profile(rows: number[][], angle = Math.PI*2) {
  const segments = 28
  const positions:number[] = [], indices:number[] = []
  const path=new T.CatmullRomCurve3(rows.map(([y,r])=>vec(r,y,0)))
  path.getPoints(rows.length*4).forEach(({x:r,y},j)=>{
    for(let i=0;i<=segments;i++) {
      const t = Math.PI + angle*(i/segments-.5)
      positions.push(r*Math.sin(t),y,r*Math.cos(t))
      if(j && i){
        const a = j*(segments+1)+i
        indices.push(a-segments-2,a-segments-1,a, a,a-1,a-segments-2)
      }
    }
  })
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function tube(points:number[][],r:number) {
  const path = new T.CatmullRomCurve3(points.map(([x,y,z])=>vec(x,y,z)))
  const geometry=new T.TubeGeometry(path,32,r,8,false)
  const position=geometry.getAttribute('position')
  const v=vec(0,0,0)
  for(let i=0;i<position.count;i++){
    const t=geometry.getAttribute('uv').getX(i)
    v.fromBufferAttribute(position,i).lerp(path.getPointAt(t),t*t)
    position.setXYZ(i,v.x,v.y,v.z)
  }
  return geometry
}

// Each background hair is a tapered ribbon along a curved 3D centreline.
// Soften the edges with distance instead of blurring the whole frame.
function backdropHairs(random:()=>number) {
  const positions:number[]=[], attributes:number[]=[], indices:number[]=[]
  const pores:T.BufferGeometry[]=[]
  for(let j=7;j>=0;j--) for(let i=0;i<11;i++){
    const x=(i-5+.76*random())*1.04,z=-.74-(j+.56*random())*1.05
    const h=.21+random()*.72, dx=h*(.12+random()*.52)
    const radius=.013+.012*random()
    const blur=smoothstep(-z,.4,5.2)
    pores.push(new T.SphereGeometry(.062,10,6).scale(1,.24,1).translate(x,0,z))
    for(let k=0;k<=14;k++){
      const t=k/14
      const width=radius*(1-.62*t*t)+.052*blur
      const a=positions.length/3
      for(const sign of [-1,1]){
        positions.push(x+dx*(.6*t+.4*t*t)+sign*width,t*h-.006,z-.18*t)
        attributes.push(sign,blur,t)
      }
      if(k) indices.push(a-2,a-1,a,a,a-1,a+1)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('strand',new T.Float32BufferAttribute(attributes,3))
  geometry.setIndex(indices)
  return {pores,hairs:new T.Mesh(geometry,new T.ShaderMaterial({
    transparent:true, depthWrite:false, side:T.DoubleSide,
    vertexShader:`attribute vec3 strand; varying vec3 v;
      void main(){v=strand;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 v;
      void main(){
        float alpha=(1.-smoothstep(.74*(1.-v.y),1.,abs(v.x)))*(1.-.89*v.y);
        float shine=.25*(1.-smoothstep(.0,.45,abs(v.x+.28)));
        gl_FragColor=vec4(vec3(.20,.115,.09)+shine,alpha*(1.-smoothstep(.89,1.,v.z)));
      }`
  }))}
}

export function createScalp() {
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(32,1,.05,44)
  const sky=new T.Mesh(new T.PlaneGeometry(108,40),new T.ShaderMaterial({
    vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;
      void main(){
        float light=1.-smoothstep(0.,.42,distance(v,vec2(.46,.51)));
        gl_FragColor=vec4(mix(vec3(.60,.54,.67),vec3(1.,.92,.845),light),1.);
      }`
  }))
  sky.position.z=-14
  scene.add(sky)
  const key=new T.DirectionalLight(0xfff1de,2.15)
  key.position.set(-5,5,2)
  const rim=new T.DirectionalLight(0xffdaca,1.6)
  rim.position.set(3,3,-4)
  scene.add(key,rim,new T.HemisphereLight(0xfffaf8,0xffcfcc,1.24))
  const fog=new T.FogExp2(0xe6ced1,.057)
  scene.fog=fog

  const seated={value:1}
  const skinMaterial=new T.ShaderMaterial({
    uniforms:{seated},
    vertexShader:'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader:tissue,
  })
  const skin = new T.PlaneGeometry(48, 16, 432, 108)
  const vertices = skin.getAttribute('position')
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i), y=vertices.getY(i)
    if(y>0) vertices.setXYZ(i,x,.007*Math.sin(x*16+y)*Math.cos(14*y),-1.6*y)
  }
  scene.add(new T.Mesh(skin,skinMaterial))

  const material = (color:number, shine=24) => new T.MeshPhongMaterial({
    color, specular:0x714e43, shininess:shine, side:T.DoubleSide
  })
  const cortex=material(0x2d1613,45), root=material(0x53241d)
  const sheath=material(0xffc7ac), lining=material(0xc15a50)
  const papilla=material(0xe17564), gland=material(0xffce88)
  const vessel=material(0xc34a49)
  const sphere=new T.SphereGeometry(1,22,17)
  let seed=23
  function random(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296 }
  // Merge static geometry of one material for a single draw call per layer.
  function batch(group:T.Object3D,parts:T.BufferGeometry[],mat:T.Material) {
    group.add(new T.Mesh(mergeGeometries(parts),mat))
    parts.forEach(part=>part.dispose())
  }

  const cells:T.BufferGeometry[]=[]
  for(let j=0;j<6;j++) for(let i=0;i<29;i++) {
    const x=(i-14+.5*(j%2))*.275, r=.155+.082*random()
    cells.push(sphere.clone().scale(r,r*.9,r*.57).translate(x,-2.18-j*.225+.13*Math.cos(x*3)+.09*random(),-.036))
  }
  batch(scene,cells,material(0xffbd70,10))

  // Background hairs recede over the scalp, with a small variation in
  // direction, curvature and length between neighbouring follicular units.
  const {pores,hairs}=backdropHairs(random)
  scene.add(hairs)
  batch(scene,pores,material(0xcb886c))

  function follicle(x:number,slope:number,scale:number) {
    const matrix = new T.Group()
    matrix.position.set(x,0,.026)
    matrix.rotation.z=-Math.atan(slope)
    matrix.scale.setScalar(scale)
    scene.add(matrix)
    const bulb = new T.Group()
    matrix.add(bulb)
    bulb.add(new T.Mesh(profile([
      [-1.97,.01],[-1.95,.105],[-1.87,.207],[-1.77,.237],[-1.66,.214],[-1.46,.136],
      [-1.18,.117],[-.7,.126],[-.3,.141],[-.10,.145],[-.04,.17],[0,.141]
    ],4.57),sheath))
    bulb.add(new T.Mesh(profile([
      [-1.92,.03],[-1.83,.16],[-1.72,.181],[-1.6,.139],[-1.45,.09],[-.5,.087],[-.08,.114],[-.015,.095]
    ],4.42),lining))
    const inner=new T.Mesh(profile([[0,.095],[.09,.125],[.2,.092],[.32,.052],[1.81,.036]]),root)
    inner.position.y=-1.82
    bulb.add(inner)
    const bud=new T.Mesh(sphere,papilla)
    bud.position.set(0,-1.835,.094)
    bud.scale.set(.079,.111,.063)
    bulb.add(bud)
    const hair=new T.Mesh(profile([[0,.036],[.36,.034],[.70,.030],[.91,.022],[.99,.009],[1,0]]),cortex)
    const points=hair.geometry.getAttribute('position')
    for(let i=0;i<points.count;i++){
      const y=points.getY(i)
      points.setX(i,points.getX(i)+.115*y*y)
    }
    hair.geometry.computeVertexNormals()
    hair.position.y=-.022
    bulb.add(hair)
    const lobules:T.BufferGeometry[]=[]
    for(let i=0;i<9;i++){
      const r=.055+random()*.05
      lobules.push(sphere.clone().scale(r,r*.88,r).translate(.14+.126*random(),-.54+.18*random(),.055+random()*.06))
    }
    batch(bulb,lobules,gland)
    const vessels=new T.Group()
    matrix.add(vessels)
    const branches:T.BufferGeometry[]=[]
    for(const dir of [-1,1]){
      branches.push(tube([[dir*.03,-1.89,.12],[dir*.082,-2.07,.145],[dir*.38,-2.17,.142],[dir*.56,-2.42,.155],[dir*.94,-2.48,.13]],.018))
      branches.push(tube([[dir*.37,-2.17,.14],[dir*.42,-1.98,.11],[dir*.64,-1.81,.064],[dir*.68,-1.55,.02]],.009))
    }
    batch(vessels,branches,vessel)
    return {bulb, hair, inner, bud, vessels}
  }
  follicle(-1.34,.23,.91).hair.scale.y=1.19
  follicle(1.42,.34,1.045).hair.scale.y=.98
  const center=follicle(0,.29,1)
  center.bud.material=papilla.clone()
  sphere.dispose()

  function render(renderer:T.WebGLRenderer, approach:number, action:number, growth:boolean, yaw:number,pitch:number) {
    const arc=smoothstep(approach,.32,1)
    const progress=smoothstep(action,0,1)
    const insert=growth ? 1 : progress
    seated.value=insert
    center.bulb.position.y=(2.08+4*(1-smoothstep(approach,.70,1)))*(1-insert)
    center.vessels.visible=growth
    const activation=growth ? Math.sin(Math.PI*progress) : 0
    center.bud.material.emissive.setRGB(.63*activation,.22*activation,.046*activation)
    center.inner.scale.y=growth ? .17+.83*smoothstep(action,0,.49) : 1
    center.hair.scale.y=growth ? .022+smoothstep(action,.49,1)*1.62 : .40
    center.hair.visible=!growth || action>=.49

    const tilt=lerp(1.18,.125,arc) + pitch*.58
    const orbit=lerp(-.34,.085,arc) + yaw*.94 + (progress-.5)*.11
    const radius=lerp(12.1,growth ? 8.5 : 9.5,arc) - (growth ? .58 : 1.65)*progress
    const focus=vec(-.06,lerp(.03,growth ? -.48 : .12,arc)+(growth ? .21 : -.76)*progress,lerp(-4,0,arc))
    camera.position.setFromSphericalCoords(radius,Math.PI/2-tilt,orbit).add(focus)
    camera.lookAt(focus)
    fog.density=.29/radius
    renderer.render(scene,camera)
  }
  function dispose() {
    scene.traverse(object=>{
      if(object instanceof T.Mesh){
        object.geometry.dispose()
        object.material.dispose()
      }
    })
  }
  function setFraming(aspect:number,focus:number) {
    camera.setViewOffset(1,1,.5-aspect*focus,0,aspect,1)
  }
  return {render,dispose,setFraming}
}
