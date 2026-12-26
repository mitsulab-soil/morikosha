;(()=>{
const $=s=>document.querySelector(s),T=window.THREE,items=window.riverGuideItems||[],town=window.projectTown
if(!$('#map')||!T)return
const steel=0x546872,stone=0xc4beb1,water=0x459ba9,lawn=0x799251,soil=0xaa7950,white=0xf7f3de,red=0xb75232,shadow=0x374651
const cube=new T.BoxGeometry(),rock=new T.DodecahedronGeometry(1),mats=new Map()
function shape(g,x,y,z,w,h,d,col,geo=cube){
 if(!mats.has(col))mats.set(col,new T.MeshStandardMaterial({color:col,roughness:.87}))
 const o=new T.Mesh(geo,mats.get(col));o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;g.add(o);return o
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
const quick=$('#worksNav');for(const item of items)quick.append(link(item))
$('#study').append(quick.cloneNode(true));$('#study').lastChild.id='worksIndex'
let renderer,scene,cam,g,dist,theta,phi,last
function draw(){
 cam.position.set(dist*Math.cos(phi)*Math.sin(theta),.65+dist*Math.sin(phi),dist*Math.cos(phi)*Math.cos(theta));cam.lookAt(0,.65,0);renderer.render(scene,cam)
}
function route(){
 if(location.hash.split('/')[0]!=='#works')return
 const item=items.find(i=>i.id===location.hash.split('/')[1])||items[0]
 $('#worksName').textContent=item.name
 $('#wf').textContent=item.fact;$('#wp').textContent=item.point
 $('#wSource').textContent=item.page;$('#wSource').href=item.url
 $('#wIndex').href=item.latest||item.url
 for(const a of quick.children)a.setAttribute('aria-current',String(a.hash===location.hash))
 if(!renderer){
  try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{stage.textContent='3D表示を利用できません。下の出典から確認してください。';return}
  renderer.setSize(1040,670,false);renderer.outputColorSpace=T.SRGBColorSpace;stage.append(renderer.domElement)
  scene=new T.Scene();scene.add(new T.HemisphereLight(0xfff8ee,0xaba791,1.93))
  const sun=new T.DirectionalLight(0xfff2de,2.35);sun.position.set(-3,8,3);scene.add(sun)
  cam=new T.PerspectiveCamera(36,1040/670,.01,80)
  stage.onpointerdown=e=>{last=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId)}
  stage.onpointermove=e=>{if(!last)return;theta-=(e.clientX-last[0])*.012;phi=Math.max(.1,Math.min(1.42,phi+(e.clientY-last[1])*.009));last=[e.clientX,e.clientY];draw()}
  stage.onpointerup=stage.onpointercancel=()=>last=null
  $('#nearW').onclick=()=>{dist=Math.max(4,dist-1);draw()}
  $('#farW').onclick=()=>{dist=Math.min(16,dist+1);draw()}
 }
 if(g)scene.remove(g)
 g=window.basinModel=build(item.id);scene.add(g);theta=.54;phi=.49;dist=11.3;draw()
}
window.addEventListener('hashchange',route);route()
})()
