(()=>{
'use strict';
const q=s=>document.querySelector(s), canvas=q('#sea'),stage=canvas.parentNode;
const T=window.THREE,controls=q('.island-controls'),places=q('.places'),pins=[...places.children],guide=q('.guide');
const still=q('.atlas'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,raf;
function fallback(){cancelAnimationFrame(raf);still.hidden=false;canvas.hidden=controls.hidden=places.hidden=guide.hidden=true}
try{renderer=new T.WebGLRenderer({alpha:true,canvas,antialias:true,powerPreference:'low-power'})}catch{fallback();return}
const scene=new T.Scene(),camera=new T.OrthographicCamera(-9,9,7,-7,.1,100);
renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
const sun=new T.DirectionalLight(0xfff0d2,2.38);
sun.position.set(-9,17,8);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:50});
sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00025;sun.shadow.normalBias=.018;
scene.add(new T.HemisphereLight(0xfff9ed,0xbde2e9,1.86),sun);
const pi=Math.PI,cream=0xffefcf,teal=0x145966,red=0xdf5130,gold=0xffb13b,glass=0x3f8294,wood=0xad663a,white=0xfff9ec;
let seed=125;
const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
const buckets=new Map(),cube=new T.BoxGeometry(),sphere=new T.IcosahedronGeometry(1,0),cylinder=new T.CylinderGeometry(1,1,1,24),cone=new T.ConeGeometry(1,1,8);
const temp=new T.Object3D();
function part(g,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!buckets.has(g))buckets.set(g,[]);
 temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz);temp.scale.set(w,h,d);temp.updateMatrix();
 buckets.get(g).push([temp.matrix.clone(),new T.Color(c)]);
}
const box=(...a)=>part(cube,...a),ball=(...a)=>part(sphere,...a);
const cyl=(c,x,y,z,r,h,d=r)=>part(cylinder,c,x,y,z,r,h,d);
function mesh(g,c,x,y,z,parent=scene){
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.88}));
 m.position.set(x,y,z);parent.add(m);return m
}
function label(text,x,y,z,w,h,bg,fg){
 const c=document.createElement('canvas');c.width=1024;c.height=256;
 const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,1024,256);
 g.fillStyle=fg;g.font='bold 145px sans-serif';g.textAlign='center';g.fillText(text,512,181,940);
 const m=mesh(new T.PlaneGeometry(w,h),white,x,y,z);
 m.material.map=new T.CanvasTexture(c);m.material.map.colorSpace=T.SRGBColorSpace;
}
const ripple=[];
function ring(x,z,r,width,color,opacity){
 const m=new T.Mesh(new T.RingGeometry(r,r+width,100),new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false}));
 m.rotation.x=-pi/2;m.position.set(x,-.17,z);scene.add(m);return m;
}
for(let i=0;i<3;i++)ripple.push(ring(0,0,6.35+i*.4,.038,0xf8fffa,.72));
for(let i=0;i<190;i++){
 const x=rnd()*24-12,z=rnd()*20-10;
 if(Math.hypot(x,z)>6.4)box(0xdffffb,x,-.22,z,.08+rnd()*.42,.01,.026,0,-.25);
}
for(const [r,y,h,c] of [[6.36,-.12,.16,0x55b5b8],[6.15,.02,.24,0xf6d79b],[5.85,.23,.38,0xe5bb76],[5.71,.46,.18,0xa6cb68]])cyl(c,0,y,0,r,h);
for(let j=0;j<35;j++){
 const t=j*2*pi/35,r=5.4+rnd()*.46,x=r*Math.cos(t),z=r*Math.sin(t);
 if(z>3&&x>0)continue;
 ball(j%2?0xd7b37b:0xe9c58e,x,.12,z,.41+rnd()*.35,.23+rnd()*.33,.42);
}
function tree(x,z,h,y=.55){
 const c=[0x28785a,0x57994c,0x81ad43,0x137963,0xe89136][Math.floor(rnd()*4.25)];
 cyl(wood,x,y+h*.32,z,.064*h,h*.64);
 if(rnd()<.48){
  for(let j=0;j<3;j++)part(cone,c,x,y+h*(.59+j*.23),z,h*(.38-j*.065),h*.64,h*(.38-j*.065));
 }else{
  ball(c,x,y+h*.76,z,.44*h,.58*h,.45*h,0,rnd()*3);
  ball(c,x-.25*h,y+h*.65,z,.25*h,.36*h,.29*h);
 }
}
for(let i=0;i<54;i++){
 const a=rnd()*pi*2,r=4.5+rnd()*.85,x=r*Math.cos(a),z=r*Math.sin(a);
 if(z>3.7||x>2.1&&z>-.8||x< -2&&z>0||x>2.8&&z< -1.4)continue;
 tree(x,z,.6+rnd()*1.36);
}
for(const [x,z,h] of [[-4.6,.65,1.1],[-1.75,1.56,.8],[-4.2,2.95,.77],[-2.5,3.86,.94],[2.63,-.75,1.35],[4.73,.53,.84],[.6,4.55,.76],[-2.45,-1,1.45]])tree(x,z,h);
for(let i=0;i<85;i++){
 const x=rnd()*10-5,z=rnd()*8-4;
 if(x*x+z*z>26||Math.abs(x)<1||Math.abs(z-1.65)<.5)continue;
 ball(0x679d43,x,.67,z,.2,.2,.18);
 if(i%3)ball(i%2?white:gold,x,.86,z,.081,.091,.081);
}
cyl(0xffdea0,0,.56,1.8,1.08,.035);
box(0xffdea0,0,.57,2.58,.96,.038,5);
box(0xffdea0,0,.576,1.91,6.5,.04,.76);
for(let i=0;i<6;i++)box(cream,0,.61,2.7+i*.46,.68,.035,.31);
// Hillside studio with a dimensional browser window and a cursor.
cyl(0xcd9860,0,.83,-1.52,2.78,.57);
cyl(0xc5d77e,0,1.15,-1.52,2.8,.13);
for(let i=0;i<5;i++)box(cream,0,.62+i*.134,1.27-i*.23,1.9,.18,.31);
box(wood,0,1.31,-1.33,4.48,.2,2.95);
box(cream,0,2.24,-1.42,4.04,1.72,2.45);
for(let i=-3;i<=3;i++){
 box(teal,i*.53,2.14,-.174,.48,1.46,.09);
 box(glass,i*.53,2.28,-.115,.414,1.01,.04);
 box(0x90d1ce,i*.53,2.53,-.08,.4,.32,.02);
}
for(let x of [-2.04,2.04])for(let i=0;i<4;i++)box(teal,x,2.23,-.57-i*.55,.05,1.13,.37);
box(teal,0,3.08,-1.39,4.58,.18,2.94);
box(gold,0,3.19,-1.39,4.55,.055,2.9);
for(let x of [-1.78,1.78])box(wood,x,2.2,.01,.12,1.74,.12);
label('WEB STUDIO',0,2.92,.097,2.21,.4,'#124850','#fff4d0');
box(teal,0,4.25,-1.23,3.88,2.39,.28);
box(white,0,4.25,-1.075,3.72,2.23,.045);
box(0xd9e5dd,0,5.18,-1.025,3.68,.34,.03);
for(let i=0;i<3;i++)ball([red,gold,teal][i],-1.6+i*.215,5.18,-.99,.073,.073,.07);
for(let i=0;i<3;i++)box(teal,-.99-i*.08,4.53-i*.25,-1.01,1.27-i*.16,i?.09:.17,.045);
box(red,-1.21,3.63,-1,.8,.26,.07);
box(0x95d5d8,.88,4.1,-1,1.61,1.48,.075);
part(cylinder,gold,1.24,4.48,-.92,.265,.09,.265,pi/2);
function triangle(x,y,z,w,h,c){
 const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(0,h);shape.lineTo(w/2,0);shape.closePath();
 mesh(new T.ExtrudeGeometry(shape,{depth:.05,bevelEnabled:false}),c,x,y,z);
}
triangle(.64,3.38,-.91,1.23,1.05,0x368070);triangle(1.28,3.38,-.84,1.12,.7,0x72a950);
const pointer=new T.Shape();[[0,0],[.23,-1.45],[.55,-1.12],[.93,-1.67],[1.24,-1.46],[.87,-.91],[1.38,-.87]].forEach(([x,y],i)=>i?pointer.lineTo(x,y):pointer.moveTo(x,y));pointer.closePath();
const cursor=mesh(new T.ExtrudeGeometry(pointer,{depth:.16,bevelSize:.026,bevelThickness:.025,bevelSegments:2}),red,1.18,4.14,-.34);
cursor.scale.setScalar(.84);
// The library's roof is an open book.
const bx=-3.12,bz=1.34;
box(wood,bx,.69,bz,2.58,.23,1.95);
box(cream,bx,1.32,bz,2.3,1.19,1.66);
for(let i=-2;i<=2;i++){
 box(teal,bx+i*.41,1.24,bz+.85,.34,.87,.05);
 for(let n=0;n<3;n++)box([red,gold,0x96c8ae][n],bx+i*.41+(n-1)*.095,1.24,bz+.9,.066,.53+rnd()*.2,.07);
}
for(let side of [-1,1]){
 for(let j=0;j<4;j++)box(j===0?red:cream,bx+side*.695,2.02+j*.085,bz,1.48,.076,2.1,0,0,side*(.18+j*.045));
 for(let i=0;i<5;i++)box(0xb69e73,bx+side*.72,2.333,bz-.63+i*.29,.93,.016,.034,0,0,side*.315);
}
box(red,bx,2.22,bz+.62,.12,.09,1.42);
label('BOOKS',bx,1.79,bz+.93,1.27,.28,'#ae3927','#fff4d0');
// Lighthouse, workshop cranes and timber landing.
const lx=3.53,lz=-1.92;
cyl(0x777b69,lx,.7,lz,.94,.33);
for(let j=0;j<5;j++){
 const r=.65-j*.052;
 mesh(new T.CylinderGeometry(r-.052,r,.51,16),j%2?red:white,lx,1.1+j*.5,lz);
}
cyl(teal,lx,3.4,lz,.69,.14);cyl(gold,lx,3.75,lz,.4,.59);
for(let i=0;i<6;i++)cyl(teal,lx+Math.sin(i*pi/3)*.41,3.75,lz+Math.cos(i*pi/3)*.41,.032,.62);
part(cone,red,lx,4.27,lz,.69,.55,.69);cyl(teal,lx,4.65,lz,.045,.45);
box(red,lx+.3,4.79,lz,.55,.27,.045);
for(let i=0;i<14;i++)box(i%2?0xc28145:0xd59953,3.35,.56,2+i*.335,1.76,.15,.314);
for(let x of [2.57,4.13])for(let z of [2.3,3.92,5.8])cyl(wood,x,.29,z,.103,1.1);
for(let j=0;j<3;j++){
 const x=2.57+j*.83;
 box([red,teal,gold][j],x,1.16,1.44,.77,1.16,1.58);
 for(let i=-2;i<=2;i++)box(cream,x+i*.125,1.12,2.24,.035,.81,.032);
}
box(teal,3.4,1.84,1.44,2.65,.21,1.9);
label('3D',3.42,1.85,2.43,.9,.42,'#114650','#fff6c3');
const boat=new T.Group();scene.add(boat);boat.position.set(1.45,0,6.1);boat.rotation.y=-.38;
function hull(c,x,y,z,w,h,d){const m=mesh(cube,c,x,y,z,boat);m.scale.set(w,h,d)}
hull(red,0,.01,0,1.65,.29,.68);hull(cream,0,.2,0,1.88,.12,.73);hull(wood,0,.92,0,.05,1.57,.05);
for(let side of [-1,1]){
 const shape=new T.Shape();shape.moveTo(0,0);shape.lineTo(side*.75,0);shape.lineTo(0,side===1?1.21:.87);shape.closePath();
 mesh(new T.ExtrudeGeometry(shape,{depth:.04,bevelEnabled:false}),side===1?white:gold,side*.07,.38,0,boat);
}
ring(1.45,6.1,1.18,.04,white,.82);
for(const [g,items] of buckets){
 const group=new T.InstancedMesh(g,new T.MeshStandardMaterial({roughness:.9,flatShading:true}),items.length);
 items.forEach(([m,c],i)=>{group.setMatrixAt(i,m);group.setColorAt(i,c)});
 group.castShadow=group.receiveShadow=true;scene.add(group);
}
const destinations=[
 [0,3,-1,'#make','HP制作を体験する',5.7],
 [bx,1.8,bz,'#works','図鑑を試し読み',2.65],
 [3.33,1.3,1.85,'#shop','3D素材を見る',2.27]
];
const focus=new T.Vector3(0,1.02,0),target=focus.clone();
let yaw=.34,angle=yaw,zoom=1,scale=1,choice=-1,paused=reduce.matches,inside=true,last=0,t=0,w,h;
function render(){
 const size=Math.max(6.52,7.62*h/w)/scale;
 camera.left=-size*w/h;camera.right=-camera.left;const shift=choice<0?Math.max(0,1.2*(h/w-.7)):0;
 camera.top=size-shift;camera.bottom=-size-shift;
 camera.position.set(Math.sin(angle)*21,13.4,Math.cos(angle)*21).add(focus);
 camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld();
 if(!places.hidden)for(const [i,p] of pins.entries()){
  const [x,,z,,,y]=destinations[i],v=new T.Vector3(x,y,z).project(camera);
  p.style.left=Math.max(p.offsetWidth/2+2,Math.min(w-p.offsetWidth/2-2,(v.x+1)*w/2))+'px';
  p.style.top=Math.max(48,(1-v.y)*h/2-11)+'px';
 }
 renderer.render(scene,camera);
}
function frame(now){
 if(!inside||document.hidden||canvas.hidden)return;
 const delta=Math.min(65,now-last);
 if(delta<(Math.abs(zoom-scale)>.002||Math.abs(angle-yaw)>.002?32:50)){raf=requestAnimationFrame(frame);return}
 last=now;
 const k=reduce.matches||paused?1:1-Math.exp(-delta/195);
 angle+=(yaw-angle)*k;scale+=(zoom-scale)*k;focus.lerp(target,k);
 if(!paused){
  t+=delta*.001;
  boat.position.y=.025+.07*Math.sin(t*1.7);boat.rotation.z=.075*Math.sin(t*1.5);
  cursor.position.y=4.22+.13*Math.sin(2*t);cursor.position.x=1.18+.12*Math.cos(2*t);
  ripple.forEach((m,i)=>{const a=(t*.23+i/3)%1;m.scale.setScalar((6.29+a*1.52)/(6.35+i*.4));m.material.opacity=.75*(1-a)});
 }
 render();if(!paused)raf=requestAnimationFrame(frame);
}
function update(){if(choice<0)yaw=Math.max(-.53,Math.min(.55,yaw));cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;
 renderer.setSize(w,h,false);render();update();
}
function choose(i){
 choice=i;const d=destinations[i];
 if(d){
  target.set(d[0],d[1],d[2]);zoom=i===0?1.71:1.97;yaw=i===1?-.29:.28;
  guide.lastElementChild.href=d[3];guide.lastElementChild.textContent=d[4]+' ↘';
 }else{target.set(0,1.02,0);zoom=1;yaw=.34}
 places.hidden=controls.hidden=!!d;guide.hidden=!d;update();
}
pins.forEach((p,i)=>p.onclick=()=>{choose(i);guide.lastElementChild.focus({preventScroll:true})});
function reset(){const old=choice;choose(-1);pins[old]?.focus({preventScroll:true})}
q('#resetView').onclick=reset;
q('#west').onclick=()=>{yaw-=.37;update()};q('#east').onclick=()=>{yaw+=.37;update()};
function playback(){
 q('#tide').textContent=paused?'▶':'Ⅱ';q('#tide').setAttribute('aria-label',paused?'動きを再生':'動きを止める');update();
}
q('#tide').onclick=()=>{paused=!paused;playback()};
reduce.addEventListener('change',()=>{paused=reduce.matches;playback()});
stage.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&choice!==-1)reset();
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowRight'?.26:-.26;update()}
});
let drag;
canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,angle:yaw};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(drag&&canvas.hasPointerCapture(e.pointerId)){yaw=drag.angle+(e.clientX-drag.x)*.008;update()}};
canvas.onpointerup=e=>{
 if(drag&&choice===-1&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8){
  const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster();
  ray.setFromCamera({x:2*(e.clientX-rect.left)/w-1,y:1-2*(e.clientY-rect.top)/h},camera);
  const hit=ray.intersectObjects(scene.children,true)[0];
  if(hit){
   const {x,z}=hit.point;
   if(x<-1.8&&z>0)choose(1);else if(x>2.05)choose(2);else if(Math.abs(x)<2.4&&z<1.5)choose(0);
  }
 }drag=null;
};
canvas.onpointercancel=()=>{drag=null};
guide.lastElementChild.addEventListener('click',()=>{choose(-1)});
canvas.addEventListener('webglcontextlost',fallback);
document.addEventListener('visibilitychange',update);
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry])=>{inside=entry.isIntersecting;update()}).observe(canvas);
controls.hidden=places.hidden=false;resize();still.hidden=true;playback();
})();
