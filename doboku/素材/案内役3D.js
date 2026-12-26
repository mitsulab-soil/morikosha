window.sitePresenters=(T,S)=>{
 const V=(...a)=>new T.Vector3(...a),{sin}=Math,cl=t=>Math.max(0,Math.min(1,t)),sm=t=>(t=cl(t),t*t*(3-2*t)),clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
 const white=0xecece6,tire=0x202224,steel2=0xafb8b9
 const m=new Map()
 function mat(k){if(!m.has(k))m.set(k,new T.MeshStandardMaterial({color:k}));return m.get(k)}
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
const fade=document.createElement('canvas');fade.width=fade.height=128
let cx=fade.getContext('2d'),rad=cx.createRadialGradient(64,64,0,64,64,64);rad.addColorStop(0,'#000000cd');rad.addColorStop(.64,'#00000061');rad.addColorStop(1,'#00000000');cx.fillStyle=rad;cx.fillRect(0,0,128,128)
const shadowTex=new T.CanvasTexture(fade)
function contact(g,x,y,z,w,l,opacity=.7){
 let p=add(g,new T.Mesh(new T.PlaneGeometry(w,l),new T.MeshBasicMaterial({transparent:true,opacity,map:shadowTex,depthWrite:false})),x,y,z);p.rotation.x=-Math.PI/2;return p
}
function host(j){
 const root=grp(S,j?-1.98:-3.03,.004,j?3.07:3.17);root.name=j?"ゲン":"ツギ";root.scale.setScalar(1.35)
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
 ;(window.onSiteActors??=[]).push(root)
 return (t,beat,a,target,role)=>{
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
  // 役割を指定した現場だけ、話し手が対象に手を向ける。聴講者は最初から対象を見る。
  if(role){
   const talk=role==='説明',on=role==='聴講'?1:cue,base=j?-.19:.42
   root.rotation.y=base+Math.atan2(sin(yaw-base),Math.cos(yaw-base))*on
   head.rotation.x=-Math.asin(clamp(dir.y,-.35,.43))*on
   hands[1].rotation.x=-.16-(talk?1:.03)*lift*(1.41+Math.asin(clamp(dir.y,-.51,.45)))
   mouth.scale.y=talk&&t<4?.78+.55*Math.abs(sin(t*12)):.55
  }
  for(const eye of eyes)eye.scale.y=.11+.89*cl(Math.abs(sin(t*1.15+j))*12)
 }
}
return [host(0),host(1)]
}