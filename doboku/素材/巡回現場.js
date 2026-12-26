// 架空の山道。形状・視点は観察例で、通行判断、作業位置、規制や設計の指定に使わない。
window.patrolSite=function(host,shoulder=false,extend=null){
 const T=THREE,{sin,cos,abs,min,max,pow,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.035,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','ツギとゲンが案内する山道の巡回例')
 const valley=fieldValley(T,R,S,true),woods=valley.landscape()
 woods.position.set(-3,-.35,-10);S.add(woods)
 const sky=new T.HemisphereLight(0xd6e7ff,0x978468,1.45),sun=new T.DirectionalLight(0xffecd0,3.4)
 sun.position.set(-8,11,5);sun.castShadow=true
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.4,far:42});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.008;sun.shadow.bias=-.00012
 S.add(sun,sky);S.fog=new T.FogExp2(0xa9bfce,.014)
 let seed=47150
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const group=(p,n)=>{const o=new T.Group();p.add(o);o.name=n;return o}
 const place=group(S,'巡回の山道'),daily=group(place,'通常巡回'),wet=group(place,'異常時巡回'),people=group(place,'見学場所')
 const mt=(color,m=0,r=.8)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m,envMap:valley.env,envMapIntensity:.48})
 const metal=mt(0xbcc1c2,.55,.44),line=mt(0xe7e4db),yellow=mt(0xffb335),black=mt(0x282527)
 const asphalt=valley.material(0,1,1,0xbababc,.005),concrete=valley.material(0,0,1,0xefebe7,.014)
 const rock=valley.material(0,1,1,0xb4aca2,.095),earth=valley.material(1,0,1,0xaaa394,.05)
 const grass=valley.material(1,0,1,0x819552,.14)
 const mud=valley.material(0,2,1,0xf4b16a,.031)
 mud.envMap=valley.env;mud.envMapIntensity=.69;mud.roughness=.23;mud.emissive.setHex(0x392006)
 const boxGeo=new T.BoxGeometry(1,1,1)
 function mesh(root,name,geo,mat,x=0,y=0,z=0){
  const a=new T.Mesh(geo,mat);a.name=name;a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;root.add(a);return a
 }
 function box(root,name,m,x,y,z,w,h,l){const o=mesh(root,name,boxGeo,m,x,y,z);o.scale.set(w,h,l);return o}
 const clamp=t=>min(1,max(0,t)),sm=t=>clamp(t)**2*(3-2*clamp(t))
 const bend=z=>.018*max(0,4-z)**2-.005*max(0,z-5)**2
 function grid(root,label,mat,n,m,fn){
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,uv=g.attributes.uv,c=[]
  for(let i=0;i<p.count;i++){
   const [x,y,z,a,b,t=1]=fn(i%(n+1)/n,Math.floor(i/(n+1))/m)
   p.setXYZ(i,x,y,z);uv.setXY(i,a,b);c.push(t,t,t)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();g.computeBoundingSphere()
  const M=mat.clone();M.side=T.DoubleSide;M.vertexColors=true
  return mesh(root,label,g,M)
 }
 const hx=-1.72,hz=.7
 function hole(x,z){
  const dx=(x-hx)/.54,dz=(z-hz)/.395,ang=Math.atan2(dx,dz)
  return sm((1+.092*sin(ang*7)+.055*sin(ang*13)+.034*sin(ang*23)-Math.hypot(dx,dz))*4.25)
 }
 function asphaltStrip(root,a,b,n,m,damaged){
  return grid(root,damaged?'舗装のくぼみ':'車道',asphalt,n,m,(u,v)=>{
   const z=b+(a-b)*v,x=bend(z)+7.9*(u-.5),d=damaged?hole(x,z):0
   const tint=.88+.083*sin(x*4.3-bend(z)*4.3)+.07*cos(x*3+z*.16)+.041*sin(z*1.2+x)+rnd()*.105
   return [x,-d*(.11+rnd()*.073),z,x*.74,z*.74,(1-.68*d)*tint]
  })
 }
 if(!shoulder){
 asphaltStrip(place,-24,-.4,45,120,false);asphaltStrip(place,2,17,45,60,false)
 asphaltStrip(daily,-.4,2,350,106,true);asphaltStrip(wet,-.4,2,60,20,false)
 for(const x of [-3.46,0,3.46]){
  grid(place,x?'外側線':'中央線',x?line:yellow,1,180,(u,v)=>{
   const z=16-40*v
   return [bend(z)+x+(u-.5)*.135,.006,z,u,z,.81+rnd()*.18]
  })
 }
 for(const side of [-1,1]){
  grid(place,'路肩',earth,12,168,(u,v)=>{
   const z=16-40*v
   return [bend(z)+side*(3.94+2.1*u),-.01+.014*rnd(),z,u,z*.53,.75+rnd()*.4]
  })
 }
 }
 const gutter=grid(place,'山側の排水路',concrete,4,175,(u,v)=>{
  const z=16-40*v
  return [bend(z)+[3.95,4.07,4.1,4.53,4.6][u*4],[.06,.06,-.13,-.13,.06][u*4],z,u,z*.54]
 })
 const runoff=grid(wet,'濁りのある水の表現',mud,12,184,(u,v)=>{
  const z=16-40*v
  return [bend(z)+4.085+u*.47,.046+.005*sin(z*15+u*3),z,u*.8,z,.65+.24*sin(u*8+z)+rnd()*.32]
 })
 const tube=new T.CylinderGeometry(.063,.063,.9,12),reflector=new T.CylinderGeometry(.057,.057,.023,20)
 const rise=(d,z)=>.055+d*(.96+.09*sin(z*.8)+.073*sin(z*.39+d*2))+.08*sin(9*d+z)*min(1,d)
 grid(place,'植生と露岩の斜面',grass,83,220,(u,v)=>{
  const z=16-40*v,d=11*u,x=bend(z)+4.57+d
  return [x,rise(d,z),z,x*.49,z*.45,.53+.26*sin(11*u+z)+rnd()*.52]
 })
 if(!shoulder){
 grid(place,'谷側の斜面',grass,35,80,(u,v)=>{
  const z=16-40*v,x=bend(z)-5.3-u*24
  return [x,-.04-1.5*sin(u*4)+u*2*sin(z*.32),z,x*.3,z*.3]
 })
 // 沿道の波形の防護柵、支柱、反射部。
 for(let j=0;j<18;j++){
  let z=12-j*2.05,x=bend(z)-4.08
  mesh(place,'防護柵の支柱',tube,metal,x,.435,z)
  if(j%3===0){
   box(place,'反射器の台座',metal,x,.964,z,.054,.24,.04)
   mesh(place,'反射器',reflector,yellow,x,1.035,z+.034).rotation.x=PI/2
  }
 }
 grid(place,'波形の防護柵',metal,16,174,(u,v)=>{
  const z=13-36*v
  return [bend(z)-3.98+.047*sin(4*PI*u),.48+.32*u,z,u,z]
 })
 }
 const shapes=Array.from({length:10},()=>{
  const g=new T.DodecahedronGeometry(1,1),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=.93+.097*sin(x*9+y*7)+.068*cos(y*5+z*7)
   p.setXYZ(i,x*r,(y+.09*x)*r,z*r)
  }
  g.computeVertexNormals();return g
 })
 function stones(root,label,count,fn,mat=rock){
  for(let i=0;i<shapes.length;i++){
   const o=new T.InstancedMesh(shapes[i],mat,Math.ceil(count/shapes.length)),d=new T.Object3D()
   o.name=label;o.castShadow=o.receiveShadow=true;root.add(o)
   for(let j=0;j<o.count;j++){
    const [x,y,z,w,h,l]=fn(j*10+i)
    d.position.set(x,y,z);d.scale.set(w,h,l);d.rotation.set(.17*rnd(),rnd()*6.28,.3*rnd());d.updateMatrix()
    o.setMatrixAt(j,d.matrix);o.setColorAt(j,new T.Color().setScalar(.48+rnd()*.87))
   }
  }
 }
 stones(place,'斜面の岩肌',620,()=>{
  const d=rnd()*5+.38,z=rnd()*34-20,r=.13+pow(rnd(),2)*min(1.65,d)
  return [bend(z)+4.59+d,rise(d,z)-.24*r,z,r*.91,r*1.18,r]
 })
 stones(wet,'路上の落石',150,i=>{
  const f=i<3?[[1.64,.22,.79],[2.91,-.61,.55],[.14,1.04,.32]][i]:[2.9-rnd()**2*3.68,(rnd()-.5)*5,.035+.27*rnd()**4]
  let [x,z,r]=f
  return [x+bend(z),r*.51,z,r,r*.84,r*.95]
 })
 stones(daily,'くぼみの縁の砂礫',170,()=>{
  const a=rnd()*6.28,q=.4+rnd()*.83,r=.007+.033*rnd()**3,x=hx+cos(a)*q*.56,z=hz+sin(a)*q*.4
  return [x,-.12*hole(x,z)+r*.23,z,r,r*.65,r*.89]
 })
 const collapse=shoulder&&window.cutShoulder({T,group,place,grid,stones,bend,earth,asphalt,rock,grass,metal,line,yellow,mesh,tube,box,reflector,rnd,sm})
 // 林縁の樹木を同じ枝葉データから追加し、曲線の先を林に収める。
 for(const tree of woods.children.filter(o=>o.isInstancedMesh)){
  const a=new T.InstancedMesh(tree.geometry,tree.material,94),d=new T.Object3D()
  a.name='沿道の'+tree.name;place.add(a);a.castShadow=a.receiveShadow=true
  const bush=tree.name==='低木',type=tree.name==='幹'?0:1
  for(let i=0;i<a.count;i++){
   const z=12-34*(i*.618034%1),side=i%2||(shoulder&&z>-7&&z<11)?1:-1,k=.5+.5*sin(i*556.739)
   const x=bend(z)+(side>0?7+3*k:-6.6-k*5),h=bush?.86+k*.9:2.4+k*4
   d.position.set(x,side>0?rise(x-bend(z)-4.57,z)-.36:-1.32,z)
   d.scale.set(h*.91,h,h*.91);d.rotation.y=i;d.updateMatrix();a.setMatrixAt(i,d.matrix)
   if(type)a.setColorAt(i,new T.Color().setScalar(.43+.67*k))
  }
 }
 // 路肩の草を一つのジオメトリに束ねる。
 const blades=[],colors=[]
 for(let i=0;i<1620;i++){
  const z=rnd()*28-17,d=rnd()**2*3.1+.12,side=rnd()<.57?1:-1
  const x=bend(z)+(side===1?4.64+d:-4.2-.38*d)
  const h=side===1?rise(d,z):0
  if(side<0&&(shoulder?abs(z)<5:z>1&&z<5))continue
  const hue=new T.Color(rnd()<.82?0x728232:0xbb9e68).multiplyScalar(.51+rnd()*.66)
  for(let j=0;j<10;j++){
   const dx=(rnd()-.5)*.28,dz=(rnd()-.5)*.28,len=(.09+rnd()*.38)*(side<0?.61:1)
   blades.push(x+dx,h-.038,z+dz,x+dx+.016,h-.03,z+dz+.014,x+dx*1.9,h+len,z+dz*1.75)
   for(const c of [.47,.53,1.45])colors.push(hue.r*c,hue.g*c,hue.b*c)
  }
 }
 const tufts=new T.BufferGeometry()
 tufts.setAttribute('position',new T.Float32BufferAttribute(blades,3));tufts.setAttribute('color',new T.Float32BufferAttribute(colors,3));tufts.computeVertexNormals()
 mesh(place,'路肩の草むら',tufts,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})).castShadow=false
 const guides=sitePresenters(T,people)
 people.children.forEach((o,i)=>{o.position.set(-4.42-i*.69,.011,1.75+i*1.23);o.scale.setScalar(1.27)})
 const point=[V(-1.72,0,.7),V(-1.72,-.055,.7),V(-1.72,.01,.7),V(1.64+bend(.22),.41,.22),V(4.34+bend(3),.044,3),V(.23,.08,.97)]
 const views=[[[-3.8,3.1,12],[-3.26,2.35,10.12]], [[-3.26,2.35,10.12],[-2.12,1.14,2.63]],[[-2.12,1.14,2.63],[-3.9,4.15,11.2]], [[-3.8,3.1,12],[-3.63,2.85,11.5]],[[-3.63,2.85,11.5],[2.43,2.23,5.36]],[[2.43,2.23,5.36],[-2.74,4.12,11.1]]]
 if(shoulder){
  place.name='災-01 町道の路肩'
  R.domElement.setAttribute('aria-label','山道の路肩の被災前と欠損後を比較する3D模型')
  people.children.forEach((o,i)=>{o.position.set(-7.36,.047,-.68+i*.79);o.scale.setScalar(.94)})
 }
 function draw(t,scale,fixed){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const ratio=scale||min(devicePixelRatio,1.5)
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(5,Math.floor(t/8)),dt=t-i*8,a=sm((dt-.7)/4.15),storm=i>=3
  wet.visible=!shoulder&&storm;daily.visible=!shoulder&&!storm;sun.intensity=storm?1.82:3.12
  sky.intensity=storm?1.63:1.52
  S.fog.density=storm?.024:.014
  if(storm){
   runoff.material.map.offset.y=runoff.material.bumpMap.offset.y=-t*.46
   const pos=runoff.geometry.attributes.position
   for(let k=0;k<pos.count;k++)pos.setY(k,.036+.007*sin(k%13*.63+pos.getZ(k)*13-t*6)+.005*cos(pos.getZ(k)*29-t*12))
   pos.needsUpdate=true;runoff.geometry.computeVertexNormals()
  }
  const eye=V(...views[i][0]).lerp(V(...views[i][1]),a),target=point[i].clone(),at=point[i%3?i-1:i].clone().lerp(target,a)
  const wide=(i===0||i===3)?1:i===1?1-a:i===2?a:i===5?a:0
  at.x=at.x*(1-wide*.6)-1.39*wide;at.y+=.73*wide
  if(i===4||i===5)at.x-=.24*(i===4?a:1-a)
  const second=shoulder&&collapse(i,dt,eye,at,target,fixed)
  cam.position.copy(eye);cam.aspect=w/h;cam.fov=42*max(1,min(1.27,1.5/cam.aspect));cam.lookAt(at);cam.updateProjectionMatrix()
  guides.forEach(fn=>fn(dt,0,0,target))
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)
  for(const [key,pt] of (second?[['pin',target],['pin2',second]]:[['pin',target]])){
  const v=pt.project(cam),pin=document.getElementById(key)
  pin.style.left=(v.x+1)*50+'%';pin.style.top=(1-v.y)*50+'%'
  pin.hidden=dt<1.16||abs(v.x)>.88||abs(v.y)>.79
 }
 }
 if(shoulder&&extend){
  wet.visible=daily.visible=false
  return extend({T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse})
 }
 if(shoulder&&extend){
  wet.visible=daily.visible=false
  return extend({T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse})
 }
 if(shoulder&&extend){
  wet.visible=daily.visible=false
  return extend({T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse})
 }
 if(shoulder&&extend){
  wet.visible=daily.visible=false
  return extend({T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse})
 }
 if(shoulder&&extend){
  wet.visible=daily.visible=false
  return extend({T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse})
 }
 if(shoulder&&extend){
  wet.visible=daily.visible=false
  return extend({T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse})
 }
 if(shoulder&&extend){
  wet.visible=daily.visible=false
  return extend({T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse})
 }
 return {place,woods,draw,canvas:R.domElement}
}
