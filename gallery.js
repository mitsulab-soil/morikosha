(()=>{
const exhibit=document.querySelector('mk-exhibit')?.shadowRoot;
const scope=exhibit||document, en=document.documentElement.lang==='en';
const cover=document.querySelector(exhibit?'.booktop .preview img':'.editions .jacket img');
const $=s=>scope.querySelector(s), canvas=$('.viewport canvas'), still=$('.viewport img'), visit=$('.visit');
const buttons=[...scope.querySelectorAll('.directory button')];
const labels=['朝麦パン店の事例','茶筒「かさね」の事例','HP制作 1ページ98,000円','アプリ体験・各3,000円','試し読み・各500円','素材を見る・各1,500円'];
const samples=['asamugi.jpg','kasane.jpg','web.jpg','hikari.png','cover-jobs.jpg','town.png','logo.svg','logo.svg'];
let current=0, renderer, scene, camera, model, angle, pitch, frame;
const T=window.THREE;
function fallback(){
 canvas.hidden=true;$('.spin').hidden=true;still.hidden=false;
 still.src=(current===4&&cover?.src)||samples[current];still.alt=en?'Design preview':(cover?.alt||['朝麦パン店の看板','日本茶かさねの茶筒','ホームページ制作例','撮影プランの見積もり画面','おしごと図鑑の表紙','日本の町の収録例','杜工舎のロゴ','杜工舎のロゴ'][current]);
}
function select(i){
 current=i;buttons.forEach((b,k)=>{b.setAttribute('aria-pressed',i===k);b.tabIndex=i===k?0:-1});
 if(visit){visit.href=buttons[i].dataset.url;visit.textContent=labels[i]+'　↗';}
 if(!renderer||canvas.hidden)return fallback();
 if(model){scene.remove(model);model.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}
 model=new T.Group();scene.add(model);
 [bakery,tea,()=>device(false),()=>device(true),book,post,letter,plaque][i]();
 const bounds=new T.Box3().setFromObject(model),center=bounds.getCenter(new T.Vector3());
 model.children.forEach(o=>o.position.sub(center));
 angle=[-.55,-.24,-.33,-.4,-.42,-.52,-.28,-.4][i];pitch=[.42,.32,.22,.21,.28,.4,.18,.24][i];
 canvas.setAttribute('role','img');
 canvas.setAttribute('aria-label',en?'3D model. Drag or use arrow keys to rotate.':(cover?.alt&&i===4?cover.alt:['パン屋の店舗と看板','金色の波をまとった三色の茶筒','山並みを描いたWebサイト','見積もりアプリ','図鑑','赤いポストと植木','封蝋を押した手紙','杜工舎の印'][i])+'の3D模型。左右ドラッグ・矢印キーで回転');
 draw();
}
function draw(){
 cancelAnimationFrame(frame);
 frame=requestAnimationFrame(()=>{
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||canvas.hidden)return;
 renderer.setSize(w,h,false);
 model.rotation.set(pitch,angle,0);
 const extent=new T.Box3().setFromObject(model,true).getSize(new T.Vector3());
 const y=Math.max([3.4,2.45,2.94,2.92,3.0,2.6,2.55,2.7][current],extent.y*.535,extent.x*h/w*.535);
 camera.top=y;camera.bottom=-y;camera.right=y*w/h;camera.left=-camera.right;
 camera.updateProjectionMatrix();renderer.render(scene,camera);
 });
}
const green=0x245449,dark=0x18352e,cream=0xffe8bd,oak=0xc48b55,honey=0xe7b675,red=0xb64324,gold=0xffbc50,ink=0x253338;
function mesh(geo,color,x,y,z){
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.78,flatShading:true}));
 m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;model.add(m);return m;
}
const box=(x,y,z,w,h,d,c)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z);
const cyl=(x,y,z,r,h,c,n=48)=>mesh(new T.CylinderGeometry(r,r,h,n),c,x,y,z);
const orb=(x,y,z,r,c)=>mesh(new T.DodecahedronGeometry(r,0),c,x,y,z);
function inkArt(obj,kind){
 const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*obj.geometry.parameters.height/obj.geometry.parameters.width);
 const g=c.getContext('2d');
 g.scale(1,c.height/768);g.fillStyle='#fff2d3';g.fillRect(0,0,768,768);
 g.fillStyle='#d79139';g.beginPath();g.ellipse(507,239,92,92*768/c.height,0,0,Math.PI*2);g.fill();
 for(let k=0;k<4;k++){
 g.fillStyle=['#a5b9a2','#72947b','#426c5e','#173e38'][k];
 g.beginPath();g.moveTo(0,768);for(let x=0;x<=768;x++)g.lineTo(x,365+k*85+74*Math.sin(x*.009+k*1.9)+12*Math.sin(x*.034+k));g.lineTo(768,768);g.fill();
 }
 g.fillStyle='#193d32';g.font='bold 58px serif';g.fillText(kind==='book'?'杜工舎の図鑑':'杜 工 舎',52,98);
 if(kind==='phone'){g.fillStyle='#fff5e3';g.fillRect(40,490,688,237);g.fillStyle='#16463b';g.font='48px sans-serif';g.fillText(en?'Estimate':location.pathname.endsWith('party.html')?'ケータリング':location.pathname.endsWith('clean.html')?'お掃除プラン':'撮影プラン',84,574);g.fillRect(86,635,590,6);g.fillStyle='#c16733';g.beginPath();g.arc(425,638,24,0,7);g.fill()}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;obj.material.map=map;
}
function slab(w,d){box(0,-.14,0,w,.28,d,cream);box(0,-.32,0,w-.18,.1,d-.18,oak)}
function tree(x,z){
 cyl(x,.35,z,.28,.7,red,9);cyl(x,.68,z,.34,.12,oak,9);cyl(x,1,z,.07,1.1,oak);
 for(let j=0;j<7;j++)orb(x+Math.sin(j*5)*.28,1.26+j*.115,z+Math.cos(j*5)*.23,.34,[green,0x588153,0x789340][j%3]);
}
function bakery(){
 slab(6.9,4.7);box(0,1.61,-.43,5.4,3.2,3.1,oak);
 for(let i=0;i<31;i++)box(-2.63+i*.175,1.62,1.15,.13,3.14,.12,i%3?honey:oak);
 for(const side of [-1,1])for(let i=0;i<15;i++)box(side*2.71,1.59,-1.91+i*.2,.06,3.17,.14,honey);
 for(const side of [-1,1]){
  box(side*2.78,1.62,-.65,.12,1.74,1.84,dark);
  for(let j=0;j<3;j++)for(let k=0;k<2;k++)box(side*2.856,1.24+k*.76,-1.18+j*.53,.05,.66,.44,k?cream:honey);
  box(side*2.87,.75,-.65,.3,.12,2.04,oak);
 }
 box(2.74,2.89,.81,1.06,.07,.09,dark);
 box(3.13,2.36,.81,.82,.85,.13,green);
 cyl(3.13,2.36,.81,.23,.16,gold).rotation.x=Math.PI/2;
 box(0,3.23,-.42,5.95,.22,3.74,dark);
 for(let j=0;j<27;j++)box(-2.86+j*.22,3.37,-.42,.09,.09,3.72,green);
 box(-1.39,1.2,1.27,1.45,2.4,.15,dark);
 box(-1.39,1.19,1.37,1.19,2.25,.07,green);
 box(-.99,1.02,1.45,.065,.45,.09,gold);
 box(.88,1.32,1.27,2.52,1.88,.16,dark);
 box(.88,1.32,1.38,2.32,1.7,.09,0x754128);
 for(let j=0;j<2;j++){
 box(.88,.58+j*.7,1.57,2.55,.09,.46,honey);
 for(let i=0;i<5;i++)orb(.02+i*.43,.8+j*.7,1.57,.2,i%2?gold:0xe69742).scale.set(1,.88,.8)
 }
 for(let i=0;i<9;i++){const x=-2.21+i*.55;box(x,2.51,1.62,.55,.12,1.16,i%2?cream:green).rotation.x=.31;box(x,2.21,2.16,.55,.27,.08,i%2?cream:green)}
 box(0,2.98,1.27,2.06,.58,.11,green);
 const sign=cyl(0,2.96,1.35,.19,.05,gold);sign.rotation.x=Math.PI/2;
 for(let i of [-1,1])box(.57*i,2.96,1.35,.48,.035,.04,gold);
 tree(2.74,1.62);box(-1.4,.07,1.85,1.7,.14,.74,honey)
}
function tea(){
 for(let i=-1;i<=1;i++){
 const x=i*2.05,z=i===0?.57:0,h=i===0?3.64:3.18,c=[green,red,ink][i+1];
 cyl(x,h/2,z,.94,h,c,80);cyl(x,h-.32,z,.97,.64,c,80);
 for(let y of [.09,.19,h-.64,h-.03])cyl(x,y,z,.975,.034,gold,80);
 cyl(x,h-.012,z,.76,.04,oak);
 cyl(x,h*.62,z+.94,.26,.032,gold).rotation.x=Math.PI/2;
 for(let band=0;band<4;band++){
  const points=[];
  for(let j=0;j<128;j++){
   const a=j*Math.PI/64;
   points.push(new T.Vector3(x+Math.sin(a)*.948,.55+band*.103+.2*Math.cos(3*a+i)+.095*Math.cos(6*a-band*.28),z+Math.cos(a)*.948));
  }
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points,true),160,.016,5,true),gold,0,0,0)
 }
 }
}
function device(phone){
 const w=phone?2.36:5.6,h=phone?4.65:3.48;
 box(0,0,0,w,h,.24,ink);
 inkArt(box(0,.025,.128,w-.18,h-.31,.016,0xffffff),phone?'phone':'web');
 if(phone){box(0,2.09,.15,.65,.13,.045,ink);box(-1.2,.85,0,.05,.68,.1,oak);box(0,-2.1,.15,.72,.035,.02,cream)}
 else{box(0,-2.1,0,.58,1,.2,ink);box(0,-2.58,0,2.35,.15,1.15,ink);box(0,-2.58,1.23,3,.1,.83,oak);for(let i=0;i<13;i++)for(let j=0;j<3;j++)box((i-6)*.217,-2.5,1+j*.22,.187,.07,.18,cream)}
}
function book(){
 for(let j=0;j<3;j++){const c=[green,red,ink][j];box(.22*j,.14*j,-.55*j,3.1,4.22,.45,cream);for(let k of [-1,1])box(.22*j,.14*j,-.55*j+k*.24,3.22,4.36,.045,c);box(-1.56+.22*j,.14*j,-.55*j,.1,4.36,.5,c)}
 const face=box(0,0,.27,3.18,4.33,.018,0xffffff);
 if(cover && location.protocol!=='file:'){
  const owner=model;
  new T.TextureLoader().load(cover.src,map=>{
   if(owner!==model){map.dispose();return}
   map.colorSpace=T.SRGBColorSpace;face.material.map=map;face.material.needsUpdate=true;draw()
  },undefined,()=>{inkArt(face,'book');face.material.needsUpdate=true;draw()});
 }else inkArt(face,'book')
}
function letter(){
 box(0,0,0,5.6,3.4,.2,0xf9e8c4);
 for(const k of [-1,1]){
  box(k*1.4,.74,.145,3.42,.046,.035,oak).rotation.z=k*.595;
  box(k*1.05,-1.05,.135,2.36,.025,.02,honey).rotation.z=k*-.56;
 }
 cyl(0,-.19,.2,.47,.16,red,20).rotation.x=Math.PI/2;
 cyl(0,-.19,.29,.29,.025,gold,20).rotation.x=Math.PI/2;
}
function plaque(){
 box(0,-1.63,0,4.4,.35,1.5,oak);
 box(0,.14,0,3.9,3.36,.23,green);
 const panel=box(0,.14,.125,3.7,3.16,.035,0xfff9e8);
 if(location.protocol!=='file:')new T.TextureLoader().load('logo.svg',map=>{
  map.colorSpace=T.SRGBColorSpace;
  const logo=mesh(new T.PlaneGeometry(1.88,2.35),0xffffff,0,.14,.155);
  logo.material.transparent=true;logo.material.map=map;draw();
 });
 else inkArt(panel,'book');
}
function post(){
 slab(4.5,3.15);tree(1.3,-.5);
 box(-.6,.16,0,1.42,.32,1.42,ink);box(-.6,.8,0,.56,1.25,.56,red);
 box(-.6,2.19,0,1.73,2,1.34,red);box(-.6,3.22,0,1.88,.24,1.49,0xd64222);
 box(-.6,2.76,.69,1.15,.18,.09,ink);box(-.6,2.93,.78,1.3,.1,.29,red);
 for(let y of [2.36,2.1])box(-.6,y,.69,.74,.11,.05,cream);
 box(-.6,1.87,.69,.12,.45,.05,cream)
}
buttons.forEach((b,i)=>{
 b.onclick=()=>select(i);
 b.onkeydown=e=>{
  const next={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+2,ArrowUp:i-2,Home:0,End:buttons.length-1}[e.key];
  if(next===undefined)return;
  e.preventDefault();
  const k=(next+buttons.length)%buttons.length;
  select(k);buttons[k].focus();
 };
});
try{
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 scene=new T.Scene();camera=new T.OrthographicCamera(-5,5,5,-5,.1,60);camera.position.z=16;
 scene.add(new T.HemisphereLight(0xfff7ed,0xd4bb9d,2));
 const sun=new T.DirectionalLight(0xfff2dd,2.3);sun.position.set(-4,8,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.022;scene.add(sun);
 select(exhibit?Number(document.querySelector(".mk-view button").dataset.model):0);new ResizeObserver(draw).observe(canvas);
}catch(e){console.warn('3D display unavailable',e.message);renderer=null;select(exhibit?Number(document.querySelector('.mk-view button').dataset.model):0);return}
canvas.addEventListener('webglcontextlost',fallback);
function turn(delta){angle+=delta;draw()}
scope.querySelectorAll('.spin button').forEach((b,i)=>b.onclick=()=>turn(i ? .45 : -.45));
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-.25:.25)}};
let last;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=e.clientX};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){turn((e.clientX-last)*.012);last=e.clientX}};
})();
