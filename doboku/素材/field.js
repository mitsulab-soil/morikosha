window.openField=function(pics){
const T=THREE,V=(...a)=>new T.Vector3(...a),pi=Math.PI,{sin,cos,sqrt,abs,max,min}=Math,cl=t=>min(1,max(0,t)),sm=t=>(t=cl(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});let W=1120,h=630;R.setSize(W,h);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
let S=new T.Scene(),cam=new T.PerspectiveCamera(39,W/h,.045,180)
S.background=new T.Color(0xcadbe0);S.fog=new T.FogExp2(0xe6ecf1,.015)
let sun=new T.DirectionalLight(0xffedd3,2.52);sun.position.set(-10.8,12.9,6.8);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-11,right:11,bottom:-10,top:10,near:.1,far:44});sun.shadow.normalBias=.0035;sun.shadow.bias=-.00008;sun.shadow.camera.updateProjectionMatrix();S.add(sun,new T.HemisphereLight(0xd9eaff,0x958475,1.21))
const bounce=new T.DirectionalLight(0xe3f1ff,.36);bounce.position.set(7,5,-9);S.add(bounce)
let seed=89;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const valley=window.fieldValley?.(T,R,S)
const mats=new Map()
function mat(color,met=.04,rough=.76){if(color.isMaterial)return color;if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:rough,metalness:met}));return mats.get(color)}
function material(x,y,repeat,shade,height){
 if(valley)return valley.material(x,y,repeat,shade,height)
 return new T.MeshStandardMaterial({color:[[0x646b6f,0xc09269],[0x91958d,0xc5c2b7]][y][x],roughness:.93})
}
const dirt=material(1,0,.79,0xd6c5bb,.04),rock=material(0,1,1.85,0xcfcfcf,.034),asph=material(0,0,.41,0xe2e2e2,.007),fresh=material(0,0,.53,0x9c9c9c,.008),cc=material(1,1,.72,0xf5f3ed,.009),sand=material(1,0,1.09,0xfff2de,.027)


const black=0x24292c,tire=0x202224,steel=0x68737a,steel2=0xafb8b9,yellow=0xf6ad19,orange=0xf75d19,white=0xecece6,blue=0x284967,vest=0xf78921,navy=0x18364b,glass=mat(0x244350,.35,.21)

const env=valley?.env||null
for(let [key,metallic,rgh,brightness] of [[steel,.54,.44,.83],[steel2,.72,.26,1.3],[yellow,.27,.35,.57],[black,.18,.48,.4],[white,.09,.5,.35],[orange,.14,.44,.48],[tire,.03,.89,.16]]){
 let m=mat(key);m.envMap=env;m.envMapIntensity=brightness;m.metalness=metallic;m.roughness=rgh
}
// Fine-scale variation on coatings, independent of the site layout seed.
function coating(){
 const bitmap=document.createElement('canvas');bitmap.width=bitmap.height=256
 const ctx=bitmap.getContext('2d'),pixels=ctx.createImageData(256,256)
 let rng=392
 const r=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296)
 for(let j=0;j<pixels.data.length;j+=4){
  const v=177+77*r()
  pixels.data.set([v,v,v,255],j)
 }
 ctx.putImageData(pixels,0,0)
 for(let j=0;j<440;j++){
  const x=r()*256,y=r()*256
  ctx.fillStyle='rgba(70,60,50,.35)';ctx.fillRect(x,y,1+r()**4*18,.45+r()*.9)
 }
 const tex=new T.CanvasTexture(bitmap)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
 for(const key of [steel,steel2,yellow,orange,black,tire]){
  const m=mat(key);m.roughnessMap=tex;m.roughness*=1.14;m.bumpMap=tex;m.bumpScale=key===tire?.004:.00065
 }
 glass.envMap=env;glass.envMapIntensity=.84
}
coating()

// 景観の表面。実在の損傷や点検資料は描き込まない。
// 同じ原画を使う表面（新旧舗装、土と砂）は一度だけ加工する。
function surfaceGrain(){
 let n=93244
 const r=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296)
 for(const m of [asph,rock,dirt,cc]){
  const img=m.map?.image
  if(!img?.getContext)continue
  const c=img.getContext('2d'),concrete=m===cc
  c.save()
  if(concrete){
   // せき板の合わせ目、木目、浅い気泡。大きな縦面の表情を残す。
   for(let x=0;x<512;x++){
    c.fillStyle=r()<.45?'#4e493f0a':'#fff8dd10'
    c.fillRect(x,r()*383,1,r()*122)
   }
   for(const x of [0,256]){
    c.fillStyle='#473f372f';c.fillRect(x,0,1.3,512)
    c.fillStyle='#fff6d831';c.fillRect(x+1.3,0,1.5,512)
   }
   c.fillStyle='#5d514423';c.fillRect(0,0,512,1.4)
  }
  const size=concrete?1.35:m===rock?10:m===dirt?6:2.5
  for(let i=0;i<(concrete?1400:m===asph?7800:2500);i++){
   const x=r()*512,y=r()*512,s=.24+size*r()**2,h=s*(.42+r()*.7)
   c.beginPath();c.moveTo(x-s*.7,y);c.lineTo(x,y-h*.52);c.lineTo(x+s*.62,y-h*.11);c.lineTo(x+s*.16,y+h*.57);c.closePath()
   c.fillStyle=r()<(concrete?.8:.45)?'#251e1b':'#ebe7de'
   c.globalAlpha=.09+r()*.29;c.fill()
  }
  c.restore();m.map.needsUpdate=true;m.bumpMap.needsUpdate=true
 }
 // 梁や設備の塗装に天空の映り込みを加える。
 for(const key of [0x5b7983,0x669199,0x477687,0x3d7165,0x904530,0x663f31]){
  const m=mat(key,.32,.52);m.envMap=env;m.envMapIntensity=.64
  m.bumpMap=mat(steel).bumpMap;m.bumpScale=.00065;m.roughnessMap=m.bumpMap
 }
}
surfaceGrain()

// 元の外寸を保ったままコンクリートの稜線に面を取る。
// UV は面ごとの実寸で展開し、細い部材でも木目の密度を変えない。
function mineralBox(a,b,e,bevel){
 const r=bevel?min(.009,min(a,b,e)*.053):0,k=r?3:1
 const geo=new T.BoxGeometry(a,b,e,k,k,k),{position:p,normal:n,uv}=geo.attributes
 const edge=(x,h)=>Math.sign(x)*(abs(x)>h*.8?h:h-r)
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i)
  if(r){
   x=edge(x,a/2);y=edge(y,b/2);z=edge(z,e/2)
   const u=Math.sign(x)*max(0,abs(x)-a/2+r),v=Math.sign(y)*max(0,abs(y)-b/2+r),w=Math.sign(z)*max(0,abs(z)-e/2+r)
   const len=Math.hypot(u,v,w)
   x+=u*(r/len-1);y+=v*(r/len-1);z+=w*(r/len-1)
   p.setXYZ(i,x,y,z);n.setXYZ(i,u/len,v/len,w/len)
  }
  uv.setXY(i,nx?e*.5-nx*z:a*.5+(nz||1)*x,ny?e*.5-ny*z:b*.5+y)
 }
 return geo
}

function fillet(g,x,y,z,w,h,d,r,m){
 let sh=new T.Shape(),a=w/2-r,b=h/2-r
 sh.moveTo(-a,-b);sh.lineTo(a,-b);sh.lineTo(a,b);sh.lineTo(-a,b);sh.closePath()
 return mesh(g,new T.ExtrudeGeometry(sh,{depth:d-2*r,bevelSize:r,bevelThickness:r,bevelSegments:5}),m,x,y,z-(d-2*r)/2)
}

function add(g,o,x=0,y=0,z=0){g.add(o);o.position.set(x,y,z);return o}
function grp(g,...p){return add(g,new T.Group(),...p)}
const cube=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,28,20),tube=new T.CylinderGeometry(1,1,1,36)
function mesh(g,geo,m,x,y,z){let o=add(g,new T.Mesh(geo,mat(m)),x,y,z);o.castShadow=o.receiveShadow=true;return o}
function box(g,x,y,z,a,b,e,m){
 let geo=cube
 if(m.map)geo=mineralBox(a,b,e,m===cc&&min(a,b,e)>.064)
 let o=mesh(g,geo,m,x,y,z);if(geo===cube)o.scale.set(a,b,e);return o}
function ball(g,x,y,z,a,b,e,m){let o=mesh(g,sphere,m,x,y,z);o.scale.set(a,b,e);return o}
function cyl(g,x,y,z,r,l,m,ax=0){let o=mesh(g,tube,m,x,y,z);o.scale.set(r,l,r);if(ax===1)o.rotation.z=pi/2;if(ax===2)o.rotation.x=pi/2;return o}
function join(o,a,b){let v=V(...b).sub(V(...a));o.scale.y=v.length();o.position.copy(V(...a).addScaledVector(v,.5));o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return o}
function rod(g,a,b,r,m){return join(cyl(g,0,0,0,r,1,m),a,b)}
function beam(g,a,b,w,th,m){return join(box(g,0,0,0,w,1,th,m),a,b)}
function extrude(g,ps,d,m){let sh=new T.Shape();ps.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();return mesh(g,new T.ExtrudeGeometry(sh,{depth:d,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),m,0,0,-d/2)}
function batch(g){
 g.updateWorldMatrix(true,true);let map=new Map(),inv=g.matrixWorld.clone().invert()
 g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.name)return;let k=o.geometry.uuid+o.material.uuid;if(!map.has(k))map.set(k,[]);map.get(k).push(o)})
 for(let ar of map.values()){if(ar.length<3)continue;let a=ar[0],im=new T.InstancedMesh(a.geometry,a.material,ar.length);im.castShadow=im.receiveShadow=true;ar.forEach((o,j)=>{im.setMatrixAt(j,inv.clone().multiply(o.matrixWorld));o.removeFromParent()});g.add(im)}
}
const yardStart=S.children.length
let town=grp(S)
box(town,0,-.97,0,60,.4,60,dirt);box(town,0,-.38,-6.45,89,.76,10.9,asph);box(town,0,-.38,4.5,89,.76,7,asph)
for(let x of [-25,25])box(town,x,-.39,0,40,.78,2,dirt)
box(town,0,.005,-6.38,44,.009,.12,white)
for(let j=-5;j<=5;j++)box(town,j*4,.005,-8.5,2,.008,.1,white)
for(let j=-11;j<=11;j++)box(town,j*1.96,.04,-11.71,1.95,.19,.2,cc)
function cone(x,z){box(town,x,.02,z,.38,.045,.38,tire);for(let j=0;j<5;j++)mesh(town,new T.CylinderGeometry(.145-(j+1)*.024,.145-j*.024,.136,16),j===1||j===3?white:orange,x,.10+j*.136,z)}
for(let j=-6;j<=6;j++){
 for(let z of [-6.95,3.45]){cone(j*1.6,z);if(j!==6)rod(town,[j*1.6,.52,z],[j*1.6+1.6,.52,z],.023,0xf4b822)}
 if(j%2===0)for(let x of [-9.6,9.6])cone(x,-1.75+j*.72)
}

box(town,0,.026,6,90,.058,4,cc)
box(town,0,.008,11,90,.009,7,asph)
for(let x of [-9,8]){
 cyl(town,x,4,-10.84,.131,8,0x939492)
 for(let k=0;k<6;k++)cyl(town,x,.52+k*.175,-10.84,.139,.175,k%2?yellow:black)
 box(town,x,6.93,-10.84,.12,.14,1.78,steel)
}
for(let z of [-10.16,-10.78,-11.43])rod(town,[-23,7,z],[23,7,z],.017,tire)
const fade=document.createElement('canvas');fade.width=fade.height=128
let cx=fade.getContext('2d'),rad=cx.createRadialGradient(64,64,0,64,64,64);rad.addColorStop(0,'#000000cd');rad.addColorStop(.64,'#00000061');rad.addColorStop(1,'#00000000');cx.fillStyle=rad;cx.fillRect(0,0,128,128)
const shadowTex=new T.CanvasTexture(fade)
function contact(g,x,y,z,w,l,opacity=.7){
 let p=add(g,new T.Mesh(new T.PlaneGeometry(w,l),new T.MeshBasicMaterial({transparent:true,opacity,map:shadowTex,depthWrite:false})),x,y,z);p.rotation.x=-pi/2;return p
}
const roadsideGravel=new T.IcosahedronGeometry(1,0)
for(let k=0;k<600;k++){
 let x=rand()*10-5,z=(rand()<.5?-1:1)*(1.015+rand()**3*.45),sz=.004+rand()*.013,o=mesh(town,roadsideGravel,[0x65503c,0x4f4338,0x968064,0x816b50][k%4],x,.003,z);o.scale.set(sz,sz*.33,sz);o.rotation.y=rand()*pi
}
for(let k=0;k<8;k++)box(town,-4.55+k*1.25,.0016,-1.25,.017,.002,.33,0xb5ae9a)


// 遠景の路肩。枝葉の根元は暗く、穂先は日向の色へ。
function grasses(parent,x0,y,z0,width,depth,count,height){
 let seed=35695
 const r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const verts=[],rgb=[]
 for(let j=0;j<count;j++){
  const x=x0+(r()-.5)*width,z=z0+(r()-.5)*depth,h=height*(.36+r()*.74)
  for(let k=0;k<9;k++){
   const u=h*(r()-.45),v=h*(r()-.5),s=.095*h,l=r()*.64+.47
   verts.push(x-s,y,z,x+s,y,z+.4*s,x+u,y+h*l,z+v)
   const q=.38+.62*r()
   rgb.push(.016,.032,.007,.04,.061,.019,.34*q,.45*q,.087*q)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.computeVertexNormals()
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94})
 m.userData.fieldOwned=true
 const blades=mesh(parent,geo,m,0,0,0);blades.castShadow=false
}
box(town,0,-.106,-12.22,43,.226,.81,dirt)
grasses(town,0,.005,-12.19,41,.65,1210,.39)
for(let j=-10;j<=10;j++){
 const x=1.99*j
 cyl(town,x,.337,-11.98,.059,.699,steel)
 box(town,x,.537,-11.888,.108,.174,.08,steel)
 if(j%3===0){
  cyl(town,x,.727,-11.98,.026,.192,steel)
  cyl(town,x,.821,-11.98,.075,.037,black,2)
  cyl(town,x,.821,-11.956,.061,.019,0xffb136,2)
 }
}
for(let y of [.46,.579])for(let side of [-1,1]){
 box(town,0,y+.03*side,-11.822,40,.078,.018,steel2).rotation.x=-side*.69
}
batch(town)
// Local +Z is the front of each character. Both feet stay on the pavement.
const players=[]
function host(j){
 const root=grp(S,j?-.54:-1.38,.055,j?4.37:4.39)
 root.name=j?'ゲン':'ツギ'
 players.push(root)
 const cloth=j?0x173960:0x286998,hair=0x583226,face=0xffcf9e,red=0xc62c18
 root.rotation.y=j?-.19:.42
 contact(root,0,.004,0,.78,.54,.62)
 const body=grp(root,0,.293,0),head=grp(body,0,.268,0),hands=[],eyes=[]
 for(const side of [-1,1]){
  let x=side*.082
  fillet(root,x,.16,0,.136,.22,.155,.014,0x303e50)
  fillet(root,x,.058,.024,.148,.098,.219,.017,0x252727)
  fillet(root,x,.019,.024,.15,.033,.22,.009,tire)
  contact(root,x,.004,.022,.23,.33,.84)
  const arm=grp(body,.19*side,.181,0);hands.push(arm)
  fillet(arm,0,-.075,0,.098,.207,.144,.021,cloth)
  box(arm,0,-.141,0,.102,.024,.148,0xcdd9d6)
  fillet(arm,0,-.208,.018,.093,.09,.105,.018,j?face:0xf5eee3)
  fillet(head,.206*side,.106,0,.042,.084,.075,.015,face)
  eyes.push(fillet(head,.089*side,.134,.192,.024,.066,.012,.005,0x241c19))
  fillet(head,.126*side,.077,.189,.045,.016,.008,.003,0xe49e7c)
  box(head,.089*side,.191,.192,.053,.012,.011,hair)
 }
 fillet(body,0,.091,0,.312,.305,.225,.024,cloth)
 box(body,0,.088,.116,.011,.27,.007,0xbaada1)
 box(body,.078,.103,.12,.086,.072,.015,0x14324d)
 box(body,.078,.127,.132,.065,.016,.009,white)
 fillet(head,0,.144,0,.419,.319,.374,.036,face)
 fillet(head,0,.255,-.039,.441,.188,.349,.029,hair)
 for(let k=-1;k<=1;k++)fillet(head,k*.135,.265,.158,.139,.085+(k===-1?.048:0),.086,.015,hair)
 const mouth=fillet(head,0,.057,.191,.054,.014,.009,.004,0x843c2b)
 if(j){
  fillet(head,0,.322,.028,.498,.05,.512,.018,white)
  fillet(head,0,.37,-.011,.458,.096,.421,.036,white)
  box(head,0,.37,.203,.072,.021,.009,0x127662);box(head,0,.37,.203,.021,.072,.009,0x127662)
  fillet(body,-.106,.059,.167,.19,.226,.031,.01,0x704626)
  box(body,-.106,.064,.185,.158,.189,.008,white)
  box(body,-.106,.151,.194,.067,.026,.009,steel2)
 }else{
  fillet(body,0,.072,-.161,.28,.248,.165,.028,0xd48c26)
  for(let side of [-1,1])box(body,side*.107,.092,.121,.032,.254,.015,0xc68c39)
  fillet(body,0,.232,0,.378,.068,.316,.014,red)
  fillet(body,-.075,.146,.15,.075,.178,.043,.011,red).rotation.z=-.18
  fillet(head,0,.327,.03,.503,.048,.512,.018,0xffb51a)
  fillet(head,0,.385,0,.45,.099,.425,.041,0xffb51a)
 }
 return (t,beat,a,target)=>{
  const cue=sm((t-.72)/1.2)*(mode==='wide'?1-sm((t-4.1)/1.35):1),lift=sm((t-1.45)/.68)*(1-sm((t-3.5)/.85))
  const dir=target.clone().sub(root.position).sub(V(0,.49,0)).normalize()
  let yaw=Math.atan2(dir.x,dir.z);if(yaw<0)yaw+=Math.PI*2
  const start=j?-.19:.42,turn=start+Math.atan2(sin(yaw-start),cos(yaw-start))*cue
  root.rotation.y=turn;body.rotation.y=0;body.rotation.z=0
  head.rotation.y=(j?-.16:.12)*(1-cue)
  head.rotation.x=-Math.asin(clamp(dir.y,-.65,.65))*cue
  hands[0].rotation.x=j?-.68:-.14
  hands[1].rotation.z=.08*(1-lift)
  hands[1].rotation.x=-.16-(j?1:.04)*lift*(1.41+Math.asin(dir.y))
  mouth.scale.y=(j===speaker&&t<3.8)?.78+.55*Math.abs(sin(t*12)):.6
  for(const eye of eyes)eye.scale.y=.11+.89*cl(Math.abs(sin(t*1.15+j))*12)
 }
}
const edging=grp(S)
// Layered illustrative cut faces; the trench surface is hidden by subsequent fill.
for(const side of [-1,1]){
 for(const [y,depth,m] of [[-.157,.175,rock],[-.515,.54,dirt]]){
  box(edging,0,y,side*1.002,10,depth,.009,m)
 }
 for(let i=0;i<58;i++){
  const x=-4.95+.173*i
  box(edging,x,-.067+.004*sin(13*i),side*.997,.174,.009+.008*(1+cos(i*38)),.008,0x443931)
 }
}
// Walkway joints, edging and a narrow slot drain.
for(let x=-10;x<=10;x+=1.8)box(edging,x,.0557,6,.009,.001,4,0x65625c)
for(let i=-9;i<=9;i++){
 box(edging,1.15*i,.035,3.96,1.144,.07,.105,cc)
}
for(let x of [-2.5,2.52]){
 box(edging,x,.004,3.75,.72,.008,.295,black)
 for(let i=0;i<17;i++)box(edging,x-.32+i*.04,.011,3.75,.016,.015,.295,steel)
 for(let z of [3.603,3.897])box(edging,x,.012,z,.728,.016,.023,steel)
}
batch(edging)
const worn=mat(0x69635c,.58,.56)
worn.envMap=env;worn.envMapIntensity=.58
worn.map=dirt.map;worn.bumpMap=dirt.map;worn.bumpScale=.012
const polished=mat(0x9d9385,.63,.32)
polished.envMap=env;polished.envMapIntensity=.85

for(let k=-6;k<=6;k++)contact(S,k*1.6,.003,3.45,.78,.7,.87)
const yard=S.children.slice(yardStart)
const hills=valley?.landscape()
// 遠景は樹林の明暗を岩肌の微細な凹凸に重ねる。景観側の原画は共有。
if(valley&&rock.map)hills?.traverse(o=>{
 if(!o.isMesh||!o.name.startsWith('山並み '))return
 const detail=rock.map.clone()
 detail.repeat.set(19,3);detail.needsUpdate=true
 o.material.map=detail;o.material.color.setRGB(2.95,3.36,2.84)
})
const presenters=[host(0),host(1)]
const ledge=grp(S)
box(ledge,0,-.196,6,22,.502,4.2,cc)
for(let k=-9;k<=9;k++)box(ledge,k*1.08,.0556,6,.012,.001,4.2,0x6f675e)

function hose(base,points,r,m){
 let curve=new T.CatmullRomCurve3(points.map(p=>V(...p)));return mesh(base,new T.TubeGeometry(curve,18,r,7,false),m,0,0,0)
}
function boltRing(g,x,y,z,r,m,n=8){for(let j=0;j<n;j++)cyl(g,x+cos(j*2*pi/n)*r,y+sin(j*2*pi/n)*r,z,.021,.027,m,2)}

function person(parent,x,y,z,angle,supervisor=false){
 let g=grp(parent,x,y,z);g.rotation.y=angle
 let torso=grp(g,0,.91,0),legs=[],arms=[],body=supervisor?0x4b819a:navy
 ball(torso,0,.22,0,.156,.315,.218,body)
 cyl(torso,0,.245,0,.19,.405,supervisor?0xcaec43:vest).scale.z=.235
 for(let h of [.13,.32]){let hoop=cyl(torso,0,h,0,.194,.05,white);hoop.scale.z=.24}
 cyl(torso,0,.025,0,.186,.052,black);cyl(torso,0,.495,0,.082,.17,0xbd8157)
 let head=grp(torso,.022,.643,0);ball(head,0,0,0,.119,.151,.108,0xc48e67);ball(head,.112,-.004,0,.034,.032,.026,0xbe845d)
 ball(head,-.018,.025,0,.116,.138,.114,0x292725);ball(head,.026,-.015,0,.106,.133,.109,0xce9974)
 ball(head,0,.098,0,.154,.116,.148,white);cyl(head,.018,.065,0,.166,.025,white);cyl(head,0,.107,0,.151,.026,supervisor?blue:yellow)
 for(let s of [-1,1]){
  box(head,.107,.012,.047*s,.052,.042,.085,0x253d48)
  rod(head,[.005,.06,s*.115],[.072,-.125,s*.066],.009,0x45484b)
  let hip=grp(g,0,.91,.105*s);legs.push(hip)
  ball(hip,0,-.194,0,.098,.258,.099,body);let knee=grp(hip,0,-.412,0);ball(knee,0,-.177,0,.081,.23,.082,body);cyl(knee,0,-.303,0,.082,.155,black);let boot=hip.boot=grp(knee,0,-.441,0);box(boot,.047,0,0,.273,.113,.156,black);box(boot,.05,-.048,0,.28,.026,.16,tire);hip.knee=knee;hip.shade=contact(g,0,.003,.105*s,.471,.246,.69)
  let arm=grp(torso,0,.406,.244*s);arms.push(arm);ball(arm,0,-.14,0,.076,.2,.079,body);let elbow=grp(arm,0,-.3,0);ball(elbow,0,-.133,0,.069,.178,.069,body);ball(elbow,0,-.31,0,.066,.09,.065,0x414343);arm.elbow=elbow
 }
 
 contact(g,0,.006,0,1.09,.76,.53)
 for(let k of [-1,1]){
  let leg=legs[k===1?1:0],arm=arms[k===1?1:0]
  box(leg,.002,-.215,k*.091,.126,.149,.044,body);box(leg,.005,-.16,k*.116,.133,.032,.014,0x3b5365)
  for(let j=0;j<3;j++)ball(leg.knee,.005,-.211-.037*j,0,.084,.022,.086,body)
  cyl(arm,-.15*.0,-.166,0,.082,.036,0xd4dde0);cyl(arm.elbow,0,-.216,0,.062,.047,black)
  for(let x of [-.142,.142])beam(torso,[x,.109,k*.116],[x,.432,k*.117],.019,.05,0xf2edb1)
  box(torso,.175,.225,k*.071,.022,.111,.104,0x914827)
  rod(head,[0,.05,k*.118],[.073,-.101,k*.072],.012,0x333435)
 }
 box(torso,.195,.24,0,.017,.416,.011,black)
 box(torso,.201,.31,.081,.024,.067,.094,white)
 box(torso,.215,.314,.081,.009,.025,.066,blue)
 ball(head,.021,.101,0,.031,.135,.085,white)

// Distances in metres. Solve the two-link chains afresh on every seek.
function solve(A,B,x,down){
 const d=Math.max(.001,Math.min(A+B,Math.hypot(x,down)))
 const angle=Math.acos(Math.max(-1,Math.min(1,(d*d-A*A-B*B)/(2*A*B))))
 return [Math.atan2(x,down),angle,Math.atan2(B*sin(angle),A+B*cos(angle))]
}
return {g,torso,head,arms,pose(distance,moving=0,reach=0,bend=.3){
 const step=.45,cycle=distance/(2*step)
 const fade=cl(moving),height=.89-fade*(.018-.012*cos(4*pi*cycle))
 torso.position.y=height
 legs.forEach((o,j)=>{
   let v=cycle+j*.5+.25;v-=Math.floor(v)
   const f=cl(2*v-1),lift=.083*sin(pi*f)**2*fade
   const x=step*(.5-2*v+2*sm(f))*fade
   const [dir,k,h]=solve(.412,.441,x,height-.061-lift)
   o.shade.position.x=x+.05;o.shade.material.opacity=.68-5*lift;o.position.y=height;o.rotation.z=dir+h;o.knee.rotation.z=-k;o.boot.rotation.z=k-dir-h
   arms[j].rotation.z=reach-x;arms[j].elbow.rotation.z=bend
 })
},
grip(j,object,x,y,z){
 const arm=arms[j],p=torso.worldToLocal(object.localToWorld(V(x,y,z))).sub(arm.position)
 const [dir,k,h]=solve(.30,.31,Math.hypot(p.x,p.z),-p.y)
 arm.rotation.set(0,-Math.atan2(p.z,p.x),dir-h,'YZX')
 arm.elbow.rotation.z=k
}}
}
function driver(g,x,y,z){
 let a=grp(g,x,y,z);box(a,0,.28,0,.35,.51,.45,orange);ball(a,0,.68,0,.12,.157,.115,0xb7774f);ball(a,0,.774,0,.158,.113,.147,white);cyl(a,.018,.74,0,.172,.025,white)
 for(let z of [-.21,.21]){rod(a,[0,.46,z],[.17,.22,z],.077,blue);rod(a,[.17,.22,z],[.39,.33,z],.066,blue);rod(a,[0,.04,z*.6],[.36,.01,z*.6],.089,navy);rod(a,[.36,.01,z*.6],[.41,-.32,z*.6],.075,navy)}
}
function cab(g,x,y,z,w=1.06){
 let a=grp(g,x,y,z);box(a,0,.09,0,1.26,.18,w,black);box(a,0,1.53,0,1.29,.108,w+.07,yellow)
 for(let s of [-1,1])for(let k of [-1,1])beam(a,[.574*s,.12,.465*k*w],[.52*s,1.52,.465*k*w],.065,.06,black)
 box(a,-.55,.65,0,.1,1,w,black);box(a,-.22,.39,0,.54,.38,.63,black);driver(a,-.18,.56,0)
 let m=new T.MeshStandardMaterial({color:0x476677,roughness:.14,metalness:.43,envMap:env,envMapIntensity:1.4,transparent:true,opacity:.53,depthWrite:false})
 for(let s of [-1,1]){let o=box(a,0,.84,.47*s*w,1.05,1.25,.012,m);o.castShadow=false;box(a,.39,.53,.5*s*w,.15,.036,.026,white)}
 
 for(let sd of [-1,1]){
  let z=sd*(w*.5+.025)
  rod(a,[.45,1.4,z],[.7,1.43,z+.16*sd],.019,black)
  box(a,.7,1.33,z+.16*sd,.056,.23,.139,black)
  box(a,.734,1.33,z+.16*sd,.016,.198,.119,steel2)
  box(a,-.24,.87,z,.039,1.29,.026,black);box(a,0,.41,z,1.1,.056,.023,black)
  box(a,.539,1.518,sd*.32,.135,.088,.152,white)
 }
 rod(a,[.592,.283,-.23],[.587,1.184,.26],.011,black)
 rod(a,[.586,.616,.23],[.587,1.262,.24],.012,black)

box(a,.55,.89,0,.012,1.2,w*.9,m).castShadow=false;cyl(a,-.32,1.67,.2,.083,.16,orange)
}
 
// Bucket pin in world Z,Y. Bucket teeth, heel and terrain use the same pose.
function cutPose(t){
 const reach=sm(t/.28),pull=sm((t-.24)/.43),curl=sm((t-.42)/.34),rise=sm((t-.62)/.36)
 const pitch=.46-.49*pull-.68*curl
 let z=.376-.591*pull-.092*rise
 const clearance=max(.606*sin(pitch)+.627*cos(pitch),-.241*sin(pitch)+.626*cos(pitch),-.283*sin(pitch)+.51*cos(pitch))
 const y=clearance-.753+.86*(1-reach)+.084*curl+1.13*rise
 return {pitch,z,y}
}
function makeCut(g){
 // Local last pass, on previously excavated ground. Scrubbing never accumulates history.
 const nx=68,nz=88,steps=180
 const geo=new T.PlaneGeometry(1.28,2,nx,nz);geo.rotateX(-pi/2)
 const pos=geo.getAttribute('position'),orig=new Float32Array(pos.count),uv=geo.getAttribute('uv')
 for(let j=0;j<pos.count;j++){
  const x=pos.getX(j),z=pos.getZ(j)
  const pad=sm((.336-abs(x-.255))/.075)*sm((.472-abs(z+.053))/.125)
  orig[j]=-.754+pad*(.182+.021*sin(z*43+x*12)+.015*cos(x*76-z*16)+.008*sin(780*x+232*z))
  uv.setXY(j,x,z)
 }
 const samples=[],vol=[]
 let surface=orig.slice()
 for(let k=0;k<=steps;k++){
  let {pitch,z,y}=cutPose(k/steps),C=cos(pitch),D=sin(pitch)
  const profile=new Float32Array(nz+1).fill(1)
  for(let r=0;r<=nz;r++){
   let dz=2*r/nz-1-z
   for(const [L,R,bottom] of [[-.606,-.414,-.626],[-.44,.24,-.604],[.24,.294,-.46]]){
    let local=(dz+bottom*D)/C
    if(local>=L&&local<=R)profile[r]=min(profile[r],y+local*D+bottom*C)
   }
  }
  let sum=0
  for(let j=0;j<pos.count;j++){
   let dx=abs(pos.getX(j)-.255),row=Math.floor(j/(nx+1))
   if(dx<.315)surface[j]=min(surface[j],max(-.755,profile[row]))
   sum+=orig[j]-surface[j]
  }
  samples.push(surface.slice());vol.push(sum*1.28*2/(nx*nz))
 }
 const obj=mesh(g,geo,dirt,0,0,0)
 obj.frustumCulled=false
 let previous=-1
 return t=>{
  const k=Math.round(steps*cl(t))
  if(previous!==k){
   let a=samples[k]
   for(let j=0;j<a.length;j++)pos.setY(j,a[j])
   pos.needsUpdate=true;geo.computeVertexNormals();previous=k
  }
  return vol[k]/max(.00001,vol[steps])
 }
}

function excavator(g){
 let b=grp(g,0,0,-3.28);b.rotation.y=-pi/2
 for(let z of [-.71,.71]){
  contact(b,0,.004,z,3.45,.75,.86);box(b,0,.32,z,2.17,.56,.43,tire)
  for(let x of [-1.06,1.06])cyl(b,x,.32,z,.305,.428,black,2)
  for(let i=0;i<17;i++)for(let y of [.035,.604])box(b,(i-8)*.138,y,z,.103,.064,.46,0x363a39)
  for(let i=-3;i<=3;i++){cyl(b,i*.348,.32,z,.16,.456,steel,2);cyl(b,i*.348,.32,z,.082,.467,tire,2)}
 }
 box(b,0,.56,0,1.68,.37,1.6,black);cyl(b,0,.809,0,.77,.225,steel)
 let deck=grp(b,0,.875,0)
 box(deck,-.14,.14,0,2.53,.3,1.94,yellow);fillet(deck,-.91,.57,0,1.12,.7,1.9,.133,yellow);box(deck,-1.43,.36,0,.115,.26,1.89,black)
 for(let j=0;j<8;j++)box(deck,-1.26+j*.103,.69,.957,.043,.34,.037,black)
 cab(deck,.38,.26,.439,.98)
 
 contact(b,0,.005,0,4.65,3.3,.94)
 for(let side of [-1,1]){
  for(let k=-3;k<=3;k++)boltRing(b,k*.348,.32,side*.95,.107,steel2,6)
  for(let x of [-1.06,1.06])for(let k=0;k<8;k++){
   let theta=pi*k/7,shoe=box(b,x+Math.sign(x)*sin(theta)*.311,.323+cos(theta)*.305,side*.71,.089,.048,.465,black);shoe.rotation.z=-Math.sign(x)*theta
  }
  box(deck,-.85,.451,side*.967,.91,.065,.026,0x363536)
  for(let j=0;j<6;j++)box(deck,-1.25+j*.15,.311,side*.977,.072,.082,.019,j%2?0xe7e2d7:orange)
 }
 cyl(deck,-.97,1.105,-.57,.039,.52,tire);cyl(deck,-.97,1.395,-.57,.055,.085,steel)
 box(deck,-1.46,.75,.0,.049,.088,1.65,0x444546)
 for(let x of [-1.1,-.62])rod(deck,[x,.9,.77],[x,1.13,.77],.022,black)
 rod(deck,[-1.1,1.13,.77],[-.62,1.13,.77],.022,black)


 for(let z of [-.958,.958]){
  for(let k=0;k<7;k++)box(deck,-1.17+k*.102,.623,z,.051,.224,.017,black)
  box(deck,-.89,.806,z,.58,.028,.018,steel)
 }
 for(let z of [-.65,.65]){beam(b,[.43,.272,z],[1.465,.225,z],.108,.094,steel);rod(b,[.7,.5,z],[1.47,.24,z],.046,black)}
 let blade=box(b,1.5,.253,0,.079,.445,1.955,steel);blade.rotation.z=.16
 box(b,1.574,.051,0,.13,.063,1.961,black)
 for(let i=0;i<10;i++)cyl(b,1.593,.11,-.89+.198*i,.019,.028,steel2,1)

let boom=grp(deck,.6,.55,-.255)
 extrude(boom,[[0,-.14],[1.1,.14],[2.27,-.13],[2.35,.11],[1.18,.54],[.2,.26],[-.12,.12]],.28,yellow)
 let arm=grp(boom,2.28,0,0);extrude(arm,[[-.36,-.12],[.2,-.18],[1.85,-.086],[1.85,.09],[.34,.197],[-.39,.13]],.227,yellow)
 for(let a of [boom,arm]){cyl(a,0,0,0,.127,.35,steel,2);cyl(a,0,0,0,.073,.382,black,2)}
 
 for(let zz of [-.145,.144]){
  hose(boom,[[-.13,.12,zz],[.35,.41,zz],[1.13,.61,zz],[2.21,.19,zz],[2.35,.023,zz]],.023,black)
  hose(arm,[[0,.12,zz*.89],[.33,.237,zz*.86],[1.45,.166,zz*.86],[1.74,.07,zz*.8]],.019,black)
  cyl(arm,1.8,0,zz,.075,.071,steel2,2)
  box(boom,1.23,.316,zz,.436,.062,.025,black).rotation.z=-.16
 }

let bucket=grp(arm,1.8,0,0)
 for(let z of [-.3,.3]){let o=extrude(bucket,[[0,.07],[.24,-.1],[.31,-.38],[.12,-.6],[-.53,-.59],[-.12,-.24]],.028,worn);o.position.z=z}
 box(bucket,-.101,-.573,0,.68,.057,.62,steel);box(bucket,.226,-.326,0,.096,.47,.626,black).rotation.z=-.27
 for(let k=-2;k<=2;k++)box(bucket,-.51,-.6,k*.134,.19,.052,.071,black)
 
 for(let x of [-.08,.09])cyl(bucket,x,-.083,.003,.061,.42,steel,2)
 for(let k=-1;k<=1;k++)box(bucket,-.116,-.604,k*.19,.57,.031,.04,black)

for(const side of [-1,1]){
 const z=side*.32
 beam(bucket,[-.475,-.562,z],[.105,-.556,z],.055,.015,polished)
 beam(bucket,[.095,-.56,z],[.26,-.373,z],.05,.019,worn)
 for(let k=0;k<5;k++)cyl(bucket,-.37+.107*k,-.556,z+side*.009,.014,.015,steel2,2)
 for(let k=0;k<11;k++){
   const y=-.504+k*.016
   rod(bucket,[-.33+.024*k,y,z],[.074+.016*cos(k),y+.006,z],.0016,k%3?steel:polished)
 }
 fillet(bucket,.016,-.225,side*.084,.267,.382,.046,.019,worn)
}
for(let k=-2;k<=2;k++)box(bucket,-.579,-.602,k*.134,.052,.05,.072,polished)
const payload=grp(bucket,-.092,-.54,0)
 ball(payload,0,.097,0,.28,.122,.263,dirt)
 for(let j=0;j<32;j++){
  const x=.213*sin(19*j),z=.205*cos(7*j)
  let stone=mesh(payload,new T.IcosahedronGeometry(.039+.025*abs(sin(j*41)),1),j%3?0x785134:0x906444,x,.151-.061*(x*x+z*z)/.09,z)
  stone.scale.y=.83
 }
 const cylinder=rod(arm,[0,0,0],[1,0,0],.062,black),piston=rod(arm,[0,0,0],[1,0,0],.039,steel2)
 cyl(bucket,.16,.052,0,.069,.361,steel,2)
 for(let side of [-1,1])beam(bucket,[0,0,.119*side],[.16,.052,.119*side],.081,.032,steel)

 let p1=rod(deck,[0,0,0],[1,1,1],.082,black),p2=rod(deck,[0,0,0],[1,1,1],.046,steel2)
 rod(boom,[.64,.49,0],[1.93,.40,0],.062,black);rod(boom,[1.93,.40,0],[2.25,.25,0],.034,steel2)
 return (t,fraction,demoPose)=>{
 let pose=demoPose||cutPose(t),x=pose.z+2.68,y=pose.y-1.425

 let ang=-Math.acos(clamp((x*x+y*y-2.28**2-1.8**2)/(2*2.28*1.8),-1,1)),ab=Math.atan2(y,x)-Math.atan2(1.8*sin(ang),2.28+1.8*cos(ang))
 boom.rotation.z=ab;arm.rotation.z=ang;bucket.rotation.z=pose.pitch-ab-ang
 payload.visible=fraction>.003
 const scalar=Math.cbrt(fraction)
 payload.scale.set(scalar,scalar,scalar)
 const beta=bucket.rotation.z,A0=[.26,.218,0],tip=[1.8+.16*cos(beta)-.052*sin(beta),.16*sin(beta)+.052*cos(beta),0]
 const mid=A0.map((v,k)=>mix(v,tip[k],.62))
 join(cylinder,A0,mid);join(piston,mid,tip)
 
let e=[.6+1.15*cos(ab),.55+1.15*sin(ab),-.049],A=[1.02,.22,-.049],M=A.map((v,i)=>mix(v,e[i],.56));join(p1,A,M);join(p2,M,e)
 }
}
function clamp(x,a,b){return max(a,min(x,b))}
function crane(g){
 let a=grp(g,0,0,-4.22)
 box(a,0,.84,0,5.98,.41,1.95,black);box(a,0,1.115,0,6.24,.179,2.10,yellow)
 for(let x of [-1.97,-.92,1.96])for(let z of [-.97,.97]){
  cyl(a,x,.54,z,.53,.4,tire,2);cyl(a,x,.54,z,.302,.421,steel,2);cyl(a,x,.54,z,.155,.44,yellow,2)}
 for(let x of [-2.73,2.73])for(let z of [-1,1]){
  box(a,x,.89,z*1.31,.3,.27,1.45,steel);box(a,x,.044,z*2.08,.63,.088,.63,0x644739)
  cyl(a,x,.584,z*2.08,.11,1,steel2);cyl(a,x,.889,z*2.08,.162,.61,yellow);cyl(a,x,.139,z*2.08,.218,.085,black)}
 
 contact(a,0,.003,0,8.65,4.36,.86)
 for(let side of [-1,1]){
  for(let x of [-1.97,-.92,1.96])boltRing(a,x,.54,side*1.201,.208,steel2,10)
  for(let j=0;j<15;j++)box(a,j*.394-2.76,1.09,side*1.056,.18,.105,.011,j%2?white:orange)
 }


 for(let x of [-1.97,-.92,1.96])for(let z of [-.97,.97]){
  for(let i=0;i<27;i++){let q=i*2*pi/27;box(a,x+.522*sin(q),.54+.522*cos(q),z,.031,.033,.384,0x151717).rotation.z=-q}
  box(a,x,1.118,z,.983,.07,.49,black)
 }
 for(let x of [-3.12,3.12])for(let z of [-.76,.76]){
  box(a,x,.947,z,.056,.114,.342,black);box(a,x*1.013,.95,z,.024,.067,.214,white)
 }

let turret=grp(a,0,1.25,0);turret.rotation.y=-pi/2;cyl(turret,0,.135,0,.86,.27,steel)
 box(turret,-.29,.56,0,2.36,.69,1.69,yellow);cab(turret,.44,.28,.86)
 fillet(turret,-1.26,.65,0,.49,1.04,1.97,.12,0xd58d13)
 beam(turret,[-.64,.89,0],[1.54,3.1,0],.505,.41,yellow);beam(turret,[1.47,3.03,0],[4.22,5.79,0],.354,.31,black)
 rod(turret,[.57,.7,0],[1.4,2.6,0],.135,steel);cyl(turret,4.22,5.79,0,.234,.41,yellow,2)
 
 for(let k of [-1,1]){
  rod(turret,[-.76,1.204,k*.219],[4.24,5.99,k*.219],.017,steel2)
  for(let j=0;j<6;j++)box(turret,-1.514,.376+j*.114,k*.52,.015,.057,.88,black)
 }


 for(let side of [-1,1]){for(let j=0;j<5;j++)box(turret,-1.37+j*.139,1.162,side*.74,.055,.07,.23,black)
 rod(turret,[1.42,3.12,side*.175],[4.06,5.81,side*.174],.012,steel2)}

 // Datum is the top of the precast sidewalls.
 const bar=grp(g),lines=[]
 const eye=(x,y,z,r,m)=>mesh(bar,new T.TorusGeometry(r,.011,8,24),m,x,y,z)
 for(const s of [-1,1]){
  lines.push([s*.117,rod(g,[0,1,0],[0,7,0],.014,steel)])
  box(bar,0,2.15,s*.072,.292,.324,.028,yellow)
  cyl(bar,0,2.17,s*.091,.055,.016,steel,2)
  for(let j=-1;j<=1;j++)box(bar,j*.086,2.1,s*.088,.038,.161,.005,black).rotation.z=-.42
 }
 const wheel=grp(bar,0,2.17,0)
 cyl(wheel,0,0,0,.117,.112,steel,2)
 cyl(bar,0,1.967,0,.043,.14,steel2)
 mesh(bar,new T.TorusGeometry(.078,.021,10,32,pi*1.69),steel,0,1.85,0).rotation.z=pi*.5
 rod(bar,[0,1.92,0],[.077,1.86,0],.009,orange)
 eye(0,1.726,0,.073,orange).rotation.y=pi/2
 box(bar,0,1.033,0,1.48,.107,.14,yellow)
 for(const h of [.97,1.096])box(bar,0,h,0,1.5,.022,.209,orange)
 for(const x of [-.615,.615]){
  eye(x,1.148,0,.051,steel)
  rod(bar,[0,1.672,0],[x,1.16,0],.018,steel)
  box(bar,x,.944,0,.114,.083,.752,yellow)
  for(const z of [-.31,.31]){
   eye(x,.881,z,.036,steel)
   rod(bar,[x,.858,z],[x,.125,z],.015,steel)
   eye(x,.104,z,.039,orange)
   cyl(bar,x,.042,z,.023,.076,steel)
   box(bar,x,.011,z,.112,.022,.083,steel2)
  }
 }
 return y=>{
  bar.position.y=y
  for(const [x,l] of lines)join(l,[x,7.04,0],[x,y+2.17,0])
  wheel.rotation.z=y/.117
 }
}
function compactor(g,x,y,z){
 let a=grp(g,x,y,z)
 contact(a,0,.003,0,.84,.58,.93);box(a,0,.057,0,.537,.102,.378,black);box(a,0,.135,0,.446,.092,.35,yellow);box(a,0,.275,0,.35,.24,.29,black);box(a,-.038,.39,0,.31,.1,.30,orange);cyl(a,.034,.275,.148,.117,.055,steel,2)
 for(let s of [-1,1]){rod(a,[-.21,.12,s*.159],[-.58,.86,s*.217],.023,steel);rod(a,[-.58,.86,s*.217],[-.68,1.006,s*.217],.021,black)}
 rod(a,[-.68,1.006,-.29],[-.68,1.006,.29],.031,black);return a
}
function roller(g){
  
let a=grp(g),dr=[]
 for(let x of [-.91,.91]){
  let b=grp(a,x,.438,0);dr.push(b);cyl(b,0,0,0,.435,1.16,steel,2)
  for(let s of [-1,1]){
   cyl(b,0,0,s*.582,.368,.025,black,2);cyl(b,0,0,s*.599,.25,.018,yellow,2)
   box(b,0,0,s*.615,.38,.046,.023,0xdd8110)
   beam(a,[x,.438,s*.648],[x*.54,.94,s*.648],.15,.089,yellow);cyl(a,x,.438,s*.663,.113,.11,steel,2)}
  box(a,x,.97,0,1.28,.135,1.4,yellow)}
 
 contact(a,0,.014,0,4.48,2.16,.85)
 for(const drum of dr){
   contact(a,drum.position.x,.008,0,.55,1.67,.92)
   for(const side of [-1,1])boltRing(drum,0,0,side*.619,.19,steel2,8)
 }
 for(let side of [-1,1]){
  rod(a,[.03,.96,side*.54],[.03,1.71,side*.54],.024,black);rod(a,[-.85,1.71,side*.54],[.03,1.71,side*.54],.024,black)
 }

box(a,0,.79,0,1.5,.28,1.15,black);fillet(a,.83,1.22,0,1.07,.43,1.26,.092,yellow);box(a,-.87,1.231,0,.79,.41,1.08,orange)
 for(let j=0;j<7;j++)box(a,.51+j*.099,1.22,.636,.042,.19,.012,black)
 for(let z of [-.56,.56])rod(a,[-.87,1.19,z],[-.87,2.55,z],.049,black)
 box(a,-.48,2.56,0,1.61,.088,1.445,yellow);box(a,-.91,1.55,0,.21,.7,.58,black);driver(a,-.56,1.4,0)
 cyl(a,-.94,2.674,.397,.089,.15,orange);rod(a,[.11,1.02,0],[-.063,1.72,0],.048,black);cyl(a,-.06,1.73,0,.191,.044,tire)
 
 for(let z of [-.605,.605]){
  box(a,-.515,.98,z,.53,.056,.188,steel)
  for(let j=0;j<6;j++)box(a,.57+.119*j,1.32,z*1.065,.048,.184,.028,black)
  box(a,-.85,2.071,z,.037,.21,.144,black)
  rod(a,[-.84,2.16,z],[-.49,2.2,z],.021,black)
 }
 for(let x of [-.91,.91]){box(a,x+.43,.406,0,.064,.05,1.203,black);box(a,x,.895,0,.846,.057,1.28,black)}

return x=>{a.position.set(x,.003,-1.14);dr.forEach(b=>b.rotation.z=-x/.435)}
}
function unit(g,x){
 let a=grp(g,x,0,0)
 box(a,0,-.55,0,1.986,.108,.72,cc)
 for(let z of [-.31,.31])box(a,0,-.295,z,1.986,.415,.1,cc)
 return a
}
function lid(g,x,grate){
 let a=grp(g,x,0,0)
 if(grate){
 for(let j=0;j<22;j++)box(a,j*.045-.472,-.043,0,.015,.087,.71,steel)
 for(let z of [-.34,-.11,.11,.34])box(a,0,-.035,z,.993,.064,.021,black)
 }else{
 box(a,0,-.044,0,.992,.088,.721,cc);for(let z of [-.225,.225])box(a,0,.001,z,.126,.004,.033,black)}
 return a
}
function tripod(g,x,z){
 for(let j=0;j<3;j++){
  let a=j*2*pi/3
  rod(g,[x+.50*cos(a),0,z+.50*sin(a)],[x,1.33,z],.029,yellow)
  rod(g,[x+.50*cos(a),0,z+.50*sin(a)],[x+.32*cos(a),.48,z+.32*sin(a)],.018,steel2)}
 cyl(g,x,1.34,z,.161,.062,yellow);box(g,x,1.452,z,.19,.177,.154,0x44a99b);cyl(g,x,1.501,z,.062,.265,black,1)
}
let scene,focus
const water=valley?material(0,2,.42,0x57a29d,.035):mat(0x448390,.23,.25)
water.envMap=env;water.envMapIntensity=.87
const riverWater=water.clone()
valley?.reflectionSurface(riverWater)

// 堤体と橋梁の背景。実在地点の形状・寸法や判定の資料としては用いない。
function riverscape(g,type,id){
 const dam=type==='dam',B=(x,y,z,w,h,d,m)=>box(g,x,y,z,w,h,d,m)
 const deep=mat(0x435357,.51,.38),panel=mat(0x5b7983,.29,.45),gatePaint=mat(0x43627a,.33,.55),paint=mat(0x669199,.23,.56)
 paint.envMap=env;paint.envMapIntensity=.71;panel.envMap=env;deep.envMap=env
 let rng=3056
 const r=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296)
 g.river=B(0,-.29,-5.7,33,.25,19.4,riverWater)
 if(dam){
  B(0,1.63,-7.36,9.4,.19,12.23,water)
  // 地山の両岸を下流側で低くし、天端高で道路を切り通す。
  for(const sign of [-1,1]){
   const geo=new T.PlaneGeometry(13,21,98,143);geo.rotateX(-pi/2)
   const a=geo.attributes.position,uv=geo.attributes.uv,tone=[]
   for(let i=0;i<a.count;i++){
    const u=a.getX(i)+6.5,z=a.getZ(i)-6
    const x=3.04+u+.33*sin(1.4*z+.25*u)+.13*cos(2.47*z+.8*u)
    const upstream=sm((.2-z)*.99),road=sm((abs(z+1.09)-.33)*2.33)
    const h=(x-3.74)*1.06-.49+upstream*1.82+.23*sin(x*6+z)+.21*cos(3*z+u*.8)+.09*sin(z*12+u)
    const y=mix(Math.min(2.32,(x-3.65)*4.6-.34),h,road)
    a.setXYZ(i,sign*x,y,z);uv.setXY(i,z*.33+y*.23,x*.49)
    const l=.52+.31*r(),m=sm((h-1.13)*.64+.4*sin(x*5+z))
    tone.push(l*(1-.61*m),l*(.88-.31*m),l*(.77-.59*m))
   }
   if(sign<0){const arr=geo.index.array;for(let j=0;j<arr.length;j+=3)[arr[j],arr[j+2]]=[arr[j+2],arr[j]]}
   geo.setAttribute('color',new T.Float32BufferAttribute(tone,3));geo.computeVertexNormals()
   const cliff=rock.clone();cliff.userData.fieldOwned=true;cliff.vertexColors=true;cliff.side=T.DoubleSide
   mesh(g,geo,cliff,0,0,0)
   B(sign*9,2.333,-1.018,9.24,.13,.455,asph)
  }
 }
 const stones=new T.IcosahedronGeometry(1,2),stone=stones.attributes.position
 for(let i=0;i<stone.count;i++){
  const x=stone.getX(i),y=stone.getY(i),z=stone.getZ(i),l=.9+.12*sin(x*5+y*2+z*4)+.09*sin(z*8-y*4)
  stone.setXYZ(i,x*l,y*l,z*l)
 }
 stones.computeVertexNormals()
 const bank=new T.Group();g.add(bank)
 const colors=[0xb6b3ac,0xbbb6a4,0xaf9c84,0xc0bfb0,0x7c8554].map(color=>new T.MeshStandardMaterial({color,map:rock.map,bumpMap:rock.bumpMap,bumpScale:.046,roughness:.97,flatShading:true,userData:{fieldOwned:true}}))
 for(let sign of [-1,1]){
  let width=dam?4:2.68
  for(let i=0;i<220;i++){
   const z=3.14-r()*17,x=width+r()**2*4+sin(z*1.41)*.3+(!dam&&abs(z)<1.8?.36:0)+(dam&&z<.85?.24:0),h=(x-width)*(dam?1.1:.4)+.18+sin(z*2.3)*.12+(dam?sm((-z+.8)*.41)*1.8:0)
   if(dam&&(abs(z+1.09)<1.17||x<4.3&&z<.6))continue
   if(id==='water'&&sign===1&&z<-6.56)continue
   const o=mesh(bank,stones,colors[i%5],sign*x,h-(dam?.46:.73),z)
   o.scale.set(.31+r()*.57,.25+r()*.42,.29+r()*.64);o.rotation.set(r(),r(),r())
   if(id==='inspect'&&abs(z)<3.12){
    o.scale.multiplyScalar(.36)
    o.position.y=Math.min(o.position.y,-.119)
   }
  }
  for(let i=0;i<80;i++){
   const z=3.15-r()*15,x=width-.81+r()*1.43
   const o=mesh(bank,stones,colors[i%4],sign*x,-.206,z),s=.047+r()**2*.38
   o.scale.set(s,.48*s,s*.89);o.rotation.y=r()*6
  }
  B(sign*(width+3.55),-.559,-4.99,6.5,1.19,17.4,rock)
 }
 batch(bank)
 // 河岸に根を置いた低い草叢。根元の影と日光を頂点色で表す。
 const blades=[],leafColors=[]
 for(let sign of [-1,1]){
  for(let i=0;i<330;i++){
   const z=3.45-r()*16,x=sign*((dam?3.55:2.77)+r()*1.75)
   if(abs(z)<1.25||dam&&z<-.7)continue
   const size=r()*.29+.07
   for(let j=0;j<22;j++){
    const l=size*(r()*.68+.46),a=j*2.4,dx=cos(a),dz=sin(a)
    const ox=x+dx*size*.27,oz=z+dz*size*.27
    blades.push(ox-.014,-.096,oz,ox+.014,-.096,oz,ox+dx*l*.47,l-.096,oz+dz*l*.47)
    leafColors.push(.034,.042,.013,.034,.042,.013,.101+r()*.13,.176+r()*.11,.033)
   }
  }
 }
 const bladeGeom=new T.BufferGeometry()
 bladeGeom.setAttribute('position',new T.Float32BufferAttribute(blades,3));bladeGeom.setAttribute('color',new T.Float32BufferAttribute(leafColors,3))
 const grass=mesh(g,bladeGeom,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,userData:{fieldOwned:true}}),0,0,0);grass.castShadow=false;grass.name='水際の草叢'
 function fencing(x,y,z,w){
  const n=Math.ceil(w/.34)
  for(let i=0;i<=n;i++)B(x-w*.5+i*w/n,y+.083,z,.015,.176,.018,deep)
  for(let yy of [.076,.17])rod(g,[x-w*.5,y+yy,z],[x+w*.5,y+yy,z],.011,steel2)
 }
 if(id==='water'){utilitySite(g,id);return}
 if(!dam){
  // 上部工と支承・橋脚を分離した教材用の桁橋
  for(let x of [-2.09,2.09]){
   B(x,-.12,0,.83,.26,1.99,cc)
   B(x,.294,0,.43,.65,1.58,cc)
   B(x,.586,0,.58,.162,1.76,cc)
   for(let z of [-.61,0,.61]){
    B(x,.691,z,.37,.045,.306,deep)
    B(x,.738,z,.256,.057,.244,black)
    B(x,.775,z,.34,.032,.278,steel)
    for(let s of [-1,1])for(let k of [-1,1])cyl(g,x+s*.15,.724,z+k*.116,.014,.043,steel2)
   }
  }
  for(let z of [-.61,0,.61]){
   B(0,1.084,z,9.3,.541,.039,paint)
   for(let y of [.817,1.352])B(0,y,z,9.3,.047,.241,paint)
   for(let i=-8;i<=8;i++)B(i*.522,1.085,z,.021,.527,.176,paint)
   for(let x of [-2.157,-2.021,2.021,2.157])B(x,1.085,z,.031,.525,.218,paint)
   for(let x of [-1.302,1.302]){
    B(x,1.085,z+.029,.273,.433,.027,panel)
    for(let col of [-.102,-.052,.052,.102])for(let row=0;row<6;row++)cyl(g,x+col,.915+row*.067,z+.054,.015,.032,steel2,2)
   }
  }
  for(let i=-7;i<=7;i++)B(i*.522,1.27,0,.056,.104,1.32,paint)
  if(id==='inspect'){
   const reflected=new T.DirectionalLight(0xdcecf3,1.16)
   reflected.position.set(1,-6,2.3);g.add(reflected)
   const slab=cc.clone();slab.color.setHex(0xebf0f8);slab.userData.fieldOwned=true
   B(0,1.433,0,9.3,.129,1.75,slab)
  }else B(0,1.433,0,9.3,.129,1.75,cc);B(0,1.513,0,9.3,.04,1.703,asph)
  for(let z of [-.831,.831]){
   B(0,1.522,z,9.3,.117,.104,cc);fencing(0,1.58,z,9.3)
   rod(g,[-4.56,1.316,z],[4.56,1.316,z],.021,steel2)
   for(let j=-6;j<=6;j++)B(j*.683,1.35,z,.029,.09,.062,steel)
  }
  for(let sign of [-1,1]){
   B(sign*4.53,.258,0,.45,.818,2.1,cc)
   B(sign*4.708,1.012,0,.094,.69,2.1,cc)
   B(sign*6.895,.73,0,4.29,1.57,1.86,rock)
   B(sign*6.847,1.513,0,4.385,.04,1.86,asph)
  }
  if(id==='inspect'){
   // Explanatory steel girder bridge. The model shows where to look,
   // never a simulated defect or a dimension to use for construction.
   const endSteel=mat(0x375462,.43,.38),lip=mat(0x93a6a2,.49,.28)
   const nut=new T.CylinderGeometry(.016,.016,.016,6)
   for(const sign of [-1,1]){
    const x=4.511*sign
    for(const z of [-.61,0,.61]){
     B(x,.672,z,.308,.016,.284,steel)
     for(const dx of [-1,1])for(const dz of [-1,1])mesh(g,nut,steel2,x+dx*.133,.689,z+dz*.117)
     for(const dx of [-.086,.086])B(x+dx,.998,z,.021,.392,.204,paint)
     for(const at of [x,2.09*sign]){
      // The web, stiffener and flange meet directly above the support.
      B(at,.823,z,.298,.038,.237,endSteel)
      for(const dz of [-1,1])B(at,.799,z+dz*.116,.292,.011,.012,lip)
     }
     B(4.631*sign,1.082,z,.034,.499,.212,paint)
    }
    for(const z of [-.61,0,.61]){
     const px=2.09*sign
     for(const dx of [-1,1])for(const dz of [-1,1]){
      cyl(g,px+dx*.15,.738,z+dz*.116,.021,.006,steel)
      mesh(g,nut,steel2,px+dx*.15,.749,z+dz*.116)
     }
     B(px,.719,z,.273,.008,.253,endSteel)
     B(px,.757,z,.27,.007,.252,endSteel)
    }
    B(4.699*sign,1.421,0,.079,.106,1.74,cc)
    B(4.694*sign,1.495,0,.061,.044,1.738,steel)
    // Carry the road edges through to both approaches.
    for(const z of [-.831,.831]){
     B(sign*6.82,1.524,z,4.31,.109,.105,cc)
     fencing(sign*6.82,1.58,z,4.31)
     for(let j=0;j<10;j++)B(sign*(.204+.987*j),1.59,z,.069,.025,.078,deep)
    }
    // End diaphragms and intermediate bracing between the three girders.
    for(const at of [sign*4.493,sign*2.09,sign*1.044]){
     for(const z of [-.305,.305]){
      if(abs(at)>4){
       B(at,1.075,z,.028,.373,.586,paint)
       for(const y of [.892,1.258])B(at,y,z,.115,.022,.584,endSteel)
      }else{
       for(const s of [-1,1])rod(g,[at+s*.021,.885,z-.258*s],[at+s*.021,1.256,z+.258*s],.022,paint)
       B(at,.885,z,.053,.039,.584,paint)
      }
     }
    }
   }
   for(const z of [-.61,0,.61]){
    B(0,.849,z+.023,9.23,.009,.014,endSteel)
    B(0,.849,z-.023,9.23,.009,.014,endSteel)
   }
   // Panel edges visible only when looking up into the bay.
   for(let i=-8;i<=8;i++)for(const z of [-.305,.305])B(i*.522+.024,1.368,z,.006,.002,.372,0x918d87)
  }
  focus=id==='bridge'?[0,1.08,.74]:[2.09,.738,.732]
 }else{
  // 見下ろせる天端、開口、堤面。堤体の横断形状は設計図ではない。
  for(let j=-8;j<=8;j++){
   const x=j*.522,z=-1.15+.004*j*j
   B(x,1.077,z-.15,.519,2.55,.44,cc)
   const skin=extrude(g,[[0,0],[1.47,0],[.34,2.12],[.24,2.51],[0,2.51]],.494,cc)
   skin.rotation.y=-pi/2;skin.position.set(x+.247,-.2,z-.13)
   B(x,2.351,z-.05,.522,.087,.45,cc)
   B(x,2.398,z-.05,.522,.009,.325,asph)
   if(abs(j)>=4){
    B(x,2.41,z-.23,.52,.062,.054,cc)
    B(x,2.494,z-.23,.013,.184,.013,deep)
    const edge=z+.178
    B(x,2.413,edge,.521,.066,.052,cc)
    B(x,2.494,edge,.02,.184,.02,deep)
    for(let k=0;k<2;k++)rod(g,[x-.261,2.508+k*.077,edge-.004*j],[x+.261,2.508+k*.077,edge+.004*j],.008,steel2)
    for(let k=0;k<2;k++)rod(g,[x-.261,2.508+k*.077,z-.23-.004*j],[x+.261,2.508+k*.077,z-.23+.004*j],.008,steel2)
   }
  }
  for(let j=-2;j<=2;j++){
   const x=j*.703,lift=abs(j)<2?.119:0
   B(x,1.975+lift,-.89,.609,.746,.19,gatePaint)
   for(let k=0;k<6;k++)B(x,1.728+lift+k*.102,-.784,.61,.033,.036,0x203e51)
   for(let k of [-1,1])B(x+k*.241,2+lift,-.768,.045,.641,.048,gatePaint)
   B(x,2.585,-1.22,.693,.41,.454,cc)
   B(x,2.765,-1.22,.704,.042,.512,deep)
   B(x,2.603,-.987,.571,.116,.022,glass)
   for(let k of [-1,0,1])B(x+k*.174,2.603,-.97,.019,.12,.015,steel2)
   let chute=B(x,.728,-.11,.694,.152,2.51,cc);chute.rotation.x=.825
  }
  for(let j=-2.5;j<=2.5;j++){
   const x=j*.703
   B(x,2.031,-.914,.157,.83,.483,cc)
   B(x,.823,-.105,.117,.269,2.72,cc).rotation.x=.825
  }
  for(let s of [-1,1]){
   fencing(s*1.882,2.386,-.958,.29)
   B(s*1.882,2.311,-.962,.32,.088,.159,steel)
  }
  // 巻上機室の庇、扉体の補剛材、堤頂の照明と側壁。全景と拡大で同じ形を使う。
  for(let i=-2;i<=2;i++){
   const x=i*.703
   B(x,2.724,-.958,.689,.019,.122,steel2)
   B(x,2.818,-1.191,.385,.075,.23,deep)
   for(let j=-3;j<=3;j++)B(x+j*.049,2.817,-1.07,.012,.059,.013,steel2)
   for(let s of [-1,1]){
    const u=x+s*.285
    B(u,1.983+(abs(i)<2?.119:0),-.724,.031,.718,.052,deep)
    B(u,2.358,-.776,.05,.045,.133,steel)
    for(let k=0;k<6;k++)cyl(g,u,1.721+(abs(i)<2?.119:0)+k*.105,-.691,.007,.012,steel2,2)
   }
  }
  for(let side of [-1,1]){
   for(let i=0;i<3;i++){
    const x=side*(2.088+.791*i),z=-1.15+.004*(4+1.5*i)**2+.131
    cyl(g,x,2.619,z,.012,.463,steel2)
    cyl(g,x,2.457,z,.025,.106,deep)
    rod(g,[x,2.84,z],[x-.064*side,2.886,z-.083],.011,steel)
    B(x-.072*side,2.882,z-.094,.09,.027,.067,deep)
    B(x-.072*side,2.867,z-.094,.079,.007,.06,white)
   }
   // 斜面の継目をコンクリートの間に納める
   for(let j=3;j<=7;j++){
    const x=side*j*.522,z=-1.15+.004*j*j
    for(let k=1;k<=10;k++){
     const u=k/11
     B(x,-.2+u*2.12,z+1.342-1.13*u,.49,.004,.005,0x928e80)
    }
   }
   B(side*1.842,-.092,1.346,.15,.46,1.426,cc)
   B(side*1.842,.144,1.346,.17,.026,1.426,0xcecfc9)
  }
  // 町の模型と同じ五つの開口。中央三列に水のみちを描く。流況計算や操作の再現ではない。
  let state=613
  const sprayRand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  const foamBall=new T.SphereGeometry(1,8,5),foam=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,roughness:.34,metalness:.025,envMap:env,envMapIntensity:.45,userData:{fieldOwned:true}})
  for(let j=-1;j<=1;j++){
   const surface=new T.PlaneGeometry(1,1,36,118),p=surface.attributes.position
   const colors=[]
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),t=.5-p.getY(i),u=t*2.564-1.168
    const noise=.006*sin(77*x+5*t)+.005*sin(59*t+x*15)+.006*sin(134*x+16*t)+.012*sprayRand()
    const z=-.11+cos(.825)*u+.112+noise
    const y=.728-sin(.825)*u+.097+noise
    const f=cl(.09+.17*sin(83*x-2*t)+.18*sin(28*x+3*t)+.31*sprayRand()+.33*t+.27*sm((abs(x)-.34)*6))
    p.setXYZ(i,x*(.463+.108*t),y,z)
    colors.push(.095+.79*f,.305+.638*f,.386+.61*f)
   }
   surface.setAttribute('color',new T.Float32BufferAttribute(colors,3));surface.computeVertexNormals()
   const fall=mesh(g,surface,foam,j*.703,0,0)
   fall.name='導流部の水面'+(j+2);fall.castShadow=false
   for(let k=0;k<103;k++){
    const t=sprayRand(),u=2.22*t-1.04,mid=.728-sin(.825)*u+.114
    const head=B(.703*j+(sprayRand()-.5)*(.435+.108*t),mid,-.11+cos(.825)*u+.136,.004+.009*sprayRand(),.006,.047+.123*sprayRand(),k%3?0xc7dedd:0x8fb7bb)
    head.rotation.x=.825;head.castShadow=false
   }
   for(let k=0;k<95;k++){
    const t=sprayRand(),fluff=mesh(g,foamBall,k%3?0xd3e2dd:0x95b8bb,j*.703+(sprayRand()-.5)*(.541+.185*t),-.18+.038*sprayRand(),.812+.447*t)
    fluff.scale.set(.031+.055*sprayRand(),(.016+.104*sprayRand())*(1-.83*t),.053+.075*sprayRand());fluff.castShadow=false
   }
  }

  focus=[0,1.92,-.754]
 }
}

// 画面の注目点やこびとの立ち位置は変えず、固定物だけをまとめて描画する。
function fieldDetail(g,type,id){
 const sub=grp(g),B=(...args)=>box(sub,...args)
 function shadow(...args){
  const o=contact(sub,...args)
  o.material.userData.fieldOwned=true
 }
 if(['tunnel','sabo','forest','rocks','slope'].includes(type)){
  const shard=new T.IcosahedronGeometry(1,1),pos=shard.attributes.position
  for(let i=0;i<pos.count;i++){
   let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   const r=1+.12*sin(7*x+3*y+z)+.09*cos(5*z+3*y)
   pos.setXYZ(i,x*r,y*r,z*r)
  }
  shard.computeVertexNormals()
  if(type==='sabo'||type==='forest')g.traverse(o=>{
   if(o.geometry===sphere&&(o.material===rock||o.material===dirt||o.name==='石筋工・石材'))o.geometry=shard
  })
  if(type==='forest'){
   const hues=[0xd4cbbc,0xb8ab99,0x98917e,0xc8ab99].map(tint=>{
    const m=rock.clone();m.color.setHex(tint);m.userData.fieldOwned=true;return m
   })
   let stoneIndex=0
   g.traverse(o=>{if(o.name==='石筋工・石材')o.material=hues[stoneIndex++%hues.length]})
   for(let j=0;j<3;j++)grasses(sub,0,.477+.56*j,.944-j*1.16,7.89,.616,204,.164)
  }
  if(type==='slope'){
   const a=.77
   for(let i=0;i<160;i++){
    const y=.39+.09*sin(i*9)+.44*cos(i*6.9),s=.058+.073*abs(sin(i*13))
    const o=mesh(sub,shard,rock,3.32*sin(i*3.47),.42+y*sin(a)+.065,-.17-y*cos(a)+.071)
    o.scale.set(1.43*s,.71*s,s);o.rotation.y=i*2.4
   }
  }
  if(type==='tunnel'){
   // 覆工の奥行と坑口の円弧。開口の奥に切羽が見える。
   const arch=(radius,z,d,m)=>{
    const ps=[[-radius,0]]
    for(let i=0;i<=40;i++)ps.push([-radius*cos(pi*i/40),.78+radius*.83*sin(pi*i/40)])
    ps.push([radius,0])
    if(m===cc){
     const r=1.45
     ps.push([r,0])
     for(let i=40;i>=0;i--)ps.push([-r*cos(pi*i/40),.78+r*.83*sin(pi*i/40)])
     ps.push([-r,0])
    }
    const o=extrude(sub,ps,d,m);o.position.z=z
   }
   arch(1.72,0,1.96,cc);arch(1.81,.938,.14,cc)
   arch(1.49,-.907,.143,id==='tunnel'?dirt:black)
   shadow(0,-.004,-.38,3.73,2.33,.91)
   for(let sign of [-1,1]){
    for(let i=0;i<81;i++){
     const x=1.91+2.13*(i%9)/8,y=.22+Math.floor(i/9)*.225
     if(y>2.18-.69*(x-1.9))continue
     const o=mesh(sub,shard,rock,x*sign,y,.51*sin(i*1.39)-.1)
     o.rotation.set(.2*cos(i),i*3,.38*sin(i));o.scale.set(.38,.379,.561)
    }
    B(sign*1.17,.002,0,.04,.009,1.99,white)
    for(let k=0;k<6;k++)B(sign*1.202,.047,-.82+k*.33,.064,.061,.036,steel2)
   }
  }
 }else if(type==='bridge'){
  for(let sign of [-1,1]){
   for(let z of [-.67,.67])B(sign*4.48,1.534,z,8.953,.004,.037,white)
   for(let k=0;k<8;k++)B(sign*(.51+1.11*k),1.534,0,.58,.004,.027,white)
   B(sign*4.655,1.536,0,.051,.008,1.71,black)
   B(sign*4.655,1.543,0,.013,.007,1.71,steel)
   for(let z of [-.61,0,.61]){
    shadow(2.09*sign,.669,z,.61,.47,.87)
    B(sign*4.511,.721,z,.228,.108,.242,black)
    B(sign*4.511,.784,z,.261,.021,.28,steel)
   }
  }
 }else if(type==='dam'){
  for(let j=-2;j<=2;j++){
   const x=j*.703
   for(let side of [-1,1]){
    B(x+side*.276,2.589,-.972,.014,.25,.028,steel)
    for(let k=0;k<5;k++)cyl(sub,x+side*.241,1.786+(abs(j)<2?.119:0)+.109*k,-.738,.011,.018,steel2,2)
   }
   B(x,2.532,-.968,.603,.019,.078,steel2)
  }
 }else if(type==='city'){
  for(let k=-2;k<3;k++)for(let z of [-.6,.43]){
   let h=.5+.9*abs(cos(k+z))
   B(k,h+.021,z,.798,.042,.749,steel)
   B(k-.147,h+.09,z-.078,.253,.097,.181,0xa6aaa6)
   for(let f=.2;f<h;f+=.24)for(let i=-2;i<=2;i++)B(k+i*.147,f,z+.387,.013,.112,.014,steel2)
   shadow(k,-.002,z,1.31,1.21,.77)
  }
 }else if(type==='park'){
  grasses(sub,-1.65,-.004,0,.64,1.96,130,.19)
  for(const x of [-1,1])for(const z of [-.55,.55])shadow(x,-.002,z,.44,.39,.91)
  for(const x of [-.35,.35])cyl(sub,x,1.75,0,.077,.079,steel,1)
 }else if(type==='gate'){
  for(let x of [-.98,.98]){
   B(x,.68,.136,.061,1.21,.071,steel)
   for(let k=0;k<6;k++)cyl(sub,x,.178+k*.192,.185,.022,.027,steel2,2)
  }
 }else if(type==='pipe'||type==='aqueduct'){
  const pipe=type==='pipe',y=pipe?-.064:1.38,r=pipe?.446:.33
  for(const x of pipe?[-.094,.094]:[-1.78,0,1.78]){
   for(let k=0;k<16;k++){
    const a=k*pi/8
    cyl(sub,x,y+r*sin(a),r*cos(a),.013,pipe?.172:.156,steel,1)
   }
  }
 }else if(type==='bar'){
  const rib=new T.TorusGeometry(.0238,.0027,4,10)
  for(let k=-7;k<=7;k++)for(let j=0;j<18;j++){
   const o=mesh(sub,rib,0x553e2d,k*.235,.359+.044*j,.51);o.rotation.x=1.7
  }
 }
 batch(sub)
}

function build(r){
 buildCore(r)
 if(!['water','sewer','pond','road','newroad','patrol','tunnel','park','city','land','coast','machines','safety','traffic','drone','design','documents'].includes(r[0]))fieldDetail(scene,r[2],r[0])
 // アニメーションと寸法比較のモデルは階層を保つ。
 if(scene.ridges){
  // 比較で隠す境界を越えてインスタンスをまとめない。
  const groups=scene.ridges.map(r=>r.part)
  scene.remove(...groups,scene.planting);batch(scene);batch(scene.planting)
  for(const {part,cover} of scene.ridges){
   part.remove(cover);batch(part);batch(cover);part.add(cover)
  }
  scene.add(...groups,scene.planting)
 }else if(scene.revetVariants){
  scene.remove(...scene.revetVariants);batch(scene);scene.add(...scene.revetVariants)
 }else if(scene.bankVariants){
  // 過去・被災・応急の模型をまとめると非表示にした部材まで残る。
  scene.remove(...scene.bankVariants);batch(scene);scene.add(...scene.bankVariants)
 }else if(scene.foundation&&scene.structure){
  scene.remove(scene.foundation,scene.structure,scene.saboWork);batch(scene);batch(scene.foundation);batch(scene.structure);scene.add(scene.foundation,scene.structure,scene.saboWork)
 }else if(!scene.officeStep&&!scene.airStep&&!scene.protectionStep&&!scene.anim&&!scene.rollAt&&!scene.bay&&r[2]!=='machines')batch(scene)
 if(r[0]==='tunnel'){
  const full=new T.Group();full.add(...scene.children.slice());full.name='道路トンネルの坑口';scene.add(full)
  scene.portal=full;scene.section=grp(scene);scene.section.name='掘削断面と余掘'
  tunnelScene(scene.section,true)
 }
 if(r[0]==='patrol'){
  const day=new T.Group()
  day.add(...scene.children.slice());day.name='通常巡回と定期巡回の区分';scene.add(day)
  scene.day=day;scene.storm=grp(scene);scene.storm.name='異常時巡回の別場面'
  wetRoad(scene.storm)
 }
 if(r[0]==='dam'){
  const full=new T.Group()
  full.add(...scene.children.slice());full.name='ダム全景';scene.add(full)
  scene.finished=full;scene.casting=grp(scene)
  castingBlock(scene.casting);damSteps(scene)
 }
}
// 山の三現場。地形・側道・周辺植生は架空の見学環境で、寸法の根拠にしない。
// 道路に沿う二つの工事の位置関係を学ぶための模型。実在箇所の形状や設計寸法は用いない。
function rockRoad(g){
 const fence=grp(g,-2.27,0,0),cut=grp(g,0,0,-.09)
 fence.name='山道の落石防護柵';cut.name='法枠工と縦排水'
 cut.rotation.x=-Math.atan(1/.83)
 const coat=(m,tint)=>{const c=m.clone();c.color.setHex(tint);c.userData.fieldOwned=true;return c}
 const shade=coat(cc,0x9da29b),aged=coat(cc,0xc4c2b9),edge=coat(cc,0xe7e4dc)
 const bed=coat(dirt,0xb49c78),dark=mat(0x354147,.46,.32),glint=mat(0xabb7bb,.39,.67)
 const mineral=coat(rock,0x909559)
 const bolt=new T.CylinderGeometry(.018,.018,.027,6),ring=new T.TorusGeometry(.026,.005,6,12)
 const B=(...args)=>box(fence,...args)
 B(2.27,-.206,.21,37,.442,.903,dirt)
 for(const x of [-2,0,2]){
  B(x,.104,.352,.448,.318,.456,cc)
  B(x,.264,.352,.437,.022,.445,edge)
  for(const dx of [-1,1])B(x+.222*dx,.119,.352,.005,.075,.445,shade)
  B(x,1.01,.348,.023,1.68,.132,steel)
  for(const z of [.283,.413]){
   B(x,1.046,z,.132,1.64,.016,steel2)
   B(x,1.05,z+.011,.024,1.6,.008,dark)
  }
  B(x,1.86,.35,.147,.026,.166,glint)
  for(let j=0;j<3;j++){
   const y=.321+j*.705
   B(x,y,.435,.13,.09,.021,steel)
   B(x,y,.476,.131,.042,.017,dark)
   for(const sign of [-1,1]){
    const xx=x+sign*.045
    cyl(fence,xx,y,.483,.019,.012,glint,2)
    mesh(fence,bolt,steel2,xx,y,.496).rotation.x=pi/2
   }
  }
 }
 // 撚りを表す細線は接写用。金網とロープを別の層に置く。
 for(let j=0;j<3;j++){
  const y=.321+j*.705
  rod(fence,[-2.096,y,.457],[2.097,y,.457],.017,dark)
  for(let k=0;k<3;k++){
   const p=[]
   for(let n=0;n<=860;n++){
    const a=n*.856+k*2*pi/3
    p.push(V(-2.094+n*.00487,y+.014*cos(a),.457+.014*sin(a)))
   }
   const cable=new T.TubeGeometry(new T.CatmullRomCurve3(p),820,.0048,4,false)
   const o=mesh(fence,cable,k===0?steel:glint,0,0,0);o.name='ワイヤロープの表面'
  }
  for(const s of [-1,1]){
   cyl(fence,s*2.089,y,.457,.026,.045,steel,1)
   for(let i=1;i<8;i++)mesh(fence,ring,dark,s*i*.25,y,.452).rotation.y=pi/2
  }
 }
 // Separate the mesh to let visitors compare it with the rope in the same view.
 batch(fence)
 const net=grp(fence);net.name='金網';g.fenceNet=net
 for(let i=-18;i<=18;i++){
  for(const s of [-1,1]){
   const a=i*.16,b=a+s*1.41,t0=max(-2,min(2,a)),t1=max(-2,min(2,b))
   if(abs(t1-t0)<.02)continue
   const z=s===1?.431:.441
   rod(net,[t0,.321+(t0-a)*s,z],[t1,.321+(t1-a)*s,z],.0056,steel2)
  }
 }
 // 細い射影の目地と枠内の地表を分離。枠の後ろまで地山は連続している。
 const C=(...args)=>box(cut,...args),x0=.124,dx=.922,dy=1.056
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const x=x0+(i+.5)*dx,y=(j+.5)*dy
  C(x,y,-.029,dx-.044,dy-.053,.161,(i+j)%3?mineral:bed)
  C(x,y,.045,dx-.117,dy-.11,.021,shade)
  C(x,y,.06,dx-.162,dy-.175,.034,(i===0&&j===0)||i===2&&j===1?bed:mineral)
 }
 for(let i=0;i<=4;i++){
  const x=x0+i*dx
  C(x,2*dy,.095,.153,4*dy+.116,.191,cc)
  for(let j=0;j<=4;j++){
   const y=j*dy
   if(i<4){
    C(x+dx*.5,y,.087,dx-.14,.143,.192,(i+j)%3?cc:aged)
    C(x+dx*.5,y-.067,.144,dx-.14,.018,.05,shade)
   }
   C(x,y,.183,.182,.184,.042,aged)
   C(x,y,.208,.131,.13,.014,dark)
   cyl(cut,x,y,.224,.046,.027,steel2,2)
   mesh(cut,bolt,dark,x,y,.249).rotation.x=pi/2
  }
 }
 // 勾配に沿って開水路を組み、下端で道路側の集水部へ続ける。
 const tx=4.274
 for(let i=0;i<7;i++){
  const y=(i+.5)*.657
  C(tx,y,.022,.509,.655,.124,shade)
  C(tx,y,.084,.365,.655,.02,0x53605c)
  C(tx,y,.1,.344,.656,.012,0x496467)
  for(const s of [-1,1]){
   C(tx+s*.218,y,.166,.082,.655,.242,cc)
   C(tx+s*.217,y,.286,.082,.655,.015,edge)
  }
 }
 // Render a shallow film along the channel. No discharge or speed is inferred.
 const film=new T.PlaneGeometry(.342,4.603,10,126)
 const flow=mesh(cut,film,mat(0x60858a,.31,.29),tx,2.299,.121)
 flow.name='縦排水の水面';flow.castShadow=false
 const fp=film.attributes.position
 g.rill=t=>{
  for(let i=0;i<fp.count;i++){
   const x=fp.getX(i),y=fp.getY(i)
   const z=.005*sin(17*y+7*t+4*cos(17*x+2*t))+.003*sin(29*y+8*t+15*x)+.002*cos(55*x+7*y-4*t)
   fp.setZ(i,z)
  }
  fp.needsUpdate=true;film.computeVertexNormals()
 }
 g.rill(0)
 const basin=grp(g,tx,0,.404)
 box(basin,0,.022,0,.665,.048,.563,shade)
 box(basin,0,.048,0,.564,.018,.434,dark)
 for(const dx of [-.31,.31])box(basin,dx,.083,0,.073,.127,.542,cc)
 for(const z of [-.255,.255])box(basin,0,.083,z,.696,.129,.042,cc)
 for(let i=-10;i<=10;i++)box(basin,i*.026,.125,0,.012,.027,.478,steel)
 for(const z of [-.133,0,.133])box(basin,0,.122,z,.544,.014,.014,glint)
 for(let i=0;i<6;i++){
  const x=tx+.84+i
  box(g,x,.021,.47,.999,.099,.37,aged)
  box(g,x,.075,.47,.99,.008,.233,shade)
  for(const d of [-1,1])box(g,x,.092,.47+d*.148,.999,.069,.069,cc)
 }
 // Edge posts visible beyond the two examples.
 for(const x of [-7.95,-5.37,5.483,8.37]){
  cyl(g,x,.441,.702,.039,.851,white)
  cyl(g,x,.776,.702,.046,.122,dark)
  cyl(g,x,.875,.702,.068,.061,steel2,2)
  cyl(g,x,.875,.739,.055,.019,0xffb437,2)
 }
 batch(net);batch(cut);batch(basin)
}
function hillside(g,type){
 const road=type==='rocks',stream=type==='sabo'
 let seed=37261
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const B=(...a)=>box(g,...a)
 const bank=(x,z)=>{
  const ridge=cl((-z-1.1)*.36),h=.2*sin(1.7*x+.45*z)+.11*cos(3.7*x-.74*z)+.057*cos(8*x+3*z)
  if(stream){
   const channel=abs(x-1.02*sm((-z-2)/6)*sin(z*.53))
   return -.16+(min(6,max(0,channel-2.08)*(.92+.21*sin(z*1.6)))+max(0,-z-2)*.09+h*min(.92,channel*.28))*(1-sm((z-1.8)/2.05))
  }
  if(road){
   const smooth=sm((x+.65)/.66)*(1-sm((x-4.61)/.82))*(1-sm((-z-3.76)/1.43))
   return max(-.15,min(6.9,(-z-.09)*.83)+(h+.63*sin(x*.72))*ridge*(1-smooth))
  }
  const flank=sm((abs(x)-3.61)/1.26),toe=sm((-z-1.82)/2.63)
  const hill=-.13+max(0,1.76-z)*.484
  const wild=.41*sin(x*1.37)+h+.26*sin(.814*x+z*1.36)
  return mix(min(6.61,hill+flank*(.2+wild)+toe*(wild*.72+max(0,-z-2)*.18)),-.042,sm((z-.54)/.943))
 }
 const rubble=new T.IcosahedronGeometry(1,1),p=rubble.attributes.position
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.1*sin(7*x+2*y)+.12*cos(6*z+y)+.067*sin(x*8-z*6)
  p.setXYZ(i,x*k+.16*y,y*k,z*k)
 }
 rubble.computeVertexNormals()
 const rocks=[0x958779,0x726f63,0x54564d,0x968d7f,0xb6aea4].map(color=>new T.MeshStandardMaterial({color,map:rock.map,bumpMap:rock.bumpMap,roughness:.96,bumpScale:.049,userData:{fieldOwned:true}}))
 function stone(x,y,z,s,fy,fz){
  const b=mesh(g,rubble,rocks[Math.floor(r()*rocks.length)],x,y,z)
  b.scale.set(s,fy*s,fz*s);b.rotation.set(.14*r(),r()*pi,.12*r()-.06);return b
 }
 const front=road?.12:stream?5:1.664,geo=new T.PlaneGeometry(39,front+17,121,85)
 geo.rotateX(-pi/2);geo.translate(0,0,(front-17)/2)
 const a=geo.attributes.position,uv=geo.attributes.uv,shades=[]
 for(let j=0;j<a.count;j++){
  const x=a.getX(j),z=a.getZ(j),y=bank(x,z)
  a.setY(j,y);uv.setXY(j,x*.38,z*.36-y*.26)
  const l=.74+r()*.17+.08*cos(6*x+z),m=sm((y-.43)*.49+.2*cos(2.13*x))
  shades.push(l*(1-.49*m),l*(.91-.15*m),l*(.78-.43*m))
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(shades,3));geo.computeVertexNormals()
 const soil=rock.clone();soil.vertexColors=true;soil.userData.fieldOwned=true
 const terrain=mesh(g,geo,soil,0,0,0);terrain.name='谷の地表'
 // 日向と陰の細かい葉群を一つのジオメトリにまとめる。
 const verts=[],tints=[]
 function tuft(x,y,z,h,wide,n){
  for(let i=0;i<n;i++){
   const ang=r()*6.28,dx=cos(ang),dz=sin(ang),v=(.58+r()*.52)*h
   const u=x+dx*h*.14,w=z+dz*h*.14,b=v*wide,l=r()*.67+.25
   verts.push(u-dz*b,y,w+dx*b,u+dz*b,y,w-dx*b,u+dx*v*.59,y+v,w+dz*v*.59)
   tints.push(.032,.041,.011,.06,.072,.02,l*.31,l*.43,l*.103)
  }
 }
 for(let i=0;i<3600;i++){
  const x=r()*21-10.5,z=front-r()*10.6,y=bank(x,z)
  if(road&&x>-.21&&x<4.86&&z>-3.95)continue
  if(stream&&(abs(x)<2.12||z>3.55))continue
  if(!stream&&z>(road?-.28:-2.17)&&abs(x)<4.35)continue
  if(i%10===0){
   const scale=.08+.37*r()
   stone(x,y-.06,z,scale,.55+.63*r(),.74)
  }else tuft(x,y-.049,z,.15+r()*.25,.048,9)
 }
 // 斜面に沿う疎林。樹幹の足元を必ず地表に合わせる。
 const grove=new T.IcosahedronGeometry(1,1)
 // 遠景と同じ枝葉のジオメトリを近景用に複製し、森林の縁を立体化。
 const crowns=type==='forest'&&hills?hills.children.filter(o=>['広葉樹','針葉樹','低木'].includes(o.name)):[]
 const foliage=crowns.map(prototype=>{
  const m=prototype.material.clone();m.userData.fieldOwned=true;m.color.setRGB(1.12,1.14,1.08)
  const geo=prototype.geometry.clone()
  const color=geo.attributes.color
  for(let i=0;i<color.count;i++){
   const mult=1.041+.426*sin(i*.812)
   color.setXYZ(i,mult*color.getX(i),mult*color.getY(i),mult*color.getZ(i))
  }
  return (x,y,z,w,h)=>{
   const o=mesh(g,geo,m,x,y,z)
   o.rotation.y=x*1.773+z*4.874;o.scale.set(w,h,w)
   o.receiveShadow=true;o.castShadow=true
  }
 })
 function treetop(kind,x,y,z,w,h){
  if(foliage.length)return foliage[kind%foliage.length](x,y,z,w,h)
  const o=mesh(g,grove,0x617944,x,y+h*.73,z);o.scale.set(.33*w,.5*h,.31*w)
 }


 for(let i=0;i<95;i++){
  const x=r()*29-14.5,z=-3.6-r()*10.4,y=bank(x,z)
  if(road&&x>-.54&&x<5.53&&z>-5.32)continue
  if(stream&&abs(x)<4.65)continue
  const h=2.41+r()*3.02
  if(type==='forest'){
   rod(g,[x,y-.25,z],[x,y+h*.79,z],.032+h*.009,0x5a473a)
   treetop(i%3,x,y-.12,z,h*.913,h)
   continue
  }
  const bark=i%2?0x473c2d:0x584432
  rod(g,[x,y-.34,z],[x,y+h,z],.036+h*.011,bark)
  for(let j=0;j<11;j++){
   const ang=j*2.4+i,q=(.64-.033*j)*h*.38,off=q*r()
   const o=mesh(g,grove,[0x314923,0x4e672d,0x597538,0x6f8540][(i+j)%4],x+off*cos(ang),y+h*(.51+.051*j),z+off*sin(ang))
   o.scale.set(q,q*.75,q*.92);o.rotation.set(r(),r(),r())
  }
 }
 if(road){
  // A rocky outcrop on the uphill side, inside the cut and clear of the fence.
  stone(-3.395,bank(-3.395,-2.83)-.169,-2.83,.679,1.06,.82)
  stone(-3.847,bank(-3.847,-2.13)-.174,-2.13,.466,1.16,.84)
  B(0,-.19,2.65,38,.37,3.9,asph)
  B(0,-.12,.23,38,.254,1.03,dirt)
  for(let side of [1.13,3.72])B(0,-.002,side,38,.007,.067,white)
  for(let i=-7;i<=7;i++)B(2.6*i,.001,2.45,1.18,.006,.051,white)
  for(let i=-27;i<=27;i++)if(i<0||i>=14)tuft(i*.37,.01,.09,.18+r()*.14,.045,18)
  for(let i=0;i<200;i++){
   const x=r()*16-8,z=.5+r()*.22,s=.008+.026*r();if(x>3.88)continue
   stone(x,.012,z,s,.68,.79)
  }
 }else if(stream){
  B(0,-.192,1.99,5.4,.114,6.24,rock)
  for(let j=0;j<365;j++){
   const x=r()*5.7-2.85,z=1.48+r()*2.87
   if(abs(x)<1.58&&z<2.83)continue
   stone(x,Math.max(-.14,bank(x,z))-.024,z,.034+.16*r()**3,.56+r()*.25,.79)
  }
 }else{
  B(0,-.18,2.87,22,.313,3.5,dirt)
  // 現場の外縁を囲む岩場と調査対象の周辺植生。
  for(const side of [-1,1])for(let k=0;k<48;k++){
   const x=side*(4.27+r()*1.92),z=1.71-r()*6.69
   stone(x,bank(x,z)+.087,z,.186+.472*r(),.81,.88)
  }
  const tree=(x,z,height,i)=>{
   const y=bank(x,z)
   const trunk=rod(g,[x,y-.29,z],[x+.087,y+height,z],.042+.015*height,0x54422d)
   trunk.name='周辺の林・幹'
   for(let k=0;k<8;k++){
    const angle=k*2.397+i,dx=cos(angle),dz=sin(angle),h=y+height*(.265+.073*k),l=height*(.193-.01*k)
    rod(g,[x,h,z],[x+dx*l,h+.15*height,z+dz*l],.021,0x67513d)
    treetop((k+i)%2,x+dx*l,h-.11*height,z+dz*l,height*.561,height*.376)
   }
  }
  for(let i=0;i<78;i++){
   const x=(i%2?1:-1)*(.832+3.716*r()),z=-2.109-r()*1.751,h=.413+.769*r()
   treetop(3,x,bank(x,z)-.131,z,1.514*h,h)
  }
  tree(-1.791,-2.674,2.724,1)
  for(const side of [-1,1])for(let i=0;i<9;i++)tree(side*(3.99+.26*i),-2.51+r()*3.55,2.64+r()*2.21,i)
  for(let k=0;k<14;k++)tree(-5.44+k*.829,-3.117-r()*1.67,2.17+r()*3.41,k)

  for(let j=0;j<1280;j++)tuft(r()*16-8,-.031,1.85+r()*2.09,.06+r()*.14,.042,9)
 }
 const layer=new T.BufferGeometry()
 layer.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 layer.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 layer.computeVertexNormals()
 const stems=mesh(g,layer,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:1,userData:{fieldOwned:true}}),0,0,0)
 stems.castShadow=false
}

// 同じ架空の川を二つの教材に使用する。シートは重なる部分を見るための透視表現。
// 立体の色・寸法・被災形状は読み取りの目印。構造図や設計値には用いない。
function riverReach(g,id){
 const lost=id==='disaster'
 let seed=90124
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const B=(...a)=>box(g,...a)
 const skin=(mat,color)=>{
  const m=mat.clone();m.color.setHex(color);m.userData.fieldOwned=true;return m
 }
 const stones=[0x877967,0xb2a08d,0xb6b3a8,0x847f73,0x79766f,0x9c9589].map(c=>skin(rock,c))
 const faces=[0xd1d2ca,0xe0dfda,0xcac7bc,0xbcbeb5,0xc4c7be].map(c=>skin(cc,c))
 const bed=skin(dirt,0xaa8969), turf=skin(rock,0x899b52)
 const rubble=new T.IcosahedronGeometry(1,1),nodes=rubble.attributes.position
 for(let i=0;i<nodes.count;i++){
  let x=nodes.getX(i),y=nodes.getY(i),z=nodes.getZ(i),a=1+.14*sin(6.5*x-3*y)+.111*cos(z*5-y*2)
  nodes.setXYZ(i,x*a+y*.26,y*a,z*a)
 }
 rubble.computeVertexNormals()
 function gravel(x,y,z,s,ratio=.68){
  const o=mesh(g,rubble,stones[Math.floor(6*r())],x,y,z)
  o.scale.set(s,s*ratio,s*(.54+.63*r()));o.rotation.set(.4*r(),6*r(),.29*r())
 }
 g.river=B(0,-.29,1,52,.25,6.4,riverWater)
 g.river.name='川面';g.river.castShadow=false
 // The armoured face runs along X, with a local Y axis up the slope.
 const slope=grp(g);slope.rotation.x=-pi/4;slope.position.set(0,-.26,.83)
 const slab=(x,y,z,w,h,d,m)=>box(slope,x,y,z,w,h,d,m)
 const hole=(x,y)=>lost&&abs(x+.12*sin(7*y))<1.23+.37*sin(y*1.33)+.09*cos(y*13)
 const soil=new T.PlaneGeometry(38,3.2,194,35),p=soil.attributes.position,uv=soil.attributes.uv
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i)+1.6
  const depth=lost?sm((1.72-abs(x+.1*sin(y*3)))*1.52):0
  p.setXYZ(i,x,y,-.134-depth*(.09+.32*sin(.97*y)+.25*r()+.09*sin(6*x+y)))
  uv.setXY(i,.54*x,.49*y)
 }
 soil.computeVertexNormals()
 mesh(slope,soil,bed,0,0,0).name='護岸背面の地形'
 const coverPanel=()=>{const panel=grp(g);panel.position.copy(slope.position);panel.rotation.copy(slope.rotation);return panel}
 const infill=lost?null:coverPanel()
 // Shade at joints is carried by the continuous backing plane.
 for(let j=0;j<8;j++)for(let i=-23;i<=23;i++){
  const x=(i+(j%2?.25:-.25))*.8,y=.2+.4*j
  if(hole(x,y))continue
  if(!lost&&abs(x)<1.6&&j>0&&j<7){
   const m=faces[(i+24+j)%5]
   box(infill,x,y,-.055,.786,.389,.165,m)
   box(infill,x,y-.006,.032,.749,.351,.024,m)
   continue
  }
  const block=slab(x,y,-.055+(r()-.5)*.013,.786,.389,.165,faces[Math.floor(5*r())])
  block.rotation.z=.007*(r()-.5)
  if(lost&&abs(x)<1.94){block.rotation.x=.14*r();block.rotation.z=.068*(r()-.5)}
  if(abs(x)<12){
   const m=faces[(i+24+j)%5]
   const face=slab(x,y-.006,.032,.749,.351,.024,j===0?stones[(i+24+j)%6]:m)
   face.rotation.z=block.rotation.z;face.rotation.x=block.rotation.x
  }
 }
 B(0,1.04,-6.96,39,1.8,10.74,turf)
 B(0,1.945,-3.74,39,.093,2.6,asph)
 for(const z of [-2.54,-4.92])B(0,1.996,z,39,.011,.058,white)
 for(let i=-14;i<=14;i++){
  const x=1.25*i
  if(!lost||abs(x)>1.25)B(x,2.012,-1.45,1.241,.168,.39,cc)
  const z=-5.14
  rod(g,[x,1.9,z],[x,2.53,z],.037,steel)
  B(x,2.391,z+.043,1.252,.185,.038,steel2)
  for(let j of [-1,1])B(x,2.39+.072*j,z+.071,1.252,.02,.027,steel2)
  B(x,2.49,z+.066,.041,.064,.032,0xe4a645)
  grasses(g,x,1.938,-1.981,1.25,.648,96,.19+r()*.16)
 }
 grasses(g,0,1.94,-6.27,33,2.1,1350,.68)
 // Small buildings across the road serve as fixed landmarks shared by both views.
 for(const [x,z,shade] of [[-6.4,-9,0xdad2b9],[2.15,-8.2,0xe2d6b9],[7.43,-8.7,0xcfc2af]]){
  B(x,2.84,z,3.7,1.8,2.98,shade)
  B(x,2.09,z,3.81,.23,3.08,cc)
  for(let side of [-1,1]){
   const roof=B(x,3.97,z+side*.89,4.18,.106,1.922,0x363e42)
   roof.rotation.x=side*.38
   for(let i=-14;i<=14;i++)B(x+.143*i,4.029,z+side*.89,.019,.027,1.926,0x5d6669).rotation.x=side*.38
  }
  rod(g,[x-2.08,4.39,z],[x+2.08,4.39,z],.069,steel)
  for(const dx of [-1.17,0,1.17]){
   B(x+dx,2.92,z+1.51,.884,.92,.067,steel)
   B(x+dx,2.92,z+1.55,.817,.843,.024,glass)
   B(x+dx,2.92,z+1.57,.028,.89,.019,steel2)
   B(x+dx,3.421,z+1.61,.98,.055,.24,0x44484b)
  }
 }
 for(let k=-3;k<=3;k++){
  const x=4.05*k-.96
  for(let j=0;j<6;j++)gravel(x+j*.146,1.987,-1.77,.09,.45)
  grasses(g,x,1.88,-1.719,.81,.23,27,.46)
 }
 for(let i=0;i<560;i++){
  const x=(r()-.5)*24,z=.67+r()**2*1.44
  const d=.23+.17*cos(.99*x)-.41*(z-.7)
  gravel(x,-.27+min(.09,d),z,.056+.16*r()**2)
 }
 for(let i=0;i<270;i++){
  const x=(r()-.5)*17,z=3.94-r()*.94
  if(abs(x)<2.35&&z<3.72)continue
  gravel(x,-.195,z,.085+.29*r()**2)
 }
 if(lost){
  const startDamage=g.children.length
  for(let i=0;i<190;i++){
   const x=(r()-.5)*2.96,z=.3+r()**1.55*1.42
   gravel(x,max(-.165,.39-.51*z)+.03*r(),z,.039+.19*r()**2)
  }
  for(let i=0;i<7;i++){
   const o=B(-1.13+i*.37,.074+.22*r(),.52+.59*r(),.67,.185,.387,faces[i%5])
   o.rotation.set(.26+r()*.87,r()*2,.86*r()-.41)
  }
  const fallen=g.children.slice(startDamage),damage=grp(g)
  damage.name='被災時の崩れた石材';damage.add(...fallen)
  // 工法③の位置関係を読むための架空の模型。断面・個数・高さ・設置点は設計値ではない。
  const temporary=grp(g),screen=grp(g),equipment=grp(g),row=grp(temporary)
  temporary.name='応急仮工事の例';screen.name='被災前の護岸';equipment.name='点検・監視の例'
  row.name='手前の大型土のう'
  for(let j=0;j<8;j++)for(let i=-4;i<=4;i++){
   const x=(i+(j%2?.25:-.25))*.8,y=.2+.4*j
   if(!hole(x,y))continue
   const m=faces[(i+9+j)%5]
   box(screen,x,y,-.049,.786,.389,.17,m)
   box(screen,x,y-.006,.033,.749,.351,.024,m)
  }
  screen.position.copy(slope.position);screen.rotation.copy(slope.rotation)
  const cap=grp(g);cap.name='被災前の天端'
  for(let j=-1;j<=1;j++)box(cap,1.25*j,2.012,-1.45,1.241,.168,.39,cc)
  // PDF23頁の断面図を読むため、袋の背面に沿って折り返す面と裏込めを分ける。
  // 一部を取り外せる。背面は左側に材、右側に土の表面を示す。
  const back=grp(temporary),liner=grp(temporary),inner=grp(row)
  back.name='裏込土';liner.name='吸出し防止材';inner.name='吸出し防止材の取り外し部分'
  const filling=skin(dirt,0xad8967),lining=skin(cc,0x758689)
  const stepY=.438,stepZ=.209,firstZ=.903,baseY=-.208
  for(let j=0;j<5;j++){
   const z=firstZ-j*stepZ-.225,y=baseY+stepY*j
   box(back,0,y+stepY/2,(z-1.68)/2,2.886,stepY,z+1.68,filling)
   for(const [part,l,r] of [[liner,-1.45,.151],[inner,.151,.69],[liner,.69,1.45]]){
    box(part,(l+r)/2,y+stepY/2,z+.01,r-l,stepY+.012,.017,lining)
    const depth=j===4?1.127:stepZ
    box(part,(l+r)/2,y+stepY,z+.009-depth*.5,r-l,.014,depth+.008,lining)
    for(let t=l+.05;t<r;t+=.111)box(part,t,y+stepY*.5,z+.019,.007,stepY,.006,0x586569)
   }
  }
  for(let i=0;i<7;i++){
   const x=(i-3)*.463
   for(const z of [1.422,1.875]){
    const o=mesh(temporary,rubble,stones[(i*3+Math.round(z*6))%6],x,-.117+.015*cos(8*x+z),z+.027*sin(i*4))
    o.scale.set(.264,.131,.275);o.rotation.y=i*1.86+z
   }
   const stone=mesh(temporary,rubble,stones[i%6],x,2.048,-1.275+.036*sin(i*3))
   stone.scale.set(.245,.113,.17)
  }
  const cloth=skin(cc,0x626c6a),seam=skin(cc,0xa39a7f)
  const sack=new T.SphereGeometry(1,36,20),pts=sack.attributes.position
  for(let i=0;i<pts.count;i++){
   const y=pts.getY(i),x=pts.getX(i),z=pts.getZ(i),a=Math.atan2(z,x)
   const crinkle=.014*sin(a*13+y*2.6)+.021*sin(7*a-3*y)+.016*cos(y*21+a*3)
   const radius=Math.pow(max(0,1-y*y),.145)*(1+crinkle-.049*y)
   pts.setXYZ(i,cos(a)*radius,Math.sign(y)*Math.pow(abs(y),.51),sin(a)*radius)
  }
  sack.computeVertexNormals()
  for(let j=0;j<5;j++)for(let i=0;i<7;i++){
   const x=(i-3)*.449+.01*sin(i*11+j*2),y=baseY+(j+.5)*stepY,z=firstZ-j*stepZ
   const bag=grp(i===3||i===4?row:temporary,x,y,z)
   bag.name='大型土のう';bag.rotation.y=.162*sin(i*8+j);bag.scale.set(.627,.618,.586)
   mesh(bag,sack,cloth,0,0,0).scale.set(.38,.361,.432)
   cyl(bag,0,.365,.076,.114,.083,cloth)
   cyl(bag,0,.367,.076,.119,.026,0xd6ab58)
   for(const s of [-1,1]){
    const strap=new T.CatmullRomCurve3([V(s*.247,-.226,.318),V(s*.263,.052,.327),V(s*.211,.31,.265),V(s*.038,.385,.16)])
    mesh(bag,new T.TubeGeometry(strap,13,.016,5,false),seam,0,0,0)
   }
  }
  // 支柱・ブラケット・ひさし・光学部を分け、レンズを川へ向ける。
  const pole=grp(equipment,-2.19,1.94,-1.814)
  box(pole,0,.049,0,.31,.11,.32,cc)
  cyl(pole,0,.87,0,.042,1.648,steel)
  cyl(pole,0,1.64,0,.069,.167,steel2)
  rod(pole,[0,1.586,0],[.11,1.67,.195],.033,steel)
  const head=grp(pole,.12,1.741,.219);head.name='監視カメラ'
  head.rotation.order='YXZ';head.rotation.y=.798;head.rotation.x=.738
  box(head,0,0,0,.182,.15,.376,white)
  box(head,0,.084,.035,.205,.021,.463,steel2)
  box(head,0,0,.191,.154,.126,.015,0x272a2e)
  cyl(head,0,0,.219,.057,.067,0x282c30,2)
  cyl(head,0,0,.255,.043,.009,glass,2)
  box(pole,0,.616,.081,.263,.348,.174,steel2)
  for(const s of [-1,1])cyl(pole,0,.616+s*.115,0,.054,.028,steel)
  g.bankVariants=[screen,cap,temporary,equipment,damage]
  g.changeBank=(mode,cut=false)=>{
   screen.visible=cap.visible=mode==='before'
   temporary.visible=mode==='treated'||mode==='monitor'
   equipment.visible=mode==='monitor'
   damage.visible=mode==='loss'
   row.visible=!cut
   g.bankMode=mode;g.bankCut=cut
  }
  g.changeBank('loss')

  focus=[.07,.8,-.68]
 }else{
  const sheets=coverPanel(),cloth=coverPanel()
  const slab=(...args)=>box(sheets,...args)
  // Graphic cutaway. Raised contrasting edges make the two overlaps legible.
  const liner=skin(asph,0x435967),highlight=skin(cc,0xe1ac53)
  slab(0,1.6,-.067,3.62,2.417,.105,liner)
  for(const [x,w,z] of [[-.84,1.82,.002],[.922,1.899,.025]]){
   slab(x,1.6,z,w,2.402,.023,liner)
   for(let k=0;k<=9;k++)slab(x-w*.47+k*w*.104,1.6,z+.012,.005,2.393,.004,0x546376)
  }
  for(const [x,w] of [[.018,.175],[1.623,.225]]){
   slab(x,1.6,.048,w,2.406,.013,highlight)
   for(const sign of [-1,1])slab(x+sign*w/2,1.6,.058,.012,2.406,.011,0xffe29b)
  }
  slab(1.794,1.6,.077,.113,2.421,.147,cc)
  for(let i=0;i<8;i++)slab(1.794,.555+.3*i,.158,.035,.035,.017,steel)
  // The cutout uses four independent meshes so the same view can be peeled back.
  sheets.name='遮水シートA・止水材の重ね幅'
  infill.name='護岸ブロックの表面'
  cloth.name='補強布付き繊維性フェルトの説明用断面'
  const felt=skin(cc,0xc7c8bf),fold=new T.PlaneGeometry(3.42,2.37,94,60)
  const pos=fold.attributes.position
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i)
   const curl=Math.max(0,x+.87*y-.93)
   pos.setXYZ(i,x-.57*curl*curl,y+1.6-.49*curl*curl,.078+curl*.31+.004*sin(x*31+y*6)+.002*r())
  }
  fold.computeVertexNormals();felt.side=T.DoubleSide
  mesh(cloth,fold,felt,0,0,0)
  for(let k=0;k<3;k++)box(cloth,-.34,.449+k*.017,.087,2.63,.006,.006,0x8b9798)
  box(slope,2.197,1.6,.037,.039,3.2,.021,0x4a4843)
  // Irregular, partly submerged stones along the foot of the revetment.
  for(let j=0;j<2;j++)for(let k=-18;k<=18;k++){
   const b=mesh(g,new T.DodecahedronGeometry(.206+r()*.055,0),stones[Math.floor(6*r())],.432*k+.16*j+.09*r(),-.077+.062*r()-.071*j,.998+.29*j+.077*r())
   b.rotation.set(.67*r(),r()*4,r()*.75);b.scale.set(1.13,.694+.31*r(),.838+r()*.26)
  }
  g.revetVariants=[infill,sheets,cloth]
  g.changeRevet=mode=>{
   g.revetMode=mode;infill.visible=mode==='closed';sheets.visible=mode==='sheet'||mode==='cover';cloth.visible=mode==='cover'
  }
  g.changeRevet('sheet')
  focus=[.018,.91,-.26]
 }
}

// 水道・下水道の二現場。見学用に施設の距離を縮めた架空の景観。
// 後方は施設の見分け方を扱う別の模型。管路の実際の接続や処理順序を示さない。
function utilitySite(g,id){
 const clean=id==='water'
 let seed=6391
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const B=(...a)=>box(g,...a),C=(...a)=>cyl(g,...a),L=(...a)=>rod(g,...a)
 function skin(base,color,metal=.01,rough=.82){
  const m=base.clone();m.color.setHex(color);m.userData.fieldOwned=true
  m.metalness=metal;m.roughness=rough;m.envMap=env;m.envMapIntensity=.55;return m
 }
 const dark=skin(cc,0x868585),patina=skin(cc,0xa1a599),earth=skin(dirt,0xa58a78),grass=skin(rock,0x879145)
 const blue=skin(cc,0x508194,.37,.43),rim=skin(cc,0x7697a6,.39,.32)
 const runoff=skin(water,clean?0x5fafa9:0x627b73,.26,.19),lining=skin(cc,0x81827d)
 const pipePaint=mat(0x375767,.52,.37),iron=mat(0x414849,.49,.66)
 function rail(x,y,z,w){
  const n=Math.ceil(w/.39)
  for(let j=0;j<=n;j++)C(x-w*.5+w*j/n,y+.163,z,.012,.34,steel)
  for(const h of [.149,.34])L([x-w*.5,y+h,z],[x+w*.5,y+h,z],.012,steel2)
 }
 function unit(x,y,z,w,d,h){
  B(x,y+.5*h,z,w,h,d,cc)
  B(x,y+.122,z,w+.037,.244,d+.04,patina)
  B(x,y+h,z,w+.176,.14,d+.184,steel)
  B(x,y+h+.09,z,w+.126,.049,d+.121,dark)
  const front=z+d*.5,steps=Math.floor(w/.7)
  for(let j=0;j<steps;j++){
   const sx=x-w*.5+w*(j+.5)/steps
   B(sx,y+h*.606,front+.012,.508,h*.357,.035,steel)
   B(sx,y+h*.606,front+.036,.457,h*.315,.022,glass)
   B(sx,y+h*.606,front+.054,.017,h*.334,.017,steel2)
   B(sx,y+h*.814,front+.071,.586,.045,.156,patina)
  }
  for(let j=0;j<2;j++){
   const sx=x+w*.21-j*.691
   B(sx,y+h+.307,z,.57,.389,.55,white)
   C(sx,y+h+.511,z,.182,.02,iron)
   for(let k=-3;k<=3;k++)B(sx+k*.067,y+h+.317,z+.282,.028,.238,.017,steel)
  }
  for(const sign of [-1,1])L([x+sign*w*.456,y,front+.05],[x+sign*w*.456,y+h,front+.05],.034,steel)
 }
 // 視線の奥にもう一つの施設を置く。中央を狙って近づけるよう原点を共通化。
 const ax=clean?4.26:1.57,ay=clean?1.18:1.71,az=clean?-9.63:-6.47
 const group=grp(g,ax,ay,az)
 group.name=clean?'浄水施設の外観例':'下水処理施設の外観例'
 const P=(...a)=>box(group,...a)
 const platform=clean?3.04:0
 B(ax+platform,ay-.755,az-1.39,clean?10.48:23,1.5,7.41,cc)
 if(clean)B(ax+platform,ay-1.66,az-1.39,10.47,.461,7.4,rock)
 unit(ax+.62,ay,az-3.31,5.19,2.31,1.45)
 unit(ax+(clean?4.51:5.382),ay,az-.83,2.59,3.35,1.77)
 rail(ax+(clean?1:0),ay,az+2.266,clean?6.14:9.85)
 for(let i=0;i<8;i++){
  const x=ax+(clean?-2.057:-4.875)+i*(clean?.86:1.418)
  B(x,ay-.367,az+2.32,.014,.708,.019,dark)
 }
 const mx=ax+(clean?2.54:4.346)
 for(let k=0;k<2;k++){
  const x=mx+.279*k
  C(x,ay+.206,az,.077,3.09,blue,2)
  for(const sign of [-1,1]){
   C(x,ay+.21,az+sign, .099,.107,steel,2)
   B(x,ay+.075,az+sign*1.159,.21,.154,.151,dark)
  }
  C(x,ay+.35,az-.518,.034,.26,iron)
  const wheel=mesh(g,new T.TorusGeometry(.108,.012,5,18),0x8a3927,x,ay+.48,az-.518)
  wheel.rotation.x=pi/2
  for(const a of [0,pi/2])L([x+.1*cos(a),ay+.48,az-.518+.1*sin(a)],[x-.1*cos(a),ay+.48,az-.518-.1*sin(a)],.009,0x8a3927)
 }
 if(clean){
  for(let i=-1;i<=1;i++){
   const x=i*1.35
   P(x,.31,.089,1.36,.623,3.62,cc)
   P(x,.63,.084,1.215,.054,3.49,runoff)
   for(let j of [-1,1]){
    P(x+j*.633,.676,.085,.091,.167,3.56,cc)
    P(x,.673,.085+j*1.763,1.349,.16,.09,cc)
   }
   for(let j=0;j<4;j++){
    const z=-1.26+.732*j
    P(x,.659,z,1.23,.039,.055,patina)
    for(let k=0;k<12;k++)P(x-.55+.098*k,.659+r()*.005,z+.12+r()*.47,.018+r()*.037,.008,.014,0x99c9bf)
   }
  }
  P(0,.813,.12,4.113,.085,.353,steel)
  rail(ax,ay+.86,az+.28,4.08);rail(ax,ay+.86,az-.04,4.08)
 }else{
  const geo=new T.TorusGeometry(1.283,.038,7,80)
  for(let x of [-.4,2.372,-3.172]){
   cyl(group,x,.211,0,1.354,.452,cc)
   cyl(group,x,.436,0,1.261,.028,runoff)
   mesh(group,geo,cc,x,.467,0).rotation.x=pi/2
   cyl(group,x,.526,0,.18,.246,steel)
   P(x,.666,0,2.77,.077,.228,steel)
   rail(ax+x,ay+.708,az+.107,2.742)
   for(let j=0;j<38;j++){
    const a=r()*pi*2,s=.37+.76*r()
    P(x+cos(a)*s,.452,sin(a)*s,.012+r()*.041,.002,.012,0x92a69b).rotation.y=-a
   }
  }
 }
 if(clean){
  g.river.name='水管橋直下の河川';g.river.castShadow=false
  // 川の両側の地表を奥まで連続させ、管の左右の端部は陸地に納める。
  for(const side of [-1,1]){
   const path=extrude(g,[[0,-.419],[.291,-.169],[.935,.13],[1.965,.888],[2.336,1.028],[6.938,1.212],[10.47,1.546],[10.47,-.544]],18.957,grass)
   path.position.set(side*2.243,0,-5.497);path.scale.x=side
   for(let j=0;j<17;j++){
    const z=3.275-j
    if((side===1&&z<-6.9)||abs(z)<1.552)continue
    grasses(g,side*3.84,.414,z,.647,.98,41,.52)
    grasses(g,side*5.04,1.032,z,.715,.98,79,.253)
   }
   for(let j=0;j<4;j++){
    const x=side*(4.504+j*.288),z=side===1?-2.246:2.266
    B(x,1.11,z,.294,.342,.317,patina)
    grasses(g,x,1.286,z,.277,.319,17,.194)
   }
  }
  // 独立した水管橋。水際へ両岸をつなげる。
  const py=1.38
  for(const sign of [-1,1]){
   const x=2.04*sign
   B(x,-.147,0,.909,.421,1.366,dark)
   B(x,.435,0,.47,.871,.82,cc);B(x,.878,0,.754,.149,1.098,cc)
   B(x,.97,0,.594,.046,.745,iron)
   B(x,1.022,0,.487,.073,.61,steel)
   for(const a of [-1,1])for(const b of [-1,1])C(x+.253*a,1.011,.31*b,.023,.071,steel2)
   B(sign*4.17,.336,0,.796,1.356,1.673,cc)
   B(sign*4.17,1.023,0,.875,.091,1.747,cc)
   B(sign*6.62,.431,0,4.37,1.782,2.96,grass)
   for(let i=0;i<7;i++){
    const x=sign*(4.82+i*.598)
    B(x,.604,1.571,.594,1.349,.215,patina)
    B(x,1.293,1.569,.595,.055,.257,cc)
   }
   grasses(g,sign*6.13,1.32,.97,3.06,.924,290,.29)
   B(sign*7.33,1.384,0,1.092,1.513,1.592,cc)
   B(sign*7.33,2.145,0,1.28,.095,1.736,patina)
   for(const z of [-.35,.35])C(x,py,z,.032,.442,steel)
   for(const i of [-1,1])C(x+i*.17,py,0,.356,.052,steel,1)
   const safety=grp(g,x,py,0)
   for(let k=0;k<8;k++){
    const a=pi*k*.25
    const slat=box(safety,0,sin(a)*.366,cos(a)*.366,.318,.019,.023,steel2)
    slat.rotation.x=-a
   }
  }
  C(0,py,0,.324,14.43,blue,1)
  for(const x of [-3.39,-1.119,1.119,3.39]){
   C(x,py,0,.338,.247,pipePaint,1)
   C(x,py,0,.346,.218,rim,1)
   for(let j of [-1,1])C(x+j*.083,py,0,.384,.043,steel,1)
   for(let k=0;k<18;k++){
    const a=pi*k/9,y=py+.36*cos(a),z=.36*sin(a)
    C(x,y,z,.011,.259,steel2,1)
    for(let j of [-1,1])C(x+j*.108,y,z,.018,.024,iron,1)
   }
  }
  for(let i=-6;i<=6;i++)C(i*.451,py,0,.326,.008,pipePaint,1)
  focus=[.16,py,.306]
  return
 }
 // 地中の管と地表を同時に見せる縦断の切り欠き。掘削や立入りの状況ではない。
 const street=1.64
 B(0,.08,-6.4,32,2.91,12,earth)
 for(const sign of [-1,1]){
  B(sign*8.303,1.17,-.178,15.42,.425,.44,earth)
  B(sign*8.303,.632,-.297,15.42,.721,.202,earth)
 }
 B(0,.926,-.27,1.191,1.357,.33,dark)
 B(0,1.565,-2.67,32,.15,5.37,asph)
 B(0,-.243,1.91,30,.542,4.61,rock)
 B(0,.063,.011,27,.174,1.143,sand)
 for(let i=-8;i<=8;i++){
  const x=i*1.764
  B(x,street+.005,-2.2,.973,.009,.076,white)
  B(x,street+.013,-3.97,1.753,.169,.196,cc)
  B(x,street+.036,-4.233,1.75,.145,.327,dark)
  B(x,1.463,-.031,1.759,.062,.106,rock)
  B(x,1.377,-.007,1.759,.112,.083,patina)
 }
 B(0,1.65,-.699,32,.015,.061,white)
 B(0,1.65,-3.564,32,.015,.061,white)
 B(0,1.657,-4.591,32,.133,.57,grass);grasses(g,0,1.722,-4.567,20,.42,540,.191)
 unit(-6.14,1.68,-7.07,3.74,2.91,2.45)
 const py=.527,riverY=.323
 // The pipe's open half lies behind the section plane. Solid arcs close the sawn edges.
 function conduit(x,w){
  const shape=new T.Shape()
  shape.absarc(0,0,.421,-pi/2,pi/2,false)
  shape.absarc(0,0,.353,pi/2,-pi/2,true);shape.closePath()
  const geo=new T.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false,curveSegments:36})
  geo.translate(0,0,-w/2);geo.rotateY(pi/2)
  mesh(g,geo,cc,x,py,.216)
  // Pipe water is a circular segment, up to the visible cut plane.
  const liquid=new T.Shape()
  liquid.moveTo(0,-.175)
  liquid.absarc(0,0,.352,Math.asin(-.175/.352),-pi/2,true);liquid.closePath()
  const body=new T.ExtrudeGeometry(liquid,{depth:w+.013,bevelEnabled:false,curveSegments:26})
  body.translate(0,0,-w*.5);body.rotateY(pi/2)
  mesh(g,body,runoff,x,py,.216)
  for(let i=0;i<17;i++)B(x+(r()-.5)*w,riverY+.031,.175,.027+r()*.084,.003,.013,0x81938c)
 }
 for(let sign of [-1,1]){
  for(let j=0;j<5;j++){
   const x=.584+1.615*(j+.5)
   conduit(sign*x,1.603)
   B(sign*x,.135,.032,1.606,.05,.535,sand)
  }
 }
 for(let side of [-1,1]){
  B(side*.58,1.059,.034,.132,.214,.381,cc)
  B(side*.58,.216,.034,.132,.104,.381,cc)
  B(side*.58,.65,-.117,.132,.824,.113,patina)
  B(side*.426,1.218,.042,.478,.139,.371,cc)
  B(side*.303,1.442,.084,.143,.394,.297,cc)
 }
 B(0,.182,.05,1.192,.221,.436,cc)
 B(0,riverY,.097,1.172,.061,.253,runoff)
 for(let j=0;j<5;j++){
  const y=.438+.173*j
  L([-.186,y,.043],[.186,y,.043],.016,orange)
  for(let sign of [-1,1])L([.18*sign,y,.043],[.18*sign,y,-.092],.017,orange)
 }
 C(0,1.638,-.115,.421,.078,iron)
 C(0,1.685,-.115,.363,.035,steel)
 for(let k=-4;k<=4;k++)B(k*.073,1.705,-.115,.022,.016,.61-.079*abs(k),iron)
 // 敷砂の手前に薄い断面と粒径の違う地層を見せる。
 B(0,.054,.36,22,.123,.058,earth)
 for(let j=0;j<140;j++){
  const x=(r()-.5)*19,h=.027+.06*r()
  B(x,.067,.393,.03+r()*.16,h,.013,r()>.4?earth:dark)
 }
 for(let i=0;i<720;i++){
  const x=(r()-.5)*19,z=.638+r()*3.277
  const size=.005+r()**3*.061
  ball(g,x,.024,z,size,size*.67,size*.76,i%3?0x8e877d:0xafa89b)
 }
 focus=[1.36,.536,.168]
}

// 架空のため池。寸法、勾配、水位や取水経路は設計例ではない。
function farmPond(g){
 const B=(...a)=>box(g,...a)
 let seed=5011
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const turf=dirt.clone();turf.color.setHex(0x91a758);turf.userData.fieldOwned=true
 const bank=rock.clone();bank.color.setHex(0x91875c);bank.userData.fieldOwned=true
 const pool=water.clone();pool.color.setHex(0x44857c);pool.userData.fieldOwned=true
 const chute=-1.52,toe=1.64,lip=-.98,top=1.43
 // 堤体、天端の管理通路と上下流の法面を洪水吐の両側に接続。
 B(0,-.31,-4,42,.57,18,turf)
 B(0,.585,-7.635,20,1.13,11.83,pool).name='貯水面'
 for(const [x0,x1] of [[-12,chute-.44],[chute+.44,12]]){
  const w=x1-x0,x=(x1+x0)/2
  const emb=extrude(g,[[-4,-.08],[-1.66,top],[lip,top],[toe,.02],[toe,-.08]],w,turf)
  emb.rotation.y=-pi/2;emb.position.set(x1,0,0)
  B(x,top+.013,-1.31,w,.024,.55,dirt)
  const walking=.29
  B(x,top+.025,-1.31,w,.008,walking,bank)
  const lo=max(x0,-5.4),hi=min(x1,5.4)
  const patch=grp(g);patch.position.set((lo+hi)/2,top+.008,lip);patch.rotation.x=Math.atan2(top-.02,toe-lip)
  grasses(patch,0,0,1.49,hi-lo,2.97,Math.floor(417*(hi-lo)),.061)
  for(let i=0;i<16;i++){
   const s=x0+(i+.5)*w/16
   if(abs(s-chute)<1.34||abs(s)>5.9)continue
   cyl(g,s,top+.113,-1.605,.018,.227,0xd5d4c7)
   cyl(g,s,top+.199,-1.605,.019,.032,0xc17e2b)
  }
 }
 // 洪水吐を横切る見学用通路。作図上の位置を示すだけの模型。
 B(chute,1.661,-1.31,.97,.07,.53,cc)
 for(const z of [-1.54,-1.08]){
  for(const k of [-1,0,1])cyl(g,chute+k*.448,1.764,z,.012,.165,steel)
  rod(g,[chute-.467,1.841,z],[chute+.467,1.841,z],.011,steel)
  rod(g,[chute-.467,1.756,z],[chute+.467,1.756,z],.009,steel)
 }
 for(const sign of [-1,1]){
  const ramp=B(chute+sign*.86,1.55,-1.31,.791,.065,.52,cc)
  ramp.rotation.z=sign*-.268
 }
 const shrub=new T.IcosahedronGeometry(1,1)
 for(const side of [-1,1]){
  const land=new T.PlaneGeometry(15,23,55,46);land.rotateX(-pi/2)
  const a=land.attributes.position,uv=land.attributes.uv
  for(let i=0;i<a.count;i++){
   const u=a.getX(i)+7.5,z=a.getZ(i)-7,x=side*(3.55+u+sin(z*.91)*.55)
   const y=-.42+sm((-z-1.4)*.43)*1.52+u*(.52+.15*sin(z+.6*u))+.16*sin(4*u+z)+.12*cos(z*2.7)+sm((abs(x)-3.82)*.9)*1.28
   a.setXYZ(i,x,y,z);uv.setXY(i,x*.6,z*.6)
   if(z<-2.8&&y>1.22&&y<4.2&&rnd()<.4){
    const h=.32+rnd()*.93
    for(let j=0;j<8;j++){
     const q=.13*h+.12*rnd()
     const tree=mesh(g,shrub,[0x2f4020,0x495e26,0x637935,0x50632a][j%4],x+q*cos(j*2.42),y+.084*j*h,z+q*sin(j*2.42))
     tree.rotation.y=rnd()*pi;tree.scale.set(q,q*1.44,q)
    }
   }
  }
  land.computeVertexNormals();mesh(g,land,turf,0,0,0)
 }
 B(0,.33,-15,26,1.82,4,turf)
 for(let i=0;i<60;i++){
  const x=rnd()*17-8.5,z=-13.49-rnd()*.83,h=.16+rnd()*.67
  const tree=mesh(g,new T.IcosahedronGeometry(1,1),[0x43592d,0x293e26,0x556632][i%3],x,1.13+h*.45,z)
  tree.scale.set(.38,h,.43)
 }
 // 開水路の内空と流入側。模式例として枝を流入口の手前に配置。
 const Bx=(x,...a)=>B(chute+x,...a)
 Bx(0,1.166,-1.63,.89,.164,1.36,cc)
 const len=Math.hypot(2.62,1.3),ang=Math.atan2(1.3,2.62)
 Bx(0,.551,.34,.91,.255,len+.15,cc).rotation.x=ang
 Bx(0,-.063,2.84,.91,.18,2.52,cc)
 for(const s of [-1,1]){
  Bx(.397*s,1.323,-1.655,.116,.63,1.452,cc)
  Bx(.397*s,.67,.355,.116,.576,len+.2,cc).rotation.x=ang
  Bx(.397*s,.061,2.827,.116,.444,2.525,cc)
  Bx(.48*s,1.254,-2.55,.116,.675,.476,cc).rotation.y=-s*.39
 }
 rod(g,[-1.81,1.175,-2.94],[-1.287,1.175,-2.55],.032,0x6b4324)
 rod(g,[-1.65,1.172,-2.82],[-1.37,1.172,-2.88],.018,0x7c5134)
 // 樋管。下流側の管口を正面から見せる模式表現。
 const x=.843
 B(x,.238,1.428,.98,.625,.26,cc)
 B(x,.54,1.407,1.04,.079,.39,cc)
 cyl(g,x,.227,1.64,.191,.215,cc,2)
 cyl(g,x,.227,1.75,.152,.012,0x1c2828,2)
 const ring=mesh(g,new T.TorusGeometry(.17,.02,9,48),cc,x,.227,1.753)
 ring.name='樋管の管口'
 B(x,.008,2.83,.78,.074,2.5,cc)
 B(x,.044,2.868,.57,.019,2.42,pool)
 for(const s of [-1,1]){
  B(x+s*.342,.098,2.826,.099,.232,2.477,cc)
  B(x+s*.393,.16,1.86,.105,.406,.77,cc).rotation.y=-s*.15
 }
 for(const [middle,w] of [[-3.7,3.3],[-.33,1.46],[3.26,4]])grasses(g,middle,-.028,2.752,w,2.255,920,.108)
 focus=[.43,.839,.137]
}
// 施工時の拡大模型。完成後の堤面と同時に表示しない。
// 一つの打込み区画を拡大して見るための独立模型。施工の方法・寸法は指定しない。
function damSteps(g){
 const stone=grp(g),skip=grp(g),lift=grp(g),compactor=grp(g),top=grp(g)
 // 矢印は水路の方向を示す注記。ゲート操作や流量は表さない。
 const arrows=grp(g);arrows.name='導流部の読み方・方向のみ'
 const track=mat(0x147698,.17,.41),tip=mat(0xfeffcf,.07,.56)
 arrows.rotation.x=.825;arrows.position.set(0,.728,-.11)
 for(let j=-1;j<=1;j++){
  const lane=grp(arrows,j*.703,.212,0)
  box(lane,0,0,0,.419,.013,2.256,track)
  for(let i=-1;i<=1;i++)for(const d of [-1,1])rod(lane,[.131*d,.023,i*.641-.114],[0,.023,i*.641+.108],.031,tip)
 }
 batch(arrows);g.damArrows=arrows;arrows.visible=false
 const shield=grp(g);shield.name='手前の鋼製型枠'
 for(let k=0;k<4;k++){
  const x=-1.73+k*.69
  box(shield,x,1.163,1.246,.684,1.24,.079,mat(0x617a82,.37,.63))
  box(shield,x,1.162,1.303,.044,1.236,.045,steel2)
  for(const y of [.749,1.38]){
   box(shield,x,y,1.355,.69,.09,.068,steel)
   cyl(shield,x+.212,y,1.402,.032,.045,steel2,2)
  }
 }
 batch(shield);g.damShield=shield;shield.visible=false
 const metal=mat(0x445c63,.49,.49),rail=mat(0x96a5a6,.59,.35),hose=mat(0x21211d,.12,.86)
 stone.name='確認前の基礎岩盤';skip.name='コンクリート運搬用バケット'
 lift.name='排出後のコンクリート';compactor.name='棒状バイブレータ';top.name='養生を確認する露出面'
 const wet=cc.clone();wet.userData.fieldOwned=true;wet.color.setHex(0x82827e);wet.roughness=.55
 const gravel=rock.clone();gravel.userData.fieldOwned=true;gravel.color.setHex(0xc9c5ba);gravel.bumpScale=.095
 const patch=new T.PlaneGeometry(15,11,145,123);patch.rotateX(-pi/2)
 const q=patch.attributes.position,uv=patch.attributes.uv
 for(let i=0;i<q.count;i++){
  const x=q.getX(i),z=q.getZ(i),d=Math.max(0,abs(x)-1.38,abs(z)-1.09)
  q.setY(i,.54+.063*sin(6*x+z)*cos(3*z)+.032*sin(4*z-15*x)+.022*cos(z*16+x*19)+d*(.45+.15*cos(z*4-x)))
  uv.setXY(i,x*.35,z*.35)
 }
 patch.computeVertexNormals();mesh(stone,patch,gravel,0,0,0)
 // 周囲に割れ目をもつ岩塊を残し、平らにした面を俯瞰できるようにする。
 const shard=new T.DodecahedronGeometry(1,0)
 for(let k=0;k<94;k++){
  const t=k*2.39997,dx=cos(t),dz=sin(t)
  const scale=1/Math.max(abs(dx)/2.92,abs(dz)/2.01)+.34+.87*(1+sin(k*12.19))
  const x=scale*dx,z=scale*dz
  const b=mesh(stone,shard,gravel,x,.376+Math.max(abs(x)-1.38,abs(z)-1.09)*.46,z)
  b.scale.set(.504+.17*sin(k*9),.41+.28*sin(k*5),.529+.11*cos(k*3));b.rotation.set(.32*cos(k),k*1.07,.4*sin(k))
 }
 const x=-.54,z=.18,coat=mat(0xcc8323,.31,.58)
 mesh(skip,new T.CylinderGeometry(.448,.152,.576,28),coat,x,1.33,z)
 cyl(skip,x,1.708,z,.448,.19,coat)
 for(const y of [1.62,1.787])cyl(skip,x,y,z,.471,.042,metal)
 cyl(skip,x,1.815,z,.41,.015,wet)
 for(let i=0;i<10;i++){
  const dx=cos(i*pi/5),dz=sin(i*pi/5)
  rod(skip,[x+.159*dx,1.057,z+.159*dz],[x+.447*dx,1.604,z+.447*dz],.011,metal)
 }
 for(const s of [-1,1]){
  box(skip,x+s*.091,.995,z,.173,.109,.337,metal)
  rod(skip,[x+s*.451*1.01,1.673,z],[x+s*.05,2.418,z],.021,rail)
  cyl(skip,x+s*.442,1.687,z,.056,.095,metal,1)
  rod(skip,[x+s*.024,2.411,z],[x+s*.024,5,z],.013,hose)
 }
 cyl(skip,x,2.423,z,.071,.109,metal,2)
 box(lift,0,.739,0,3.998,.337,2.345,wet)
 const fresh=new T.PlaneGeometry(3.99,2.34,64,48);fresh.rotateX(-pi/2)
 const pos=fresh.attributes.position
 for(let j=0;j<pos.count;j++)pos.setY(j,.914+.018*sin(j*41.2)+.006*cos(j*31.4)+.023*sin(pos.getX(j)*9+pos.getZ(j)*13))
 fresh.computeVertexNormals();mesh(lift,fresh,wet,0,0,0)
 cyl(compactor,x,1.084,z,.053,.525,rail)
 for(let k=0;k<5;k++)cyl(compactor,x,1.341+.021*k,z,.055,.017,metal)
 const curve=new T.CatmullRomCurve3([V(x,1.436,z),V(x+.008,1.865,z),V(x-.055,2.125,z-.077),V(x-.59,2.23,z-.164),V(-3,2.07,-.2)])
 mesh(compactor,new T.TubeGeometry(curve,54,.042,10,false),hose,0,0,0)
 const flat=cc.clone();flat.userData.fieldOwned=true;flat.color.setHex(0x98978e);flat.roughness=.47
 box(top,0,.986,0,3.999,.83,2.348,flat)
 for(const m of [stone,skip,lift,compactor,top])batch(m)
 g.changePour=key=>{
  g.pourMode=key;g.damArrows.visible=false;g.damShield.visible=false
  g.pourStart=performance.now();skip.position.y=0
  stone.visible=key==='base';skip.visible=key==='bucket'
  lift.visible=compactor.visible=key==='vibrate';top.visible=key==='cure'
  g.casting.visible=!['base','full'].includes(key)
  g.finished.visible=key==='full'
 }
 g.pourMove=now=>{
  if(g.pourMode==='bucket')skip.position.y=less.matches?0:.63*(1-sm((now-g.pourStart)/1730))
 }
 g.changePour('full')
}


function castingBlock(g){
 const B=(...a)=>box(g,...a)
 const red=mat(0x704531,.41,.63),form=mat(0x617a82,.37,.63)
 const rug=cc.clone();rug.bumpScale=.065;rug.color.setHex(0x948e81);rug.userData.fieldOwned=true
 B(0,-.49,0,28,.55,18,dirt)
 B(0,.157,0,4.2,.78,2.62,cc)
 B(0,.553,0,4.158,.033,2.586,rug).name='打継目の面'
 for(let k=0;k<6;k++){
  const x=-1.73+k*.69
  B(x,1.163,-1.216,.684,1.24,.079,form)
  B(x,1.162,-1.159,.044,1.236,.045,steel2)
  for(const s of [-1,1]){
   B(x+s*.326,1.163,-1.152,.017,1.224,.044,steel)
   for(const y of [.696,1.08,1.476,1.688])cyl(g,x+s*.268,y,-1.169,.022,.025,steel2,2)
  }
  B(x,1.746,-1.161,.676,.048,.035,steel)
  if(k<4)continue
  B(x,1.163,1.246,.684,1.24,.079,form)
  B(x,1.162,1.303,.044,1.236,.045,steel2)
 }
 for(const s of [-1,1])for(let j=0;j<4;j++)B(2.048*s,1.156,-.884+j*.594,.077,1.228,.587,form)
 for(const z of [.678,.886]){
  for(let k=0;k<8;k++){
   const x=.132+k*.232
   cyl(g,x,1.186,z,.023,1.234,red)
   for(let j=0;j<30;j++)cyl(g,x,.59+j*.04,z,.025,.007,red)
  }
  for(let j=0;j<5;j++)cyl(g,.992,.653+j*.221,z+.037,.018,1.825,red,1)
 }
 for(let k=0;k<4;k++)for(const y of [.655,1.32])cyl(g,.13+.466*k,y,.786,.012,.307,red,2)
 for(const y of [.749,1.38]){
  B(1.386,y,1.355,1.39,.09,.068,steel)
  for(const x of [.86,1.87])cyl(g,x,y,1.402,.032,.045,steel2,2)
 }
 batch(g);g.visible=false;g.name='打込み前の拡大模型'
}

// 町から山へ抜ける架空の道。舗装、路肩と斜面は一つの線形から作る。
// 側溝は手前の壁を一部外した見学用模型。路床は道路を横断する管を端面で見せる。
// 実在地の施工図ではない。岸から伸びる突堤、離岸堤と港の外郭・係留施設を別場面で示す。
// 建設機械の外形を読む展示模型。座標、機体の比率や作業装置の動きは実機の設計値ではない。
// 交通・安全の確認に使う架空の現場。規制配置図や保安設備の設計例ではない。
// 庁舎の展示室。図面・書式は用語に対応する模式表示だけを描く。
function officeRoom(g,papers){
 const fixtures=grp(g),left=grp(fixtures,-2.63,0,-.987),right=grp(fixtures,2.57,0,-.892)
 const color=0x225550,frame=0x364349,birch=0xcba36d,cream=0xf2ede1
 fixtures.name='庁舎の執務室';left.rotation.y=.24;right.rotation.y=-.247
 let seed=45
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function texture(w,h,render,basic=false){
  const c=document.createElement('canvas');c.width=w;c.height=h
  render(c.getContext('2d'))
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=basic?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:.75})
  m.userData.fieldOwned=true;m.addEventListener('dispose',()=>map.dispose());return m
 }
 function face(o,x,y,z,w,h,m){
  const f=mesh(o,new T.PlaneGeometry(w,h),m,x,y,z)
  f.castShadow=false;return f
 }
 const wood=texture(1024,512,c=>{
  c.fillStyle='#d9b88b';c.fillRect(0,0,1024,512)
  for(let i=0;i<4600;i++){
   c.strokeStyle=i%2?'#67391619':'#ffefcc26';c.lineWidth=.5+random()*1.25
   const y=random()*512,x=random()*1386-368
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+194,y+random()*6,x+random()*571,y+random()*2);c.stroke()
  }
 })
 function label(c,text,x,y,px,ink='#23413e',align='left'){
  c.font='bold '+px+'px "Hiragino Sans","Yu Gothic",sans-serif';c.fillStyle=ink;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y)
 }
 function title(o,x,y,z,w,h,text,bg='#205752'){
  box(o,x,y,z,w,h,.052,frame)
  face(o,x,y,z+.027,w-.01,h-.01,texture(768,144,c=>{
   c.fillStyle=bg;c.fillRect(0,0,768,144);label(c,text,384,74,min(84,692/text.length),'#fff6df','center')
  },true))
 }
 function sheet(key){
  const plan=key==='plan',cost=key==='cost',screen=cost||key==='share'
  return texture(1344,828,c=>{
   c.fillStyle=screen?'#f1f4ed':'#fffdf3';c.fillRect(0,0,1344,828)
   const head={plan:'橋梁一般図',bill:'工事数量総括表',cost:'直接工事費',share:'情報共有システム',form:'工事打合せ簿',record:'現地地形図'}[key]
   c.fillStyle=screen?'#203d4b':plan?'#194e61':'#285d51';c.fillRect(0,0,1344,112)
   label(c,head,48,58,58,'#fff');label(c,'模式図',1288,58,32,'#fff','right')
   const line=(x,y,a,b,width=3,col='#344850')=>{c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
   if(plan){
    c.strokeStyle='#6e8990';c.lineWidth=2;c.strokeRect(26,135,1292,660)
    label(c,'側 面 図',62,181,31)
    for(const x of [130,468,806,1144]){
     c.fillStyle='#d2d9d7';c.fillRect(x-26,303,52,117);c.strokeRect(x-26,303,52,117)
     c.strokeRect(x-41,420,82,21);c.strokeRect(x-42,285,84,18)
     c.fillStyle='#404f55';c.fillRect(x-11,274,22,11)
     line(x,205,x,460,1)
    }
    c.fillStyle='#bed0d3';c.fillRect(90,242,1096,32);c.strokeRect(90,242,1096,32)
    for(let i=0;i<52;i++)line(90+i*21.48,242,90+i*21.48,274,1.5)
    for(let i=0;i<41;i++)line(90+i*27.4,240,90+i*27.4,217,2.5)
    line(90,217,1186,217)
    line(55,364,160,364);line(160,364,269,454);line(269,454,1019,454);line(1019,454,1132,358);line(1132,358,1286,358)
    line(249,443,1033,443,4,'#428b9f')
    label(c,'平 面 図',62,519,31)
    for(const x of [130,468,806,1144])line(x,543,x,735,2)
    for(const y of [568,582,701,715])line(90,y,1186,y)
    c.setLineDash([26,8,4,8]);line(73,640,1209,640,2);c.setLineDash([])
    c.strokeRect(90,568,1096,147)
   }else if(key==='record'){
    for(let j=0;j<23;j++){
     c.beginPath();c.strokeStyle=j%5?'#a79476':'#745635';c.lineWidth=j%5?2:4
     for(let x=0;x<=1280;x+=5)c.lineTo(32+x,186+j*25+52*sin(.012*x+j*.16)+22*cos(.023*x))
     c.stroke()
    }
    c.beginPath();c.moveTo(581,120);c.bezierCurveTo(725,375,465,518,636,824);c.lineWidth=31;c.strokeStyle='#80b6c6';c.stroke()
   }else if(screen){
    const terms=cost?['材料費','労務費','直接経費']:['施工計画書','工事打合せ簿','品質管理資料','出来形管理資料']
    label(c,cost?'工種　／　種別　／　細別　／　名称':'工事帳票',62,189,37)
    terms.forEach((t,i)=>{
     const y=264+(cost?169:129)*i
     c.fillStyle=i===1?'#d7e6e1':'#e6ede9';c.fillRect(51,y,1240,cost?145:109)
     c.fillStyle=['#3c8071','#b77732','#365675','#46738b'][i];c.fillRect(51,y,18,cost?145:109)
     label(c,t,135,y+(cost?72:55),49)
     for(let j=0;j<3;j++)line(856+123*j,y+61,923+123*j,y+61,4,'#9db1ac')
    })
   }else{
    const a=key==='bill'?['工種','設計数量','規格']:['発議者','発議事項','内容']
    for(let j=0;j<7;j++)line(56,169+j*99,1284,169+j*99,3)
    for(let j=0;j<4;j++)line(56+j*409,169,56+j*409,763,3)
    a.forEach((t,j)=>label(c,t,260+j*409,219,42,'#24443e','center'))
    for(let j=0;j<3;j++)for(let i=0;i<5;i++)line(169+409*j,320+99*i,357+409*j,320+99*i,4,'#b2beb8')
   }
  },screen)
 }
 // 窓の奥は町の山並み。室内と外の見通しを保つ。
 box(fixtures,0,-.111,1.25,26,.215,12.8,0x64564a)
 const plank=texture(1024,1024,c=>{
  c.fillStyle='#805f41';c.fillRect(0,0,1024,1024)
  for(let j=0;j<16;j++)for(let k=-1;k<=3;k++){
   const x=k*342+(j%3)*114
   c.drawImage(wood.map.image,x,j*64,341,63)
   c.fillStyle='rgba(70,41,18,'+(.045+random()*.22)+')';c.fillRect(x,j*64,341,63)
  }
 })
 plank.map.wrapS=plank.map.wrapT=T.RepeatWrapping;plank.map.repeat.set(5,2.5)
 // 天井は上からの見下ろしを保つ片面。直射光を遮る影は描かない。
 const ceiling=texture(1024,1024,c=>{
  c.fillStyle='#d8d4c8';c.fillRect(0,0,1024,1024)
  c.strokeStyle='#bcb9b2';c.lineWidth=2
  for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*128,0);c.lineTo(i*128,1024);c.stroke();c.beginPath();c.moveTo(0,i*128);c.lineTo(1024,i*128);c.stroke()}
  for(let i of [128,640])for(let j of [128,640]){
   c.fillStyle='#918e87';c.fillRect(i+5,j+3,243,82);c.fillStyle='#fffef6';c.fillRect(i+11,j+9,231,68)
  }
 },true)
 ceiling.map.wrapS=ceiling.map.wrapT=T.RepeatWrapping;ceiling.map.repeat.set(3,1.5)
 const top=face(fixtures,0,4.343,2.88,26,13.16,ceiling);top.rotation.x=pi/2
 const floor=face(fixtures,0,0,1.25,26,12.8,plank);floor.rotation.x=-pi/2;floor.receiveShadow=true
 box(fixtures,0,.485,-3.49,26,.97,.237,cream);box(fixtures,0,.094,-3.35,26,.188,.057,frame)
 box(fixtures,0,1.006,-3.377,26,.082,.415,birch)
 const glazing=new T.MeshStandardMaterial({color:0xb0ced5,envMap:env,envMapIntensity:.62,roughness:.19,metalness:.38,opacity:.21,transparent:true,depthWrite:false,userData:{fieldOwned:true}})
 for(let j=-6;j<=6;j++){
  const x=j*1.86
  face(fixtures,x,2.5,-3.43,1.8,2.91,glazing)
  box(fixtures,x+.925,2.52,-3.37,.079,3.08,.15,frame);box(fixtures,x,3.41,-3.38,1.892,.077,.132,steel)
  for(let k=0;k<4;k++)box(fixtures,x,3.58+.102*k,-3.25,1.867,.024,.158,white).rotation.x=-.41
 }
 box(fixtures,0,4.334,-3.45,26,.8,.286,cream)
 for(const s of [-1,1])for(let j=0;j<8;j++)box(fixtures,s*(5.39+j*.165),2.042,-3.265,.122,4.11,.231,wood)
 const jacket=[0x9c433a,0x3b6860,0x355271,0x596b65,0x876638,0xb4b1a1]
 function cabinet(x,z,width,h,count,rot=0){
  const o=grp(fixtures,x,0,z);o.rotation.y=rot
  box(o,0,h*.5,-.23,width,h,.1,0x665648)
  for(const a of [-1,1])box(o,a*(width/2-.029),h*.5,.04,.061,h,.596,birch)
  for(let i=0;i<count;i++){
   const y=.094+i*(h-.093)/count
   box(o,0,y,.037,width,.061,.649,wood)
   for(let j=0;j<Math.floor((width-.2)/.121);j++){
    const x=.158-width/2+j*.121,b=(h-.093)/count*.765+random()*.035
    box(o,x,y+.031+b*.5,.032,.109,b,.427,jacket[(i+Math.floor(j/3))%6])
    box(o,x,y+.031+b*.62,.25,.082,.169,.011,cream)
    for(let n=0;n<3;n++)box(o,x,y+.079+b*.62-n*.027,.257,.061,.006,.004,steel)
    cyl(o,x,y+.107,.25,.024,.012,steel2,2);cyl(o,x,y+.107,.259,.016,.01,tire,2)
   }
  }
  box(o,0,h,.031,width+.034,.063,.654,wood)
  contact(fixtures,x,.011,z+.167,width*1.36,1.571,.36)
  return o
 }
 for(const s of [-1,1])cabinet(s*5.61,-1.99,2.18,2.56,4,-s*.41)
 for(const s of [-1,1]){
  const x=4.756*s,z=1.072
  mesh(fixtures,new T.CylinderGeometry(.281,.196,.504,24),cream,x,.254,z)
  cyl(fixtures,x,.513,z,.261,.027,dirt)
  for(let k=0;k<33;k++){
   const a=k*2.4,l=.18+.35*random(),y=.63+.77*random(),b=[x+cos(a)*l,y,z+sin(a)*l]
   rod(fixtures,[x,.493,z],b,.012,0x385136)
   const leaf=ball(fixtures,...b,.104,.248,.035,[0x38644b,0x65844a,0x34643c][k%3])
   leaf.rotation.set(.61,a,.664)
  }
  contact(fixtures,x,.006,z,1.32,1.193,.64)
 }
 // 机・製図台
 function table(p,x,z,w,d,h){
  const o=grp(p,x,h,z)
  box(o,0,-.051,0,w,.096,d,wood)
  box(o,0,-.116,0,w-.124,.041,d-.154,frame)
  for(const a of [-1,1])for(const b of [-1,1]){
   box(o,a*(w*.5-.102),-h*.54,b*(d*.5-.105),.077,h-.116,.077,steel)
   cyl(o,a*(w*.5-.102),-h+.019,b*(d*.5-.105),.057,.04,tire)
  }
  contact(o,0,-h+.005,0,w*1.5,d*1.64,.46)
  return o
 }
 function print(p,x,y,z,w,key,pitch){
  const a=grp(p,x,y,z);a.rotation.x=pitch
  const h=w*828/1344
  box(a,0,0,0,w+.045,h+.045,.029,0xe2e0ce)
  face(a,0,0,.0157,w,h,sheet(key))
  return a
 }
 function computer(o,key){
  const tableTop=table(o,0,0,2.796,1.129,.805)
  box(tableTop,0,.032,-.145,.762,.065,.475,steel)
  box(tableTop,0,.69,-.32,.146,1.36,.081,steel2)
  const m=grp(tableTop,0,1.204,-.142);m.rotation.x=-.064
  fillet(m,0,0,0,2.37,1.489,.103,.035,black)
  face(m,0,.019,.052,2.266,1.396,sheet(key))
  cyl(m,0,.719,.055,.017,.014,glass,2)
  box(m,1.039,-.711,.057,.045,.007,.012,0x67cb9e)
  fillet(tableTop,0,.025,.233,1.18,.039,.381,.017,tire)
  for(let i=0;i<16;i++)for(let j=0;j<5;j++)box(tableTop,(i-7.5)*.07,.053,.095+.068*j,.061,.018,.058,steel)
  ball(tableTop,.896,.036,.255,.115,.069,.167,black)
 }
 computer(right,papers?'share':'cost')
 if(papers){
  const rack=cabinet(-2.63,-.973,2.598,2.474,4,.24)
  title(rack,0,2.417,.364,1.62,.289,'工事関係書類')
 }else{
  for(const s of [-1,1]){
   box(left,s*1.034,1.287,-.074,.063,2.5,.072,steel)
   box(left,s*1.034,.11,-.061,.082,.058,.766,steel)
   for(const t of [-1,1])cyl(left,s*1.034,.052,-.061+.302*t,.052,.068,tire,1)
  }
  box(left,0,1.841,-.031,2.9,1.818,.093,frame)
  print(left,0,1.841,.052,2.742,'plan',0)
  box(left,0,.938,.091,2.92,.043,.187,steel2)
  for(let j=0;j<3;j++)cyl(left,.67+.24*j,.986,.122,.024,.192,[black,blue,orange][j],1)
 }
 const fore=table(g,-2.421,1.851,2.748,1.715,.835)
 const desk=table(fixtures,2.482,1.851,2.74,1.715,.835)
 const writing=grp(desk,0,.276,-.046);writing.rotation.x=-1.287
 box(writing,0,0,0,2.015,1.412,.089,0x365857)
 print(writing,0,0,.062,1.862,papers?'form':'bill',0)
 for(const a of [-1,1]){
  cyl(desk,1.151,.054,a*.134,.028,.887,a===1?black:yellow,2)
  rod(desk,[.873*a,.013,-.48],[.873*a,.385,-.48],.023,steel)
 }
 for(let j=0;j<3;j++)cyl(desk,-1.186,.085,.191+j*.19,.074,.263,white,1)
 if(papers){
  const camera=grp(fore,0,.391,.063);camera.rotation.y=-.203
  fillet(camera,0,0,0,1.071,.651,.415,.06,tire)
  fillet(camera,-.446,-.031,.137,.261,.641,.387,.082,black)
  fillet(camera,0,.326,-.061,.391,.237,.31,.041,frame)
  for(const [z,r,m] of [[.22,.284,steel2],[.314,.267,tire],[.37,.251,steel],[.473,.251,black],[.541,.242,orange],[.572,.222,tire],[.59,.181,glass]])cyl(camera,.05,0,z,r,.098,m,2)
  ball(camera,.05,0,.637,.146,.146,.031,glass)
  cyl(camera,-.389,.361,.123,.084,.06,steel2)
  for(let i=0;i<3;i++)cyl(camera,.289+i*.083,.349,.035,.031,.064,steel)
  box(fore,.909,.091,-.25,.53,.166,.84,color)
  box(fore,.918,.106,-.251,.524,.101,.819,white)
  box(fore,.914,.169,-.25,.546,.02,.85,color)
  box(fore,.914,.181,-.25,.287,.006,.26,cream)
 }else{
  // 河道を跨ぐ橋と両岸の地形。背後の一般図の三径間と対応
  box(fore,0,.04,0,2.443,.077,1.457,frame)
  box(fore,0,.092,0,2.367,.045,1.397,0x428192)
  for(let i=0;i<61;i++){
   const x=random()*1.477-.738,z=random()*1.337-.67
   box(fore,x,.116,z,.004,.0017,.009+random()*.061,0x73b0b9)
  }

  for(const a of [-1,1]){
   box(fore,1.054*a,.217,0,.276,.278,1.393,0x82a068)
   box(fore,.874*a,.224,0,.149,.264,1.393,rock).rotation.z=-a*.437
   for(let j=0;j<8;j++)ball(fore,1.059*a,.369,(j-3.5)*.172,.071,.058,.081,j%2?0x486439:0x62904e)
  }
  for(let i=0;i<4;i++){
   const x=(i-1.5)*.657
   box(fore,x,.137,0,.166,.063,.522,cc)
   box(fore,x,.314,0,.098,.314,.391,cc)
   box(fore,x,.466,0,.142,.071,.521,cc)
   for(const j of [-1,0,1])box(fore,x,.514,.167*j,.06,.04,.055,black)
  }
  for(let j=-1;j<=1;j++)for(const [y,w,h] of [[.542,.053,.017],[.59,.016,.091],[.637,.053,.017]])box(fore,0,y,j*.167,2.227,h,w,0x3e6873)
  box(fore,0,.669,0,2.29,.049,.507,cc);box(fore,0,.699,0,2.288,.016,.496,0x42474a)
  for(const a of [-1,1]){
   box(fore,0,.793,a*.237,2.29,.013,.014,steel2)
   for(let j=-10;j<=10;j++)box(fore,j*.112,.746,a*.237,.011,.098,.012,steel)
  }
  for(let j=-7;j<=7;j++)box(fore,j*.151,.709,0,.077,.005,.012,white)
 }
 // 庁舎の打合せを示す人物。手元の図を動かしながら二人で見比べる。
 batch(fore)
 const pair=[person(g,-.666,.018,-.278,-.39,true),person(g,.66,.018,-.374,pi+.41)]
 const folio=grp(g,0,1.131,.027)
 print(folio,0,0,0,.717,papers?'form':'record',-1.177)
 table(fixtures,0,.056,1.045,.742,.813)
 title(fixtures,0,2.776,-3.274,2.379,.441,papers?'監督・検査':'設計・積算')
 for(const o of pair)o.pose(0,0,.42,.56)
 batch(fixtures)
 focus=papers?[-2.55,1.71,-.607]:[-2.62,1.84,-.897]
 g.officeStep=(t,a=0,i=-1)=>{
  fore.visible=!((i===0||i===-1)&&a>.78)
  folio.rotation.y=.064*sin(t*1.14);folio.position.y=1.136+.029*cos(t*1.132)
  pair.forEach((p,i)=>{
   const a=i?1:-1
   p.head.rotation.y=.113*sin(t*1.2+i);p.head.rotation.z=-.233+.145*sin(t*.956+i*.31)
   p.grip(0,folio,.344*a,.032,-.142*a)
   p.grip(1,folio,.288*a,.033,.132*a)
  })
 }
 g.officeStep(0)
}

function airSite(g){
 const bench=grp(g),uav=grp(g),rotors=[],frame=grp(uav),monitor=grp(bench,2.65,.813,2.11)
 bench.name='写真測量の対象地と対空標識';uav.name='撮影用UAVの拡大模型';monitor.name='三次元点群の模式表示'
 let seed=701
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const green=0x427361
 // 計測対象と端末の点群に同じ起伏を使う。座標・飛行条件・精度は表さない。
 const ground=(x,z)=>{
  const v=-z+.5*sin(x*.88)+.18*cos(x*2.7)
  return (sm((v-2.9)/3.8)*1.63+sm((v-8.45)/4.6)*2.11+sm((v-13.7)/8.1)*2.81)*(1+.13*cos(x*.41))+.02*sin(x*8)*cos(z*3)*sm(v-2.9)
 }
 box(bench,0,-.32,.04,70,.64,60,dirt)
 box(bench,0,-.041,7.21,32,.092,7.37,asph)
 const earth=new T.PlaneGeometry(57,27,169,117),pos=earth.attributes.position
 earth.rotateX(-pi/2);earth.translate(0,0,-14.65)
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i)
  pos.setY(i,ground(x,z)+.002);earth.attributes.uv.setXY(i,.71*x,.71*z)
 }
 earth.computeVertexNormals();mesh(bench,earth,dirt,0,0,0)
 const stone=new T.IcosahedronGeometry(1,0)
 for(let i=0;i<530;i++){
  const x=random()*23-11,z=random()*15-12,k=.014+random()**5*(z<-5?.235:.066)
  if((Math.abs(x+2.62)<.85&&Math.abs(z-1.4)<.85)||(Math.abs(x-4.55)<.88&&Math.abs(z+1.71)<.88)||(Math.abs(x+4.35)<.91&&Math.abs(z+1.152)<.93))continue
  const o=mesh(bench,stone,[0x897667,0x514f48,0x9e8a77,0x65584e][i%4],x,ground(x,z)+.002,z)
  o.scale.set(k,.65*k,1.53*k);o.rotation.y=random()*pi
 }
 // 背後の植生、地形と現場境界
 const crowns=(hills?.children||[]).filter(o=>['広葉樹','針葉樹'].includes(o.name)).map(o=>({geo:o.geometry.clone(),mat:o.material}))
 for(let i=0;i<103;i++){
  const x=random()*49-24,z=-14.32-random()*10,y=ground(x,z)-.22,k=2.51+random()*4.51
  cyl(bench,x,y+k*.36,z,k*.022,k*.75,0x5c4c36)
  const tree=crowns[i%crowns.length]
  if(tree){
   const o=mesh(bench,tree.geo,tree.mat,x,y,z);o.scale.set(k*1.04,k,k*1.04);o.rotation.y=random()*pi
  }else ball(bench,x,y+.69*k,z,.24*k,.34*k,.27*k,0x3b652b)
 }
 // 造成中の段に沿う轍と測量杭
 for(let j=0;j<140;j++)for(const side of [-1,1]){
  const x=-12+.171*j,z=-7.61+.58*side+sin(x*.47)*.44
  const track=box(bench,x,ground(x,z)+.004,z,.078,.008,.336,j%3?0x7c593c:0x724e34)
  track.castShadow=false;track.rotation.y=-.21*cos(x*.47)
  track.rotation.z=Math.atan2(ground(x+.12,z)-ground(x-.12,z),.24)
 }
 for(let j=-3;j<=3;j++){
  const x=j*3.1,z=-6.426+.37*sin(x),y=ground(x,z)
  box(bench,x,y+.241,z,.057,.518,.057,0xc5a176)
  box(bench,x,y+.523,z,.059,.121,.059,orange)
 }
 for(let i=-8;i<=8;i++){
  const x=i*1.8,z=-11.97,y=ground(x,z)
  cyl(bench,x,y+.581,z,.025,1.164,steel2);cyl(bench,x,y+1.165,z,.029,.102,orange)
  if(i<8)for(const a of [.42,1.02])rod(bench,[x,y+a,z],[x+1.8,ground(x+1.8,z)+a,z],.012,white)
 }
 for(const [x,z,ang] of [[-2.62,1.4,.24],[4.55,-1.71,-.19],[-4.35,-1.152,.42]]){
  const board=grp(bench,x,.01,z);board.rotation.y=ang
  box(board,0,0,0,1.24,.015,1.24,white)
  for(const a of [-1,1])for(const b of [-1,1]){
   if(a===b)box(board,a*.292,.008, b*.292,.584,.004,.584,0x121617)
   cyl(board,a*.565,.015,b*.565,.024,.015,steel2)
  }
  cyl(board,0,.018,0,.021,.022,orange)
 }
 for(const x of [-6,6])for(let j=0;j<6;j++){
  const z=-2.92+j*1.12
  box(bench,x,.023,z,.36,.046,.36,tire)
  for(let n=0;n<5;n++)mesh(bench,new T.CylinderGeometry(.14-.024*(n+1),.14-.024*n,.132,12),n===1||n===3?white:orange,x,.111+n*.132,z)
 }
 // 送信機と両手。上空を見る操作者
 const pilot=person(g,.435,.008,1.92,2.197,true)
 pilot.g.name='送信機を持つ測量担当者'
 pilot.pose(0,0,.38,.57)
 const rc=grp(pilot.g,.414,1.105,0);rc.rotation.z=.29
 fillet(rc,0,0,0,.214,.081,.418,.02,black)
 for(const s of [-1,1]){
  cyl(rc,-.031,.065,s*.132,.022,.051,steel)
  cyl(rc,-.031,.094,s*.132,.028,.016,tire)
  rod(rc,[.1,0,s*.085],[.135,.158,s*.085],.01,tire)
 }
 box(rc,.008,.043,0,.153,.009,.183,glass)
 for(let i=0;i<2;i++)pilot.grip(i,pilot.g,.387,1.132,i?.182:-.182)
 // 端末を載せた観測卓。点群は生成した地形の頂点から描く。
 monitor.rotation.y=-.29
 box(monitor,0,-.044,0,2.06,.09,.92,steel2)
 for(const s of [-1,1])for(const b of [-1,1]){
  rod(monitor,[s*.917,-.81,b*.375],[s*.81,-.065,b*.314],.034,steel)
  cyl(monitor,s*.917,-.787,b*.375,.055,.05,tire)
 }
 contact(bench,2.65,.008,2.11,3.29,1.97,.52)
 fillet(monitor,0,.043,.021,1.36,.074,.744,.028,black)
 for(let j=0;j<5;j++)for(let i=0;i<14;i++)box(monitor,(i-6.5)*.081,.086,j*.066-.191,.075,.016,.059,steel)
 box(monitor,0,.083,.245,.397,.01,.174,steel)
 const screen=grp(monitor,0,.491,-.261);screen.rotation.x=-.122
 fillet(screen,0,0,0,1.37,.843,.083,.03,tire)
 const c=document.createElement('canvas');c.width=960;c.height=540
 const ctx=c.getContext('2d')
 ctx.fillStyle='#11293d';ctx.fillRect(0,0,960,540)
 ctx.fillStyle='#eef8ff';ctx.font='bold 31px sans-serif';ctx.fillText('三次元点群　模式図',36,48)
 for(let j=0;j<66;j++)for(let i=0;i<120;i++){
  const x=i/6-10,z=(j-66)/3,v=ground(x,z)
  ctx.fillStyle=['#47cbda','#89e2b0','#fbdb78','#ff8756'][v<1?0:v<3?1:v<5?2:3]
  ctx.fillRect(88+5.62*i+j*1.73,319+j*2.84-32*v+x*2.1,3.75,3.75)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const lcd=new T.MeshBasicMaterial({map:tex,userData:{fieldOwned:true}})
 lcd.addEventListener('dispose',()=>tex.dispose())
 mesh(screen,new T.PlaneGeometry(1.276,.727),lcd,0,0,.043).castShadow=false
 batch(bench)
 // 同じ座標から地形と点群を切り替える。実測値、復元計算結果、要求精度を表すデータは使わない。
 const cloud=grp(g),xyz=[],rgb=[]
 cloud.name='架空の裸地に配置した説明用の点群'
 const palette=[0x20bcff,0x27fa96,0xfede42,0xff6236]
 const color=new T.Color(),upper=new T.Color()
 for(let j=0;j<145;j++)for(let k=0;k<173;k++){
  const x=(k-86)*.124+random()*.028,z=-.31-.123*j+random()*.027,y=ground(x,z)
  xyz.push(x,y,z)
  const v=cl(y/4.77)*2.999
  color.setHex(palette[Math.floor(v)]).lerp(upper.setHex(palette[Math.ceil(v)]),v%1)
  rgb.push(color.r,color.g,color.b)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const pts=new T.Points(geometry,new T.PointsMaterial({size:.141,vertexColors:true,fog:false,userData:{fieldOwned:true}}))
 pts.name='地形の高さを色で表現';cloud.add(pts)
 cloud.visible=false;g.cloud=cloud
 const backdrop=new T.MeshBasicMaterial({color:0x0c2130,side:T.BackSide,fog:false,userData:{fieldOwned:true}})
 const wall=mesh(cloud,new T.SphereGeometry(54,20,16),backdrop,0,0,-8)
 wall.castShadow=wall.receiveShadow=false

 // 四つのモーターと回転翼、脚、カメラの保持機構
 uav.rotation.y=.383
 fillet(frame,0,0,0,.761,.289,.91,.102,white)
 fillet(frame,0,-.118,0,.712,.142,.884,.057,black)
 fillet(frame,0,.153,-.066,.523,.081,.644,.031,steel2)
 for(let i=-3;i<=3;i++)box(frame,.056*i,.198,-.079,.022,.009,.354,black)
 cyl(frame,0,.25,-.313,.041,.19,steel);cyl(frame,0,.359,-.313,.138,.066,white)
 for(const s of [-1,1]){
  cyl(frame,s*.214,.029,.445,.062,.048,tire,2);cyl(frame,s*.214,.029,.474,.046,.016,glass,2)
  rod(frame,[s*.469,-.638,-.443],[s*.469,-.638,.532],.031,tire)
  for(const b of [-1,1]){
   const x=s*.865,z=b*.711
   rod(frame,[s*.201,-.002,b*.19],[x,.101,z],.062,black)
   rod(frame,[s*.19,.004,b*.166],[x*.58,.049,z*.58],.084,white)
   cyl(frame,x,.119,z,.108,.186,tire);cyl(frame,x,.127,z,.11,.036,b===1?orange:green)
   cyl(frame,x,.214,z,.087,.038,steel2)
   const fan=grp(uav,x,.244,z)
   rotors.push([fan,b*s]);cyl(fan,0,0,0,.056,.066,steel)
   for(const dir of [-1,1]){
    const leaf=ball(fan,.316*dir,0,.024*dir,.323,.015,.058,black)
    leaf.rotation.x=.21*dir;leaf.rotation.y=-.094
   }
   rod(frame,[s*.243,-.118,b*.267],[s*.469,-.637,b*.304],.032,steel)
   cyl(frame,s*.469,-.644,b*.304,.049,.122,tire,2)
  }
 }
 const lens=grp(frame,0,-.397,.253)
 cyl(frame,0,-.242,.241,.126,.132,steel)
 for(const s of [-1,1]){
  rod(frame,[s*.184,-.26,.235],[s*.184,-.41,.247],.043,tire)
  cyl(frame,s*.178,-.39,.24,.077,.082,black,1)
 }
 lens.rotation.x=.754
 fillet(lens,0,0,0,.332,.251,.307,.048,black)
 for(const [z,r,m] of [[.155,.115,steel],[.207,.111,tire],[.235,.108,orange],[.249,.104,black],[.257,.081,glass]])cyl(lens,0,0,z,r,.032,m,2)
 ball(lens,0,0,.271,.066,.066,.018,glass)
 batch(frame)
 focus=[-1.44,2.84,-.72]
 g.airStep=(t,a)=>{
  const compare=cuePoint===window.fieldParts3D?.drone?.[2]&&a===1
  if(!compare)cloud.visible=false
  bench.visible=pilot.g.visible=uav.visible=!cloud.visible
  if(hills)hills.visible=!cloud.visible
  const f=1-a
  uav.position.set(-1.44+.24*f*sin(t*.82),2.84+.086*f*sin(t*1.46),-.72+.137*f*sin(t*.69))
  g.uavPosition=uav.position.toArray()
  for(const [fan,d] of rotors)fan.rotation.y=.34+d*(t*10.9+.5)
  pilot.head.rotation.y=.085*sin(t*.83)
  pilot.head.rotation.z=.282+.04*cos(t)
 }
 g.airStep(0,0)
}

function protectedSite(g,traffic){
 const shell=grp(g),front=grp(g),gate=grp(g)
 shell.name='見学通路と現場事務所';front.name=traffic?'工事車両と供用道路':'安全教育の打合せ';gate.name='出入口と上空施設'
 g.protectBase=shell;g.briefing=front;g.entry=gate
 const zinc=0x99a7ac,cream=0xf5f1db,teal=0x30615d,umber=0x82543c,pro=0x006574
 const B=(...a)=>box(shell,...a),C=(...a)=>cyl(shell,...a)
 // 文字パネルは立体看板の表面に描画。原典と区別するため表題・索引だけ記す。
 function panel3D(p,x,y,z,w,h,bg,fg,lines){
  const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w)
  const ctx=c.getContext('2d')
  ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle'
  lines.forEach((text,j)=>{
   const size=Math.floor(Math.min(c.height*.65/lines.length,870/Math.max(2,text.length)))
   ctx.font='bold '+size+'px "Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif'
   ctx.fillText(text,512,(j+.54)*c.height/lines.length,928)
  })
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const material=new T.MeshStandardMaterial({map:tex,roughness:.75,userData:{fieldOwned:true}})
  material.addEventListener('dispose',()=>tex.dispose())
  const face=mesh(p,new T.PlaneGeometry(w,h),material,x,y,z)
  face.castShadow=false;return face
 }
 function cone3D(p,x,z){
  box(p,x,.026,z,.395,.053,.395,tire)
  for(let i=0;i<6;i++)mesh(p,new T.CylinderGeometry(.15-.021*(i+1),.15-.021*i,.107,24),i===2||i===4?white:orange,x,.104+i*.107,z)
  cyl(p,x,.695,z,.025,.013,black);contact(p,x,.007,z,.84,.84,.57)
 }
 function fence(p,from,to,z,h){
  const n=Math.ceil((to-from)/1.92),span=(to-from)/n
  for(let i=0;i<=n;i++){
   const x=from+i*span
   box(p,x,.127,z,.315,.254,.403,cc);cyl(p,x,h/2,z,.036,h,zinc)
   cyl(p,x,h,z,.049,.071,yellow)
   if(i===n)break
   for(const y of [.305,h-.09])box(p,x+span/2,y,z,span,.043,.043,zinc)
   for(let k=1;k<15;k++)box(p,x+k*span/15,h/2+.105,z,.01,h-.39,.013,steel)
   for(let k=0;k<5;k++)box(p,x+.5*span,.46+(h-.68)*k/4,z,span,.012,.018,steel)
  }
 }
 function shed(p,x,z,scale){
  const a=grp(p,x,0,z);a.scale.setScalar(scale)
  const W=(...args)=>box(a,...args)
  W(0,.149,0,6.62,.30,3.32,cc)
  W(0,1.537,0,6.4,2.5,3.19,0xd6d5ca)
  W(0,2.87,0,6.72,.19,3.46,teal)
  for(let j=-24;j<=24;j++)W(j*.132,1.533,1.605,.019,2.49,.016,0xb9b8ab)
  for(let k of [-3.16,-1.182,1.182,3.16])W(k,1.519,1.621,.093,2.45,.084,zinc)
  for(const side of [-1,1]){
   const xx=2.165*side
   W(xx,1.727,1.663,1.677,1.105,.082,steel2)
   for(let i of [-1,1])W(xx+i*.393,1.727,1.714,.755,.986,.04,glass)
   W(xx,2.376,1.802,1.905,.044,.485,zinc)
   W(xx,1.173,1.724,1.785,.051,.246,white)
   for(let j=-4;j<=4;j++)W(xx+j*.18,1.727,1.742,.011,.976,.01,0x526573)
   W(side*3.212,1.51,1.657,.067,2.87,.071,zinc)
  }
  W(0,1.385,1.656,1.835,2.236,.078,steel)
  for(let j of [-1,1]){
   W(j*.445,1.377,1.71,.846,2.117,.044,white)
   W(j*.445,1.715,1.745,.731,1.197,.03,glass)
   W(j*.147,1.129,1.781,.031,.331,.047,steel2)
  }
  W(0,.133,1.971,2.08,.267,.629,cc)
  W(0,.071,2.4,2.263,.141,.364,cc)
  W(2.27,.672,1.921,1.096,.699,.534,white)
  cyl(a,2.119,.67,2.207,.286,.037,steel,2)
  for(let j=-4;j<=4;j++)W(2.132,.67+j*.058,2.237,.582,.011,.011,white)
 }
 B(0,-.202,-3.45,52,.402,14.508,asph)
 B(0,-.151,8.129,52,.401,8.674,cc)
 for(let i=-11;i<=11;i++)B(i*1.39,.052,8.142,.012,.005,8.656,steel)
 B(0,.006,3.259,35,.008,.051,cream)
 B(0,.006,3.393,35,.008,.042,cream)
 for(let j=-17;j<=17;j++)B(j*.41,.014,3.69,.012,.021,.154,steel)
 B(0,.013,3.679,14.376,.019,.156,0x414b52)
 for(let j=-70;j<70;j++)B(j*.102,.026,3.68,.014,.007,.133,zinc)
 for(let s of [-1,1]){
  const k=s*(traffic?8.073:5.91)
  C(k,2.752,-4.609,.088,5.493,steel2)
  C(k,.499,-4.609,.158,.991,steel)
  B(k,5.294,-4.214,.066,.087,1.014,steel)
  B(k,5.349,-3.74,.504,.161,.211,black)
  B(k,5.258,-3.74,.448,.033,.187,cream)
 }
 for(const x of [-8.1,-6.745,...(traffic?[8.216]:[6.621,7.984])])cone3D(shell,x,2.53)
 shed(shell,-5.12,-8.35,1.21)
 if(!traffic)shed(shell,5.71,-8.195,1.157)
 fence(shell,-15,-8.113,-5.373,1.661);fence(shell,-1.747,traffic?1.732:3.286,-5.373,1.661)
 if(!traffic)fence(shell,8.159,15,-5.373,1.661)
 B(0,-.216,-15.081,52,.39,8.85,rock)
 batch(shell)
 if(traffic){
  const yard=grp(front);yard.name='展示用の工事区間と供用道路'
  const A=(...a)=>box(yard,...a)
  // 道路の縁、側溝、路面、切削面を別に作る。
  // 通行空間は見学通路と重ならないように奥で右にカーブし、画面外まで連続させる。
  A(4.52,-.031,4.002,4.55,.204,20.004,asph)
  for(let s of [-1,1]){
   A(4.52+s*1.943,.078,4.002,.096,.011,20.004,cream)
   A(4.52+s*2.143,.097,4.002,.234,.085,20.004,cc)
   for(let j=0;j<20;j++)A(4.52+s*2.143,.142,-5.52+j,.231,.01,.013,black)
  }
  for(let j=0;j<6;j++)A(4.52,.078,-4.516+3.276*j,.1,.014,1.282,cream)
  const arc=(r,t)=>[12.52-r*cos(t),-6-r*sin(t)]
  function stripArc(r,w,y,h,m,j){
   const step=pi/48,t=(j+.5)*step,[x,z]=arc(r,t)
   A(x,y,z,w,h,2*(r+w*.5)*Math.tan(step*.5)+.001,m).rotation.y=-t
  }
  for(let j=0;j<24;j++){
   stripArc(8,4.55,-.031,.204,asph,j)
   if(j%6<=1)stripArc(8,.119,.078,.011,cream,j)
   for(const side of [-1,1]){
    stripArc(8+1.943*side,.096,.078,.011,cream,j)
    stripArc(8+2.14*side,.232,.097,.085,cc,j)
    if(j%3===0){
     const [x,z]=arc(8+2.233*side,j*pi/48)
     cyl(yard,x,.468,z,.058,.723,zinc)
     cyl(yard,x,.862,z,.072,.071,cream)
     cyl(yard,x,.744,z,.061,.083,orange)
    }
   }
  }
  A(20.019,-.031,-14,15,.204,4.55,asph)
  for(const side of [-1,1]){
   A(20.019,.078,-14-1.943*side,15,.011,.096,cream)
   A(20.019,.097,-14-2.143*side,15,.085,.234,cc)
  }
  for(let j=0;j<4;j++)A(13.212+j*3.276,.078,-14,1.282,.011,.105,cream)
  A(-3.144,.008,-1.279,7.296,.018,4.416,fresh)
  A(-3.145,.022,.934,7.288,.023,.055,0x353332)
  for(let j=-4;j<=4;j++){
   const x=6.93,z=j*1.88+2.2
   cyl(yard,x,.382,z,.074,.762,zinc)
   A(x,.681,z,.091,.151,.117,steel)
  }
  for(let k of [-1,1])A(6.848,.648+.065*k,2.2,.065,.159,15.576,white).rotation.z=k*.361
  for(let z of [-4.21,-2.615,-1.02,.575,2.17])cone3D(yard,2.073,z)
  for(let x of [-6.18,-4.998,-.69,.359])cone3D(yard,x,1.496)
  for(const x of [-4.138,-1.48]){
   for(const s of [-1,1]){
    const z=1.597+s*.288
    beam(yard,[x,.069,z],[x,1.022,1.597],.071,.066,zinc)
    A(x,.049,z,.27,.098,.183,tire)
   }
   A(x,.332,1.592,.078,.649,.087,steel)
   A(x,.48,1.597,.116,.054,.78,zinc)
   cyl(yard,x,1.156,1.597,.075,.178,0xe5780e)
  }
  A(-2.809,.795,1.597,3.07,.437,.104,white)
  for(let i=0;i<9;i++)A(-4.127+i*.331,.794,1.656,.146,.392,.014,0xe45027).rotation.z=-.378
  for(let x of [-4.138,-1.48])cyl(yard,x,.78,1.682,.026,.027,steel2,2)
  A(-2.83,.801,1.707,1.128,.406,.039,0x08436d)
  panel3D(yard,-2.83,.802,1.73,1.06,.363,'#164a76','#ffffff',['工 事 中'])
  for(let i=0;i<3;i++){
   cyl(yard,-6.314,.319,-3.71+i*.694,.314,1.956,cc,1)
   cyl(yard,-5.328,.319,-3.71+i*.694,.24,.012,black,1)
  }
  batch(yard)
  // ダンプトラックのキャブ、荷台、フレーム、サイドガード、泥よけ。
  const truck=grp(front,-2.746,.025,-1.944);truck.name='運搬用ダンプトラック'
  truck.rotation.y=-.252
  const D=(...a)=>box(truck,...a),K=(...a)=>cyl(truck,...a)
  contact(truck,0,.009,0,6.789,2.911,.79)
  for(const s of [-1,1]){
   D(.005,.615,.414*s,5.725,.222,.126,0x384043)
   for(const x of [-1.945,-1.011,1.796]){
    const r=.449,z=.891*s
    K(x,.45,z,r,.33,tire,2)
    for(let i=-2;i<=2;i++)K(x,.45,z+.056*i,.457,.04,0x303334,2)
    K(x,.45,z+.164*s,.365,.052,black,2)
    K(x,.45,z+.196*s,.274,.031,zinc,2)
    K(x,.45,z+.214*s,.157,.052,steel,2)
    boltRing(truck,x,.45,z+.241*s,.129,steel2,8)
    D(x,.96,z,.963,.042,.445,steel)
    D(x-.466,.706,z,.046,.497,.354,tire)
    contact(truck,x,.016,z,1.16,.715,.98)
   }
   for(const y of [.439,.647])D(.291,y,s*.906,1.493,.067,.055,steel2)
   for(const x of [-.314,.917])D(x,.623,s*.872,.057,.554,.056,steel2)
   D(.375,.698,s*.642,.91,.477,.411,steel)
   D(-.839,1.639,s*.992,3.723,1.011,.091,0x4b7f8e)
   for(let j=0;j<6;j++)D(-2.59+j*.699,1.64,s*1.041,.052,1.068,.063,0x71a0a8)
   for(let y of [1.122,2.131])D(-.832,y,1.052*s,3.829,.069,.067,zinc)
   for(let j=0;j<4;j++)D(-2.41+j*.988,1.203,1.049*s,.245,.037,.02,0xffdf96)
  }
  D(-.811,1.039,0,3.81,.16,2.019,steel)
  D(-2.685,1.644,0,.109,1.045,2.094,0x437084)
  D(-.828,2.141,0,3.646,.092,1.968,0x486756)
  D(1.02,1.903,0,.085,1.617,2.12,0x457481)
  D(-2.768,.523,0,.164,.194,2.127,zinc)
  fillet(truck,1.949,1.318,0,1.603,.721,2.071,.072,white)
  D(1.965,2.039,0,1.48,.879,1.932,glass)
  fillet(truck,1.927,2.538,0,1.638,.169,2.083,.051,white)
  D(1.963,1.538,0,1.6,.151,2.083,teal)
  for(let s of [-1,1]){
   for(let x of [1.203,1.514,2.674])D(x,2.038,.983*s,.081,.943,.099,white)
   D(1.614,1.491,1.053*s,.181,.036,.044,black)
   rod(truck,[2.495,2.303,1.011*s],[2.714,2.303,1.29*s],.024,black)
   fillet(truck,2.724,2.13,1.29*s,.105,.335,.207,.024,black)
   D(2.819,.978,.732*s,.047,.16,.406,cream)
   D(2.827,.972,.965*s,.046,.182,.091,orange)
   D(2.62,.695,.713*s,.164,.172,.398,white)
   rod(truck,[2.728,1.699,.803*s],[2.729,1.826,.153*s],.013,black)
  }
  D(2.724,.836,0,.188,.36,2.1,steel2)
  D(2.776,1.261,0,.014,.457,1.364,tire)
  for(let i=0;i<6;i++)D(2.795,1.08+i*.07,0,.031,.029,1.349,zinc)
  D(2.841,.784,0,.043,.158,.371,0xf1f1de)
  batch(truck)
  const worker=person(front,1.155,.001,.74,-.935,true)
  worker.g.name='交通誘導の担当者を表す模型'
  worker.pose(0,0,.29,.65)
  const wand=worker.arms[1].elbow
  cyl(wand,0,-.442,0,.03,.232,tire)
  cyl(wand,0,-.693,0,.036,.34,0xec5522)
  cyl(wand,0,-.866,0,.036,.026,cream)
  for(const s of [-1,1]){
   box(worker.torso,s*.167,.306,0,.041,.322,.424,0xe3e336)
   box(worker.torso,s*.193,.269,0,.018,.059,.428,cream)
  }
  g.protectionStep=t=>{
   worker.head.rotation.y=.504*sin(.986*t)
   worker.arms[1].rotation.z=.105;worker.arms[1].elbow.rotation.z=.128
   worker.arms[0].rotation.z=.18+.065*sin(1.6*t)
  }
  focus=[-.93,1.277,-.451];g.protectionStep(0);return
 }

 // 研修会場。説明者は教材板に向き、受講者と記録係を別々の関節で動かす。
 const shape=grp(front);shape.name='研修資料とホワイトボード'
 const Q=(...a)=>box(shape,...a)
 const boardX=-.652
 for(let x of [-2.425,1.12]){
  Q(x,1.415,-1.278,.074,2.743,.074,steel2)
  Q(x,.145,-1.278,.146,.103,1.079,steel)
  for(let s of [-1,1])cyl(shape,x,.061,-1.278+s*.439,.063,.053,tire,1)
 }
 Q(boardX,1.839,-1.279,3.501,1.948,.086,steel)
 Q(boardX,1.839,-1.225,3.401,1.848,.035,0x164a40)
 Q(boardX,.914,-1.138,3.445,.054,.174,steel2)
 panel3D(shape,-.657,2.48,-1.191,2.964,.397,'#17443e','#ffedb5',['工事中の安全確保'])
 for(const s of [-1,1]){
  Q(-1.714,1.774,-1.186,s===1?.203:.802,s===1?.802:.203,.022,cream)
 }
 for(const [i,name] of ['安全教育の計画','研修・訓練','記録と提示'].entries()){
  panel3D(shape,-.064,2.076-.359*i,-1.179,1.742,.286,'#17443e','#f2f5ef',[name])
  Q(-1.031,2.076-.359*i,-1.178,.071,.075,.019,yellow)
 }
 for(let j=0;j<3;j++)cyl(shape,-.944+j*.202,.956,-1.123,.017,.164,[white,yellow,orange][j],1)
 Q(.489,.991,-1.119,.201,.081,.111,0x86978c)
 function table(x,z,tag){
  Q(x,.834,z,1.909,.068,.935,0xd5bc8c)
  Q(x,.788,z,1.882,.051,.912,steel2)
  for(let side of [-1,1]){
   for(let s of [-1,1]){
    Q(x+s*.782,.41,z+side*.347,.044,.779,.046,steel)
    Q(x+s*.782,.032,z+side*.347,.078,.053,.08,tire)
   }
   Q(x+side*.782,.317,z,.046,.036,.693,steel)
  }
  Q(x+.109,.888,z-.086,.77,.035,.507,white)
  for(let i=0;i<5;i++)Q(x+.119,.911,z-.235+i*.061,.48-i*.029,.008,.011,steel)
  Q(x-.677,.934,z-.02,.339,.142,.52,teal)
  Q(x-.685,.941,z,.344,.114,.514,cream)
  Q(x-.677,1.012,z-.02,.343,.014,.521,teal)
  Q(x-.677,1.023,z-.016,.272,.007,.077,white)
  const sign=grp(shape,x,.997,z+.341);sign.rotation.x=-.25
  box(sign,0,0,0,1.138,.272,.055,blue)
  panel3D(sign,0,0,.032,1.107,.24,'#174659','#ffffff',[tag])
  contact(shape,x,.009,z,2.812,1.727,.6)
 }
 table(-3.391,1.454,'施工計画書')
 table(3.277,1.185,'研修の記録')
 const folder=grp(shape,-3.394,1.282,1.526);folder.rotation.x=-.283
 box(folder,0,0,0,.716,.831,.052,teal)
 box(folder,0,0,.032,.63,.756,.019,0xfffbec)
 for(let i=0;i<7;i++)box(folder,-.016,.098-i*.058,.045,.486-.014*i,.008,.005,0x526977)
 panel3D(folder,0,.214,.054,.553,.117,'#fffbec','#254455',['安全教育・訓練'])
 const pad=grp(shape,3.42,1.051,1.054);pad.rotation.x=-1.127
 box(pad,0,0,0,.667,.64,.044,navy);box(pad,0,0,.025,.599,.568,.009,cream)
 for(let j=0;j<6;j++)box(pad,0,.168-.066*j,.036,.481,.009,.003,steel)
 for(let j=0;j<3;j++)box(pad,-.211+.232*j,0,.036,.009,.388,.003,steel)
 // 教材映像用の小型カメラ
 const stand=grp(shape,-3.434,0,-.611)
 for(let j=0;j<3;j++)rod(stand,[0,1.106,0],[.372*cos(2*pi*j/3),0,.372*sin(2*pi*j/3)],.021,steel)
 cyl(stand,0,1.219,0,.051,.284,black)
 box(stand,0,1.416,0,.364,.221,.183,black);cyl(stand,.179,1.416,0,.083,.187,black,1)
 cyl(stand,.276,1.416,0,.067,.019,glass,1)
 for(let x of [-4.868,4.724])for(let z of [-1.514,1.964])cone3D(shape,x,z)
 batch(shape)
 const teacher=person(front,1.768,.002,-.763,-2.943,true)
 teacher.g.name='研修講師'
 teacher.pose(0,0,.128,.335)
 const hand=teacher.arms[0].elbow
 rod(hand,[0,-.292,0],[0,-1.125,0],.014,zinc);ball(hand,0,-1.128,0,.033,.034,.033,orange)
 const listeners=[[-1.941,.388,.997],[-.713,1.285,1.411],[.593,1.327,1.826],[1.514,.668,2.123]].map(([x,z,a])=>{
  const w=person(front,x,.002,z,a)
  w.g.name='受講する作業員';w.pose(0,0,.134,.375);return w
 })
 const clerk=person(front,3.425,.002,.541,-1.573,true)
 clerk.g.name='実施状況の記録';clerk.pose(0,0,.406,.66)
 const pen=clerk.arms[0].elbow
 rod(pen,[.061,-.206,0],[-.028,-.403,0],.011,navy)
 // 現場出入口。鉄柱、折戸と可動部、架空線、調査用ポールを独立して表現。
 const entry=grp(gate);entry.name='現場境界と引込柱'
 const E=(...a)=>box(entry,...a),U=(...a)=>cyl(entry,...a)
 fence(entry,-14,-1.533,-.283,1.927);fence(entry,2.97,14,-.283,1.927)
 for(const x of [-1.532,2.961]){
  E(x,1.179,-.298,.22,2.362,.215,zinc)
  E(x,.221,-.298,.433,.443,.425,cc)
  E(x,2.361,-.298,.259,.064,.24,steel)
  for(let i=0;i<3;i++)E(x,.51+.287*i,-.185,.228,.129,.014,yellow)
 }
 for(let i=0;i<=8;i++){
  const x=-1.418+i*.531
  E(x,1.016,-.267,.046,1.784,.071,steel2)
  if(i<8){
   for(let s of [-1,1])beam(entry,[x,.97+s*.711,-.245+s*.024],[x+.531,.97-s*.711,-.245+s*.024],.04,.032,zinc)
  }
  for(let j of [-1,0,1])U(x,.972+j*.709,-.207,.031,.029,steel,2)
  if(i%2===0)U(x,.082,-.269,.082,.116,tire,2)
 }
 E(.679,1.264,-.163,1.695,.741,.054,cream)
 panel3D(entry,.679,1.279,-.126,1.59,.63,'#f5f1e6','#b23928',['関係者以外','立入禁止'])
 for(let x of [-3.11,8.99]){
  U(x,2.923,-1.165,.122,5.843,cc)
  for(let y of [1.6,4.48,5.127])U(x,y,-1.165,.131,.081,steel)
  for(let k=0;k<5;k++)U(x,.34+.223*k,-1.165,.139,.19,k%2?black:yellow)
  E(x,4.501,-1.165,.101,.095,1.445,steel)
  for(let j=-1;j<=1;j++){
   const z=-1.165+j*.555
   U(x,4.63,z,.048,.232,steel2)
   for(let k=0;k<3;k++)U(x,4.596+k*.065,z,.08,.032,cream)
  }
 }
 for(let j=-1;j<=1;j++){
  const at=t=>[-3.11+12.1*t,4.771-.294*4*t*(1-t),-1.165+j*.555]
  for(let i=0;i<12;i++)rod(entry,at(i/12),at((i+1)/12),.017,tire)
 }
 for(let k=0;k<3;k++)E(-4.72,1.133+k*.23,-.244,1.436,.068,.034,cream)
 for(let x of [-2.946,-1.716,4.571])cone3D(entry,x,1.702)
 batch(entry)
 const observer=person(gate,2.63,0,1.048,-2.87,true)
 observer.g.name='現場の巡視';observer.pose(0,0,.366,.917)
 const check=grp(observer.g,.449,1.168,.01);check.rotation.z=.46
 box(check,0,0,0,.31,.029,.398,blue);box(check,0,.018,0,.267,.011,.366,cream)
 for(let i=0;i<6;i++)box(check,-.102+.041*i,.026,0,.006,.008,.276,steel)
 for(let i=0;i<2;i++)observer.grip(i,observer.g,.386,1.164,i?.194:-.194)
 g.protectionStep=t=>{
  teacher.arms[0].rotation.z=1.431+.243*sin(1.642*t);teacher.arms[0].elbow.rotation.z=.286
  teacher.head.rotation.y=.211+.249*sin(.981*t)
  listeners.forEach((o,i)=>{o.head.rotation.z=.065+.039*sin(1.636*t+i);o.head.rotation.y=.131*cos(.853*t+i)})
  clerk.head.rotation.z=-.335;clerk.arms[0].elbow.rotation.z=.604+.075*sin(t*4.946)
  observer.head.rotation.z=.037+.331*cos(t*.93)
  observer.head.rotation.y=.271*sin(t*.776)
 }
 g.protectionStep(0);gate.visible=false
 focus=[-.581,1.614,-1.112]
}


function machineYard(g){
 const site=grp(g),dig=grp(g),paving=grp(g)
 site.name='建設機械の展示ヤード';dig.name='バックホウの比較';paving.name='転圧コンクリート舗装の機械'
 g.yard=site;g.dig=dig;g.paving=paving
 const accent=0xeeb63d,paint=0x287e87,ink=0x2b373e,silver=0xa1aca8,cream=0xebe9d9
 const B=(...a)=>box(site,...a),C=(...a)=>cyl(site,...a)
 // 手前は見学通路。奥は格納庫、シャッター、鋼材ラック、屋外照明。
 B(0,-.215,-2.601,48,.423,14.36,asph)
 B(0,-.261,5.85,40,.587,4.19,cc)
 for(let j=-7;j<=7;j++)B(j*1.41,.0331,5.85,.011,.003,4.19,0x837d6a)
 for(const x of [-5.175,5.175]){
  B(x,.001,-1.56,.055,.009,7.71,cream)
  C(x*1.36,2.755,-2.82,.051,5.5,silver)
  C(x*1.36,.551,-2.82,.114,1.1,ink)
  for(let j=0;j<4;j++)C(x*1.36,.185+j*.229,-2.82,.118,.108,accent)
  B(x*1.36,5.481,-2.82,.099,.077,1.22,ink)
  for(let z of [-2.29,-3.316])B(x*1.36,5.547,z,.706,.092,.41,cream).rotation.x=.3
 }
 B(0,.005,2.268,15,.014,.066,accent)
 B(0,.005,2.422,15,.014,.031,cream)
 for(let x of [-6.43,-5.4,5.4,6.43]){
  B(x,.034,2.788,.349,.076,.34,ink)
  for(let i=0;i<6;i++)C(x,.11+i*.108,2.788,.139-.021*i,.109,i===2||i===4?cream:orange)
 }
 for(let side of [-1,1]){
  const x=side*12.3
  B(x,2.33,-8.73,13,4.66,5.13,0xbbc2bf)
  B(x,4.69,-8.61,13.31,.132,5.75,0x637275)
  B(x,4.252,-6.123,13,.48,.119,paint)
  B(x,.217,-6.121,13,.434,.123,0x66706e)
  for(let k=-1;k<=1;k++){
   const a=x+k*4.21
   B(a,1.896,-6.003,3.565,3.789,.148,ink)
   B(a,1.855,-5.898,3.316,3.682,.061,0x899798)
   for(let i=0;i<31;i++)B(a,.127+i*.115,-5.853,3.312,.021,.046,0x6b7a7c)
   for(let i=-1;i<=1;i++)B(a+i*.914,2.823,-5.833,.79,.387,.051,0x374751)
  }
 }
 for(let j=0;j<18;j++){
  const x=(j-8.5)*.63
  B(x,.201,-6.72,.631,.402,.2,cc)
  C(x,1.052,-6.72,.024,1.91,0x64777a)
  for(let i=-3;i<=3;i++)B(x+.082*i,1.189,-6.73,.006,1.537,.007,0x7b8e8f)
 }
 for(let j=0;j<=13;j++)B(0,.444+.118*j,-6.73,11.024,.011,.013,0x7b8e8f)
 for(let j=0;j<5;j++){
  const x=-4.892+j*.57
  C(x,.289,-4.88,.282,.914,cc,2)
  C(x,.289,-4.418,.198,.018,0x393d39,2)
 }
 batch(site)
 const track=[[-3.71,.665,-.26],[.572,.942,-.345]]
 const lifts=[]
 for(const [j,[x,scale,z]] of track.entries()){
  const carrier=grp(dig,x,.012,z)
  carrier.name=j?'大きい側のバックホウ':'小さい側のバックホウ'
  const solve=excavator(carrier),base=carrier.children[0]
  base.rotation.y=-.298;base.position.z=0
  carrier.scale.setScalar(scale)
  for(const side of [-1,1]){
   for(let k=0;k<2;k++)box(base,-.98+.33*k,1.986,.961*side,.21,.062,.027,cream)
   for(let k=0;k<8;k++)box(base,-.971+.259*k,.618,.74*side,.123,.017,.4,0x494b43)
  }
  lifts.push(t=>{
   const lift=.5-.5*cos(1.142*t)
   solve(0,0,{pitch:.08-.301*lift,z:.384-.296*lift,y:.829+.688*lift})
  })
 }
 // フィニッシャは接写でホッパと後端の幅広い部分が見分けられる方向に置く。
 const paver=grp(paving,-3.435,0,-.033);paver.rotation.y=-.589;paver.scale.setScalar(.865);paver.name='アスファルトフィニッシャ'
 const F=(...a)=>box(paver,...a),P=(...a)=>cyl(paver,...a),R=(...a)=>rod(paver,...a)
 for(const s of [-1,1]){
  const z=.708*s
  F(0,.301,z,1.998,.562,.375,tire)
  for(const x of [-1.01,1.01])P(x,.308,z,.289,.376,tire,2)
  for(let j=-3;j<=3;j++){
   P(j*.309,.29,s*.894,.137,.061,steel,2)
   P(j*.309,.29,s*.926,.055,.027,ink,2)
  }
  for(let j=-9;j<=9;j++)for(const y of [.044,.568])F(.123*j,y,z,.094,.067,.413,black)
  F(-.93,1.726,s*.581,.061,1.999,.058,ink)
  F(1.491,.987,s*.856,1.577,.806,.103,paint).rotation.x=s*.622
  F(1.494,1.322,s*1.094,1.618,.083,.081,cream)
  F(.909,1.041,s*.613,.161,.64,.802,paint)
  for(let j=0;j<6;j++)P(1.04+j*.213,.767,s*.189,.063,.281,steel,2)
  R([-.332,.827,z],[-1.804,.339,s*.905],.082,ink)
  R([-.861,1.239,z],[-1.688,.381,s*.911],.044,steel2)
  F(-1.79,.242,s*1.431,.563,.402,.094,paint)
  R([-1.94,.328,s*1.376],[-1.94,1.092,s*1.376],.021,ink)
  F(-1.94,1.037,s*1.376,.248,.162,.151,ink)
  for(let k=0;k<4;k++)F(-1.25+.192*k,.912,s*.747,.09,.183,.038,ink)
 }
 F(-.25,.887,0,2.2,.653,1.465,paint);F(.17,1.347,0,1.12,.356,1.123,paint)
 for(let k=0;k<9;k++)F(-.334+k*.121,1.523,0,.05,.04,.869,ink)
 F(1.408,.655,0,1.67,.187,1.479,steel)
 F(2.222,.597,0,.115,.209,1.659,paint)
 P(2.37,.384,0,.093,1.642,ink,2)
 F(-1.847,.149,0,.664,.28,3.014,steel)
 F(-1.923,.052,0,.64,.076,3.06,ink)
 F(-1.522,.386,0,.298,.167,2.856,paint)
 for(let j=-9;j<=9;j++)F(-2.177,.18,j*.154,.048,.126,.063,steel2)
 F(-.757,2.743,0,1.94,.107,1.806,cream);F(-.757,2.677,0,1.959,.068,1.817,paint)
 F(-.911,1.392,.207,.51,.128,.573,ink);F(-1.163,1.631,.207,.093,.54,.563,ink)
 F(-.387,1.761,.221,.181,.167,.64,black).rotation.z=-.232
 P(-1.26,2.892,.556,.081,.199,orange)
 driver(paver,-.847,1.439,.225)
 contact(paver,0,.01,0,4.72,2.711,.887)
 batch(paver)
 const tandem=grp(paving,.235,0,.17);tandem.name='鉄輪ローラの外観例';tandem.rotation.y=-.427;tandem.scale.setScalar(.838)
 const drum=roller(tandem);drum(0);tandem.children[0].position.z=0
 const pneus=grp(paving,3.49,0,.12);pneus.name='タイヤローラ';pneus.rotation.y=-.793;pneus.scale.setScalar(.872)
 const Tbox=(...a)=>box(pneus,...a),Trod=(...a)=>rod(pneus,...a)
 const wheels=[]
 for(const side of [-1,1]){
  for(let k=0;k<(side===1?3:4);k++){
   const z=(k-(side===1?1:1.5))*.468
   const wheel=grp(pneus,side*.88,.49,z)
   wheels.push(wheel)
   cyl(wheel,0,0,0,.484,.426,tire,2)
   for(const sign of [-1,1]){
    cyl(wheel,0,0,sign*.209,.428,.037,black,2)
    cyl(wheel,0,0,sign*.226,.277,.019,yellow,2)
    cyl(wheel,0,0,sign*.24,.124,.026,steel,2)
    boltRing(wheel,0,0,sign*.243,.19,steel2,8)
   }
   contact(pneus,side*.88,.012,z,.728,.59,.866)
  }
  Tbox(-.76,2.063,side*.641,.069,1.803,.069,ink)
  Tbox(.82,.953,side*.766,1.251,.123,.095,yellow)
  Tbox(-.22,.927,side*.911,.629,.061,.302,steel)
  Trod([-.127,.951,side*.885],[-.127,1.91,side*.885],.022,ink)
  Trod([-.127,1.91,side*.885],[.482,1.91,side*.885],.022,ink)
  Trod([.482,1.91,side*.885],[.482,1.41,side*.885],.022,ink)
  Tbox(1.375,1.215,side*.546,.082,.132,.194,cream)
 }
 Tbox(0,1.148,0,2.658,.311,1.852,yellow)
 fillet(pneus,.737,1.498,0,1.176,.501,1.573,.093,yellow)
 for(let j=0;j<9;j++)Tbox(.317+.099*j,1.533,.791,.046,.196,.033,black)
 for(let j=0;j<4;j++)Tbox(1.328,1.344+j*.071,0,.032,.038,.814,ink)
 Tbox(-.338,2.986,0,1.816,.094,1.66,yellow);Tbox(-.621,1.527,.151,.518,.154,.621,black)
 Tbox(-.902,1.782,.151,.089,.551,.618,black)
 Trod([.128,1.423,.139],[-.038,2.033,.139],.055,ink)
 cyl(pneus,-.061,2.049,.139,.204,.035,ink)
 cyl(pneus,-.893,3.112,.584,.073,.165,orange)
 driver(pneus,-.571,1.61,.148)
 contact(pneus,0,.013,0,3.629,2.54,.719)
 g.plantStep=t=>{
  lifts.forEach(fn=>fn(t))
  const travel=.129*sin(1.21*t)
  drum(travel);tandem.children[0].position.z=0
  pneus.position.x=3.49+travel*.61;pneus.position.z=.12+travel*.623
  wheels.forEach(o=>o.rotation.z=-travel/.484)
 }
 g.plantStep(0)
 paving.visible=false
 focus=[.548,1.243,.221]
}

function coastSite(g){
 let state=922
 const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const tint=(src,c)=>{const m=src.clone();m.color.setHex(c);m.userData.fieldOwned=true;return m}
 const stone=tint(cc,0xaaa69d),dark=tint(cc,0x696e6c),wet=tint(rock,0x4d6762)
 const ink=0x273539,amber=0xe4ad32,paint=0xf4f0dc,red=0xb6301c
 const shared=grp(g),shore=grp(g),port=grp(g)
 g.bay=shared;g.beach=shore;g.port=port
 shared.name='沿岸の水面と岬';shore.name='海岸の突堤と離岸堤';port.name='港の桟橋と船揚場と防波堤'
 let root=shared
 const B=(...a)=>box(root,...a),C=(...a)=>cyl(root,...a),L=(...a)=>rod(root,...a)
 // 水面は細かなうねりと沖へ変わる色を頂点に保存。陸の背景は岬の低い尾根で閉じる。
 const sea=new T.PlaneGeometry(1,1,264,180),pos=sea.attributes.position,cols=[],c=new T.Color()
 const height=(x,z)=>-.54+.021*sin(7*z+1.8*sin(x*1.64))+.018*sin(x*3-z*4.73)+.012*cos(x*5+z*17.7)
 for(let j=0;j<pos.count;j++){
  let x=pos.getX(j)*2,z=pos.getY(j)+.5
  x=x*12+x**5*86;z=6-z*18-z**5*104
  pos.setXYZ(j,x,height(x,z),z)
  c.setHex(0x4fafa6).lerp(new T.Color(0x1f5874),cl((4-z)/13)).multiplyScalar(.79+.19*r()+.136*cos(x*1.2+z*1.7))
  cols.push(c.r,c.g,c.b)
 }
 sea.setAttribute('color',new T.Float32BufferAttribute(cols,3));sea.computeVertexNormals()
 const surf=new T.MeshStandardMaterial({vertexColors:true,roughness:.263,metalness:.16,envMap:env,envMapIntensity:.68})
 surf.userData.fieldOwned=true
 const ocean=mesh(root,sea,surf,0,0,0);ocean.castShadow=false
 const reefGeo=new T.IcosahedronGeometry(1,1)
 // 海を見下ろす視点でも水平線と空が連続するようにする。
 const dome=new T.SphereGeometry(84,88,122),dp=dome.attributes.position,hues=[]
 for(let j=0;j<dp.count;j++){
  const x=dp.getX(j),y=dp.getY(j),z=dp.getZ(j),a=Math.atan2(x,z)
  const mist=cl((y+.2)/15),cloud=cl((sin(a*17+.53*y)+.56*cos(a*27-1.6*y)+.41*sin(a*64+y*2.2)+.312*cos(y-a*114)-.38)*.68)
  c.setHex(0xe2eef2).lerp(new T.Color(0x6ca7cf),mist).lerp(new T.Color(0xf9fafa),cloud*sm((y-1)/5)*.74)
  hues.push(c.r,c.g,c.b)
 }
 dome.setAttribute('color',new T.Float32BufferAttribute(hues,3))
 const air=new T.MeshBasicMaterial({side:T.BackSide,vertexColors:true,fog:false})
 air.userData.fieldOwned=true
 const vault=mesh(shared,dome,air,0,0,0);vault.castShadow=vault.receiveShadow=false
 const bush=new T.IcosahedronGeometry(1,0)
 for(let side of [-1,1]){
  const land=new T.PlaneGeometry(1,1,132,34),lp=land.attributes.position,tints=[]
  const ridge=(u,v)=>{
   const outline=.59+.22*cos(u*29)+.124*sin(u*67)+.05*cos(u*154)
   return [side*(4.63+39*u+2.52*v),-1.06+Math.pow(u,.41)*(2.1+4.74*outline)*sin(v*pi),-36+19*u+13*v+.54*cos(u*45)]
  }
  for(let j=0;j<lp.count;j++){
   const u=lp.getX(j)+.5,v=.5-lp.getY(j)
   const p=ridge(u,v)
   lp.setXYZ(j,p[0],p[1]+r()*.159,p[2])
   c.setHex(0x415b50).lerp(new T.Color(0x799174),r()*.65).multiplyScalar(.83+.15*r())
   tints.push(c.r,c.g,c.b)
  }
  land.setAttribute('color',new T.Float32BufferAttribute(tints,3));land.computeVertexNormals()
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide,flatShading:true});m.userData.fieldOwned=true
  const bluff=mesh(root,land,m,0,0,0);bluff.castShadow=false
  for(let j=0;j<930;j++){
   const u=r()**1.36,v=.37+r()*.57
   const p=ridge(u,v)
   if(p[1]<-.31)continue
   const s=.128+r()*.347
   const o=mesh(root,bush,[0x3e5648,0x556a52,0x54715c,0x728367][j%4],...p)
   o.scale.set(s*1.13,s*(.69+r()),s*.93)
  }
 }
 for(let j=0;j<480;j++){
  const x=(r()-.5)*40,z=-r()*21+3.71
  B(x,height(x,z)+.017,z,.041+r()**3*.439,.003,.009+r()*.021,j%7?0x8abcbe:0xdbe8dc).rotation.y=.2*r()-.1
 }
 // 岸正面の作業床、見学位置と波打ち際を分ける。
 B(0,-.62,5.18,37,1.29,2.61,stone)
 B(0,-.276,3.887,37,.161,.068,dark)
 root=shore
 const shoreZ=x=>1.8+.37*sin(x*.76)+.3*cos(x*.46)
 const beach=new T.PlaneGeometry(1,1,155,26),ps=beach.attributes.position
 for(let k=0;k<ps.count;k++){
  const x=ps.getX(k)*38,t=ps.getY(k)+.5
  ps.setXYZ(k,x,.027-.961*t+.014*r(),4.22-t*(4.22-shoreZ(x))*1.58)
 }
 beach.computeVertexNormals();mesh(root,beach,tint(sand,0xd6bb8a),0,0,0)
 for(let j=0;j<440;j++){
  const x=(r()-.5)*24,z=shoreZ(x)+r()*.28+.043
  B(x,height(x,z)+.018,z,.05+r()*.31,.008,.017+r()*.04,0xdce9d8).rotation.y=-.26*cos(x*.76)
 }
 const X=-.21
 B(X,-.34,-.268,2.262,1.221,7.824,dark)
 B(X,-.047,3.832,2.068,.506,.282,stone)
 // 天端被覆と両側の法面。模型で一か所だけ位置をずらし、天端には独立した模擬の線を置く。
 const theta=.68
 for(let i=0;i<12;i++){
  const z=3.46-i*.664
  for(let j=-1;j<=1;j++){
   const x=X+j*.672
   B(x,.321,z,.659,.228,.65,(i+j)%4?cc:stone)
   for(let dx of [-.197,.197]){
    C(x+dx,.433,z,.036,.008,0x635f55)
    C(x+dx,.436,z,.027,.008,0x464b47)
   }
  }
  for(const sign of [-1,1])for(let k=0;k<3;k++){
   const moved=i===5&&k===0&&sign===1
   const x=X+sign*(1.203+.43*k+(moved?.116:0)),y=.169-.348*k-(moved?.137:0)
   const o=B(x,y,z,.534,.2,.652,k===2?wet:k===1?stone:cc)
   o.rotation.z=-sign*theta-(moved?.135:0)
   if(moved){
    B(x-.139,y-.028,z,.539,.128,.656,dark).rotation.z=-theta
   }
  }
 }
 const crack=[[0,.251],[.031,.202],[-.021,.122],[.053,.061],[.032,.023],[.103,-.067],[.077,-.114],[.146,-.164],[.182,-.225],[.16,-.273]]
 for(let j=1;j<crack.length;j++){
  const q=k=>[X-.055+crack[k][0],.436,-1.188+crack[k][1]]
  L(q(j-1),q(j),.0095,0x423c35)
 }
 // 形の異なるコンクリートブロックを組み合わせた沖の堤体。
 const armGeo=new T.CylinderGeometry(.135,.223,.57,9)
 function armor(x,y,z,t,scale){
  const h=grp(root,x,y,z);h.rotation.set(.32+r(),t,.31*r());h.scale.setScalar(scale)
  for(let j=0;j<4;j++){
   const a=j*2*pi/3,v=j===3?V(0,1,0):V(.943*sin(a),-.333,.943*cos(a))
   const o=mesh(h,armGeo,y<-.3?wet:j%2?stone:cc,v.x*.23,v.y*.23,v.z*.23)
   o.quaternion.setFromUnitVectors(V(0,1,0),v)
  }
 }
 for(let start of [-10.51,1.19]){
  B(start+3.765,-.489,-8.01,7.88,.528,1.228,dark)
  for(let i=0;i<13;i++)for(let j=-1;j<=1;j++)
   armor(start+.626*i,-.023-.25*abs(j)+r()*.111,-8.01+j*.568+r()*.22,r()*6,1.121)
 }
 for(let j=0;j<112;j++){
  const x=(j%2?1.19:-10.51)+r()*7.48,z=-7.113+.4*r()
  B(x,height(x,z)+.02,z,.11+r()*.274,.009,.054,0xc1d6ce)
 }
 root=port
 // 防波堤の上部工、継目と灯標。桟橋と船揚場から水面を隔てる。
 for(let j=0;j<16;j++){
  const x=3.82-j*1.386
  B(x,-.307,-7.672,1.378,1.482,1.73,dark)
  B(x,.572,-7.672,1.375,.31,1.85,cc)
  B(x,.889,-8.418,1.376,.367,.337,stone)
  B(x,-.424,-6.804,1.367,.21,.039,wet)
  for(let k=0;k<2;k++)armor(x-.416+.773*k,-.279,-9.01,r()*5,1.225)
 }
 for(let j=0;j<7;j++){
  const z=-6.117+j*1.391
  B(-7.964,-.136,z,1.31,1.405,1.38,stone)
  B(-7.964,.63,z,1.438,.226,1.379,cc)
 }
 C(3.44,.839,-7.617,.564,.25,cc)
 C(3.44,1.747,-7.617,.312,1.727,red)
 C(3.44,2.591,-7.617,.483,.127,paint)
 C(3.44,2.836,-7.617,.164,.452,0xe1c495)
 C(3.44,3.114,-7.617,.221,.135,red)
 for(let i=0;i<10;i++){
  const a=2*pi*i/10,b=a+2*pi/10
  L([3.44+.43*cos(a),2.638,-7.617+.43*sin(a)],[3.44+.43*cos(a),2.857,-7.617+.43*sin(a)],.012,red)
  L([3.44+.43*cos(a),2.857,-7.617+.43*sin(a)],[3.44+.43*cos(b),2.857,-7.617+.43*sin(b)],.013,red)
 }
 // 杭と梁で支持された桟橋。係船柱と防舷材は模型の目印。
 function pier(x,z,w,d){
  B(x,.106,z,w,.186,d,cc)
  for(const side of [-1,1])B(x+side*(w/2-.067),.219,z,.084,.074,d,stone)
 }
 pier(-1.509,.837,1.517,6.407);pier(-1.509,-2.956,5.612,1.176)
 for(let i=0;i<5;i++){
  const z=3.46-i*1.362
  B(-1.509,-.078,z,1.47,.229,.256,stone)
  for(let x of [-2.065,-.953]){
   C(x,-.65,z,.116,1.11,dark)
   C(x,-.438,z,.122,.151,wet)
  }
 }
 for(let x of [-3.992,-2.71,-1.42,-.132,1.021]){
  for(let z of [-3.302,-2.562])C(x,-.477,z,.139,1.117,stone)
  B(x,-.062,-2.938,.327,.193,1.195,stone)
  B(x,-.049,-2.336,.175,.726,.137,ink)
  B(x,.218,-2.709,.29,.041,.282,ink)
  C(x,.334,-2.709,.072,.216,ink);C(x,.438,-2.709,.115,.043,amber)
 }
 for(let z of [-1.98,-.23,1.6,3.38]){
  C(-2.102,.318,z,.075,.237,ink);C(-2.102,.434,z,.121,.044,amber)
  B(-.726,-.104,z,.14,.653,.23,ink)
  C(-.881,.318,z,.075,.237,ink);C(-.881,.434,z,.121,.044,amber)
 }
 for(let z of [.46,.927]){
  C(-.578,-.02,z,.019,1.17,amber)
  L([-.578,.554,z],[-.811,.204,z],.019,amber)
 }
 for(let j=0;j<7;j++)L([-.578,.397-j*.149,.46],[-.578,.397-j*.149,.927],.017,amber)
 // 海に向かって連続して下がる斜路。
 const slope=-.238
 for(let i=0;i<11;i++){
  const z=3.671-.566*i,y=-.174+(z-3.671)*.2426
  B(2.413,y,z,2.441,.331,.579,y<-.535?wet:cc).rotation.x=slope
  for(let j=-2;j<=2;j++){
   const dz=j*.103
   B(2.413,y+.17+.2426*dz,z+dz,2.277,.013,.026,0x676d68).rotation.x=slope
  }
  for(let side of [-1,1])B(2.413+side*1.209,y+.188,z,.094,.101,.578,stone).rotation.x=slope
 }
 for(let i=0;i<10;i++){
  const x=4.388+i*.61
  B(x,-.297,3.687,.608,.812,.495,stone)
  B(x,.129,3.687,.606,.071,.28,i%2?ink:amber)
 }
 // 港内に停泊した作業船。係留施設の位置を見つけるための背景模型。
 const launch=grp(port,-3.71,-.538,.085)
 launch.name='港内の作業船';root=launch
 const hull=new T.BufferGeometry(),vertices=[]
 const sections=[[-1.72,.067,.732],[-1.293,.565,.578],[-.617,.659,.515],[.882,.664,.489],[1.404,.58,.481]]
 const strip=(a,b,c,d)=>vertices.push(...a,...b,...c,...c,...d,...a)
 for(let i=0;i<4;i++){
  const [za,wa,ha]=sections[i],[zb,wb,hb]=sections[i+1]
  for(let side of [-1,1]){
   strip([wa*side,ha,za],[wb*side,hb,zb],[wb*side*.77,-.17,zb],[wa*side*.77,-.17,za])
   L([wa*side,ha,za],[wb*side,hb,zb],.041,ink)
  }
  strip([wa,ha,za],[-wa,ha,za],[-wb,hb,zb],[wb,hb,zb])
 }
 strip([.58,.481,1.404],[-.58,.481,1.404],[-.445,-.17,1.404],[.445,-.17,1.404])
 hull.setAttribute('position',new T.Float32BufferAttribute(vertices,3));hull.computeVertexNormals()
 const paintHull=new T.MeshStandardMaterial({color:0xf0eee2,side:T.DoubleSide,roughness:.39});paintHull.userData.fieldOwned=true
 mesh(root,hull,paintHull,0,0,0)
 B(0,.857,-.218,.91,.674,1.13,paint)
 B(0,1.251,-.218,1.057,.12,1.286,0xf29d26)
 for(let side of [-1,1]){
  B(side*.452,1.048,-.22,.026,.268,.927,0x233940)
  B(side*.462,1.048,-.216,.037,.281,.037,paint)
  B(side*.218,1.048,.341,.377,.256,.029,0x233940)
  for(let z of [.76,-.45]){
   L([side*.649,.487,z],[side*.679,.192,z],.023,ink)
   C(side*.679,.219,z,.076,.223,0x31526a)
  }
 }
 C(.147,1.693,-.437,.022,.918,steel);C(.147,2.151,-.437,.049,.077,paint)
 B(.147,1.735,-.437,.581,.044,.074,steel)
 B(0,.685,1.181,.538,.387,.269,0x274453)
 const ring=mesh(root,new T.TorusGeometry(.147,.036,10,30),0xed5726,0,.861,.378)
 L([.602,.482,.951],[1.608,.93,1.515],.013,0xb4ab89)
 L([.524,.533,-1.248],[1.608,.93,-2.065],.014,0xb4ab89)
 // 船と水面は小さな周期変化だけに抑え、模型の部位は動かさない。
 g.seaStep=t=>{
  ocean.position.y=.013*sin(t*1.63);ocean.position.z=.043*sin(.86*t)
  launch.position.y=-.538+.019*cos(1.715*t);launch.rotation.z=.021*sin(1.782*t)
 }
 // 高い位置からも部材の下面が見えるように、場面別にバッチ化する。
 port.remove(launch);for(const o of [shared,shore,port,launch])batch(o);port.add(launch)
 port.visible=false
 focus=[-.21,.413,.12]
}

// 傾斜地の造成を切り開いて見せる架空の断面。縮尺、勾配、段数、資材の配置は設計値ではない。
function landSite(g){
 let seed=80417
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const tint=(m,h)=>{const a=m.clone();a.color.setHex(h);a.userData.fieldOwned=true;return a}
 const fill=new T.Group();fill.name='盛土と透水層'
 let layer=g
 const B=(...a)=>box(layer,...a),R=(...a)=>rod(g,...a)
 const local=tint(dirt,0x936248),earth=tint(sand,0xbd845a),turf=tint(sand,0x77874a),dark=tint(rock,0x706459)
 const ground=tint(dirt,0x99704c),hard=tint(rock,0x898882),ruts=tint(dirt,0xad7e51)
 const bulk=[0xc39668,0xb88959,0xd2a577,0xb88452,0xd9ad7a,0xc59466].map(x=>tint(dirt,x))
 const rockGeo=new T.IcosahedronGeometry(1,0),rockFine=new T.IcosahedronGeometry(1,1)
 const slab=1.29,face=1.45,depth=9.51
 const left=[-.13,-.13,-.706,-1.281,-1.849,-2.421]
 const height=[0,.205,.389,.617,.842,1.071,slab]
 const right=y=>4.936-1.548*y
 const cliff=[[-17,-.42],[17,-.42],[17,0],[left[0],0]]
 const horizon=[]
 for(let i=0;i<6;i++){
  const x=left[i],y=height[i],y1=height[i+1]
  if(i>1)cliff.push([x,y])
  cliff.push([x,y1])
  horizon.push([x,y,face+.043],[x,y1,face+.043])
 }
 cliff.push([-17,slab])
 function prism(points,z,d,m,label){
  const shape=new T.Shape()
  points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y))
  shape.closePath()
  const geo=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false})
  const o=mesh(layer,geo,m,0,0,z-d);o.name=label;return o
 }
 prism(cliff,face,depth,local,'盛土前の地盤の断面')
 g.benchEdge=horizon;layer=fill
 for(let i=0;i<6;i++){
  const x=left[i],y=height[i],top=height[i+1]
  prism([[x,y],[right(y),y],[right(top),top],[x,top]],face,depth,i===1?hard:bulk[i],i===1?'透水層の例':'土の層の例 '+i)
  if(i>=2)B((x+right(y))/2,y,face+.003,right(y)-x,.008,.005,0x755033)
 }
 // 石粒を一つずつ置き、土と透水層の違いを接写でも追えるようにする。
 const pebbles=[0x5a6367,0x7e8181,0x85847a,0x666c6d,0xaca79c,0x999788]
 for(let k=0;k<4;k++)for(let j=0;j<81;j++){
  const y=.226+.0448*k+rand()*.012,x=-.096+j*.055+rand()*.024
  if(x>right(y)-.024)continue
  const p=mesh(fill,rockGeo,pebbles[(j+Math.floor(rand()*5))%6],x,y,face+.01)
  p.rotation.set(rand(),rand()*pi,rand());p.scale.set(.024+rand()*.023,.019+rand()*.018,.021)
 }
 for(let k=0;k<510;k++){
  const y=rand()*slab,x=rand()*10-5
  if(x>right(y)||x>-.16&&y>.188&&y<.407)continue
  const s=.004+.022*rand()**2,p=mesh(x<left[height.findIndex(v=>v>y)-1]?g:fill,rockGeo,k%3===0?dark:ground,x,y,face+.0004)
  p.scale.set(s,s*.66,s*.28);p.rotation.z=rand()*pi
 }
 layer=g
 // 見学通路と断面の間の地面。切り口を明瞭に見せるため人や車両を置かない。
 B(0,-.178,3.374,34,.337,3.85,ground)
 for(let j=0;j<415;j++){
  const size=.006+.052*rand()**3
  const p=mesh(g,rockGeo,j%3===0?ground:local,rand()*14-7,-.005,1.576+rand()*2.31)
  p.scale.set(size*1.01,size*.483,size*.964);p.rotation.y=rand()*pi
 }
 layer=fill
 // 転圧面の色むらと履帯跡。縮尺の目安には用いない。
 for(let j=0;j<4;j++){
  const z=-1.64-j*.358
  B(.06,slab+.003,z,5.57,.006,.285,j%2?ruts:earth)
  for(let i=0;i<33;i++){
   if(j===1||j===2)continue
   const x=-2.44+i*.152+rand()*.018
   B(x,slab+.007,z,.029,.006,.264,local).rotation.y=.063
  }
 }
 for(let i=0;i<360;i++){
  const s=.007+.015*rand(),x=-6.12+rand()*8.926,z=-4.31+rand()*5.656
  const p=mesh(x<left[5]?g:fill,rockGeo,i%4?ruts:local,x,slab,z)
  p.scale.set(s,.58*s,1.13*s);p.rotation.y=rand()*pi
 }
 for(let x of [-2.807,2.666]){
  layer=x<0?g:fill
  B(x,slab+.317,.977,.041,.652,.041,0x9b6b43)
  B(x,slab+.621,.977,.047,.065,.047,0xd74431)
  B(x,slab+.431,.977,.269,.066,.059,0xcd9761)
  B(x,slab+.434,1.008,.083,.024,.005,0xeeeeea)
 }
 layer=g
 const pole=grp(g,-3.602,slab,.061);pole.scale.setScalar(.761);tripod(pole,0,0)
 // 背景の搬入路、法面、林。中心に向けて両端を低くする。
 const crowns=(hills?.children||[]).filter(o=>['広葉樹','針葉樹'].includes(o.name)).map(o=>({geo:o.geometry.clone(),mat:o.material}))
 const yAt=(x,z)=>slab-.21+min(6.4,max(0,(-z-4.18)*.91+max(0,-x-3.65)*.245))*(1+.166*sin(.72*x+.32*z)+.077*cos(2*x-z))
 const land=new T.PlaneGeometry(1,1,98,49),pos=land.attributes.position,uv=land.attributes.uv
 for(let i=0;i<pos.count;i++){
  const x=(i%99)/98*34-17,z=-15+Math.floor(i/99)*.237
  pos.setXYZ(i,x,yAt(x,z),z);uv.setXY(i,x*.37,z*.38)
 }
 land.computeVertexNormals();mesh(g,land,turf,0,0,0)
 for(let j=0;j<336;j++){
  const x=rand()*27-13.5,z=-4.353-rand()*7.5,y=yAt(x,z)
  if(j<136&&crowns.length){
   const t=crowns[j%crowns.length],h=1.83+rand()*3.86
   const o=mesh(g,t.geo,t.mat,x,y-.208,z);o.scale.set(h*1.15,h,h*1.15);o.rotation.y=rand()*pi
   R([x,y-.31,z],[x,y+h*.717,z],.017+h*.011,0x594537)
  }else{
   const s=.08+rand()*.684,o=mesh(g,rockFine,j%3?turf:dark,x,y-.173,z)
   o.scale.set(s*1.29,s*.75,s);o.rotation.y=rand()*pi
  }
 }
 for(let k=0;k<18;k++)grasses(g,k*.773-6.6,slab,-3.999,.956,.648,88,.166+rand()*.134)
 // 右側は現地盤の高さを維持する。
 B(11.16,-.156,-1.3,12.48,.318,12.1,turf)
 for(let i=0;i<23;i++)grasses(g,5.172+rand()*3.58,.004,rand()*5.31-2.742,.751,.761,97,.258)
 for(let k=0;k<6;k++){
  const x=-6.724+k*.505
  B(x,slab+.478,-2.4,.048,.961,.063,steel2)
  B(x,slab+.915,-2.4,.066,.084,.068,orange)
  if(k>0)for(const dy of [.574,.813])R([x-.505,slab+dy,-2.4],[x,slab+dy,-2.4],.012,steel)
 }
 // 固定物をまとめてから車両を置く。車輪を含む可動階層は結合しない。
 batch(g);batch(fill);g.add(fill);g.fill=fill
 const plant=grp(g,0,slab,-.142);plant.scale.setScalar(.615);plant.name='転圧用ローラーの例'
 const pose=roller(plant)
 g.rolling=plant
 g.rollAt=seconds=>pose(.218+1.503*sin(seconds*.962))
 g.rollAt(0)
 focus=[.04,1.091,.527]
}

// 架空の街区。公園の利用状況や都市計画決定、個別の安全性は模型から判断しない。
function civicScene(g,id){
 const city=id==='city'
 focus=city?[0,.1,-.74]:[-.44,.95,-.53]
 let seed=8592
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const b=(...a)=>box(g,...a),r=(...a)=>rod(g,...a),c=(...a)=>cyl(g,...a)
 const tint=(m,h)=>{const o=m.clone();o.color.setHex(h);o.userData.fieldOwned=true;return o}
 const grass=tint(sand,0x90a756),clay=tint(sand,0xefd6a7),stone=tint(cc,0xa9a8a1)
 const bark=tint(dirt,0x755134),base=tint(cc,0xededdd),edge=tint(cc,0xa1b2b0)
 const emerald=0x246359,red=0xc8462c,cream=0xf6e4c4
 const crowns=(hills?.children||[]).filter(o=>['広葉樹','針葉樹'].includes(o.name)).map(o=>({geo:o.geometry.clone(),mat:o.material}))
 const leaf=new T.IcosahedronGeometry(1,1),bud=new T.IcosahedronGeometry(1,0)
 function tree(x,z,h){
  const m=crowns[Math.floor(rnd()*crowns.length)]
  r([x,0,z],[x,h*.72,z],h*.022,bark)
  for(let j=0;j<4;j++)r([x,h*(.28+j*.053),z],[x+h*.16*cos(j*2.32),h*(.45+j*.054),z+h*.16*sin(j*2.32)],h*.009,bark)
  if(m){const o=mesh(g,m.geo,m.mat,x,0,z);o.scale.set(h*1.11,h,h*1.11);o.rotation.y=rnd()*pi}
  else ball(g,x,.69*h,z,.24*h,.34*h,.27*h,0x3b652b)
 }
 function bush(x,z,h){
  const patch=bud
  const leaves=[0x577331,0x6c8738,0x435b28,0x789045]
  for(let i=0;i<110;i++){
   const t=rnd()*pi*2,v=rnd(),d=.657*h*sqrt(1-v*v)
   const o=mesh(g,patch,leaves[i%4],x+cos(t)*d,h*(.269+v*.748),z+sin(t)*d)
   o.scale.set(.088*h,.027*h,.053*h);o.rotation.set(rnd()-.46,t,rnd()-.45)
  }
  const colors=[0x344f25,0x687c29,0x436426,0x657f36,0x547432]
  for(let k=0;k<68;k++){
   const a=rnd()*2*pi,q=rnd()**.55,s=h*(.08+rnd()*.112),y=h*(.29+.52*(1-q*q)+rnd()*.21)
   const o=mesh(g,k%3?bud:leaf,colors[k%colors.length],x+cos(a)*q*h*.62,y,z+sin(a)*q*h*.62)
   o.scale.set(s,.87*s,s);o.rotation.set(a,q,a*.3)
  }
  ball(g,x,h*.36,z,h*.54,h*.43,h*.54,colors[0])
 }
 function bench(x,z,s){
  const frame=grp(g,x,.05,z);frame.scale.setScalar(s)
  for(let j=0;j<6;j++){
   box(frame,0,.409,-.213+j*.089,1.72,.052,.08,0xa27146)
   if(j<4)box(frame,0,.55+j*.112,-.282-j*.015,1.72,.105,.052,0x986337)
  }
  for(let side of [-.644,.644]){
   for(let v of [-.16,.16])box(frame,side,.19,v,.056,.38,.074,0x323939)
   box(frame,side,.353,0,.077,.066,.55,0x323939)
   rod(frame,[side,.33,-.25],[side,.91,-.361],.031,steel)
  }
 }
 function building(x,z,w,d,h,j){
  const wall=[cc,base,edge,stone][j%4]
  b(x,h*.5,z,w,h,d,wall)
  b(x,h+.034,z,w+.064,.07,d+.067,cream)
  b(x,h+.171,z,.41*w,.244,.56*d,steel2)
  const n=Math.max(2,Math.round(h/.687)),nx=Math.max(2,Math.floor(w/.516)),len=h/n
  for(let i=0;i<n;i++){
   const y=(i+.52)*len
   for(let k=0;k<nx;k++){
    const x1=x+((k+.5)/nx-.5)*w
    b(x1,y,z+d/2+.007,w/nx*.72,len*.49,.032,glass)
    b(x1,y,z+d/2+.028,.024,len*.51,.023,steel2)
   }
   for(let side of [-1,1]){
    b(x+side*(w/2+.007),y,z,.025,len*.4,.76*d,glass)
    for(let k of [-.2,0,.2])b(x+side*(w/2+.028),y,z+k*d,.022,len*.42,.032,steel2)
   }
   b(x,y-len*.326,z+d/2+.075,w+.024,.062,.191,cream)
   if(i>0)r([x-w*.48,y,z+d/2+.139],[x+w*.48,y,z+d/2+.139],.011,steel2)
  }
 }
 b(0,-.26,-7,42,.53,30,grass)
 for(let i=0;i<13;i++){
  const x=-17+i*2.86
  if(city||abs(x)>3.9)building(x,-14.68-rnd()*2.4,2.48,2.42,1.82+rnd()*3.38,i)
 }
 for(let j=0;j<71;j++){
  const x=30*rnd()-15,z=-7-rnd()*4.62
  if(city&&(abs(x)<2.4||z< -9.62||abs(x)<10.04&&z> -8.51))continue
  tree(x,z,(city?1.35:2.88)+rnd()*3.06)
 }
 // 園路の両側を同じ中心線から作る。
 function trail(fn,width,y,mat,n=56){
  const geo=new T.PlaneGeometry(1,1,n,1),p=geo.attributes.position,uv=geo.attributes.uv
  for(let j=0;j<=n;j++){
   const t=j/n,[x,z]=fn(t),[x1,z1]=fn(t+.001),a=Math.atan2(z1-z,x1-x)
   for(let k=0;k<2;k++){
    const d=(k-.5)*width,i=j+k*(n+1)
    p.setXYZ(i,x-d*sin(a),y,z+d*cos(a));uv.setXY(i,t*8,k*width*.46)
   }
  }
  geo.computeVertexNormals();return mesh(g,geo,mat,0,0,0)
 }
 // 滑降面の勾配が端で緩むように曲面を生成。公園全景と街区で同じ立体を使う。
 function slide(x,z,s,angle){
  const tower=grp(g,x,.056,z);tower.scale.setScalar(s);tower.rotation.y=angle
  const B=(...a)=>box(tower,...a),R=(...a)=>rod(tower,...a)
  const paint=0xea6430
  for(let i of [-1,1])for(let j of [-1,1]){
   const u=i*.507,v=j*.494
   R([u,0,v],[u,2.415,v],.058,emerald)
   B(u,.065,v,.164,.139,.164,steel)
   for(const h of [1.25,2.22])R([u-.064,h,v],[u+.064,h,v],.019,steel2)
  }
  B(0,1.209,0,1.098,.126,1.079,0xb08146)
  for(let j=0;j<9;j++)B(0,1.282,-.452+j*.113,1.042,.033,.101,0xc4925a)
  for(const side of [-1,1]){
   for(let k=0;k<8;k++)B(-.42+.12*k,1.65,.498*side,.101,.686,.058,k%2?0xf8b83a:0xf5a721)
   R([-.52,2.017,side*.503],[.52,2.017,side*.503],.043,emerald)
   for(let j of [-1,1])B(j*.5,1.67,side*.431,.064,.706,.109,emerald)
   R([-1.64,.659,side*.398],[-.49,2.02,side*.398],.044,emerald)
   R([-1.64,.659,side*.398],[-1.64,.035,side*.398],.046,emerald)
   R([-1.62,.04,side*.398],[-.485,1.276,side*.398],.07,emerald)
   for(let i=0;i<6;i++)R([-1.513+i*.178,.174+i*.193,side*.398],[-1.513+i*.178,.808+i*.21,side*.398],.018,emerald)
  }
  for(let k=0;k<7;k++)B(-1.566+k*.165,.149+k*.173,0,.193,.061,.781,0xc59356)
  const roof=mesh(tower,new T.ConeGeometry(.998,.55,4),red,0,2.663,0)
  roof.rotation.y=pi/4
  B(0,2.371,0,1.407,.069,1.407,0x9a4327);ball(tower,0,2.962,0,.074,.095,.074,0xe6a32a)
  const rail=(t,side,offset=0)=>[.518+2.245*t,.147+1.15*(1-sm(t)) + offset,side*.352]
  const n=44,geo=new T.PlaneGeometry(1,1,n,1),p=geo.attributes.position
  for(let i=0;i<=n;i++)for(let k=0;k<=1;k++)p.setXYZ(i+k*(n+1),...rail(i/n,k*2-1))
  geo.computeVertexNormals()
  const surf=new T.MeshStandardMaterial({roughness:.44,metalness:.38,color:0xc4cccc,side:T.DoubleSide,envMap:env})
  surf.userData.fieldOwned=true
  mesh(tower,geo,surf,0,0,0).name='滑降面'
  for(let side of [-1,1]){
   const points=Array.from({length:24},(_,i)=>rail(i/23,side,.112))
   hose(tower,points,.062,paint)
   const pts=Array.from({length:24},(_,i)=>rail(i/23,side,-.009))
   hose(tower,pts,.074,paint)
   for(let t of [.21,.77,.94]){
    const end=rail(t,side,-.027)
    R([end[0],0,end[2]],end,.039,steel)
   }
  }
  B(2.759,.136,0,.053,.047,.7,steel2)
  for(let u of [-1,1])for(let v of [-1,1])for(let h of [1.197,1.387,1.977]){
   rod(tower,[u*.504,h,v*.541],[u*.504,h,v*.569],.022,steel2)
   rod(tower,[u*.504,h,v*.568],[u*.504,h,v*.576],.011,black)
  }
 }
 if(!city){
  // 土の遊び場、芝、縁のある曲線園路。
  const pad=c(0,.019,-.98,4.6,.058,clay)
  pad.scale.z*=.648
  const path=t=>[mix(-9,9,t),2.287-.471*cos(t*6.28)+.19*sin(t*13.1)]
  trail(path,1.294,.062,stone);trail(path,1.18,.068,base)
  slide(-1.071,-.669,1,-.532)
  for(let i=0;i<48;i++){
   const x=rnd()*18-9,z=path((x+9)/18)[1]+(i%2?1:-1)*(.77+rnd()*.27)
   if(abs(x)>2.24)grasses(g,x,.008,z,.645,.27,37,.093)
  }
  for(let k=0;k<12;k++)bush(2.54+.347*k,-.23+.2*sin(k*.32),1.03+.123*cos(k*1.249))
  for(let k=0;k<29;k++)bush(-7.47+ .569*k,-5.51,.562+rnd()*.361)
  for(let k=0;k<9;k++)tree([-5.1,-3.91,-4.3,3.9,5.1,6.7,-6.74,2.82,-1.63][k],[-.32,-3.76,1.33,-3.62,-.87,-3.89,-1.01,-4.82,-5.03][k],4.71+rnd()*1.81)
  bench(-3.83,1.1,.96);bench(4.98,1.36,.96)
  g.walkPoint=t=>{const [x,z]=path(.381+t*.248);return V(x,.095,z)}
  // 小径と砂場の縁をつなぐ。利用位置を示す点線は画面にのみ重ねる。
  for(let j=0;j<24;j++)grasses(g,-6.1+j*.49,.026,-4.84,.631,.262,77,.173)
  for(let j=0;j<17;j++){
   const x=-4.2+rnd()*1.92,z=1.56+rnd()*.18
   grasses(g,x,.006,z,.265,.087,47,.108)
  }
  for(let j=0;j<88;j++){
   const x=rnd()*14-7,z=-4.32-rnd()*.37
   ball(g,x,.084+rnd()*.115,z,.053,.038,.058,[cream,0xe2993c,0xd87368][j%3])
  }
  // ぶらんこは遊びの形態を見比べるための背景模型。
  for(let x of [1.416,3.43])for(const s of [-1,1])r([x,0,-3.24+s*.795],[x,2.08,-3.24],.047,emerald)
  r([1.34,2.09,-3.24],[3.5,2.09,-3.24],.068,0xf1ac34)
  for(let x of [1.94,2.91]){
   for(let j of [-.23,.23])r([x+j,.479,-3.24],[x+j*1.18,2.063,-3.24],.013,steel)
   b(x,.45,-3.24,.518,.061,.286,0x384147)
  }
  for(let i=0;i<12;i++){
   const x=2.01+rnd()*2.52,z=.55+rnd()*.315
   grasses(g,x,.005,z,.325,.181,51,.156)
   for(let j=0;j<5;j++)ball(g,x+rnd()*.18,.159+rnd()*.08,z+rnd()*.19,.038,.034,.038,[cream,0xeea439,0xcc7356][i%3])
  }
  return
 }
 // 都市施設の例。架空の街路と公園・水道を一つの街区に配置。
 b(0,.019,-3.468,2.002,.068,14.784,asph)
 b(0,.019,-10.937,28,.069,1.799,asph)
 b(0,.057,-12.015,28,.106,.412,base)
 for(let j=0;j<10;j++)tree(-9.1+j*2.021,-12.64,1.51+rnd()*1.462)
 b(0,.019,-4.817,28,.069,1.834,asph)
 for(let s of [-1,1]){
  for(let z of [-7.74,-.054]){
   const d=z<-4?3.87:7.709
   b(1.267*s,.059,z,.542,.12,d,base)
   b(1.036*s,.116,z,.077,.073,d,stone)
   b(.901*s,.058,z,.028,.009,d,white)
   for(let k=0;k<d/.525;k++)b(1.296*s,.122,z-d*.5+k*.525,.44,.008,.014,steel2)
  }
  b(5.648*s,.059,-3.69,8.209,.119,.435,base)
  for(let x of [2.29,3.31,4.33,5.35,6.37])b(x*s,.057,-4.806,.572,.006,.032,white)
  for(let k=0;k<2;k++){
   const x=s*1.307,z=-3.19+k*5.641
   r([x,.116,z],[x,1.373,z],.019,steel)
   r([x,1.37,z],[x-s*.216,1.438,z],.021,steel)
   b(x-s*.247,1.44,z,.193,.052,.078,steel2)
  }
 }
 for(let j=0;j<7;j++)b(-.727+.242*j,.056,-3.196,.115,.007,.424,white)
 for(let j=0;j<14;j++)if(j<8||j>11)b(0,.056,3.41-.786*j,.023,.008,.398,white)
 for(let s of [-1,1])for(let i=0;i<4;i++){
  building(s*(2.56+2.226*i),-7.15,1.82,1.94,1.42+rnd()*2.17,i)
  building(s*(5.51+2.283*i),1.86,2.05,2.13,2.29+rnd()*1.48,i)
 }
 // 公園側の小径と植え込み。
 b(-2.866,.048,.061,2.63,.094,6.99,grass)
 b(-2.91,.09,-1.523,2.492,.053,1.916,clay)
 slide(-3.232,-1.34,.409,-.351)
 b(-2.85,.094,.114,2.865,.066,.454,base)
 bench(-2.754,.594,.39)
 for(let i=0;i<8;i++)tree(-3.713+.17*sin(i*2),-2.588+.814*i,1.418+rnd()*.637)
 for(let i=0;i<5;i++)bush(-1.861,1.15+i*.45,.4)
 // 水道施設の例。配水池を地上から見た形にする。
 b(2.921,.046,-.318,2.76,.097,6.15,stone)
 for(let i of [0,1]){
  const z=-1.923+2.09*i
  c(2.525,.597,z,.811,1.037,cc)
  c(2.525,1.111,z,.863,.109,edge)
  c(2.525,1.183,z,.704,.053,steel2)
  c(2.525,1.195,z,.346,.066,steel)
  for(let j=0;j<22;j++){
   const at=(k,y)=>[2.525+.784*cos(k*pi/11),y,z+.784*sin(k*pi/11)]
   r(at(j,1.155),at(j,1.365),.008,steel)
   for(let y of [1.251,1.365])r(at(j,y),at(j+1,y),.008,steel)
  }
  r([2.56,.312,z+.786],[2.56,.312,z+.991],.07,0x397795)
  ball(g,2.56,.312,z+.991,.07,.07,.07,0x397795)
  r([2.56,.313,z+.991],[2.56,.089,z+.991],.07,0x397795)
 }
 building(3.862,-.24,.832,1.45,.763,0)
 // 街路樹、道路に面した建物の出入口、敷地境界。
 for(let side of [-1,1]){
  for(let z of [-8.71,-6.094,-2.26,1.992]){
   const x=side*1.144
   b(x,.129,z,.18,.02,.237,bark)
   tree(x,z,1.116+rnd()*.422)
  }
  for(let i=0;i<4;i++){
   const x=side*(2.56+2.226*i)
   b(x,.312,-6.15,.479,.602,.059,0x314958)
   b(x,.686,-6.017,1.652,.038,.401,[0xb47750,0x3e6e69,0x4c607d,0xab8b54][i])
   b(x,.035,-5.942,1.87,.081,.312,stone)
   for(let j=0;j<10;j++)b(x-.749+j*.166,.649,-5.816,.112,.044,.018,cream)
  }
  for(let j=0;j<11;j++){
   const z=-3.093+.461*j
   r([1.628*side,.103,z],[1.628*side,.391,z],.011,steel)
   if(j>0&&(side===1||abs(z)>.576))for(let y of [.242,.387])r([1.628*side,y,z-.46],[1.628*side,y,z],.009,steel)
  }
 }
 // 遠景の交差点側から街路の奥行きを示す。
 function wagon(x,z,color,rot=0){
  const car=grp(g,x,.053,z);car.rotation.y=rot
  const B=(...a)=>box(car,...a)
  B(0,.166,0,.468,.166,.937,color)
  B(0,.322,-.048,.418,.188,.62,glass)
  B(0,.419,-.048,.44,.047,.642,color)
  B(0,.118,.475,.401,.064,.019,black)
  B(0,.146,.489,.135,.055,.014,cream)
  for(let s of [-1,1]){
   B(s*.157,.207,.476,.11,.058,.021,white)
   B(s*.206,.332,-.064,.028,.171,.037,color)
   B(s*.24,.32,.147,.069,.046,.064,color)
   for(let v of [-1,1]){
    rod(car,[s*.181,.097,v*.293],[s*.241,.097,v*.293],.094,black)
    rod(car,[s*.241,.097,v*.293],[s*.245,.097,v*.293],.056,steel2)
   }
  }
 }
 wagon(.476,-6.806,0xd6d9ca);wagon(-.447,-8.9,0x546d82,pi);wagon(3.442,-5.26,0x8a4c3f,-pi/2)
 for(let j=0;j<9;j++)bush(1.821+j*.273,1.659,.32+rnd()*.14)
}

// 坑口の概観と掘削断面は独立した模型。坑口の形状から余掘を推定させない。
function tunnelScene(g,cut=false){
 let seed=32062
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const tint=(m,c)=>{const n=m.clone();n.color.setHex(c);n.userData.fieldOwned=true;return n}
 const green=tint(dirt,0x819961),scree=tint(rock,0x797465)
 const b=(...args)=>box(g,...args),r=(...args)=>rod(g,...args)
 const profile=(radius,top=1.08,n=64)=>Array.from({length:n+1},(_,i)=>[-radius*cos(pi*i/n),top+radius*sin(pi*i/n)])
 function ring(inner,outer,z,depth,m){
  const coords=radius=>[[-radius,-.12],...profile(radius),[radius,-.12]]
  const shape=extrude(g,[...coords(inner),...coords(outer).reverse()],depth,m)
  shape.position.z=z-depth;return shape
 }
 if(cut){
  const p=profile(1.65),edge=[[-1.65,0],...p,[1.65,0]]
  const broken=p.map(([x,y],i)=>[x,y+([.11,.13,.29,.32,.35,.32,.22,.24,.08][i-34]||0)])
  const surface=[[-1.65,0],...broken,[1.65,0],[9,-.01],[9,7],[-9,7],[-9,-.01]]
  const stone=extrude(g,surface,1.22,rock);stone.position.z=-1.22;stone.name='地山の断面'
  const whiteFace=extrude(g,edge,.12,cc);whiteFace.position.z=-.148;whiteFace.name='設計断面を示す白い面'
  const excess=extrude(g,[...broken.slice(33,44),...p.slice(34,43).reverse()],.19,0xffb90a)
  excess.position.z=-.152;excess.name='余掘の説明用着色'
  for(let i=1;i<edge.length;i++)r([...edge[i-1],.068],[...edge[i],.068],.021,0x103b45)
  b(0,-.109,1,18,.218,12,dirt)
  const chunk=new T.IcosahedronGeometry(1,0)
  for(let i=0;i<305;i++){
   const x=rand()*13-6.5,y=rand()*5.25,a=.05+rand()*.26
   if(Math.hypot(x,max(0,y-1.08))<1.8+a+(x>0&&x<1.1?.32:0))continue
   const o=mesh(g,chunk,i%3?rock:scree,x,y,-.02);o.rotation.z=rand()*pi;o.scale.set(a,a*.56,a*.36)
  }
  batch(g);return
 }
 focus=[0,1.42,-.33]
 const granite=new T.IcosahedronGeometry(1,1)
 const terrain=(x,z)=>{
  const edge=max(0,abs(x)-2.26)
  return -.13+Math.min(5.7,max(0,(-z-.36)*1.23+Math.min(1.6,edge*.56)))*(1+.13*sin(.96*x+z)+.055*cos(3.1*x-z))
 }
 const trees=(hills?.children||[]).filter(o=>['広葉樹','針葉樹'].includes(o.name)).map(o=>({geometry:o.geometry.clone(),material:o.material}))
 // 洞内に地形面を残さないよう、左右の斜面を坑口の外で止める。
 for(const side of [-1,1]){
  const land=new T.PlaneGeometry(1,1,74,48),a=land.attributes.position,uv=land.attributes.uv
  for(let i=0;i<a.count;i++){
   const x=side*2.035+(i%75/74-(side<0?1:0))*13,z=-10+Math.floor(i/75)*.285
   a.setXYZ(i,x,terrain(x,z),z);uv.setXY(i,x*.58,z*.58)
  }
  land.computeVertexNormals();mesh(g,land,green,0,0,0)
  for(let i=0;i<405;i++){
   const x=side*(2.16+rand()*12),z=1.3-rand()*9,y=terrain(x,z)
   if(i<122&&trees.length&&abs(x)>2.7&&z<-.35){
    const h=1.03+rand()*3.92,tree=trees[i%trees.length]
    r([x,y-.33,z],[x,y+h*.74,z],.022+h*.012,0x443624)
    const o=mesh(g,tree.geometry,tree.material,x,y-.18,z);o.scale.set(h,h,h);o.rotation.y=rand()*pi
   }else{
    const a=.08+.51*rand()**2,o=mesh(g,granite,i%4?green:scree,x,y-.11,z)
    o.scale.set(a,a*.8,a*1.16);o.rotation.set(rand(),rand()*pi,rand())
   }
  }
  grasses(g,side*3.31,.008,2.61,2.58,3.41,320,.22)
 }
 const hill=extrude(g,[[-2.19,1.05],...profile(1.974),[2.19,1.05],[2.2,3.62],[-2.2,3.62]],5,green)
 hill.position.z=-6.52;hill.rotation.x=-.02
 for(let i=0;i<215;i++){
  const x=rand()*5.92-2.96,z=-1.39-rand()*2.93
  const y=3.36+(-1.38-z)*.76+rand()*.47-.087*x*x
  const o=mesh(g,granite,i%5?green:scree,x,y,z)
  o.scale.set(.46,.54,.58)
  if(i<36&&trees.length){
   const h=.86+rand()*3.2,t=trees[i%trees.length],tree=mesh(g,t.geometry,t.material,x,y-.24,z)
   r([x,y-.21,z],[x,y+h*.74,z],.046,0x513f32);tree.scale.set(h,h,h)
  }
 }
 ring(1.72,2.055,.25,3.1,cc).name='坑門'
 ring(1.687,2.104,.29,.115,cc)
 // 坑内で屋外の白い霧を切り、奥に向かって壁面・路面の明度を落とす。
 const inside=(m,hex)=>{
  const a=tint(m,hex);a.fog=false;return a
 }
 const lining=inside(cc,0x494748)
 lining.vertexColors=true
 const deep=ring(1.731,1.94,-2.867,25,lining),pos=deep.geometry.attributes.position
 const rgb=new Float32Array(pos.count*3)
 for(let i=0;i<pos.count;i++)rgb.fill(.038+.962*cl(pos.getZ(i)/25),i*3,i*3+3)
 deep.geometry.setAttribute('color',new T.BufferAttribute(rgb,3))
 deep.name='坑内の覆工のイメージ'
 for(let j=0;j<11;j++)ring(1.718,1.752,-2.88-1.78*j,.019,0x363538)
 const dark=new T.MeshBasicMaterial({color:0x12151a,fog:false});dark.userData.fieldOwned=true
 b(0,1.68,-27.72,3.54,3.62,.055,dark)
 b(0,-.068,2.55,28,.125,12,green)
 for(let j=0;j<5;j++){
  const z=[4,.064,-2.56,-6.61,-17.86,-27.9]
  b(0,-.032,(z[j]+z[j+1])/2,3.44,.094,z[j]-z[j+1],[asph,fresh,inside(asph,0x575758),inside(asph,0x252527),inside(asph,0x181819)][j])
  for(const side of [-1,0,1])b(side*1.39,.019,(z[j]+z[j+1])/2,side?.032:.039,.006,z[j]-z[j+1],(side?[white,0xabab9f,0x555554,0x2f3032,dark]:[0xe8a040,0x9f7639,0x784828,0x392921,dark])[j])
 }
 const light=new T.MeshBasicMaterial({color:0xffecc7});light.userData.fieldOwned=true
 for(const s of [-1,1]){
  b(s*1.593,.062,-8.81,.243,.123,25.54,cc)
  b(s*1.589,.136,-8.81,.219,.032,25.54,steel)
  for(let j=0;j<29;j++){
   const z=-.49-j*.916
   b(s*1.327,2.103,z,.113,.108,.44,steel).rotation.z=s*.63
   b(s*1.283,2.069,z+.016,.069,.076,.376,light).rotation.z=s*.63
   b(s*1.667,.431,z,.071,.054,.053,j%2?white:orange)
  }
  for(const y of [.62,.68,1.68])r([s*(y>1?1.514:1.652),y,.078],[s*(y>1?1.514:1.652),y,-21],.016,steel2)
  for(let j=0;j<10;j++){
   const a=.152+j*.137
   for(const radius of [1.807,1.974])b(s*radius*cos(a),1.08+radius*sin(a),.305,.019,.019,.009,steel)
  }
  const wall=grp(g);wall.position.set(s*2.085,0,.064);wall.rotation.y=s*.82
  const wing=extrude(wall,[[-.1,-.04],[.1,-.04],[.1,1.3],[-.1,1.3]],2.66,cc);wing.position.z=0
  box(wall,0,1.323,1.33,.257,.084,2.712,cc)
  for(let j=0;j<3;j++)box(wall,0,.63,.23+.942*j,.218,1.314,.014,steel)
  for(let j=0;j<6;j++){
   const z=.76+j*.567
   b(s*1.876,.31,z,.059,.631,.062,steel2)
   b(s*1.876,.614,z,.073,.081,.079,j%2?white:orange)
  }
  for(const y of [.337,.426])b(s*1.834,y,2.333,.049,.075,3.19,white)
 }
 b(0,2.965,.323,.467,.158,.049,0x353b3b)
 for(const x of [-.201,.201])for(const y of [2.912,3.018])b(x,y,.351,.012,.012,.007,steel2)
}

function roadCorridor(g,id){
 const drain=id==='road',earth=id==='newroad',tour=id==='patrol'
 let seed=825
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const B=(...a)=>box(g,...a)
 const rise=earth?1.36:drain?.62:.12
 const grade=drain?-.023:0
 const plan=x=>-.039*max(0,abs(x)-(drain?7.44:5.17))**2
 const at=(x,z,h=0)=>[x,rise+x*grade+h,z+plan(x)]
 const turf=dirt.clone();turf.color.setHex(0x98a260);turf.userData.fieldOwned=true
 const shade=rock.clone();shade.color.setHex(0x87847b);shade.userData.fieldOwned=true
 const layers=[0xc29972,0xe0ba8e,0xd4aa82,0xb38561,0xc9996d].map(hex=>{
  const a=dirt.clone();a.color.setHex(hex);a.userData.fieldOwned=true;return a
 })
 const gravel=new T.IcosahedronGeometry(1,1)
 const loam=new T.IcosahedronGeometry(1,0)
 // 景観で使う立体の枝葉を再利用し、場面の破棄時に共有形状を解放しない。
 const trees=(hills?.children||[]).filter(o=>['広葉樹','針葉樹'].includes(o.name)).map(o=>({geometry:o.geometry.clone(),material:o.material}))
 const tree=new T.IcosahedronGeometry(1,1)
 const verge=earth?-4.8:-4.86
 // 頂点を共有して曲がり角と高低差で隙間が開かないようにする。
 function strip(z1,h1,z2,h2,m,from=-23,to=23){
  const n=Math.ceil((to-from)/.25),geo=new T.PlaneGeometry(1,1,n,1),a=geo.attributes.position,uv=geo.attributes.uv
  for(let i=0;i<a.count;i++){
   const x=mix(from,to,(i%(n+1))/n),far=i<=n
   a.setXYZ(i,...at(x,far?z1:z2,far?h1:h2))
   uv.setXY(i,x*.56,far?0:Math.hypot(z2-z1,h2-h1)*.54)
  }
  geo.computeVertexNormals()
  return mesh(g,geo,m,0,0,0)
 }
 const ground=(x,z)=>{
  const d=max(0,verge-z+plan(x))
  return rise+x*grade-.08+d*(.61+.12*sin(x*.78))+.29*sm(d*.8)*(sin(x*1.79+z*.7)+.5*cos(x*4-z*1.8)+.25*sin(x*8+z*7))
 }
 const geo=new T.PlaneGeometry(44,12,138,70);geo.rotateX(-pi/2)
 const a=geo.attributes.position,uv=geo.attributes.uv,tones=[]
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),z=a.getZ(i)-6+verge+plan(x),y=ground(x,z)
  a.setXYZ(i,x,y,z);uv.setXY(i,x*.37,z*.43-y*.14)
  const v=.74+r()*.23+.11*cos(2*x+2*z),t=.54+.36*sin(.83*x+.76*z)
  tones.push(v*(1-.66*t),v*(.9-.36*t),v*(.73-.64*t))
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(tones,3));geo.computeVertexNormals()
 const moss=rock.clone();moss.userData.fieldOwned=true;moss.vertexColors=true
 mesh(g,geo,moss,0,0,0).name='道路沿いの地山'
 for(let i=0;i<540;i++){
  const x=r()*31-15.5,z=verge+plan(x)-r()*7.2-.28,y=ground(x,z)
  if(i<127){
   const h=1.6+r()*3.7
   if(y<rise+.41)continue
   rod(g,[x,y-.17,z],[x,y+h*.71,z],.018+h*.012,0x554737)
   const crown=trees[i%trees.length]
   if(crown){
    const obj=mesh(g,crown.geometry,crown.material,x,y-.081,z)
    obj.scale.set(h*1.2,h,h*1.2);obj.rotation.y=r()*pi*2
   }else{
    const obj=mesh(g,tree,0x3f5b28,x,y+h*.66,z)
    obj.scale.set(h*.199,h*.36,h*.184)
   }
  }else{
   const obj=mesh(g,gravel,i%2?shade:rock,x,y-.122,z),s=.1+.64*r()**2
   obj.scale.set(s,s*(.7+r()*.66),s*.77);obj.rotation.set(r(),r()*pi,r())
  }
 }
 B(0,-.584,1.4,50,.68,5.44,turf)
 strip(verge,-.11,-4.34,.004,turf)
 strip(-4.34,.004,-3.91,0,shade)
 // 山側の石積みと水抜きの表現。背後地形も道路に沿わせる。
 const bed=grp(g);bed.rotation.z=Math.atan(grade);bed.position.y=rise
 for(let i=-13;i<=13;i++){
  const x=i*.601
  for(let j=0;j<4;j++){
   const xx=x+.298*(j%2)
   const block=box(bed,xx,.083+j*.214,-4.345-.071*j+plan(xx),.598,.207,.412,j%3===1?shade:rock)
   block.rotation.x=-.31
   if(j===1&&i%4===0)cyl(bed,xx,.303,-4.192+plan(xx),.037,.046,black,2)
  }
  box(bed,x,.9,-4.572+plan(x),.599,.091,.446,cc)
 }
 grasses(bed,0,.81,-4.659,10,.28,790,.246)
 const poles=[-15.55,-8.37,-4.2,3.81,8.24,15.56]
 for(const x of poles){
  const base=at(x,-3.94)
  cyl(g,x,base[1]+1.88,base[2],.052,3.76,steel)
  for(let k=0;k<6;k++)cyl(g,x,base[1]+.26+.106*k,base[2],.06,.107,k%2?black:yellow)
  const h=base[1]+3.57
  rod(g,[x-.48,h,base[2]],[x+.48,h,base[2]],.034,0x5d5342)
  for(const s of [-1,1])cyl(g,x+s*.384,h+.063,base[2],.046,.114,0xb3cac4)
 }
 for(const dx of [-.384,.384]){
  const points=[]
  for(let j=0;j<poles.length-1;j++)for(let i=0;i<12;i++){
   const u=i/12,x=mix(poles[j],poles[j+1],u),z=mix(plan(poles[j]),plan(poles[j+1]),u)
   points.push([x+dx,rise+3.69+grade*x-.16*sin(pi*u),-3.94+z])
  }
  hose(g,points,.009,black)
 }
 if(earth){
  roadFill(g,layers)
  return
 }
 const front=tour?1.025:.47
 strip(-3.91,0,front,0,asph)
 strip(-3.7,.006,-3.642,.006,white)
 strip(front-.243,.006,front-.18,.006,white)
 for(let k=-8;k<=8;k++)strip(-1.725,.007,-1.656,.007,white,k*2.46-.67,k*2.46+.67)
 for(let z of [-3.13,-2.32,-.99,-.13]){
  const worn=asph.clone();worn.color.setHex(0xd4d3d1);worn.userData.fieldOwned=true
  strip(z-.13,.002,z+.13,.002,worn)
 }
 // 所々に残る小石、ひびの見える路肩。
 for(let i=0;i<590;i++){
  const x=12*r()-6,z=r()<.45?-3.726-r()*.34:front-r()*.165,s=.008+r()*.022
  const obj=mesh(g,loam,[0x766959,0x927f68,0x696661][i%3],...at(x,z,.006))
  obj.scale.set(s,s*.46,s*.79);obj.rotation.y=r()*pi
 }
 if(drain){
  // 手前の壁を切り欠き、底面と継目を一続きの面で見せる。
  strip(.47,0,.47,-.821,shade)
  strip(.47,-.676,1.42,-.676,rock)
  strip(1.42,-.676,1.42,-1,dirt)
  strip(1.42,-.836,5,-.836,turf)
  strip(1.42,-.821,1.42,-1.37,layers[2])
  for(const s of [-1,1]){
   const x=s*2.997
   for(let k=0;k<350;k++){
    const px=x+s*(3.26*r()-1.25),pz=1.459+r()*.73,d=.014+r()**2*.083
    const o=mesh(g,gravel,k%2?shade:rock,...at(px,pz,-.837))
    o.scale.set(d,d*.64,d*.86)
   }
  }
  const gutter=grp(g);gutter.rotation.z=Math.atan(grade);gutter.position.set(0,rise,.935)
  const U=(...a)=>box(gutter,...a)
  for(let j=-7;j<=6;j++){
   const x=(j+.5)*1.483
   if(j===2)continue
   const cut=j===-1||j===0||j===1
   U(x,-.562,0,1.472,.146,.941,cc)
   U(x,-.259,-.404,1.472,.478,.134,cc)
   U(x,cut?-.461:-.259,.404,1.472,cut?.076:.478,.134,cc)
   U(x,-.013,-.41,1.472,.025,.14,cc)
   if(!cut){
    U(x,-.013,.408,1.472,.025,.14,cc)
    for(const s of [-1,1])U(x+s*.364,.021,0,.721,.076,.926,cc)
    for(const s of [-1,1])for(const side of [-1,1])U(x+s*.364,.061,side*.32,.123,.007,.039,black)
   }
   if(j!==-1&&j!==0&&j!==1)continue
   U(1.483*j,-.546,0,.012,.11,.932,shade)
   U(1.483*j,-.253,-.406,.012,.483,.113,shade)
   U(1.483*j,-.461,.403,.012,.066,.118,shade)
  }
  // 集水ますと鋼製のふたは別教材に同じ名前で掲載。
  const xx=2.5*1.483
  U(xx,-.594,0,1.474,.103,1.104,cc)
  for(const s of [-1,1])U(xx,-.286,s*.481,1.474,.578,.141,cc)
  for(let i=-14;i<=14;i++)U(xx+.049*i,.03,0,.016,.063,.974,steel2)
  for(let j=-3;j<=3;j++)U(xx,.025,j*.14,1.458,.043,.027,steel)
  for(let j=-4;j<5;j++){
   const x=j*1.032
   U(x,-.751,.204,1.028,.15,.86,rock)
  }
  // 青の矢印は模型の右下流を示す説明用の表示。
  const wet=water.clone();wet.color.setHex(0x4e958f);wet.userData.fieldOwned=true
  U(.736,-.483,-.125,4.407,.007,.328,wet)
  const ink=new T.MeshBasicMaterial({color:0x13799f,userData:{fieldOwned:true}}),chalk=new T.MeshBasicMaterial({color:0xe9fffd,userData:{fieldOwned:true}})
  for(let j=-1;j<=1;j++){
   const x=.54+j*1.32
   for(let k=0;k<=1;k++){
    const w=.055-k*.022,y=-.469+.004*k,m=k?ink:chalk
    U(x,y,-.112,.57,.002,w,m)
    for(let s of [-1,1])U(x+.179,y,-.112+.061*s,.236,.002,w,m).rotation.y=s*.559
   }
  }
  for(let i=-10;i<16;i++){
   const x=i*.164
   const p=mesh(gutter,loam,0x968467,x,-.483,.28+r()*.04)
   p.scale.set(.016,.007,.011)
  }
  for(const x of [-3.64,-2.25,2.73]){
   box(gutter,x,.097,0,.263,.055,.262,tire)
   for(let k=0;k<5;k++)mesh(gutter,new T.CylinderGeometry(.094-(k+1)*.016,.094-k*.016,.089,18),k%2?white:orange,x,.166+k*.089,0)
  }
  for(let i=0;i<2;i++)grasses(g,i?3.25:-3.39,-.225,2.45,3.43,1.93,600,.115)
  focus=[0,.315,.597]
 }else{
  strip(front,0,1.912,-.019,fresh);strip(1.912,-.019,2.23,-.029,rock)
  strip(2.23,-.029,4.57,-.305,turf)
  for(const x of [-3.9,-3.31,-2.68,-2.05,-1.42,-.79,-.16,.47,1.1,1.73,2.36,2.99,3.62]){
   cyl(g,x,.333,2.105,.032,.513,steel)
   cyl(g,x,.598,2.105,.034,.034,steel2)
   if(abs(x)<.61||x>3.45)continue
   cyl(g,x,.606,2.105,.023,.034,orange,2)
  }
  for(const y of [.369,.48]){
   const rail=B(0,y,2.106,8.12,.129,.048,steel2)
   rail.rotation.x=y>.41?-.412:.412
  }
  B(0,.427,2.076,8.127,.027,.033,steel)
  grasses(g,0,-.039,3.35,10,.77,1160,.137)
  const worker=person(g,1.15,.047,2.557,.82,true)
  worker.g.scale.setScalar(.574);worker.pose(.2,0,.287,.74)
  worker.head.rotation.z=-.34
  box(worker.g,.431,1.156,0,.368,.033,.535,0x875734).rotation.z=.28
  box(worker.g,.432,1.179,0,.33,.017,.504,white).rotation.z=.28
  worker.grip(0,worker.g,.416,1.12,-.199)
  worker.grip(1,worker.g,.376,1.187,.219)
  patrolVan(g,-1.31,rise,-2.594)
  focus=[-1.27,.84,-2.594]
 }
}
// 路床の切断面を描く。管のまわりは円形にくり抜き、管内に土を残さない。
function roadFill(g,layers){
 const B=(...a)=>box(g,...a),y0=.538,z0=1.56
 const cut=new T.Shape()
 cut.moveTo(-17,-.212);cut.lineTo(17,-.212);cut.lineTo(17,1.36);cut.lineTo(-17,1.36);cut.closePath()
 const hole=new T.Path();hole.absarc(0,y0,.484,0,pi*2,true);cut.holes.push(hole)
 const geo=new T.ExtrudeGeometry(cut,{depth:5.47,curveSegments:32,bevelEnabled:false})
 const gravel=dirt.clone();gravel.color.setHex(0xd6b18d);gravel.userData.fieldOwned=true
 mesh(g,geo,gravel,0,0,z0-5.47).name='路床の断面'
 // 色の差は層を読み取るためだけの表現。
 for(let i=0;i<6;i++){
  const lo=-.202+i*.26,hi=lo+.259
  const width=y=>{const dist=abs(y-y0);return dist>.485?0:Math.sqrt(.485**2-dist**2)}
  for(const s of [-1,1]){
   const ps=[[s*16,lo],[s*16,hi]]
   for(let k=0;k<=36;k++){const y=mix(hi,lo,k/36);ps.push([s*width(y),y])}
   const obj=extrude(g,ps,.013,layers[[3,0,1,2,0,1][i]])
   obj.position.z=z0-.008
  }
 }
 const pipe=new T.Shape();pipe.absarc(0,y0,.481,0,2*pi,false)
 const bore=new T.Path();bore.absarc(0,y0,.371,0,2*pi,true);pipe.holes.push(bore)
 const tube=mesh(g,new T.ExtrudeGeometry(pipe,{depth:5.635,bevelEnabled:false,curveSegments:32}),cc,0,0,-3.91)
 tube.name='横断する管渠'
 cyl(g,0,y0,-3.84,.369,.045,0x171d1e,2)
 B(0,-.181,2.86,33,.088,2.8,dirt)
 for(let j=-2;j<=2;j++){
  B(j*2.32,1.367,-2.4,.295,.012,2.83,layers[0])
  B(j*2.32+1.186,1.367,-2.4,.295,.012,2.83,layers[0])
 }
 const plant=grp(g,1.21,1.372,-.782)
 plant.scale.setScalar(.57)
 const pose=roller(plant);pose(0)
 const instrument=grp(g,-1.731,1.362,-.212);instrument.scale.setScalar(.67);tripod(instrument,0,0)
 for(const x of [-3.46,3.46]){
  B(x,1.754,1.327,.026,.804,.027,0xbd7534)
  B(x,1.966,1.326,.369,.031,.025,0xe4d9b6)
  B(x,2.061,1.326,.045,.16,.046,0xea6539)
 }
 focus=[0,.536,1.715]
}
// 道路巡回の車両。車種・配色は架空。支援技術の性能や仕様を表さない。
function patrolVan(g,x,y,z){
 const van=grp(g,x,y,z);van.rotation.y=-.096
 const B=(...a)=>box(van,...a),F=(...a)=>fillet(van,...a)
 const gold=mat(0xeaa723,.22,.36),paint=mat(0xfaca40,.164,.36)
 F(0,.406,0,2.731,.372,1.098,.09,gold)
 F(-.229,.623,0,1.976,.286,1.042,.086,paint)
 F(.83,.588,0,1.001,.17,1.024,.063,paint)
 F(-.268,1.026,0,1.82,.094,.997,.042,gold)
 F(-.268,.835,0,1.783,.344,1.058,.058,glass)
 B(.729,.833,0,.04,.411,.967,glass).rotation.z=.51
 const cabin=extrude(van,[[.57,.673],[.804,.673],[.608,1.006],[.57,1.006]],.952,glass)
 cabin.name='運転席の側窓'
 B(.684,.664,0,.314,.021,.965,paint)
 for(const z of [-.204,.204])rod(van,[.827,.676,z-.129],[.794,.71,z+.193],.009,tire)
 for(let s of [-1,1]){
  B(.738,.848,s*.482,.056,.436,.062,gold).rotation.z=.51
  B(-1.085,.84,s*.529,.083,.348,.041,gold)
  for(let u of [-.546,.112])B(u,.845,s*.525,.061,.359,.038,black)
  B(-.214,.507,s*.555,1.968,.076,.017,white)
  B(-.047,.396,s*.555,.013,.359,.013,0xb77a22)
  B(-.036,.587,s*.565,.14,.022,.016,steel)
  B(.621,.756,s*.577,.086,.031,.224,black)
  F(.597,.787,s*.699,.085,.093,.113,.027,tire)
  B(1.327,.511,s*.397,.069,.105,.219,white)
  B(1.356,.489,s*.496,.034,.047,.062,orange)
  B(-1.342,.473,s*.438,.037,.147,.136,0xc6351e)
  for(const a of [-.888,.906]){
   cyl(van,a,.212,.5*s,.22,.19,tire,2)
   cyl(van,a,.212,.599*s,.136,.014,steel2,2)
   cyl(van,a,.212,.611*s,.071,.015,steel,2)
   for(let j=0;j<6;j++)cyl(van,a+.091*cos(j*pi/3),.212+.091*sin(j*pi/3),s*.613,.015,.017,black,2)
  }
  rod(van,[-1.072,1.084,.402*s],[.493,1.084,.402*s],.016,black)
 }
 B(1.36,.438,0,.029,.205,.596,black)
 for(let k=0;k<4;k++)B(1.381,.416+.037*k,0,.012,.012,.55,steel2)
 B(1.353,.306,0,.067,.077,1.012,steel)
 B(1.397,.34,0,.016,.092,.203,white)
 B(-.27,1.111,0,.29,.061,.763,black)
 F(-.27,1.173,0,.238,.109,.73,.035,0xf88011)
 for(const side of [-1,1])for(let j=0;j<6;j++)B(-.365+j*.038,1.175,side*.37,.019,.039,.013,0xffd75b)
 contact(van,0,.009,0,3.98,1.74,.79)
}
// 豪雨等の後を想定した別の場面。通常巡回の車両・徒歩の人物は同時に置かない。
function wetRoad(g){
 const B=(...a)=>box(g,...a)
 B(0,.02,-.44,30,.2,5,asph)
 B(0,.036,-3.722,30,.149,1.64,rock)
 B(0,.121,-.73,30,.007,.058,white)
 B(0,.121,-2.77,30,.007,.06,white)
 B(0,.121,1.814,30,.007,.068,white)
 B(0,.013,3.25,30,.19,2.43,turfWet())
 function turfWet(){const o=dirt.clone();o.color.setHex(0x6a763c);o.userData.fieldOwned=true;return o}
 const slope=B(0,1.62,-5.13,32,.8,6.1,rock);slope.rotation.x=.746
 B(0,.189,-2.994,29,.139,.096,cc)
 B(0,.131,-3.251,29,.025,.39,0x896b43)
 B(0,.23,-3.51,29,.278,.157,cc)
 const gravel=new T.IcosahedronGeometry(1,1)
 const v=gravel.attributes.position
 for(let j=0;j<v.count;j++){
  const x=v.getX(j),y=v.getY(j),z=v.getZ(j),s=.77+.16*sin(x*5+z*3.36)+.11*cos(y*4+x*2.81)
  v.setXYZ(j,(x+.237*y)*s,min(.63,y*s),z*(s+.123*sin(7*y)))
 }
 gravel.computeVertexNormals()
 const shades=[0x635243,0x67645a,0x958d77,0x867e6d].map(c=>{
  const stone=rock.clone();stone.color.setHex(c);stone.userData.fieldOwned=true;stone.flatShading=true;return stone
 })
 let seed=573
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<139;j++){
  const x=r()*15-7.5,z=-3.633-3.5*r(),y=.291-(z+3.63)*.92
  const o=mesh(g,gravel,shades[j%4],x,y,z),s=.16+r()*.45
  o.rotation.set(.41,r()*pi,0);o.scale.set(s,s*.87,s*.72)
 }
 for(let j=0;j<240;j++){
  const z=-4.48+r()*4.471,x=.15+(.5-r())*(1.46-z*.86),s=.017+.36*r()**3*(.29-z*.16)
  const o=mesh(g,gravel,shades[j%4],x,.116+s*.264,z)
  o.rotation.set(r(),r()*3,r());o.scale.set(s,s*(.49+r()*.71),s*.87)
 }
 for(const [x,y,z,s] of [[.24,.362,-1.345,.647],[-.716,.245,-2.185,.449],[.83,.263,-2.051,.506]]){
  const o=mesh(g,gravel,shades[2],x,y,z);o.scale.set(s*1.25,s*1.19,s*1.09);o.rotation.set(.16,x*1.561,.13)
 }
 const wet=asph.clone();wet.roughness=.44;wet.color.setHex(0x7c7a73);wet.envMap=env;wet.envMapIntensity=.34;wet.userData.fieldOwned=true
 for(let k=0;k<180;k++){
  const x=(r()-.5)*7,z=r()*1.882-1.335,s=.088+r()**2*.47
  const stain=mesh(g,gravel,wet,x,.121,z);stain.scale.set(s,.004,s*.52)
  stain.rotation.y=r()*.08
 }
 for(let k=0;k<340;k++){
  const x=(r()-.5)*4.3,z=r()*2.1-2.046,s=.014+r()*.046
  const chip=mesh(g,gravel,shades[k%4],x,.121+s*.24,z);chip.scale.set(s,s*.69,s*.76);chip.rotation.y=r()*pi
 }
 batch(g);g.visible=false
}

function buildCore(r){
 if(scene){S.remove(scene);scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.material?.userData?.fieldOwned)o.material.dispose();if(o.geometry&&![cube,tube,sphere].includes(o.geometry))o.geometry.dispose()})}
 const [id,title,type,label]=r,g=scene=grp(S)
 focus=[0,.08,0]
 const B=(x,y,z,w,d,h,m)=>box(g,x,y,z,w,d,h,m)
 const slab=(y,m)=>B(0,y,0,10,.12,2,m)
 if(hills)hills.visible=id!=='tunnel'
 if(id==='design'||id==='documents'){yard.forEach(o=>o.visible=false);ledge.visible=false;bounce.intensity=.93;officeRoom(g,id==='documents');return}
 if(id==='drone'){yard.forEach(o=>o.visible=false);ledge.visible=false;bounce.intensity=.74;airSite(g);return}
 if(id==='traffic'||id==='safety'){
  yard.forEach(o=>o.visible=false);ledge.visible=false;bounce.intensity=.711
  protectedSite(g,id==='traffic');return
 }
 if(id==='machines'){yard.forEach(o=>o.visible=false);ledge.visible=false;bounce.intensity=.75;machineYard(g);return}
 if(id==='coast'){
  if(hills)hills.visible=false
  yard.forEach(o=>o.visible=false);ledge.visible=true;bounce.intensity=.743;coastSite(g);return
 }
 if(id==='land'){
  yard.forEach(o=>o.visible=false);ledge.visible=true;bounce.intensity=.76;landSite(g);return
 }
 if(id==='city'||id==='park'){
  yard.forEach(o=>o.visible=false);ledge.visible=true;bounce.intensity=.621;civicScene(g,id);return
 }
 if(id==='tunnel'){
  yard.forEach(o=>o.visible=false);ledge.visible=true;bounce.intensity=.58;tunnelScene(g);return
 }
 if(['road','newroad','patrol'].includes(id)){
  yard.forEach(o=>o.visible=false);ledge.visible=true;bounce.intensity=.73
  roadCorridor(g,id);return
 }
 if(id==='pond'){yard.forEach(o=>o.visible=false);ledge.visible=true;bounce.intensity=.84;farmPond(g);return}
 if(id==='water'||id==='sewer'){
  yard.forEach(o=>o.visible=false);ledge.visible=true;bounce.intensity=.76
  if(id==='water')riverscape(g,type,id)
  else utilitySite(g,id)
  return
 }
 const inWater=type==="bridge"||type==="dam"  
 const hill=['rocks','sabo','forest'].includes(type)
 const reach=id==='river'||id==='disaster'
 yard.forEach(o=>o.visible=!inWater&&!hill&&!reach);ledge.visible=inWater||hill||reach
 if(reach){bounce.intensity=.74;riverReach(g,id);return}
 if(hill)hillside(g,type)
 bounce.intensity=type==='forest'?1.486:hill?.96:id==='inspect'?.79:.36
 if(inWater){riverscape(g,type,id);return}
 slab(-.72,dirt)
 if(type==='forest'){
 // 筋工。水平な段、山側の埋め土と植栽は共通。材料と切欠きは比較用の独立した階層にする。
 const variants=g.ridges=['石筋工','そだ筋工','積苗工'].map((label,i)=>{
  const part=grp(g);part.name=label;part.visible=i===0
  const cover=grp(part);cover.name='山側を見るために外す部分'
  return {part,cover}
 })
 const planted=g.planting=grp(g);planted.name='植栽木'
 const bark=mat(0x5e412c),bark2=mat(0x836344)
 const binding=new T.TorusGeometry(.143,.009,5,16)
 B(0,-.23,0,8.72,.413,3.89,dirt)
 const moss=rock.clone();moss.userData.fieldOwned=true;moss.color.setHex(0x6f8731)
 const sod=dirt.clone();sod.userData.fieldOwned=true;sod.color.setHex(0x76644a)
 const front=[1.64,.48,-.68]
 const face=(k,x)=>front[k]+.078*sin(x*1.114+k)+.036*cos(x*2.2-1.51*k)
 const woody=(x,y,z,h,a)=>{
  const dx=.096*h*sin(a),dz=.082*h*cos(3*a)
  rod(planted,[x,y-.022,z],[x+dx,y+h,z+dz],.013,bark)
  const verts=[],rgb=[]
  for(let b=0;b<8;b++){
   const u=.28+.087*b,v=y+h*u,ang=2.412*b+a
   const px=x+dx*u,pz=z+dz*u
   const l=h*(.34-.19*u)*(.86+.22*cos(b+a)),ex=px+l*cos(ang),ez=pz+l*sin(ang)
   rod(planted,[px,v,pz],[ex,v+l*.53,ez],.0058,bark2)
   for(let j=0;j<6;j++){
    const dir=ang+(j%2?1:-1)*(.98-.09*j),len=l*(.52+.214*sin(8*j+a))+.037
    const X=mix(px,ex,(j+1)/6),Y=v+l*.53*(j+1)/6,Z=mix(pz,ez,(j+1)/6)
    const f=(t,w,th)=>[X+len*(cos(dir)*t-sin(dir)*w),Y+len*th,Z+len*(sin(dir)*t+cos(dir)*w)]
    const o=f(0,0,0),L=f(.42,-.24,.113),R=f(.42,.24,.215),M=f(.56,0,.271),E=f(1,0,.24+.26*cos(j*5.7+a))
    verts.push(...o,...L,...M,...o,...M,...R,...L,...E,...M,...M,...E,...R)
    const k=.48+.55*(b/8)+.27*sin(dir*4)
    for(const q of [.27,.62,.84,.27,.84,.69,.62,1,.84,.84,1,.69])rgb.push(.173*k*q,.335*k*q,.046*k*q)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals()
  const leaves=mesh(planted,geo,leafMat,0,0,0);leaves.name='苗木の葉'
 }
 const leafMat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.77,userData:{fieldOwned:true}})
 // 切欠きは全幅の一部のみ。各工種の層数・寸法を規定しない。
 for(let j=0;j<3;j++){
  const y=.015+.56*j
  const soil=new T.BoxGeometry(8.8,.791+y,1.379,86,8,14)
  const pos=soil.attributes.position,uv=soil.attributes.uv,colors=[]
  for(let k=0;k<pos.count;k++){
   const x=pos.getX(k),h=pos.getY(k)+.396+.5*y,v=(pos.getZ(k)+.6895)/1.379
   const z=face(j,x)-.119-1.379*(1-v)
   pos.setXYZ(k,x,h-.326+.013*cos(x*13+z*32)*sin(x*27-z*11),z)
   uv.setXY(k,x*.616,(z-h)*.77)
   const tone=(.53+.34*sm((h-y-.1)*2.72))*(.86+.129*cos(x*8+z*10)+.077*sin(h*29))
   colors.push(tone,tone*.95,tone*.83)
  }
  soil.setAttribute('color',new T.Float32BufferAttribute(colors,3));soil.computeVertexNormals()
  const m=dirt.clone();m.userData.fieldOwned=true;m.vertexColors=true
  mesh(g,soil,m,0,0,0).name='水平な段・埋め土'
  // 石材に一つずつ大きさと傾きの差をつける。
  for(let layer=0;layer<2;layer++)for(let n=0;n<21;n++){
   const a=n+21*layer+42*j,x=(n-10)*.398+.142*layer+.017*sin(25*a),z=face(j,x)-.034*layer
   const part=(i)=>variants[i][j===1&&abs(x)<.736?'cover':'part']
   const stone=ball(part(0),x,y+.104+.231*layer,z,.238+.029*sin(a*4.02),.163+.017*sin(a*14.73),.184+.033*cos(a*19),rock)
   stone.rotation.set(.214*sin(a),.264*cos(a),.123*sin(a*3))
   stone.name='石筋工・石材'
   const cut=box(part(2),x,y+.122+.223*layer,z,.404,.209,.283,sod)
   cut.rotation.set(.032*sin(a),.051*cos(a),.041*cos(a*.67))
   const green=box(part(2),x,y+.217+.223*layer,z,.409,.046,.301,moss)
   green.rotation.copy(cut.rotation)
   grasses(part(2),x,y+.216+.223*layer,z+.108,.402,.096,14,.079)
  }
  // そだ束の年輪、細い枝、束をまとめる帯を別々に造形。
  for(let k=0;k<10;k++){
   const x=(k-4.5)*.823,z=face(j,x),p=variants[1][j===1&&abs(x)<.779?'cover':'part']
   const turn=.083*cos(x*1.114+j)-.075*sin(x*2.2-1.51*j)
   for(let b=0;b<2;b++){
    const Y=y+.104+.231*b,Z=z-.022*b
    for(let i=0;i<14;i++){
     const theta=i*2.399+k*3.6,r=.111*sqrt(i/14),h=Y+r*sin(theta),v=Z+r*cos(theta)
     const tip=[x+.411+.04*sin(i*2),h+.031*cos(k+i*3),v+.39*turn+.02*sin(i)]
     const thick=.024+.009*sin(i*1.37),clr=i%3?bark:bark2
     const mid=[x,h+.022*sin(7*i+k),v+.016*cos(k+i)]
     rod(p,[x-.416,h,v-.39*turn],mid,thick,clr)
     rod(p,mid,tip,thick*.96,clr)
     if(i%3===1)rod(p,mid,[x+.146,h+.017*cos(i),v+.074*sin(k+4*i)],.009,clr)
     cyl(p,...tip,.019,.007,0xc7a06d,1)
    }
    for(const sign of [-1,1]){
     const ring=mesh(p,binding,0xc4a366,x+sign*.25,Y,Z+sign*.25*turn)
     ring.rotation.y=pi/2
    }
   }
  }
  for(let n=0;n<9;n++){
   const a=n*4.091+j*1.593,x=(n-4)*.877+.127*sin(a)
   const z=face(j,x)-.597+.095*cos(a)
   woody(x,y+.462,z,.71+.251*(.5+.5*sin(a*4.19)),a)
   contact(planted,x,y+.479,z,.47,.34,.67)
  }
 }
 focus=[.09,.931,.493]

}else if(type==='sabo'){
 // 検討箇所のくぼみは岩盤の頂点そのものを下げる。水面はほぼ水平に切る。
 const pre=g.foundation=grp(g)
 const base=new T.PlaneGeometry(6.72,3.36,112,70)
 base.rotateX(-pi/2);base.translate(0,0,.36)
 const bed=base.attributes.position,uv=base.attributes.uv,col=[]
 const relief=(x,z)=>{
  const r=Math.hypot(x*1.23,(z-.32)*1.94)+.045*cos(x*14-z*8)+.048*sin(x*9+z*12)
  const micro=.009*sin(x*35+z*12)+.014*cos(x*15-z*11)+.019*cos(x*8+z*4)+.008*cos(x*5-z*20)
  return -.034+micro-.104*(1-sm((r-.52)*3.27))-.131*sm((z-1.18)*1.28)+.086*sm((abs(x)-1.53)*1.45)
 }
 for(let i=0;i<bed.count;i++){
  const x=bed.getX(i),z=bed.getZ(i),h=relief(x,z),m=.54+.35*sm((h+.1)*11)+.068*cos(x*32-z*12)
  bed.setY(i,h);uv.setXY(i,x*.39,z*.39)
  col.push(m,m*.936,m*.874)
 }
 base.setAttribute('color',new T.Float32BufferAttribute(col,3))
 base.computeVertexNormals()
 const bedMat=rock.clone();bedMat.vertexColors=true;bedMat.userData.fieldOwned=true
 mesh(pre,base,bedMat,0,0,0).name='くぼみのある岩盤'
 const wet=water.clone()
 wet.color.setHex(0x71877f);wet.roughness=.25;wet.metalness=.16
 wet.envMapIntensity=1.16;wet.userData.fieldOwned=true
 box(pre,0,-.098,.32,1.79,.033,1.045,wet).name='くぼみにたまった水'
 for(let j=0;j<102;j++){
  const a=j*2.393,k=.59+.24*cos(j*12.4)+.16*cos(j*2.16)
  const x=.91*k*cos(a),z=.32+.58*k*sin(a),y=relief(x,z),u=.016+.048*cos(j*1.813)**6
  const grain=ball(pre,x,y+.38*u,z,u,.71*u,.66*u,j%4?dirt:rock)
  grain.rotation.y=j
 }

 // 同じ谷を二場面で見る。施工前と完成例は同時に表示しない。
 const site=g.structure=grp(g),foot=g.foundation
 site.name='コンクリート堰堤・完成例'
 foot.visible=false;foot.name='基礎岩盤・打込み前'
 const form=(name,tint)=>{
  const m=cc.clone();m.color.setHex(tint);m.roughness=.92;m.userData.fieldOwned=true;m.name=name;return m
 }
 const gray=form('型枠の跡が残るコンクリート',0xb1afa4),toe=form('濡れたコンクリート',0x777c74)
 const cap=form('天端',0xd6d2c6),seam=0x6c7067
 const block=(name,x,y,z,w,h,d,m=gray)=>{const b=box(site,x,y,z,w,h,d,m);b.name=name;return b}
 // 断面の前面を下流へ広げた堤体。袖の天端の高さは左右対称。
 function cast(x,w,h){
  const a=new T.BoxGeometry(w,h+.25,.72,6,9,2),p=a.attributes.position,uv=a.attributes.uv,c=[]
  for(let j=0;j<p.count;j++){
   const X=p.getX(j)+x,y=p.getY(j)+(h-.25)/2,z=p.getZ(j),v=(z+.36)/.72
   const d=-.91+z+v*(h-y)*.258
   p.setXYZ(j,X,y,d)
   uv.setXY(j,(X+d*.4)*.91,(d*.53-y)*.9)
   const b=.97-.48*(1-sm((y-.08)*2.12))-.042*cos(X*43)
   c.push(b,b,b*.974)
  }
  a.setAttribute('color',new T.Float32BufferAttribute(c,3));a.computeVertexNormals()
  const m=gray.clone();m.vertexColors=true;m.userData.fieldOwned=true
  mesh(site,a,m,0,0,0).name='本体・下流面'
  block('天端',x,h+.014,-.91,w,.028,.72,cap)
  for(let i=1;i<h/.38;i++){
   const y=.38*i
   block('型枠の跡',x,y,-.548+(h-y)*.258,w,.007,.006,seam)
  }
  for(let j=0;j<w/.55;j++){
   const xx=x-w*.5+.31+j*.55
   if(xx>=x+.5*w-.08)break
   for(let y=.28;y<h-.06;y+=.38)cyl(site,xx,y,-.547+(h-y)*.258,.019,.014,0x64665b,2).rotation.x=pi/2-.252
  }
 }
 cast(0,1.61,1.244)
 for(const side of [-1,1]){
  for(let i=0;i<4;i++)cast(side*(1.114+i*.62),.62,1.61+.303*i)
  block('側壁',side*1.424,.28,1.222,.244,1.02,3.086)
  block('側壁の天端',side*1.424,.804,1.222,.256,.046,3.096,cap)
  block('水際',side*1.424,.157,1.222,.248,.106,3.088,toe)
  for(let i=0;i<3;i++)block('目地',side*1.424,.51,.367+i*.966,.262,.644,.009,seam)
  for(let i=0;i<17;i++){
   const s=.155+.3*cos(i*1.52)**2
   ball(site,side*(1.78+.49*sin(i*.81)**2),-.1+s*.39,.11+i*.187,s,.87*s,s,i%4?rock:dirt)
  }
  block('副堰堤の袖',side*1.092,.184,2.578,.414,.837,.375)
 }
 block('水叩き',0,.015,1.115,2.658,.274,2.804,toe)
 block('副堰堤',0,-.035,2.578,2.636,.378,.37,gray)
 block('副堰堤の天端',0,.158,2.578,2.636,.021,.37,cap)
 // 谷奥から副堰堤の下まで一続きにする。水面の色と飛沫は流れの方向を示す模式表現。
 const wetLayer=g.saboWater=[]
 const ripple=water.clone();ripple.color.setHex(0xfafdfd);ripple.metalness=.08;ripple.roughness=.356
 ripple.side=T.DoubleSide;ripple.vertexColors=true;ripple.userData.fieldOwned=true
 const bends=t=>.49*sin(4*t)+.39*sin(9*t)
 const datum=t=>1.299+.258*t+.119*sin(t*5)*t
 const falls=(t,x)=>{
  const u=x+.026*sin(18*x+8*t),v=t+.051*cos(12*x+9*t)
  return .008*sin(48*u+v*7)+.007*cos(34*u-v*14)+.006*sin(98*u+v*12)+.004*cos(53*t+12*x)
 }
 function strip(nx,ny,surface,fn,title,wet=true){
  const geo=new T.PlaneGeometry(1,1,nx,ny),pos=geo.attributes.position,uv=geo.attributes.uv,colors=[]
  for(let j=0;j<pos.count;j++){
   const u=pos.getX(j)*2,t=.5-pos.getY(j),[x,y,z,f=0]=fn(u,t)
   pos.setXYZ(j,x,y,z)
   uv.setXY(j,x*.864,(z-y)*.864)
   const k=cl(f),l=.79+.116*sin(x*17+z*10)+.074*cos(x*37-z*28)+.039*sin(x*98-y*31)
   colors.push(mix(.109*l,.83,k),mix(.228*l,.915,k),mix(.207*l,.866,k))
  }
  if(wet)geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  const o=mesh(site,geo,surface,0,0,0);o.castShadow=!wet;o.name=title
  if(wet)wetLayer.push(o)
 }
 strip(24,64,ripple,(u,t)=>{
  const x=u*(.73-.21*t+.091*sin(18*t))+bends(t)
  return [x,datum(t)+.009*sin(12*x+26*t),-1.24-9.79*t,.086+.073*cos(116*t-x*3)]
 },'谷奥の流れ')
 for(const side of [-1,1]){
  strip(12,57,rock,(u,t)=>{
   const s=(1-u*side)*.5,x=side*(.456-.202*t+3.04*s)+bends(t)
   return [x,datum(t)-.158+.78*s+(.122*sin(23*t+5*u)+.067*sin(18*u+2*t))*sm(s*4.71)-.184*s**2,-1.244-9.79*t]
  },'渓岸',false)
  for(let i=0;i<27;i++){
   const t=i/27,x=side*(1.162+.347*sin(12.02*i))+bends(t)
   ball(site,x,datum(t)+.08,-1.718-9.111*t,.327,.122+.185*cos(i*6.814)**2,.359,rock)
  }
  for(let i=0;i<74;i++){
   const t=(.08+i)/74,r=.082+.192*cos(4.353*i+side)**2,x=side*(.741-.228*t+.234*sin(i*4.96)**2)+bends(t)
   ball(site,x,datum(t)+.012,-1.433-9.536*t,r,.75*r,.91*r,rock)
  }
 }
 const lip=(t,x)=>[.862*t-.553+falls(t,x),1.297-1.14*t*t]
 strip(53,27,ripple,(u,t)=>{
  const x=u*(.662+.113*t),[z,y]=lip(t,x)
  return [x,y,z,.143+.51*t*t+.16*cos(36*x+3*t+2*sin(9*x))+.127*sin(55*x+t*4)+.12*sin(98*x+t)]
 },'本体の越流')
 strip(27,9,ripple,(u,t)=>[u*.67,1.296+.007*cos(35*u+6*t),-1.27+.736*t,.147+.111*cos(21*u)],'越流部')
 strip(61,82,ripple,(u,t)=>{
  const z=-.265+t*2.719,x=u*(.959+.053*cos(9*t)+.036*sin(t*21))
  const turbulence=Math.exp(-((z-.388)**2)*5.6)*(1-.39*u*u)
  const f=falls(t*4,x),k=turbulence*(.57+.37*cos(26*z+12*x)+.26*sin(65*x-30*z)+.31*sin(z*81-x*32))+.105*sin(z*42-x*13)
  return [x,.198+(.32+turbulence)*f,z,k]
 },'水叩き上の流れ')
 strip(44,23,ripple,(u,t)=>{
  const x=u*(.825+.098*t),s=max(0,(t-.49)/.51)
  return [x,.199-.309*s*s+.41*falls(t,x),2.385+.916*t,.184+.44*s+.163*cos(39*x+t*12)]
 },'副堰堤の越流')
 strip(35,45,ripple,(u,t)=>{
  const x=u*(1.024+.113*sin(9*t))
  return [x,-.067+.75*falls(t,x),3.093+t*1.187,(1-t)**3*(.571+.385*cos(57*x+t*16))]
 },'下流の渓床')
 const spray=[]
 for(let j=0;j<113;j++){
  const bead=ball(site,0,0,0,.002+.008*cos(j*.45)**2,.03,.005,0xdaeee4)
  bead.name='水の動き';bead.castShadow=false;spray.push(bead);wetLayer.push(bead)
 }
 g.rill=t=>{
  if(!site.visible)return
  for(const [i,b] of spray.entries()){
   const f=(t*(.918+.11*cos(i))+.357*i)%1,x=.63*sin(4.13*i)
   if(i<54){
    const [z,y]=lip(f,x)
    b.position.set(x,y+.012,z+.013);b.rotation.x=-1.57+Math.atan(f*2.645)
   }else{
    const second=i>91
    b.position.set(x*(1+f*.33),(second?-.064:.207)+.139*f*(1-f),second?3.282+.516*f:.316+f*1.856)
    b.rotation.x=pi/2;b.scale.y=.008+.019*sin(i)**2
   }
  }
 }
 g.rill(0)

 // 本体の施工に関する抜粋。機械の形と動きは視点を示す。揚重計画や寸法は表さない。
 const work=g.saboWork=grp(g)
 work.name='砂防・本体工の部分模型'
 const stage=(name)=>{const o=grp(work);o.name=name;return o}
 const prep=stage('基礎岩盤とモルタル'),shutter=stage('断面を見せるため手前を省いた型枠')
 const concrete=stage('打込み部分'),bucket=stage('コンクリート打込み用バケット')
 const compact=stage('振動機の先端'),cure=stage('養生中の湿潤な表面')
 const wetMix=form('打込み中',0x989487),mortar=form('敷きモルタル',0xddd3b8)
 const stoneBed=box(prep,0,-.052,.291,2.98,.219,1.659,rock)
 stoneBed.name='岩盤の一部'
 box(prep,0,.071,.291,2.944,.028,1.614,mortar).name='モルタル層・厚さを強調'
 box(shutter,0,.373,-.565,3.046,.717,.075,0x9f7752)
 for(const sign of [-1,1]){
  box(shutter,sign*1.505,.372,.278,.067,.716,1.754,0x986b47)
  for(let j=0;j<6;j++)box(shutter,sign*1.516,.344,-.466+j*.285,.092,.766,.027,0x544637)
 }
 for(let j=0;j<8;j++)box(shutter,-1.47+.419*j,.371,-.625,.078,.789,.069,steel)
 const lift=box(concrete,0,.277,.29,2.94,.384,1.618,wetMix)
 lift.name='打込み面'
 for(let i=0;i<99;i++){
  const x=1.384*sin(i*3.218),z=.29+.719*sin(i*8.423)
  const s=.017+.048*sin(i*2.154)**2
  ball(concrete,x,.462,z,s,.279*s,.75*s,wetMix)
 }
 const coat=form('湿潤面',0x747c78);coat.roughness=.22
 box(cure,0,.488,.29,2.939,.031,1.615,coat)
 const red=mat(0xc86b2e,.24,.53)
 // 口元、ゲート、補強帯、吊り金具。吊りワイヤは画面の上へ続く。
 mesh(bucket,new T.CylinderGeometry(.328,.106,.338,38),red,0,.274,0)
 cyl(bucket,0,.626,0,.328,.371,red)
 cyl(bucket,0,.812,0,.301,.013,wetMix)
 for(let j=0;j<8;j++){
  const a=j*pi/4,u=cos(a),v=sin(a)
  rod(bucket,[.104*u,.111,.104*v],[.334*u,.433,.334*v],.009,steel)
  box(bucket,.332*u,.625,.332*v,.017,.354,.017,red)
  for(const y of [.429,.798])ball(bucket,.343*u,y,.343*v,.009,.009,.009,0x493a24)
 }
 for(const s of [-1,1]){
  cyl(bucket,0,.076,.115*s,.025,.02,polished,2)
  rod(bucket,[.19,.269,.147*s],[.176,.025,.136*s],.011,steel)
  rod(bucket,[.184,.125,.154*s],[.356,.177,.165*s],.012,steel)
 }

 for(const y of [.43,.798])cyl(bucket,0,y,0,.342,.033,steel)
 cyl(bucket,0,.079,0,.111,.066,steel)
 for(const s of [-1,1]){
  rod(bucket,[s*.347,.685,0],[s*.338,1.006,0],.027,yellow)
  rod(bucket,[s*.338,1.006,0],[0,1.26,0],.023,yellow)
  cyl(bucket,s*.343,.684,0,.045,.078,steel,1)
  box(bucket,s*.119,.046,0,.028,.071,.226,steel)
 }
 rod(bucket,[0,1.246,0],[0,6.52,0],.014,steel)
 const mixFlow=mesh(bucket,new T.CylinderGeometry(.079,.105,1,13),wetMix,0,0,0)
 mixFlow.name='排出口から打込み面まで'
 const metal=mat(0x999e9b,.67,.35)
 cyl(compact,0,0,0,.047,.583,metal)
 cyl(compact,0,.267,0,.052,.083,black)
 cyl(compact,0,.359,0,.041,.117,steel)
 hose(compact,[[0,.388,0],[0,.78,0],[.15,1.099,.01],[.967,1.29,.231],[2.16,1.12,.065],[4.26,.94,.165]],.026,black)
 const cues=g.saboCues=[[-.98,-.04,.12],[0,-.079,.32],[.022,.073,1.097],[0,.648,.39],[0,.481,.39],[.026,.505,.389]]
 work.visible=false
 g.showSaboWork=(n,t)=>{
  work.visible=n>=2
  if(!work.visible)return
  prep.visible=true;shutter.visible=n>=3;concrete.visible=n>=3
  bucket.visible=n===3;compact.visible=n===4;cure.visible=n===5
  const a=sm(t/2),b=sm((t-2)/2.66)
  const top=n===3?.186+.28*b:.469
  concrete.scale.y=(top-.085)/.384;concrete.position.y=.085*(1-concrete.scale.y)
  bucket.position.set(0,1.079-.438*a,.39)
  const len=bucket.position.y+.061-top
  mixFlow.scale.y=len;mixFlow.position.y=.055-len*.5
  mixFlow.visible=t>2&&t<4.66
  compact.position.set(.0038*sin(54*t),.909-.462*a,.39)
  compact.rotation.z=.004*sin(53*t)
 }

 focus=[1.108,1.098,-.409]

 }else if(type==='rocks'){
 rockRoad(g)
 focus=[-2.27,.143,.566]
}else if(type==='side'){
 slab(-.665,rock);for(let x of [-3,-1,1,3])unit(g,x)
 focus=[0,-.31,.15]
}else if(type==='pile'){
 B(0,-.51,0,6,.37,1.52,rock)
 for(let x of [-1,0,1])cyl(g,x,.41,0,.239,1.78,cc)
 B(0,1.53,0,3.44,.54,1.21,cc);focus=[0,-.31,.06]
}else if(type==='aqueduct'){
 slab(-.35,water)
 for(let x of [-1.78,1.78])B(x,.33,0,.51,1.47,.86,cc)
 cyl(g,0,1.38,0,.318,6.8,0x477687,1)
 for(let x of [-1.78,0,1.78])cyl(g,x,1.38,0,.352,.138,steel2,1)
 focus=[0,1.31,.15]
}else
 if(type==='park'||type==='city'){
 slab(-.063,asph)
 if(type==='park'){
  for(let x of [-1,1]){
   for(let z of [-.55,.55])rod(g,[x,0,z],[x,1.75,0],.047,orange)
   B(x,.46,0,.048,.048,.82,orange)
  }
  rod(g,[-1.17,1.75,0],[1.17,1.75,0],.061,steel)
  for(let x of [-.35,.35])rod(g,[x,1.75,0],[x,.46,0],.016,steel)
  B(0,.43,0,.91,.086,.38,yellow);for(let j=0;j<5;j++)ball(g,-1.53,.51,-1+j*.45,.31,.46+.22*cos(j),.35,0x416d38)
  focus=[-1.18,.42,.21]
 }else{
  for(let k=-2;k<3;k++)for(let z of [-.6,.43]){
   let h=.5+.9*abs(cos(k+z))
   B(k,h/2,z,.77,h,.72,cc)
   for(let f=.2;f<h;f+=.24)B(k,f,z+.37,.65,.107,.02,glass)
  }
  focus=[0,.77,.76]
 }
 }else if(['bank','weir','gate','water'].includes(type)){
  slab(-.21,water)
  for(let k=0;k<26;k++)B(3*sin(k*11),-.148,.9*sin(k*2),.07+.21*abs(cos(k)),.002,.008,0x90baba)
  for(let k=-6;k<=6;k++)for(let l=0;l<3;l++){
   if(id==='disaster'||id==='D-1'||id==='D-2'||id==='6-9'){if(abs(k)<2&&l>0)continue}
   B(k*.62,-.14+l*.19,-.48-l*.19,.608,.184,.39,cc)
  }
  focus=[0,.02,-.47]

  if(type==='water'){
   for(let i=-3;i<=3;i++){let z=i*.23;rod(g,[-2,.015,z],[2,.015,z],.007,yellow)}
   B(0,-.05,0,.96,.26,.79,rock);focus=[0,.09,0]
  }
  if(type==='gate'||type==='weir'){
   for(let x of [-1.25,1.25])B(x,.45,0,.41,1.63,1.36,cc)
   if(type==='gate'){B(0,.68,0,2.13,1.18,.19,0x3d7165);for(let y of [.18,.66,1.14])B(0,y,.13,2.2,.065,.1,steel);focus=[1,.37,.1]}
   else {B(0,.13,0,2.2,.74,.71,cc);B(0,-.067,.65,2.2,.18,.59,cc);focus=[.97,.05,.47]}
  }
 }else if(type==='bar'){
  B(0,-.18,0,4,.8,1.65,cc)
  for(let k=-7;k<=7;k++)for(let z of [-.51,.51])cyl(g,k*.235,.66,z,.022,.95,0x67442d)
  for(let y of [.32,.53,.74,.95])for(let z of [-.55,.55])rod(g,[-1.8,y,z],[1.8,y,z],.021,steel)
  B(0,.345,.69,3.91,.4,.07,0xad804e);focus=[.47,.56,.61]
 }else if(type==='pipe'){
  slab(-.59,rock)
  for(let x of [-1.04,1.04]){
   cyl(g,x,-.064,0,.437,2.066,cc,1)
   cyl(g,x*.091,-.064,0,.473,.153,steel2,1)
  }
  if(id==='sewer'||id==='P-2'||id==='6-6'){
   B(0,.16,.31,1.12,.5,.74,cc);for(let i=-5;i<=5;i++)B(i*.094,.439,.31,.052,.075,.69,steel)
   for(let k=0;k<22;k++)ball(g,.29*sin(k),.483,.36+.17*sin(k*47),.115,.016,.067,k%2?0x846134:0x86733c)
  }
  focus=[0,.32,.27]
 }else if(type==='tunnel'){
  slab(-.066,asph)
  for(let x of [-1.39,1.39])B(x,.03,0,.13,.06,2,steel)
  focus=id==='tunnel'?[0,1,-.8]:[1.44,.07,.84]
 }else if(type==='wall'||type==='slope'){
  B(0,.37,-.91,7,1.78,.35,dirt)
  if(type==='slope')B(0,.42,-.17,7,.19,2.08,rock).rotation.x=.77
  else for(let i=-10;i<=10;i++)B(.25*i,.23,-.64+.05*(i%2),.249,1.8,.151,steel)
  if(id==='land'){B(0,-.22,.43,5,.125,1.06,rock);B(0,-.435,.43,5,.28,1.06,dirt);B(-1.64,.028,.43,1.69,.35,1.06,dirt);focus=[0,-.15,.71]}
  else {B(0,.01,.41,2.9,.135,.18,cc);B(0,.49,.31,2.77,1,.12,cc);focus=[.35,.9,.27]}
 }else if(type==='soil'){
  B(0,-.5,0,10,.43,2,dirt);B(-2.4,-.16,0,4,.26,2,rock)
  if(id==='9-3')cyl(g,0,.17,0,.083,.93,steel)
  else ball(g,.06,-.276,.2,.57,.027,.4,id==='E-4'?rock:water)
  focus=[.03,-.23,.14]
 }else if(type==='road'){
  const depression=id==='P-1'||id==='10-14'
  if(!depression)slab(-.06,asph)
  for(let x of [-3,0,3])B(x,.004,-.66,1.65,.008,.083,white)
  if(depression){
   const edge=[],shape=new T.Shape(),hole=new T.Path()
   shape.moveTo(-5,-1);shape.lineTo(-5,1);shape.lineTo(5,1);shape.lineTo(5,-1);shape.closePath()
   for(let k=0;k<86;k++){
    const a=k*pi/43,q=.95+.043*cos(4*a)+.102*sin(7*a)+.051*cos(11*a)+.044*sin(34*a)+.022*cos(39*a)
    const x=.438*cos(a)*q,z=.309*sin(a)*q
    edge.push([x,z]);k?hole.lineTo(x,z):hole.moveTo(x,z)
   }
   hole.closePath();shape.holes.push(hole)
   let geo=new T.ExtrudeGeometry(shape,{depth:.13,bevelEnabled:false})
   let road=mesh(g,geo,asph,0,-.13,0);road.rotation.x=-pi/2
   B(0,-.131,0,1.25,.04,1,mat(0x4f4b43))
   const gravel=new T.IcosahedronGeometry(.014,0)
   for(let k=0;k<228;k++){
    const [x,z]=edge[(k*19)%86],a=.25+.74*abs(sin(k*23)),s=.53+abs(cos(2*k))
    let o=mesh(g,gravel,[0x655f54,0x383734,0x5e584f,0x72695d][k%4],x*a,-.103+.073*a**4,-z*a)
    o.scale.set(s,s*.69,s*1.2);o.rotation.y=k
   }
  }
  else if(id==='E-2'){for(let x of [-1.45,1.45])B(x,.008,0,.032,.012,1.79,yellow);for(let z of [-.88,.88])B(0,.008,z,2.93,.012,.032,yellow)}
  else if(id==='10-15')B(0,.004,0,2.7,.012,1.9,0xadbcc0)
  else {B(1.1,.013,0,2.2,.026,1.2,fresh);B(.002,.021,0,.022,.042,1.2,black)}
 }else{
  slab(-.06,asph)
  for(let x of [-.97,.97])B(x,.63,0,.079,1.26,.084,steel)
  B(0,1.04,0,2.31,1.29,.098,0x1e453f)
  B(0,1.04,.06,2.17,1.14,.03,white)
  for(let i=0;i<6;i++)B(0,.61+i*.15,.082,1.93,.011,.01,steel)
  B(0,1,.096,1.91,.114,.01,yellow);focus=[0,1,.1]
 }
}

const panel=document.createElement('canvas');panel.width=W;panel.height=h
const pc=panel.getContext('2d')
let cuePoint=null,cueLabel='',held=false;let item,last,angle=0,zoom=1,tilt=0,pointer=null,frame,started=0
const less=matchMedia('(prefers-reduced-motion: reduce)')
let mode='wide',speaker=0,active=false,spots=[],painted='',voiceTime=0
const surface=()=>panel.parentElement
function fit(){
 const box=surface()
 if(!box||!box.clientWidth||!box.clientHeight)return false
 const ratio=Math.min(2,Math.max(devicePixelRatio,1.12),1960/box.clientWidth,1200/box.clientHeight)
 const width=Math.round(box.clientWidth*ratio),height=Math.round(box.clientHeight*ratio)
 if(width!==W||height!==h){
  W=panel.width=width;h=panel.height=height;R.setSize(W,h,false)
 }
 cam.aspect=W/h
 // 狭い画面では足元を残しながら見学通路と対象を同時に収める。
 cam.fov=2*Math.atan(Math.tan(39*pi/360)*max(1,1.11/cam.aspect))*180/pi
 cam.updateProjectionMatrix()
 const narrow=cl((1.5-cam.aspect)/.65)
 const shift=['water','sewer','river','disaster'].includes(item?.[0])?mix(.35,.041,narrow):0
 players[0].position.x=mix(-1.58,-1.12,narrow)+shift
 players[1].position.x=mix(-.86,-.49,narrow)+shift
 if(item?.[0]==='mountain'){
  players[0].position.x=-.449
  players[1].position.x=.281
 }
 if(item?.[0]==='tunnel'){
  players[0].position.x-=.151*narrow
  players[1].position.x-=.162*narrow
 }
 return true
}
function announce(a){
 spots=players.map(o=>{
  const toScreen=dy=>{const p=o.position.clone();p.y+=dy;return p.project(cam)}
  const top=toScreen(1.02),foot=toScreen(0)
  return {x:(1+top.x)*.5,y:(1-top.y)*.5,bottom:(1-foot.y)*.5,front:top.z<1&&top.z>0}
 })
 const point=spots[speaker],visible=point.front&&point.x>.04&&point.x<.96&&point.y>.11&&point.bottom<1.18&&a<.45
 const aim=V(...(item[0]==='drone'&&mode==='wide'?scene.uavPosition:cuePoint||focus)).project(cam)
 const anchor={x:(1+aim.x)/2,y:(1-aim.y)/2,front:aim.z>0&&aim.z<1}
 const picks=(window.fieldParts3D?.[item[0]]||[]).map((x,j)=>{
  // 下流側からは流入部の翼壁を指し、真上では流木に合わせる。
  const aim=item[0]==='drone'&&j===0?scene.uavPosition:item[0]==='pond'&&j===2&&mode==='wide'?[-1.983,1.586,-2.517]:x
  const v=V(...aim).project(cam)
  return {x:(1+v.x)/2,y:(1-v.y)/2,front:v.z>0&&v.z<1}
 })
 if(item[0]==='tunnel'){
  const pt=V(1.625,2.032,.312).project(cam)
  picks.push({x:(1+pt.x)/2,y:(1-pt.y)/2,front:pt.z>0&&pt.z<1})
 }
 const bankTags=scene.bankCut&&mode==='focus'&&abs(angle)<.55&&tilt<.22?
  [[-.044,1.325,.077],[.403,.887,.267]].map(coords=>{
   const v=V(...coords).project(cam)
   return {x:(v.x+1)/2,y:(1-v.y)/2}
  }):null
 const status=[bankTags?.map(a=>[a.x,a.y]),W,h,mode,speaker,visible,Math.round(anchor.x*500),Math.round(anchor.y*500),Math.round(point.x*500),Math.round(point.y*500),item[0]].join()
 if(status!==painted){
  painted=status
  panel.dispatchEvent(new CustomEvent('siteview',{bubbles:true,detail:{id:item[0],entry:item[0]==='safety'&&!!scene.entry?.visible,pave:!!scene.paving?.visible,port:!!scene.port?.visible&&item[0]==='coast',mode,speaker,point,visible,anchor,picks,bankTags,aerial:mode==='focus'&&!cuePoint&&['dam','pond'].includes(item[0])}}))
 }
}
function draw(ms){
 if(!active||!fit())return
 const t=held?0:Math.max(0,(ms-started)/1000)
 const a=mode==='wide'?0:mode==='focus'?1:mode==='detail'?sm(t/.8):sm((t-4.5)/1.85)
 if((mode==='replay'||mode==='detail')&&a===1)mode='focus'
 const aerial=!cuePoint&&['dam','pond'].includes(item[0])
 const bilateral=item[0]==='newroad'&&cuePoint===window.fieldParts3D?.newroad?.[1]
 const p=V(...(bilateral?[0,.55,1.576]:aerial?(item[0]==='pond'?[0,.94,-.13]:[0,1.22,-1.31]):cuePoint||focus)),look=V(-.13,item[2]==='dam'?.99:.78,1.14).lerp(p,a)
 const close=V(1.15,1.65,3.45)
 if(item[2]==='forest')close.set(.58,2.37,2.22)
 if(item[2]==='rocks')close.set(.49,1.05,2.16)
 if(item[2]==='sabo')close.set(.67,2.54,1.91)

 if(['safety','traffic','drone','design','documents'].includes(item[2]))close.set(.32,1.49,5.88)
 if(item[2]==='side'||item[2]==='pile')close.set(1.4,2.11,2.02)
 if(scene.rill)scene.rill(less.matches?0:Math.min(12,t))
 if(scene.anim)scene.anim(t)
 if(['bridge','tunnel','park','city','dam','doc'].includes(item[2]))close.set(.78,.94,3.94)
 if(item[2]==='bridge')close.set(.85,.47,3.4)
 if(item[2]==='dam')close.set(.66,.55,5.5)
 const eye=V(item[2]==='dam'?.72:.17,1.37,item[2]==='dam'?8.62:7.96)
 if(item[0]==='river'||item[0]==='disaster'){eye.set(mix(1.81,.45,cl((1.63-cam.aspect)/.7)),2.35,8.96);look.y+=.194*(1-a)
  close.set(.53,2.13,2.18)
  if(item[0]==='river'){
   const i=window.fieldParts3D?.river?.indexOf(cuePoint),n=cl((1.61-cam.aspect)/.61)
   eye.set(mix(1.25,.19,n),mix(3.64,4.53,n),mix(8.96,10.65,n))
   if(i===4)close.set(.91,1.31,2.72)
   if(i===5)close.set(.4,2.87,3.1)
   if(i===2||i===3)close.set(i===2?-.55:.55,1.94,2.61)
   close.multiplyScalar(1+.22*n)
  }
  if(item[0]==='disaster'){
   const index=window.fieldParts3D?.disaster?.indexOf(cuePoint),narrow=cl((1.61-cam.aspect)/.61)
   eye.set(mix(1.03,.21,narrow),mix(4.23,4.91,narrow),mix(9.418,10.45,narrow))
   look.y+=.023*(1-a)
   if(index===1)close.set(.84,3.73,6.36)
   else if(index===3)close.set(2.01,6.27,5.165)
   else if(index===2)close.set(-1.54,1.58,2.126)
   else if(index===4)close.set(1.38,1.31,3.664)
   else if(index===5)close.set(1.268,-.486,.722)
   else close.set(.78,2.15,4.428)
   close.multiplyScalar(1+.229*narrow)
  }}
 if(item[0]==='water'||item[0]==='sewer'){
  const clean=item[0]==='water'
  const narrow=cl((1.6-cam.aspect)/.63)
  eye.set(mix(clean?1.85:.97,.26,narrow),clean?2.36:2.24,clean?8.51:8.43)
  look.y+=(clean?.23:.18)*(1-a)
  if(p.z<-4)close.set(clean?2.09:1.22,clean?3.447:3.68,clean?4.671:4.163)
  else if(clean&&p.y<.1)close.set(.55,1.486,3.74)
  else close.set(clean?.987:.52,clean?.73:.42,clean?2.868:2.26)
 }
 if(['road','newroad','patrol'].includes(item[0])){
  const drain=item[0]==='road',fill=item[0]==='newroad'
  const narrow=cl((1.6-cam.aspect)/.64)
  const low=drain?3.16:fill?2.21:3.07
  eye.set(mix(drain?2.09:fill?.977:1.69,.251,narrow),low,drain?8.42:fill?8.72:8.94)
  look.y+=(drain?.019:fill?.294:.028)*(1-a)
  if(drain)close.set(.566,1.746,1.97)
  else if(fill)close.set(bilateral?.091:.381,.51,bilateral?3.59:2.69)
  else{
   const afterRain=cuePoint===window.fieldParts3D?.patrol?.[2]
   const storm=afterRain&&a>.445
   scene.storm.visible=storm;scene.day.visible=!storm
   if(afterRain)close.set(-1.72,1.686,3.663)
   else if(p.z<0)close.set(2.36,1.09,3.411)
   else close.set(.767,.699,2.13)
  }
 }
 if(item[0]==='pond'){
  eye.set(mix(1.48,.11,cl((1.6-cam.aspect)/.62)),3.32,8.39)
  look.y+=.173*(1-a)
  if(p.z<-2)close.set(-1.14,3.25,2.05)
  else if(p.y<.41)close.set(.34,.59,1.72)
  else close.set(1.18,1.65,3.34)
 }
 if(item[0]==='dam'){
  const n=cl((1.6-cam.aspect)/.62),i=window.fieldParts3D?.dam?.indexOf(cuePoint)
  eye.set(mix(1.34,.35,n),mix(2.83,3.42,n),mix(8.76,10.16,n))
  look.y+=.24*(1-a)
  // Launched from the tour or a step. Delay the model swap until the approach.
  const key=cuePoint&&a>.45?scene.pourTarget:'full'
  if(scene.pourMode!==key)scene.changePour(key)
  if(cuePoint){
   scene.pourMove(ms)
   if(key==='base'){p.set(0,.55,0);close.set(-1.37,5.655,4.887)}
   else if(key==='bucket'){p.y=1.357;close.set(-1.271,1.184,3.474)}
   else if(key==='vibrate'){p.y=1.12;close.set(-1.55,1.66,2.688)}
   else if(key==='cure'){p.y=1.409;close.set(-1.276,2.137,2.419)}
   else if(i===2)close.set(.762,1.25,2.085)
   else if(i===3)close.set(-.366,.402,1.653)
   else if(i===4)close.set(.867,1.818,3.054)
   else if(i===5)close.set(1.11,1.61,3.415)
   else close.set(-.86,1.87,2.41)
   close.multiplyScalar(1+.157*n)
   look.lerp(p,a)
  }
 }
 if(aerial){
  if(item[0]==='dam')close.set(-1.14,7.8,3.42).multiplyScalar(1+.56*cl((1.84-cam.aspect)/.89))
  else close.set(.89,8.74,4.06).multiplyScalar(1+.086*cl((1.84-cam.aspect)/.89))
 }
 if(item[0]==='tunnel'){
  const cut=!!cuePoint&&a>.42
  scene.section.visible=cut;scene.portal.visible=!cut
  const mobile=cl((1.75-cam.aspect)/.76)
  eye.set(-.42,1.35+.16*mobile,8.07+mobile*.21)
  look.y+=(.253+mobile*.13)*(1-a);look.x+=.15*(1-a)
  if(cuePoint)close.set(.06,.63,cuePoint===window.fieldParts3D?.tunnel?.[1]?2.69+mobile*.65:5.59+mobile*1.04)
  else close.set(.51,.69,5.63+mobile*.91)
 }
 if(item[0]==='design'||item[0]==='documents'){
  const docs=item[0]==='documents',i=window.fieldParts3D?.[item[0]]?.indexOf(cuePoint)??-1
  const narrow=cl((1.9-cam.aspect)/.84)
  scene.officeStep(less.matches?0:t,a,i)
  eye.set(.022,3.61,9.18+narrow*3.346)
  look.y+=.36*(1-a)
  look.x+=.13*(1-a)
  if(i===1){
   if(docs)close.set(.195,.531,1.756+narrow*.41)
   else close.set(.765,1.673,2.098+narrow*1.168)
  }else if(i===2)close.set(-.691,.253,2.78+narrow*1.104)
  else if(i===3)close.set(.062,2.164+narrow*.621,.721+narrow*.176)
  else close.set(.82,.12,3.34+narrow*1.108)
 }
 if(item[0]==='drone'){
  const i=window.fieldParts3D?.drone?.indexOf(cuePoint)??-1,narrow=cl((1.93-cam.aspect)/.8)
  scene.airStep(less.matches?0:t,a)

  eye.set(.17,3.66,9.64+narrow*3.41)
  look.y+=.53*(1-a)
  if(i===1)close.set(.44,1.83,1.14)
  else if(i===2)close.set(6.73,5.49,6.035+narrow*1.691)
  else if(i===3)close.set(-.51,.398,1.796)
  else close.set(1.491,.695,2.93+narrow*1.31)
 }
 if(item[0]==='traffic'||item[0]==='safety'){
  const traffic=item[0]==='traffic',i=window.fieldParts3D?.[item[0]]?.indexOf(cuePoint)??-1
  const entry=!traffic&&(i<0?/^#field\/safety\/(entry|mark[456])$/.test(location.hash):i>=3)
  scene.entry.visible=entry;scene.briefing.visible=!entry;scene.protectionStep(less.matches?0:t)
  const narrow=cl((1.93-cam.aspect)/.8)
  eye.set(traffic?1.53:.22,traffic?3.861:entry?3.696:3.491,(traffic?10.08:entry?11.436:9.58)+narrow*(traffic?4.832:entry?2.416:3.446))
  look.x+=(traffic?.398:.069)*(1-a);look.y+=(entry?1.007:.37)*(1-a)
  if(traffic){
   if(i===0)close.set(3.361,1.569,4.631)
   else if(i===1)close.set(.286,.59,3.097)
   else if(i===2)close.set(1.611,.61,2.862)
   else if(i===3)close.set(.197,3.504,4.596)
   else close.set(2.461,1.797,6.172)
  }else{
   if(i===0)close.set(.469,.659,1.849)
   else if(i===1)close.set(-.257,.338,3.686+1.822*narrow)
   else if(i===2)close.set(-.254,.845,1.863)
   else if(i===3)close.set(5.372,.803,3.215)
   else if(i===4)close.set(.254,.453,3.125)
   else if(i===5)close.set(-1.973,.853,2.091)
   else if(entry){look.y+=.486*a;close.set(1.695,1.883,6.307)}
   else close.set(-.369,.742,4.147)
  }
 }
 if(item[0]==='machines'){
  const i=window.fieldParts3D?.machines?.indexOf(cuePoint)??-1
  const paving=i<0?/^#field\/machines\/(pave|mark[345])$/.test(location.hash):i>=2
  scene.paving.visible=paving;scene.dig.visible=!paving;scene.plantStep(less.matches||a===1?0:t*(1-a))
  const narrow=cl((1.8-cam.aspect)/.81)
  eye.set(.35,3.16,9.3+narrow*4.52+Math.max(0,1-cam.aspect)*12);look.y+=.31*(1-a);look.x+=.16*(1-a)
  if(i===0)close.set(1.321,.897,2.349)
  else if(i===1)close.set(1.838,1.251,3.206)
  else if(i===2)close.set(2.37,1.09,3.13)
  else if(i===3)close.set(2.398,1.125,2.852)
  else if(i===4)close.set(1.967,.607,2.161)
  else close.set(1,2.32,8.2)
 }
 if(item[0]==='coast'){
  const i=window.fieldParts3D?.coast?.indexOf(cuePoint)??-1
  const port=i<0?/^#field\/coast\/(port|mark[456])$/.test(location.hash):i>=3
  scene.beach.visible=!port;scene.port.visible=port;scene.seaStep(less.matches?0:t)
  const phone=cl((1.8-cam.aspect)/.81)
  eye.set(port?.4:2.012,3.716+phone*.462,9.687+phone*1.48)
  look.y-=.012*(1-a);look.z-=1.32*(1-a)
  if(i===0)close.set(2.429,2.103,2.891)
  else if(i===1)close.set(.246,1.14,.619)
  else if(i===2)close.set(1.717,2.661,5.444)
  else if(i===3)close.set(3.801,2.73,5.807)
  else if(i===4)close.set(3.217,1.714,2.523)
  else if(i===5)close.set(3.575,2.354,1.823)
  else {if(port)look.x-=1.197*a;close.set(1.864,5.84,4.772)}
 }
 if(item[0]==='land'){
  const i=window.fieldParts3D?.land?.indexOf(cuePoint)??-1
  const mobile=cl((1.73-cam.aspect)/.81)
  eye.set(.491,1.856,8.64+mobile*.634)
  look.y+=.192*(1-a)
  if(i===0)close.set(-.193,1.054,3.837)
  else if(i===1)close.set(.493,.482,1.688)
  else if(i===2)close.set(.342,.436,2.628+mobile*.369)
  else close.set(1.174,2.637,4.528+mobile*1.108)
  if(i===2&&!scene.fill.visible){
   close.set(1.684,1.996,3.276+mobile*.87)
   look.z-=.376*a
  }
  scene.rollAt(less.matches?0:t)
 }
 if(item[0]==='park'||item[0]==='city'){
  const urban=item[0]==='city',phone=cl((1.9-cam.aspect)/.87)
  const i=window.fieldParts3D?.[item[0]]?.indexOf(cuePoint)??-1
  if(urban){
   eye.set(.04,2.241,8.82+phone*1.27)
   look.y-=.084*(1-a)
   if(i<0)close.set(-.28,7.41,4.54+phone*1.88)
   else if(i===0)close.set(.26,3.17,2.36)
   else if(i===1)close.set(1.13,1.41,2.48)
   else close.set(-.91,1.58,2.655)
  }else{
   eye.set(.128,1.62,8.13+phone*.82)
   look.y+=.245*(1-a)
   if(i<0)close.set(.51,1.56,5.02)
   else if(i===0){look.z-=.707*a;close.set(1.067,5.543,2.277)}
   else if(i===1)close.set(.67,.53,3.77)
   else close.set(1.197,.69,1.975)
  }
 }
 if(item[2]==='sabo'){
  const i=window.fieldParts3D?.sabo?.indexOf(cuePoint)
  const step=scene.saboCues.indexOf(cuePoint)
  const pre=(i===0||i===1||step>=0)&&a>.015
  scene.showSaboWork(pre?step:-1,less.matches?3.711:Math.max(0,(ms-voiceTime)/1000))
  scene.structure.visible=!pre;scene.foundation.visible=pre
  const small=cl((1.7-cam.aspect)/.58)
  eye.set(1.19-.72*small,3.92+1.28*small,max(9.14,12.35/max(1.13,cam.aspect)))
  look.lerp(V(0,.863+.18*small,.74),1-a)
  if(step===2)close.set(.63,.429,1.26)
  else if(step===3)close.set(.98,1.073,3.739)
  else if(step===4)close.set(.41,.955,1.95)
  else if(step===5)close.set(.451,1.691,1.168)
  else if(i===0||i===1||step>=0)close.set(.21,1.79,1.305)
  else if(i===3)close.set(-1.285,1.56,1.627)
  else if(i===4)close.set(.695,2.444,1.138)
  else if(i===5)close.set(.304,1.609,1.018)
  else close.set(.817,.92,2.014)
  close.multiplyScalar(1+.16*small)
 }
 if(item[2]==='rocks'){
  const detail=window.fieldParts3D?.mountain?.indexOf(cuePoint)
  const mobile=cl((1.7-cam.aspect)/.59)
  eye.set(-.52+mobile*.26,2.03+1.62*mobile,Math.max(8.78,11.87/Math.max(1.11,cam.aspect)))
  look.lerp(V(-.04,.835+.33*mobile,-.49),1-a)
  if(detail===1)close.set(.439,.152,1.13)
  else if(detail===2)close.set(.47,2.014,2.01)
  else if(detail===3)close.set(.418,1.019,1.666)
  else if(detail===4)close.set(.34,1.57,2.433)
  else if(detail===5)close.set(.178,1.036,1.12)
  else close.set(.354,.5,1.486)
  close.multiplyScalar(1+.165*mobile)
 }
 if(item[2]==='forest'){
  const m=cl((1.64-cam.aspect)/.54),idx=window.fieldParts3D?.forest?.indexOf(cuePoint)
  const variant=idx===4?1:idx===5?2:0
  scene.ridges.forEach(({part},i)=>part.visible=i===variant)
  eye.set(.957-.341*m,3.23+2.733*m,max(9.947,12.72/max(1.16,cam.aspect)))
  look.lerp(V(0,1.036+.324*m,.615),1-a)
  if(idx===0)close.set(1.49,2.506,1.873)
  else if(idx===2){
   if(cueLabel==='植穴'){p.y-=.36;look.y-=.36*a;close.set(.333,.712,.932)}
   else close.set(.379,.535,1.245)
  }
  else if(idx===3)close.set(-.318,.697,3.221)
  else close.set(.737,.864,1.358)
  close.multiplyScalar(1+.19*m)
 }
 const checking=item[0]==='inspect',which=checking?window.fieldParts3D?.inspect?.indexOf(cuePoint):-1
 if(checking){
  const phone=cl((1.85-cam.aspect)/.78)
  eye.set(-.79,2.54,Math.max(8.7,15.41/Math.max(cam.aspect,1.11)))
  look.lerp(V(-.01,1.01,.77),1-a)
  if(which===0)close.set(.89,.224,1.951)
  else if(which===1)close.set(.728,.276,2.453)
  else if(which===2)close.set(.533,.105,3.303)
  else if(which===4)close.set(1.01,-.27,1.499)
  else if(which===5)close.set(.012,-1.145,.219)
  else close.set(-.511,.052,1.194)
  close.multiplyScalar(1+.145*phone)
 }
 eye.lerp(p.clone().add(close),a)
 const v=eye.sub(look),sp=new T.Spherical().setFromVector3(v)
 sp.theta+=angle;sp.phi=clamp(sp.phi+tilt,.38,checking?(which===5?3.04:1.99):1.47);sp.radius*=zoom
 // Keep the view above the illustrated water level, including on mobile.
 if(checking&&a>.7&&Math.cos(sp.phi)<0)sp.radius=min(sp.radius,(look.y+.075)/(-Math.cos(sp.phi)))
 cam.position.copy(look).add(v.setFromSpherical(sp));cam.lookAt(look)
 const inset=cl((1.55-cam.aspect)/.55)*(1-a)
 if(inset&&!['dam','river','disaster','forest','sabo','mountain','inspect','traffic','safety','machines','drone','design','documents'].includes(item[0]))cam.setViewOffset(W,h,-.069*inset*W,-.025*inset*h,W,h)
 else if(cam.view?.enabled)cam.clearViewOffset()
 cam.updateMatrixWorld()
 const elapsed=less.matches?0:Math.max(0,(ms-voiceTime)/1000)
 players.forEach(o=>o.scale.setScalar(['forest','sabo'].includes(item[0])?1+.177*inset:1))
 presenters.forEach((fn,j)=>fn(mode==='wide'?elapsed:t,j,a,p))

 // 接写位置まで寄ったカメラに案内役の頭や背中が入らないようにする。
 for(const o of players)o.visible=a<.39||!['dam','river','disaster','forest','sabo','mountain','inspect','tunnel','road','newroad','patrol','city','park','land','coast','machines','safety','traffic','drone','design','documents'].includes(item[0])
 if(scene.river&&!scene.casting?.visible&&scene.pourMode!=='base')valley?.reflect(cam,look,scene.river)
 R.render(S,cam);pc.drawImage(R.domElement,0,0)
 announce(a)
 if(!scene.bankCut&&!scene.cloud?.visible&&!aerial&&(mode==='focus'||mode!=='wide'&&t>1.85)){
  pc.save()

  if(item[0]==='land'&&cuePoint===window.fieldParts3D?.land?.[2]){
   pc.lineWidth=9;pc.strokeStyle='#21342b';pc.lineJoin='round';pc.beginPath()
   for(let i=0;i<scene.benchEdge.length;i++){
    const q=V(...scene.benchEdge[i]).project(cam)
    pc[i?'lineTo':'moveTo']((1+q.x)*W/2,(1-q.y)*h/2)
   }
   pc.stroke();pc.lineWidth=4;pc.strokeStyle='#ffdc63';pc.stroke()
  }else if(item[0]==='park'&&cuePoint===window.fieldParts3D?.park?.[0]&&scene.walkPoint){
   const project=t=>{const v=scene.walkPoint(t).project(cam);return [(v.x+1)*W/2,(1-v.y)*h/2]}
   pc.lineCap='round';pc.beginPath()
   for(let j=0;j<=70;j++){const p=project(j/70);j?pc.lineTo(...p):pc.moveTo(...p)}
   pc.strokeStyle='#163e39';pc.lineWidth=8;pc.stroke()
   pc.setLineDash([12,11]);pc.strokeStyle='#ffea9c';pc.lineWidth=4;pc.stroke();pc.setLineDash([])
   const tWalk=less.matches?.62:.14+.73*sm(cl((elapsed-.83)/3.6))
   pc.beginPath();pc.arc(...project(tWalk),10,0,2*pi)
   pc.fillStyle='#ffc74f';pc.fill();pc.strokeStyle='#143e37';pc.lineWidth=3;pc.stroke()
  }else if(bilateral){
   for(const x of [-.936,.936]){
    const q=V(x,.55,1.576).project(cam)
    pc.beginPath();pc.arc((1+q.x)*W*.5,(1-q.y)*h*.5,min(W,h)*.074,0,pi*2)
    pc.strokeStyle='#172b34';pc.lineWidth=8;pc.stroke()
    pc.strokeStyle='#ffcd52';pc.lineWidth=4;pc.stroke()
   }
  }else{
  pc.strokeStyle='#172b34';pc.lineWidth=9;pc.beginPath();const marker=p.clone().project(cam);pc.arc((1+marker.x)*W/2,(1-marker.y)*h/2,Math.min(W,h)*.092,0,pi*2);pc.stroke()
  pc.strokeStyle='#ffcd52';pc.lineWidth=5;pc.stroke()
  }
  pc.restore()
 }
 last=ms
 if(!held&&(mode==='replay'||(!less.matches&&(elapsed<5.6||scene.anim||(scene.rill||scene.rollAt||scene.seaStep||scene.plantStep||scene.protectionStep||scene.airStep||scene.officeStep)&&t<13.04))))frame=requestAnimationFrame(draw)
}
function refresh(){cancelAnimationFrame(frame);draw(performance.now())}
function restart(kind,who=0){
 if(scene?.changePour){
  scene.damArrows.visible=false;scene.damShield.visible=false
  const i=window.fieldParts3D.dam.indexOf(cuePoint)
  scene.pourTarget=kind==='wide'||i<0||i>1?'full':'form'
 }
 if(scene?.changeRevet){
  const part=window.fieldParts3D.river.indexOf(cuePoint)
  scene.changeRevet(kind==='wide'||part<2?'sheet':part===5?'cover':'closed')
 }
 if(scene?.changeBank){
  const part=window.fieldParts3D.disaster.indexOf(cuePoint)
  scene.changeBank(kind==='wide'?'loss':part===4?'treated':part===5?'monitor':'loss')
 }
 if(scene?.ridges)scene.ridges.forEach(v=>v.cover.visible=true)
 if(scene?.saboWater)for(const mesh of scene.saboWater)mesh.visible=true
 if(scene?.fenceNet)scene.fenceNet.visible=true
 if(item?.[0]==='land'&&scene.fill)scene.fill.visible=scene.rolling.visible=true
 mode=kind;active=true;speaker=who;painted='';held=less.matches&&kind==='wide'
 angle=tilt=0;zoom=1;voiceTime=performance.now();started=voiceTime-(kind==='focus'?6800:0)
 refresh()
}
panel.style.cssText='width:100%;height:100%;display:block;touch-action:pan-y pinch-zoom;cursor:grab'
panel.setAttribute('role','img')
new ResizeObserver(()=>{if(active)refresh()}).observe(panel)
panel.onpointerdown=e=>{pointer=[e.clientX,e.clientY,e.clientX,e.clientY];panel.setPointerCapture(e.pointerId)}
panel.onpointermove=e=>{
 if(!pointer)return
 angle=clamp(angle-(e.clientX-pointer[0])*.006,-1,1)
 tilt=clamp(tilt-(e.clientY-pointer[1])*.003,-.45,.35)
 pointer[0]=e.clientX;pointer[1]=e.clientY;refresh()
}
panel.onpointercancel=()=>pointer=null
panel.onpointerup=e=>{
 const tap=pointer&&Math.hypot(e.clientX-pointer[2],e.clientY-pointer[3])<8
 pointer=null
 if(!tap||mode==='focus')return
 const b=panel.getBoundingClientRect(),x=(e.clientX-b.x)/b.width,y=(e.clientY-b.y)/b.height
 if(['dam','river','disaster','mountain','inspect'].includes(item[0])&&mode==='wide'){
  // The projected leader lines can sit close to the guides on phones.
  const hit=new CustomEvent('sitepick',{bubbles:true,cancelable:true,detail:{id:item[0],x,y,precise:true}})
  if(!panel.dispatchEvent(hit))return
 }
 const candidates=spots.map((p,i)=>({p,i,d:abs(p.x-x)})).sort((a,b)=>a.d-b.d)
 for(const {p,i,d} of candidates)if(p.front&&d*b.width<max(22,(p.bottom-p.y)*b.height*.34)&&p.y-.014<y&&y<p.bottom+.01){restart('wide',i);return}
 if(mode==='wide')panel.dispatchEvent(new CustomEvent('sitepick',{bubbles:true,detail:{id:item[0],x,y}}))
}
return {panel,model:()=>scene,scene:S,landscape:()=>hills,players,
 showDamPart(name,visible){
  if(!scene?.changePour)return
  if(name==='arrows'&&scene.pourTarget==='full')scene.damArrows.visible=visible
  else if(name==='form'&&['form','bucket','vibrate','cure'].includes(scene.pourTarget))scene.damShield.visible=visible
  refresh()
 },
 showPour(mode){
  if(!scene?.changePour||!['full','base','form','bucket','vibrate','cure'].includes(mode))return
  scene.pourTarget=mode;scene.pourStart=performance.now();refresh()
 },
 showRevet(mode){
  if(!scene?.changeRevet||!['closed','sheet','cover','earth'].includes(mode))return
  scene.changeRevet(mode);refresh()
 },
 showBank(state,cut=false){
  if(!scene?.changeBank||!['before','loss','treated','monitor'].includes(state))return
  scene.changeBank(state,cut);refresh()
 },
 showRidge(show){
  if(!scene?.ridges)return
  scene.ridges.forEach(v=>v.cover.visible=show)
  refresh()
 },
 showSaboWater(show){
  if(!scene?.saboWater||cuePoint!==window.fieldParts3D?.sabo?.[4])return
  for(const mesh of scene.saboWater)mesh.visible=show
  refresh()
 },
 showMesh(show){
  if(item?.[0]!=='mountain'||!scene?.fenceNet)return
  scene.fenceNet.visible=show
  refresh()
 },
 compareSurvey(){
  if(item?.[0]!=='drone'||cuePoint!==window.fieldParts3D?.drone?.[2])return false
  scene.cloud.visible=!scene.cloud.visible
  if(mode!=='focus')restart('focus',1)
  else refresh()
  return scene.cloud.visible
 },
 compareBench(hide){
  if(item?.[0]!=='land'||cuePoint!==window.fieldParts3D?.land?.[2])return
  scene.fill.visible=scene.rolling.visible=!hide
  angle=tilt=0;zoom=1;refresh()
 },
 get mode(){return mode},get spots(){return spots},get label(){return cueLabel||item?.[3]},
 aim(target,label,direct=false){if(scene?.cloud)scene.cloud.visible=false;cuePoint=target;cueLabel=label;if(!direct)this.replay()
 else if(less.matches||mode!=='wide')this.focus()
 else restart('detail',1)},
 overview(){if(['bridge','forest','sabo','rocks','bank'].includes(item?.[2])||['water','sewer','pond','dam','road','newroad','patrol','tunnel','park','city','land','coast','machines','safety','traffic','drone','design','documents'].includes(item?.[0])){cuePoint=null;cueLabel=''}restart('wide')},speak(i){restart('wide',i)},
 show(r){cuePoint=null;cueLabel='';if(item!==r){item=r;build(item)}
 panel.setAttribute('aria-label',item[1]+'の立体模型。手前の通路にツギとゲン。')
 this.overview()},
 replay(){restart(less.matches?'focus':'replay',1)},focus(){restart('focus',1)},
 scale(n){zoom=clamp(zoom*n,.65,1.55);refresh()},
 stop(){active=false;cancelAnimationFrame(frame)}}
}
