;(()=>{
const $=s=>document.querySelector(s),T=window.THREE,items=window.riverGuideItems||[],town=window.projectTown
if(!$('#map')||!T)return
const steel=0x546872,stone=0xc4beb1,water=0x459ba9,lawn=0x799251,soil=0xaa7950,white=0xf7f3de,red=0xb75232,shadow=0x374651
const cube=new T.BoxGeometry(),rock=new T.DodecahedronGeometry(1),mats=new Map()
function shape(g,x,y,z,w,h,d,col,geo=cube){
 if(!mats.has(col))mats.set(col,new T.MeshStandardMaterial({color:col,roughness:.87}))
 const o=new T.Mesh(geo,mats.get(col));o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;g.add(o);return o
}
// 教材用の模式模型。俯瞰図の配置・縮尺とは別に、施設の違いが分かる視点を用意。
const diorama=new Map(),finishes=new Map()
function basinFinish(o,color){
 const preset=[soil,lawn,0x7e954e,water,0xc5c4bb,0xaaa99e,stone].indexOf(color)
 if(preset<0)return o
 if(!finishes.has(color)){
  let seed=9187
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const n=128,bytes=new Uint8Array(n*n*4)
  const flow=preset===3
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const k=(j*n+i)*4
   const t=i/n*2*Math.PI,v=j/n*2*Math.PI
   const grain=flow?.43*Math.sin(t*13+Math.sin(v*2+t*3))+.25*Math.sin(t*28+v*4)+.32*rnd():(rnd()-.5)+.17*Math.sin(t*4+1.3*Math.sin(v*6))+.13*Math.cos(7*v-4*t)
   const l=Math.round(Math.min(255,222+grain*(preset<3?61:27)))
   bytes[k]=bytes[k+1]=bytes[k+2]=l;bytes[k+3]=255
  }
  const texture=new T.DataTexture(bytes,n,n,T.RGBAFormat)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter
  texture.generateMipmaps=true;texture.anisotropy=4;texture.needsUpdate=true
  finishes.set(color,new T.MeshStandardMaterial({color,map:texture,bumpMap:texture,bumpScale:flow?.008:.019,roughness:flow?.43:.95}))
 }
 o.material=finishes.get(color);return o
}
function basinDetail(id){
 if(diorama.has(id))return diorama.get(id)
 const g=new T.Group();g.name=id
 const B=(...p)=>basinFinish(shape(g,...p),p[6])
 const concrete=0xc5c4bb,grey=0xaaa99e,panel=0x2b6c67,reed=0x7e954e
 let seed=87
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const wedge=(profile,depth,material,x,y,z,angle=0)=>{
  const polygon=new T.Shape()
  profile.forEach(([u,v],i)=>i?polygon.lineTo(u,v):polygon.moveTo(u,v))
  polygon.closePath()
  const geo=new T.ExtrudeGeometry(polygon,{depth,bevelEnabled:false})
  geo.translate(0,0,-depth/2)
  const o=B(x,y,z,1,1,1,material,geo);o.rotation.y=angle
 }
 const abutment=(x,h,z,w,d)=>{
  B(x,h/2-.035,z,w,h+.07,d,concrete)
  B(x,h+.025,z,w+.065,.06,d+.046,white)
  B(x,.038,z,w+.011,.084,d+.008,grey)
 }
 const fence=(x,y,z,w)=>{
  const n=Math.ceil(w/.27)
  for(let i=0;i<=n;i++)B(x-w*.5+w*i/n,y+.099,z,.013,.197,.014,steel)
  for(let j=1;j<=2;j++)B(x,y+j*.095,z,w+.013,.013,.013,j===2?white:steel)
 }
 B(0,-.38,0,6,.59,5,soil)
 B(0,-.044,0,id==='levee'?2.35:3.22,.087,4.994,water)
 for(let side of [-1,1]){
  const high=id==='levee'
  if(!high){
   B(side*2.314,.119,0,1.37,.425,5,soil)
   B(side*2.314,.337,0,1.37,.048,5,lawn)
  }
  if(high){
   const profile=[[1.032,-.085],[1.95,.963],[2.455,.963],[3,.02],[3,-.085]]
   wedge(profile.map(([x,y])=>[x*side,y]),5,soil,0,0,0)
   const top=profile.slice(0,4).map(([x,y])=>[x*side,y+.045])
   wedge([...top,...profile.slice(0,4).reverse().map(([x,y])=>[x*side,y])],5.001,reed,0,0,0)
  }else{
   B(side*1.48,.136,0,.197,.642,5,id==='bank'?grey:reed).rotation.z=-side*.69
   if(id==='bank')for(let k=0;k<14;k++)for(let j=0;j<5;j++)
    B(side*(1.18+j*.078),.017+j*.087,-2.322+k*.357,.135,.113,.343,j?concrete:grey).rotation.z=-side*.724
   B(side*2.36,.366,0,.375,.016,4.999,0xbdb59f)
   for(let k=0;k<135;k++){
    const z=rnd()*4.86-2.43,x=side*(rnd()*.432+1.68)
    if((id==='pipeGate'||id==='sluice')&&Math.abs(z)<1.64)continue
    const h=.015+.076*rnd()
    B(x,.36+h/2,z,.016,h,.02,k%3?reed:0x566d33).rotation.z=rnd()-.5
   }
  }
 }
 for(let i=0;i<126;i++){
  const x=2.34*rnd()-1.17,z=4.91*rnd()-2.455
  B(x,.002,z,.012,.003,.048+.135*rnd(),i%5?0x619eab:0x92c2c5).rotation.y=.18*Math.sin(z*7.28+x)
 }
 if(id==='sluice'||id==='weir'){
  const h=id==='sluice'?1.58:.78
  for(const x of [-1.36,0,1.36])abutment(x,h,0,.222,.736)
  for(const x of [-.68,.68]){
   B(x,h*.286,0,1.166,h*.623,.112,panel)
   for(let j=1;j<=4;j++)B(x,.128*h*j,.07,1.159,.036,.056,steel)
   for(const side of [-1,1])B(x+.428*side,h*.29,.076,.037,h*.56,.046,steel)
   B(x,h*.754,0,.054,h*.526,.054,steel)
   B(x,h+.16,0,.42,.209,.28,0x356174)
   B(x,h+.282,0,.479,.044,.326,grey)
  }
  B(0,h+.062,.312,3.02,.079,.291,concrete);fence(0,h+.101,.45,3.01)
  if(id==='sluice')for(const sign of [-1,1]){
   B(sign*2.21,.76,0,1.58,1.523,.82,soil)
   B(sign*2.21,1.56,0,1.58,.08,.866,lawn)
   for(let z of [-1,1]){
    wedge([[.4*z,.031],[.4*z,1.583],[1.71*z,.321],[1.71*z,.031]],1.58,soil,sign*2.21,0,0,-Math.PI/2)
    B(sign*2.21,.977,z*1.055,1.58,.083,1.839,lawn).rotation.x=z*.766
   }
  }
 }
 if(id==='pipeGate'){
  for(const side of [-1,1]){
   B(side*1.79,.592,0,2.395,1.25,1.112,soil)
   for(let z of [-1,1]){
    B(side*1.792,.578,z*1.088,2.394,.179,1.604,lawn).rotation.x=z*.835
    wedge([[.54*z,.021],[.54*z,1.22],[1.65*z,.021]],2.39,soil,1.791*side,0,0,-Math.PI/2)
   }
   abutment(side*.567,.739,.17,.149,3.025)
  }
  B(0,.761,.17,1.3,.13,3.15,concrete)
  B(0,.987,0,1.275,.46,1.113,soil)
  B(0,1.245,0,6,.062,1.174,lawn)
  B(0,.358,-1.32,1,.71,.066,shadow)
  for(const s of [-1,1])B(.466*s,.652,1.575,.067,1.366,.117,steel)
  B(0,1.305,1.575,1.066,.09,.116,steel)
  B(0,.882,1.575,.061,.878,.062,steel)
  B(0,.593,1.575,.917,.319,.056,panel)
 }
 if(id==='pump'){
  B(0,.16,-.41,2.33,.37,1.927,grey)
  B(0,.916,-.509,2.182,1.176,1.592,concrete)
  B(0,1.526,-.509,2.297,.107,1.711,steel)
  B(.37,1.717,-.587,.846,.298,.614,white)
  for(let i=-3;i<=3;i++)B(.37+i*.099,1.712,-.268,.05,.184,.028,steel)
  for(const x of [-.762,0,.762]){
   B(x,1.017,.301,.55,.51,.05,0x36515a)
   B(x,1.017,.332,.022,.511,.016,white)
   B(x,.197,.797,.602,.483,.866,concrete)
   B(x,.152,1.239,.456,.316,.018,shadow)
   for(let j=-2;j<3;j++)B(x+j*.081,.155,1.26,.021,.314,.029,steel)
   B(x,.017,1.608,.437,.035,.735,0x84c0c5)
  }
  for(let sign of [-1,1])fence(sign*.945,.455,.92,.364)
 }
 if(id==='fish'||id==='bed'){
  const fish=id==='fish'
  if(!fish){
   B(0,.041,0,2.716,.278,.51,concrete)
   for(let j=-6;j<=6;j++)B(j*.204,.186,0,.19,.012,.509,grey)
   for(let j=0;j<140;j++){
    const s=.06+.094*rnd()
    B(rnd()*2.44-1.22,.012,.391+rnd()*.69,s,s*.63,s*1.21,j%3?grey:stone,rock).rotation.y=j
   }
  }else{
   B(-.506,.28,0,1.994,.72,.588,concrete)
   for(let k=0;k<10;k++){
    const z=k*.38-1.714,h=.748-.078*k
    B(.837,h*.5-.04,z,.682,h+.07,.4,water)
    for(const x of [.477,1.202])B(x,h*.5+.01,z,.11,h+.29,.392,concrete)
    B(.837+(k%2?1:-1)*.081,h+.018,z+.108,.478,.12,.075,grey)
   }
   B(-.447,.28,-1.397,1.732,.696,2.183,water)
   for(const sign of [-1,1])B(1.38*sign,.336,-1.397,.249,.748,2.199,concrete)
   B(.817,.312,-2.204,.77,.786,.584,water)
  }
 }
 diorama.set(id,g);return g
}

function build(id,land=false){
 const g=new T.Group();g.name=id;const b=(...a)=>shape(g,...a)
 if(!land){
  b(0,-.5,0,6,.85,5,soil)
  if(['slide','cliff','debris'].includes(id)){
   const slide=id==='slide',angle=slide?.31:.87
   for(let k=0;k<39;k++){
    let z=k*.126-2.4,H=slide?1.67-z*.32:Math.max(.05,Math.min(2.96,1.67-z*1.54))
    const ravine=id==='debris'
    for(const side of [-1,1]){
     const width=ravine?1.9+.3*Math.sin(k/7):2.12
     b(side*(3-width*.5),H/2-.09,z,width,H,.134,soil)
     b(side*(3-width*.5),H-.084,z,width,.057,.134,lawn)
    }
    const top=ravine?1.22-z*.46:slide?H-.34:Math.max(.1,H-.35)
    b(0,top*.5-.083,z,2.25,top,.133,ravine?0x905d40:0x986238)
    if(slide&&k>5)b(.03,H-.22,z,1.85,.23,.136,k===6?shadow:0x8e994e)
   }
   if(!slide)for(let i=0;i<106;i++){
    const z=id==='debris'?4.8*(i/106)-2.3:1.12+.98*Math.sin(i*14.6)**2
    const r=.05+.13*(Math.sin(87*i)*.5+.5)
    b(.77*Math.sin(5.5*i),id==='debris'?1.19-z*.46:.055+.34*(1.95-z),z,r,r*.8,r*1.1,i%4?0xa26d45:0x7b7060,rock).rotation.x=i
   }
   return g
  }
  b(0,-.05,0,3.4,.12,5,water)
  for(let side of [-1,1]){
   b(side*2.28,.13,0,1.44,.42,5,soil)
   b(side*2.28,.365,0,1.44,.05,5,lawn)
   b(side*1.56,.17,0,.19,.69,5,stone).rotation.z=-side*.63
  }
 }
 if(['sluice','weir','pipeGate'].includes(id)){
  const lock=id==='sluice',port=id==='pipeGate'
  if(port){
   b(.1,.16,.05,2.73,.28,1.42,stone);b(.1,.42,.705,1.22,.54,.12,shadow)
   b(.1,.42,.78,1.04,.47,.05,steel);b(.1,.74,.21,2.4,.14,1.6,stone)
  }
  const d=lock?1.46:.74
  for(let a of [-1.23,0,1.23]){
   b(a,d/2,0,.155,d,.49,stone)
   b(a,d+.027,0,.217,.073,.51,white)
  }
  for(let a of [-.615,.615]){
   b(a,d*.31,-.05,1.11,d*.55,.117,0x267376)
   for(let s of [1,2,3])b(a,s*.15*d,.035,1.11,.035,.049,steel)
   b(a,d*.78,0,.045,d*.57,.045,shadow)
   b(a,d+.154,0,.413,.17,.284,0x436b79)
  }
  b(0,d-.038,.21,2.9,.081,.29,stone)
  for(let i=0;i<=12;i++)b((i-6)*.232,d+.079,.35,.016,.188,.02,white)
  b(0,d+.165,.35,2.81,.018,.018,white)
 }
 if(id==='pump'){
  b(0,.29,0,1.61,.62,1.38,stone);b(0,.63,0,1.73,.088,1.48,steel)
  for(let i of [-.54,0,.54]){
   b(i,.38,.704,.39,.29,.04,0x35505e);b(i,.34,.734,.018,.35,.021,white)
   b(i,.13,1.07,.293,.24,.72,stone);b(i,.127,1.44,.217,.176,.04,shadow)
   b(i,.102,1.645,.21,.04,.43,water)
  }
  b(0,.737,-.29,.74,.17,.38,white)
  for(let k=-3;k<=3;k++)b(.094*k,.734,-.09,.047,.107,.023,steel)
 }
 if(['bed','fish','stream','sabodam'].includes(id)){
  const tall=id==='sabodam'
  b(-.195,tall?.35:.048,0,2.52,tall?.71:.14,.42,stone)
  if(tall)for(const side of [-1,1])b(1.23*side,.535,0,.884,1.16,.62,stone)
  else{
   for(let k=0;k<7;k++){
    const z=k*.245-.72
    b(1.035,.079-.012*k,z,.55,.173-.012*k,.23,0x4c9aab)
    b(1.035,.17-.011*k,z-.069,.52,.067,.039,stone)
   }
   for(let x of [.742,1.332])b(x,.107,.05,.069,.29,1.95,stone)
  }
  if(!land&&tall)b(0,.341,-1.13,3.04,.661,2.24,soil)
 }
 if(id==='bank'||id==='levee'||id==='stream'){
  for(let side of [-1,1]){
   if(id==='levee')b(side*2.04,.61,0,.75,.56,5,lawn)
   for(let k=0;k<14;k++)for(let i=0;i<4;i++)b(side*(1.277+i*.077),.043+.089*i,-2.328+k*.358,.106,.137,.34,stone).rotation.z=-side*.63
  }
 }
 return g
}
if(town?.scene){
 const channel=z=>.43+(.66+1.53*Math.sin(.322*6.3)-.43)*(1-Math.cos(Math.PI*Math.max(0,Math.min(1,(z+14.5)/8.2))))/2
 function install(k,x,y,z,scale,angle=0){
  const obj=build(k,true);obj.position.set(x,y,z);obj.rotation.y=angle;obj.scale.setScalar(scale);town.scene.add(obj)
 }
 install('weir',channel(-9.82),.682,-9.82,1.01,.24)
 install('bed',channel(-7.64),.682,-7.64,.99,.13)
 const z=11.8,r=.66-1.53*Math.sin(.322*z)+1.42+2.01
 install('pump',r+1.02,town.station(z)+.345,z,1.07,-Math.PI/2)
 install('sluice',r-.19,town.station(z)+.033,z,.68,-Math.PI/2)
}
const stage=$('#basinStage')
if(!items.length||!stage)return
const panel=$('#zoneMenu')
function link(o){const a=document.createElement('a');a.textContent=o.name;a.href='#works/'+o.id;return a}
function add(list){for(const i of list)panel.append(link(i))}
$('#groups').addEventListener('click',e=>{
 const btn=e.target.closest('[data-ids]');if(!btn)return
 const ids=btn.dataset.ids.split(' ')
 if(ids.includes('river'))add(items.filter(i=>i.group==='河川'))
 if(ids.includes('sabo'))add(items.filter(i=>i.group==='砂防'))
 if(ids.includes('disaster')&&!ids.includes('river'))add(items.filter(i=>i.group==='災害'))
})
const search=$('#groupTools input')
search.addEventListener('input',()=>{
 const finder=$('#finder'),q=search.value.trim()
 if(!q)return
 let hits=items.filter(i=>(i.name+i.group+i.fact).includes(q)||(q==='地滑り'&&i.id==='slide')||(q==='崖崩れ'&&i.id==='cliff'))
 if(hits.length&&!finder.querySelector('a'))finder.replaceChildren()
 for(const i of hits)finder.append(link(i))
})
const parentLink=document.createElement('a')
parentLink.className='btn basinBack';$('#worksName').after(parentLink)
const quick=$('#worksNav');for(const item of items)quick.append(link(item))
$('#study').append(quick.cloneNode(true));$('#study').lastChild.id='worksIndex'
const details={
 bank:['岸の表面',[-1.32,.19,.04],.73,.395,4.48],
 levee:['堤防の断面',[2.087,.465,2.494],-.18,.355,4.83],
 sluice:['堤防と水門',[1.22,.78,0],-.53,.381,5.55],
 pipeGate:['函渠の開口',[0,.411,1.31],.157,.235,4.03],
 weir:['ゲート',[.677,.411,.041],.52,.336,4.17],
 pump:['排水機場の正面',[0,.673,.875],-.49,.45,4.35],
 bed:['川を横切る部分',[0,.129,.12],.373,.781,4.81],
 fish:['魚の通り道',[.82,.414,.142],-.465,.73,5.6]
}
const cue=document.createElement('button'),dot=document.createElement('span')
cue.type='button';cue.className='basinFocus'
dot.className='basinDot';dot.setAttribute('aria-hidden','true')
$('#nearW').before(cue);stage.append(dot)
let renderer,scene,cam,g,dist,theta,phi,last,detail,focused=false,center=[0,.65,0]
function choose(focus){
 focused=focus;dot.hidden=!focus
 cue.setAttribute('aria-pressed',String(focus));cue.hidden=!detail
 if(focus){
  const [label,aim,x,y,d]=detail
  center=aim;theta=x;phi=y;dist=d;cue.textContent='全体を見る'
 }else{
  center=[0,detail ? .09 : .65,0];theta=g.name==='pipeGate'?.328:.54;phi=g.name==='fish'?.681:.49
  dist=detail?10.1:11.3
  cue.textContent=detail?detail[0]+'を拡大':''
 }
 draw()
}
cue.onclick=()=>choose(!focused)


function resizeBasin(){
 if(!renderer||!g||!stage.clientWidth||!stage.clientHeight)return
 const w=stage.clientWidth,h=stage.clientHeight
 const scale=Math.min(window.devicePixelRatio||1.35,1800/w,1400/h)
 renderer.setSize(Math.round(w*scale),Math.round(h*scale),false)
 cam.aspect=w/h;cam.updateProjectionMatrix()
 draw()
}
new ResizeObserver(resizeBasin).observe(stage)
function draw(){
 const [x,y,z]=center
 const radius=dist*(focused?1:Math.max(1,1.27/cam.aspect))
 cam.position.set(x+radius*Math.cos(phi)*Math.sin(theta),y+radius*Math.sin(phi),z+radius*Math.cos(phi)*Math.cos(theta))
 cam.lookAt(x,y,z);renderer.render(scene,cam)
}
function route(){
 if(location.hash.split('/')[0]!=='#works')return
 const item=items.find(i=>i.id===location.hash.split('/')[1])||items[0]
 const parent=item.group==='災害'?'disaster':item.group==='砂防'?'sabo':'river'
 parentLink.textContent='← '+({river:'河川・護岸',disaster:'災害復旧',sabo:'砂防'})[parent]
 parentLink.href='#field/'+parent
 $('#worksName').textContent=item.name
 $('#wf').textContent=item.fact;$('#wp').textContent=item.point
 $('#wSource').textContent=item.page;$('#wSource').href=item.url
 $('#wIndex').href=item.latest||item.url
 for(const a of quick.children)a.setAttribute('aria-current',String(a.hash===location.hash))
 if(!renderer){
  try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{stage.textContent='3D表示を利用できません。下の出典から確認してください。';return}
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.outputColorSpace=T.SRGBColorSpace;stage.append(renderer.domElement)
  scene=new T.Scene();scene.add(new T.HemisphereLight(0xfff8ee,0xaba791,1.93))
  const sun=new T.DirectionalLight(0xfff2de,2.35);sun.position.set(-4,8,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias=.004;sun.shadow.bias=-.00024;scene.add(sun)
  cam=new T.PerspectiveCamera(36,1040/670,.01,80)
  stage.onpointerdown=e=>{last=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId)}
  stage.onpointermove=e=>{if(!last)return;theta-=(e.clientX-last[0])*.012;phi=Math.max(.1,Math.min(1.42,phi+(e.clientY-last[1])*.009));last=[e.clientX,e.clientY];draw()}
  stage.onpointerup=stage.onpointercancel=()=>last=null
  $('#nearW').onclick=()=>{dist=Math.max(4,dist-1);draw()}
  $('#farW').onclick=()=>{dist=Math.min(16,dist+1);draw()}
 }
 if(g)scene.remove(g)
 const waterway=item.group==='河川'
 g=window.basinModel=waterway?basinDetail(item.id):build(item.id)
 scene.add(g);detail=details[item.id];choose(false);resizeBasin()
 const link=quick.querySelector('[aria-current="true"]')
 if(link&&quick.scrollWidth>quick.clientWidth)quick.scrollLeft+=link.getBoundingClientRect().left-quick.getBoundingClientRect().left-30
}
window.addEventListener('hashchange',route);route()
})()
