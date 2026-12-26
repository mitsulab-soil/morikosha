window.openField=function(pics){
const T=THREE,V=(...a)=>new T.Vector3(...a),pi=Math.PI,{sin,cos,sqrt,abs,max,min}=Math,cl=t=>min(1,max(0,t)),sm=t=>(t=cl(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),W=1120,H=630,h=630;R.setSize(W,h);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
let S=new T.Scene(),cam=new T.PerspectiveCamera(39,W/h,.045,180),out=document.createElement('canvas'),c=out.getContext('2d');out.width=W;out.height=H
S.background=new T.Color(0xcadbe0);S.fog=new T.FogExp2(0xe6ecf1,.015)
let sun=new T.DirectionalLight(0xffedd3,2.52);sun.position.set(-8,15,7);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-11,right:11,bottom:-10,top:10,near:.1,far:44});sun.shadow.normalBias=.0035;sun.shadow.bias=-.00008;sun.shadow.camera.updateProjectionMatrix();S.add(sun,new T.HemisphereLight(0xd9eaff,0xa08c77,1.46))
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
 if(m.map){geo=new T.BoxGeometry(a,b,e);let uv=geo.attributes.uv;for(let k=0;k<24;k++){let f=k>>2;uv.setXY(k,uv.getX(k)*(f<2?e:a),uv.getY(k)*(f===2||f===3?e:b))}}
 let o=mesh(g,geo,m,x,y,z);if(geo===cube)o.scale.set(a,b,e);return o}
function ball(g,x,y,z,a,b,e,m){let o=mesh(g,sphere,m,x,y,z);o.scale.set(a,b,e);return o}
function cyl(g,x,y,z,r,l,m,ax=0){let o=mesh(g,tube,m,x,y,z);o.scale.set(r,l,r);if(ax===1)o.rotation.z=pi/2;if(ax===2)o.rotation.x=pi/2;return o}
function join(o,a,b){let v=V(...b).sub(V(...a));o.scale.y=v.length();o.position.copy(V(...a).addScaledVector(v,.5));o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return o}
function rod(g,a,b,r,m){return join(cyl(g,0,0,0,r,1,m),a,b)}
function beam(g,a,b,w,th,m){return join(box(g,0,0,0,w,1,th,m),a,b)}
function extrude(g,ps,d,m){let sh=new T.Shape();ps.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();return mesh(g,new T.ExtrudeGeometry(sh,{depth:d,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),m,0,0,-d/2)}
function batch(g){
 g.updateWorldMatrix(true,true);let map=new Map(),inv=g.matrixWorld.clone().invert()
 g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let k=o.geometry.uuid+o.material.uuid;if(!map.has(k))map.set(k,[]);map.get(k).push(o)})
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
for(let k=0;k<600;k++){
 let x=rand()*10-5,z=(rand()<.5?-1:1)*(1.015+rand()**3*.45),o=mesh(town,new T.IcosahedronGeometry(.004+rand()*.013,0),[0x65503c,0x4f4338,0x968064,0x816b50][k%4],x,.003,z);o.scale.y=.33;o.rotation.y=rand()*pi
}
for(let k=0;k<8;k++)box(town,-4.55+k*1.25,.0016,-1.25,.017,.002,.33,0xb5ae9a)


batch(town)
// Local +Z is the front of each character. Both feet stay on the pavement.
function host(j){
 const root=grp(S,j?-.54:-1.38,.055,j?4.37:4.39)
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
  const cue=sm((t-.72)/1.2),lift=sm((t-1.45)/.68)*(1-sm((t-3.5)/.85))
  const dir=target.clone().sub(root.position).sub(V(0,.49,0)).normalize()
  let yaw=Math.atan2(dir.x,dir.z);if(yaw<0)yaw+=Math.PI*2
  const turn=(j?-.19:.42)*(1-cue)+yaw*cue
  root.rotation.y=turn;body.rotation.y=0;body.rotation.z=0
  head.rotation.y=(j?-.16:.12)*(1-cue)
  head.rotation.x=-Math.asin(clamp(dir.y,-.65,.65))*cue
  hands[0].rotation.x=j?-.68:-.14
  hands[1].rotation.z=.08*(1-lift)
  hands[1].rotation.x=-.16-(j?1:.04)*lift*(1.41+Math.asin(dir.y))
  mouth.scale.y=(j&&t>.65&&t<3.8||!j&&t<.65)?.78+.55*Math.abs(sin(t*12)):.6
  for(const eye of eyes)eye.scale.y=.11+.89*cl(Math.abs(sin(t*1.15+j))*12)
 }
}
// Layered illustrative cut faces; the trench surface is hidden by subsequent fill.
for(const side of [-1,1]){
 for(const [y,depth,m] of [[-.157,.175,rock],[-.515,.54,dirt]]){
  box(S,0,y,side*1.002,10,depth,.009,m)
 }
 for(let i=0;i<58;i++){
  const x=-4.95+.173*i
  box(S,x,-.067+.004*sin(13*i),side*.997,.174,.009+.008*(1+cos(i*38)),.008,0x443931)
 }
}
// Walkway joints, edging and a narrow slot drain.
for(let x=-10;x<=10;x+=1.8)box(S,x,.0557,6,.009,.001,4,0x65625c)
for(let i=-9;i<=9;i++){
 box(S,1.15*i,.035,3.96,1.144,.07,.105,cc)
}
for(let x of [-2.5,2.52]){
 box(S,x,.004,3.75,.72,.008,.295,black)
 for(let i=0;i<17;i++)box(S,x-.32+i*.04,.011,3.75,.016,.015,.295,steel)
 for(let z of [3.603,3.897])box(S,x,.012,z,.728,.016,.023,steel)
}
const worn=mat(0x69635c,.58,.56)
worn.envMap=env;worn.envMapIntensity=.58
worn.map=dirt.map;worn.bumpMap=dirt.map;worn.bumpScale=.012
const polished=mat(0x9d9385,.63,.32)
polished.envMap=env;polished.envMapIntensity=.85

for(let k=-6;k<=6;k++)contact(S,k*1.6,.003,3.45,.78,.7,.87)
const yard=S.children.slice(yardStart)
const hills=valley?.landscape()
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
 return (t,fraction)=>{
 let pose=cutPose(t),x=pose.z+2.68,y=pose.y-1.425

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
 const deep=mat(0x435357,.51,.38),panel=mat(0x5b7983,.29,.45),rust=mat(0x904530,.33,.55),paint=mat(0x669199,.23,.56)
 paint.envMap=env;paint.envMapIntensity=.71;panel.envMap=env;deep.envMap=env
 let rng=3056
 const r=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296)
 g.river=B(0,-.29,-5.7,33,.25,19.4,riverWater)
 if(dam){
  B(0,1.63,-6.91,8.48,.19,11.91,water)
  for(const sign of [-1,1]){
   // 両岸の連続地山で貯水面の端と堤体端を包む
   const slope=extrude(g,[[0,-.22],[.12,1.94],[1.12,2.41],[2.61,3.56],[7,4.3],[7,-.22]],11.92,rock)
   slope.position.set(sign*4.22,0,-7.02);slope.scale.x=sign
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
   const o=mesh(bank,stones,colors[i%5],sign*x,h-(dam?.46:.73),z)
   o.scale.set(.31+r()*.57,.25+r()*.42,.29+r()*.64);o.rotation.set(r(),r(),r())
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
  B(0,1.433,0,9.3,.129,1.75,cc);B(0,1.513,0,9.3,.04,1.703,asph)
  for(let z of [-.831,.831]){
   B(0,1.522,z,9.3,.117,.104,cc);fencing(0,1.58,z,9.3)
   rod(g,[-4.56,1.316,z],[4.56,1.316,z],.021,steel2)
   for(let j=-6;j<=6;j++)B(j*.683,1.35,z,.029,.09,.062,steel)
  }
  for(let sign of [-1,1]){
   B(sign*4.53,.559,0,.45,1.4,2.1,cc)
   B(sign*6.84,.73,0,4.4,1.57,1.86,rock)
   B(sign*6.84,1.51,0,4.4,.04,1.86,asph)
  }
  focus=id==='bridge'?[0,1.08,.74]:[2.09,.784,.74]
 }else{
  // 見下ろせる天端、開口、堤面。堤体の横断形状は設計図ではない。
  for(let j=-8;j<=8;j++){
   const x=j*.522,z=-1.15+.004*j*j
   B(x,1.077,z-.15,.519,2.55,.44,cc)
   const skin=extrude(g,[[0,0],[1.47,0],[.34,2.12],[.24,2.51],[0,2.51]],.494,cc)
   skin.rotation.y=-pi/2;skin.position.set(x,-.2,z-.13)
   B(x,2.351,z-.05,.522,.087,.45,cc)
  }
  for(let j=-1;j<=1;j++){
   const x=j*.703
   B(x,1.975,-.89,.609,.746,.19,rust)
   for(let k=0;k<6;k++)B(x,1.728+k*.102,-.784,.61,.033,.036,0x663f31)
   for(let k of [-1,1])B(x+k*.241,2,-.768,.045,.641,.048,rust)
   B(x,2.585,-1.22,.693,.41,.454,cc)
   B(x,2.765,-1.22,.704,.042,.512,deep)
   B(x,2.603,-.987,.571,.116,.022,glass)
   for(let k of [-1,0,1])B(x+k*.174,2.603,-.97,.019,.12,.015,steel2)
   let chute=B(x,.728,-.11,.694,.152,2.51,cc);chute.rotation.x=.825
  }
  for(let j=-1.5;j<=1.5;j++){
   const x=j*.703
   B(x,2.031,-.914,.157,.83,.483,cc)
   B(x,.823,-.105,.117,.269,2.72,cc).rotation.x=.825
  }
  for(let s of [-1,1]){
   fencing(s*2.632,2.386,-.827,2.986)
   B(s*2.62,2.311,-.854,3.04,.088,.159,steel)
  }
  focus=[0,1.92,-.754]
 }
}

function build(r){
 if(scene){S.remove(scene);scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.material?.userData?.fieldOwned)o.material.dispose();if(o.geometry&&![cube,tube,sphere].includes(o.geometry))o.geometry.dispose()})}
 const [id,title,type,label]=r,g=scene=grp(S)
 focus=[0,.08,0]
 const B=(x,y,z,w,d,h,m)=>box(g,x,y,z,w,d,h,m)
 const slab=(y,m)=>B(0,y,0,10,.12,2,m)
 const inWater=type==="bridge"||type==="dam"
 yard.forEach(o=>o.visible=!inWater);ledge.visible=inWater
 if(inWater){riverscape(g,type,id);return}
 slab(-.72,dirt)
 if(type==='sabo'){
 B(0,-.24,0,9,.4,3,rock)
 B(0,.38,-.82,5,.84,.48,cc)
 for(let sign of [-1,1]){
  B(sign*1.77,1.02,-.82,1.46,.46,.48,cc)
  B(sign*2.8,1.32,-.82,.9,.72,.48,cc)
  for(let j=0;j<18;j++)ball(g,sign*(2.38+j*.087),.43+j*.04,-.6+.69*sin(j*4),.51,.74,.63,j%3?rock:dirt)
 }
 ball(g,0,-.046,.32,.71,.069,.43,water)
 for(let j=0;j<39;j++)ball(g,.69*sin(j*8),-.015,.35+.39*sin(j*3),.08,.055,.065,j%3?dirt:rock)
 focus=[0,.02,.32]
}else if(type==='rocks'){
 B(0,-.2,0,8,.44,2,dirt)
 B(0,.68,-.84,7,.22,2.1,rock).rotation.x=.81
 for(let x of [-2,0,2]){B(x,.125,.35,.4,.28,.41,cc);B(x,.97,.35,.089,1.76,.114,steel)}
 for(let j=0;j<13;j++)rod(g,[-2,.3+.12*j,.375],[2,.3+.12*j,.375],j%6?.006:.019,steel2)
 for(let j=0;j<33;j++)rod(g,[-2+.125*j,.3,.386],[-2+.125*j,1.74,.386],.005,steel)
 focus=[0,1.01,.38]
}else if(type==='machines'){
 slab(-.061,asph)
 const mode=r[4]||'size'
 if(mode==='size'){
 for(const [n,w,h,d,x] of [['小型',4.45,2.48,1.55,-5.35],['標準',9.67,3.03,2.84,2.13]]){
 const sub=grp(g);sub.name=n+'バックホウ（外形比較）'
 const fn=excavator(sub);fn(.01,0)
 sub.children[0].rotation.y=0;sub.children[0].position.z=0
 const bounds=new T.Box3().setFromObject(sub),dims=bounds.getSize(V()),center=bounds.getCenter(V())
 sub.scale.set(w/dims.x,h/dims.y,d/dims.z);sub.position.set(x-center.x*sub.scale.x,-bounds.min.y*sub.scale.y,-center.z*sub.scale.z)
 for(const sign of [-1,1])B(x+sign*w*.5,.026,1.7,.047,.03,.35,white)
 B(x,.022,1.7,w,.03,.046,white)
 }
 focus=[0,1.49,0]
 }else{
 const paver=grp(g,-3.4,0,0);paver.name='アスファルトフィニッシャ'
 for(let s of [-1,1]){
 box(paver,0,.32,s*.69,2.35,.53,.37,tire)
 for(let j=-3;j<=3;j++)cyl(paver,j*.31,.32,s*.88,.131,.07,steel,2)
 box(paver,-.9,1.68,s*.55,.069,1.88,.065,black)
 box(paver,1.27,1.08,s*.86,1.49,.59,.09,orange).rotation.x=s*.44
 }
 box(paver,0,.83,0,2.77,.62,1.48,yellow);box(paver,-.75,2.57,0,1.67,.088,1.71,yellow)
 box(paver,1.44,.83,0,1.24,.165,1.69,steel)
 box(paver,-1.39,.14,0,.6,.26,3.02,steel)
 box(paver,-.78,1.39,0,.59,.52,.68,black)
 const rr=grp(g,.65,0,1.14);rr.name='鉄輪ローラ';roller(rr)(0)
 const tt=grp(g,4.13,0,0);tt.name='タイヤローラ'
 for(let side of [-1,1])for(let k=-1.5;k<2;k++)cyl(tt,side*.88,.49,k*.426,.485,.386,tire,2)
 box(tt,0,.986,0,2.69,.46,1.81,yellow);box(tt,0,1.47,0,1.18,.62,1.48,orange)
 for(let s of [-1,1])box(tt,-.51,2.1,s*.61,.072,1.82,.072,black)
 box(tt,-.15,2.96,0,1.72,.081,1.61,yellow)
 focus=[0,1.21,0]
 }
}else if(type==='traffic'||type==='safety'||type==='drone'){
 slab(-.063,asph)
 const worker=(x,z,angle)=>{
 let w=person(g,x,0,z,angle,true);w.pose(0,0,.55,.85);return w}
 if(type==='drone'){
 const pilot=worker(-1.35,.51,-.32)
 box(pilot.g,.427,1.06,0,.26,.099,.48,steel)
 for(let j=0;j<2;j++)pilot.grip(j,pilot.g,.46,1.095,j?.19:-.19)
 const u=grp(g,.88,2.41,-.26),rot=[];u.name='測量用無人航空機'
 fillet(u,0,0,0,.36,.17,.25,.044,white);box(u,0,-.13,0,.129,.115,.14,black)
 cyl(u,0,-.21,0,.047,.075,glass)
 for(let x of [-.31,.31])for(let z of [-.26,.26]){
  rod(u,[0,0,0],[x,.032,z],.027,steel);cyl(u,x,.044,z,.049,.08,black)
  rot.push(box(u,x,.097,z,.338,.01,.037,black))
 }
 g.anim=t=>{u.position.y=2.45+.12*sin(2*t);u.position.x=.78+.34*sin(t);rot.forEach((o,k)=>o.rotation.y=t*(k%2?23:-23));pilot.head.rotation.z=.35+.04*sin(t)}
 focus=[0,1.53,0]
 }else if(type==='safety'){
 for(let x of [-1.3,1.3])B(x,.86,-.71,.068,1.71,.068,steel)
 B(0,1.44,-.71,2.49,1.16,.067,0x14534a)
 for(let k=0;k<4;k++)B(-.31,1.74-.176*k,-.66,1.54-.16*k,.044,.019,k===0?yellow:white)
 B(.75,1.47,-.66,.15,.54,.03,white);B(.75,1.47,-.66,.54,.15,.03,white)
 const teacher=worker(1.46,-.27,-2.78);teacher.arms[0].rotation.z=1.42
 const listeners=[worker(-.87,.89,1.22),worker(.28,.89,1.43)]
 g.anim=t=>{teacher.arms[0].rotation.z=1.55+.38*sin(2*t);listeners.forEach((o,i)=>o.head.rotation.z=.063*sin(2*t+i))}
 focus=[.04,1.35,0]
 }else{
 const w=worker(-1.6,.1,-1.4)
 const flag=w.arms[1].elbow;rod(flag,[0,-.3,0],[0,-1,0],.022,white);box(flag,0,-.805,0,.32,.42,.017,orange)
 g.anim=t=>{w.arms[1].rotation.z=1.37+.59*sin(t*2);w.arms[1].elbow.rotation.z=.24}
 for(let x of [.11,1.83]){B(x,.52,.17,.084,1.04,.084,steel);B(x,.06,.17,.4,.12,.44,tire)}
 B(.97,.84,.17,2.11,.55,.12,orange)
 for(let j=0;j<5;j++)B(.19+.38*j,.84,.239,.17,.493,.019,white).rotation.z=-.36
 focus=[0,1,0]
 }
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
 }else if(type==='pond'){
 slab(-.13,water)
 for(let k=-7;k<=7;k++){
  let z=.03*k*k
  B(.38*k,.29,z-.85,.38,.84,.47,dirt)
  B(.38*k,.19,z-.47,.38,.96,.49,dirt).rotation.x=-.54
 }
 if(type==='pond'){cyl(g,0,.18,-.11,.172,1.32,cc,2);cyl(g,0,.18,.56,.14,.03,black,2);focus=[0,.18,.48]}
 else {B(0,.72,-.585,2.8,.039,.065,steel);for(let i=-3;i<=3;i++)cyl(g,i*.182,1.22,-.87,.021,.51,steel);focus=[0,1.13,-.62]}
 }else if(['bank','weir','gate','water'].includes(type)){
  slab(-.21,water)
  for(let k=0;k<26;k++)B(3*sin(k*11),-.148,.9*sin(k*2),.07+.21*abs(cos(k)),.002,.008,0x90baba)
  for(let k=-6;k<=6;k++)for(let l=0;l<3;l++){
   if(id==='disaster'||id==='D-1'||id==='D-2'||id==='6-9'){if(abs(k)<2&&l>0)continue}
   B(k*.62,-.14+l*.19,-.48-l*.19,.608,.184,.39,cc)
  }
  focus=[0,.02,-.47]
  if(id==='river'){B(0,.063,-.34,1.24,.027,.27,black);B(.61,.128,-.34,.065,.17,.27,black);focus=[.61,.22,-.34]}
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
  if(id==='newroad'){for(let sign of [-1,1])for(let l=0;l<2;l++)B(0,-.439+l*.151,sign*.684,4,.144,.505,dirt)}
  focus=[0,.32,.27]
 }else if(type==='tunnel'){
  slab(-.066,asph)
  for(let x of [-1.61,1.61])B(x,1,0,.32,2,2,cc)
  B(0,2.1,0,3.55,.27,2,cc);B(0,1,-.91,3,2,.13,id==='tunnel'?dirt:black)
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
  const depression=id==='patrol'||id==='P-1'||id==='10-14'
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
function draw(ms){
 let t=held?0:Math.max(0,(ms-started)/1000),a=sm((t-4.5)/1.85)
 const p=V(...(cuePoint||focus)),look=V(-.13,item[2]==='dam'?.99:.78,1.14).lerp(p,a)
 const close=V(1.15,1.65,3.45)
 if(item[2]==='machines')close.set(1.12,4.91,15.04)
 if(['safety','traffic','drone'].includes(item[2]))close.set(.32,1.49,5.88)
 if(item[2]==='side'||item[2]==='pile')close.set(1.4,2.11,2.02)
 if(scene.anim)scene.anim(t)
 if(['bridge','tunnel','park','city','dam','doc'].includes(item[2]))close.set(.78,.94,3.94)
 if(item[2]==='bridge')close.set(.85,.47,3.4)
 if(item[2]==='dam')close.set(.66,.55,5.5)
 const eye=V(item[2]==='dam'?.72:.17,1.37,item[2]==='dam'?8.62:7.96).lerp(p.clone().add(close),a)
 const v=eye.sub(look),sp=new T.Spherical().setFromVector3(v)
 sp.theta+=angle;sp.phi=clamp(sp.phi+tilt,.38,1.47);sp.radius*=zoom
 cam.position.copy(look).add(v.setFromSpherical(sp));cam.lookAt(look);cam.updateMatrixWorld()
 presenters.forEach((fn,j)=>fn(t,j,a,p))
 if(scene.river)valley?.reflect(cam,look,scene.river)
 R.render(S,cam);pc.drawImage(R.domElement,0,0)
 function label(point,s){
   const w=point.project(cam),x=(w.x+1)*W/2,y=(1-w.y)*h/2
   pc.textAlign='center';pc.font='bold 27px sans-serif';pc.fillStyle='#0b3338';pc.beginPath();pc.roundRect(x-56,y-36,112,47,14);pc.fill();pc.fillStyle='#fff3c3';pc.fillText(s,x,y-1)
 }
 if(a<.05){
  label(V(-1.38,1.18,4.39),'ツギ')
  label(V(-.54,1.18,4.37),'ゲン')
 }
 if(t>1.85){
  pc.strokeStyle='#172b34';pc.lineWidth=9;pc.beginPath();const marker=item[2]==='drone'?V(.78+.34*sin(t),2.45+.12*sin(2*t),-.26).project(cam):p.clone().project(cam);pc.arc((1+marker.x)*W/2,(1-marker.y)*h/2,item[2]==='machines'?0:70,0,pi*2);pc.stroke()
  pc.strokeStyle='#ffcd52';pc.lineWidth=5;pc.stroke()
  pc.fillStyle='#102e35';pc.fillRect(22,22,360,56);pc.font='bold 24px sans-serif';pc.textAlign='left';pc.fillStyle='white';pc.fillText(cueLabel||item[3],45,59,315)
 }
 last=ms
 if(!held&&(t<6.5||scene.anim))frame=requestAnimationFrame(draw)
}
function refresh(){cancelAnimationFrame(frame);draw(performance.now())}
panel.style.cssText='width:100%;display:block;touch-action:none;cursor:grab'
panel.onpointerdown=e=>{pointer=[e.clientX,e.clientY];panel.setPointerCapture(e.pointerId)}
panel.onpointermove=e=>{if(!pointer)return;angle=clamp(angle-(e.clientX-pointer[0])*.006,-1,1);tilt=clamp(tilt-(e.clientY-pointer[1])*.003,-.45,.35);pointer=[e.clientX,e.clientY];refresh()}
panel.onpointercancel=panel.onpointerup=()=>pointer=null
return {panel,model:()=>scene,scene:S,landscape:()=>hills,aim(target,label){cuePoint=target;cueLabel=label;this.replay()},overview(){held=true;angle=tilt=0;zoom=1;started=performance.now();refresh();cancelAnimationFrame(frame)},show(r){cuePoint=null;cueLabel="";if(item!==r){item=r;build(item)}this.replay()},replay(){held=false;angle=tilt=0;zoom=1;started=performance.now();refresh()},focus(){held=false;started=performance.now()-6800;refresh()},scale(n){zoom=clamp(zoom*n,.65,1.55);refresh()},stop(){cancelAnimationFrame(frame)}}
}

