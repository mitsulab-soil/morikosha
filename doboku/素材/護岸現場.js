// 全て架空の3D模型。寸法、工法の選定、施工の順序を示すものではない。
window.bankSite=function(host){
 const T=THREE,{sin,cos,max,min,abs,PI}=Math,V=(...a)=>new T.Vector3(...a)
 const S=new T.Scene(),R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(39,1,.045,160)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','対岸から見る護岸の被災前・欠損・応急仮工事・監視の例')
 const valley=fieldValley(T,R,S,true),woods=valley.landscape()
 woods.position.set(0,2.36,-3);S.add(woods)
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 const sun=new T.DirectionalLight(0xffeed9,3.18),sky=new T.HemisphereLight(0xdfeeff,0x968169,1.38)
 sun.position.set(-8,11,7);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-18,right:18,top:15,bottom:-15,near:.4,far:46})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.008;sun.shadow.bias=-.00012
 S.add(sun,sky);S.fog=new T.FogExp2(0xbed0d4,.0125)
 let seed=34204
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const group=(p,n)=>{const g=new T.Group();p.add(g);g.name=n;return g}
 const place=group(S,'中小河川の護岸'),base=group(place,'護岸と背後地'),intact=group(place,'被災前の護岸'),loss=group(place,'護岸欠損'),temp=group(place,'応急仮工事の外観'),watch=group(place,'監視設備'),guides=group(place,'対岸の案内役')
 const mat=(color,metalness=0,roughness=.87)=>new T.MeshStandardMaterial({color,metalness,roughness,envMap:valley.env,envMapIntensity:.58})
 const rock=valley.material(0,1,1,0xc1bbae,.044),soil=valley.material(1,0,1,0xb3aba1,.078),turf=valley.material(1,0,1,0x95ac60,.062)
 const paint=valley.material(0,0,1,0xfffbed,.008),black=mat(0x252c2c),metal=mat(0x959b9c,.56,.46),trim=mat(0x4d453d),white=mat(0xf1f2e8),glass=mat(0x537784,.48,.19)
 const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(1,1,1,18)
 function mesh(p,n,g,m,x=0,y=0,z=0){
  const o=new T.Mesh(g,m);o.name=n;o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o
 }
 function box(p,n,m,x,y,z,w,h,l){const o=mesh(p,n,cube,m,x,y,z);o.scale.set(w,h,l);return o}
 function rod(p,n,m,x,y,z,r,h){const o=mesh(p,n,tube,m,x,y,z);o.scale.set(r,h,r);return o}
 function field(p,n,m,nx,nz,fn){
  const geo=new T.PlaneGeometry(1,1,nx,nz),a=geo.attributes.position,uv=geo.attributes.uv,c=[]
  for(let i=0;i<a.count;i++){
   const [x,y,z,b=1]=fn((i%(nx+1))/nx,Math.floor(i/(nx+1))/nz)
   a.setXYZ(i,x,y,z);uv.setXY(i,x*.61,(z-y)*.55);c.push(b,b,b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals()
  const M=m.clone();M.vertexColors=true;M.side=T.DoubleSide
  return mesh(p,n,geo,M)
 }
 const water=mesh(base,'流れ',new T.BoxGeometry(50,.2,11),valley.material(0,2,4,0x54868a,.036),0,-.266,2.62)
 water.castShadow=false;valley.reflectionSurface(water.material)
 const clock={value:0},shader=water.material.onBeforeCompile
 water.material.onBeforeCompile=s=>{
  shader(s);s.uniforms.seconds=clock
  s.fragmentShader='uniform float seconds;\n'+s.fragmentShader
   .replace('vec2 q=valleyPos.xz;','vec2 q=valleyPos.xz; q.x-=seconds*.41; q.y+=.018*sin(q.x*5.+q.y*9.);')
   .replace('wave*vec2(.22,.5)','wave*vec2(.32,.63)')
   .replace('outgoingLight=mix(outgoingLight*.52,colorMirror*.86,fresnel);','float a=smoothstep(1.3,4.,abs(q.y-2.5));vec3 bed=mix(vec3(.027,.079,.064),vec3(.17,.158,.087),a);outgoingLight=mix(bed+outgoingLight*.2,colorMirror*vec3(.55,.65,.61),fresnel*.72);')
 }
 water.material.customProgramCacheKey=()=> 'revetment-water'
 box(base,'河床',rock,0,-.68,2,51,.34,16)
 box(base,'背後地',turf,0,.87,-11.5,49,2.54,10.6)
 const reach=3.2
 const slope=(p,a,b)=>field(p,'護岸背面',soil,60,10,(u,v)=>[a+(b-a)*u,-.52+2.66*v,-.93-1.59*v-3.7*v**16,.92])
 slope(base,-24,-reach);slope(base,reach,24);slope(intact,-reach,reach)
 const blocks=Array.from({length:7},(_,i)=>valley.material(0,0,1,new T.Color().setScalar(.67+.074*i).getHex(),.013))
 const put=Array.from({length:7},()=>[])
 for(let i=-30;i<30;i++){
  const p=i>=-4&&i<4?intact:base,x=.8*i+.4
  for(let j=0;j<7;j++){
   const y=-.367+.371*j,z=-.873-.229*j
   put[Math.floor(rand()*7)].push([p,x,y,z])
  }
  box(p,'天端のコンクリート',blocks[5],x,2.02,-2.52,.799,.24,.53)
 }
 const unit=new T.BoxGeometry(.79,.422,.196)
 for(const p of [base,intact])put.forEach((list,k)=>{
  list=list.filter(t=>t[0]===p)
  if(!list.length)return
  const o=new T.InstancedMesh(unit,blocks[k],list.length),d=new T.Object3D()
  o.name='護岸のブロック';o.castShadow=o.receiveShadow=true
  list.forEach(([,x,y,z],i)=>{d.rotation.x=-.553;d.position.set(x,y,z);d.updateMatrix();o.setMatrixAt(i,d.matrix)})
  p.add(o)
 })
 function notch(u){return (1-Math.abs(2*u-1)**2.8)*(.94+.095*sin(23*u)+.035*cos(53*u))}
 field(loss,'侵食された土の面',soil,84,46,(u,v)=>{
  const k=notch(u),x=(u-.5)*6.41,z=-.94-1.58*v-3.68*v**16-k*(1.89*sin(v*1.91)+.08*sin(29*u+v*15))*(1-v**13)
  return [x,-.52+v*2.66+k*(.146*sin(26*u+v*4)+.13*(rand()-.5))*sin(PI*v),z,.63+rand()*.41]
 })
 // 欠損部を覆う前後は別の形状で、施工手順に見えないようカットで切り替える。
 field(temp,'裏込めの外観',soil,56,20,(u,v)=>[(u-.5)*6.41,-.53+v*2.65,-1.06-v*1.63-3.55*v**16,.69+rand()*.36])
 for(const side of [-1,1]){
  const x=side*(12+reach/2)
  box(base,'天端の草地',turf,x,2.06,-4.47,24-reach,.16,3.45)
 }
 box(intact,'被災前の草地',turf,0,2.06,-4.47,6.4,.16,3.45)
 box(base,'背後の道路',valley.material(0,1,10,0xa8a9ac,.012),0,2.14,-8.44,48,.094,3.57)
 for(let z of [-6.78,-10.1])box(base,'外側線',white,0,2.192,z,48,.009,.064)
 const roofs=[mat(0x37454a,.19),mat(0x624940,.22),mat(0x455364,.26)]
 for(let i=-4;i<=4;i++){
  const x=i*4.92+1.42,z=-13.58-rand()*.68,h=i%3?2.89:1.99,w=3.38+rand()*.69
  const home=group(base,'背後地の家屋')
  box(home,'外壁',paint,x,2.14+h*.5,z,w,h,3.08)
  const roof=roofs[(i+6)%3]
  for(let s of [-1,1]){
   const cap=box(home,'勾配屋根',roof,x,2.39+h,z+s*.925,w+.47,.13,2.03);cap.rotation.x=s*.343
   for(let k=-8;k<=8;k++)box(home,'屋根の継ぎ目',roof,x+k*(w+.47)/18,2.45+h,z+s*.925,.021,.035,2.04).rotation.x=s*.343
  }
  box(home,'軒裏',trim,x,2.25+h,z,w,.43,1.95)
  for(let s of [-.89,.88])for(let y of h>2.5?[2.91,4.13]:[3.14]){
   box(home,'窓枠',trim,x+s,y,z+1.56,1.12,.82,.082);box(home,'ガラス',glass,x+s,y,z+1.61,1.01,.73,.036)
   box(home,'窓の桟',trim,x+s,y,z+1.639,.036,.75,.025)
  }
  for(const u of [-1,1]){
   rod(home,'雨どい',metal,x+u*(w*.5-.09),2.14+h/2,z+1.591,.037,h)
   box(home,'樋',trim,0,2.08+h,z+u*1.86,w+.47,.077,.096).position.x=x
   box(home,'雨戸の上枠',trim,x+u*.89,h>2.5?3.42:3.61,z+1.66,1.27,.076,.275)
  }
  box(home,'基礎',blocks[1],x,2.24,z,w+.073,.22,3.17)
  box(home,'玄関の庇',trim,x,3.42,z+1.81,.86,.086,.58)
  box(home,'玄関',trim,x,2.72,z+1.57,.57,1.16,.074)
 }
 const shapes=Array.from({length:6},()=>{
  const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=.93+.12*sin(7*x+5*y+9*z)
   p.setXYZ(i,x*r,y*r,z*r)
  }
  g.computeVertexNormals();return g
 })
 function cobbles(p,n,count,fn,m=rock){
  shapes.forEach(g=>{
   const o=new T.InstancedMesh(g,m,Math.ceil(count/6)),d=new T.Object3D()
   o.name=n;o.castShadow=o.receiveShadow=true;p.add(o)
   for(let j=0;j<o.count;j++){
    const [x,y,z,r]=fn()
    d.position.set(x,y,z);d.scale.set(r*1.41,r*.8,r);d.rotation.set(.23*rand(),rand()*6.28,.42*rand());d.updateMatrix()
    o.setMatrixAt(j,d.matrix);o.setColorAt(j,new T.Color().setScalar(.45+rand()*.81))
   }
  })
 }
 cobbles(loss,'崩落した土砂と石',320,()=>{
  const x=(rand()-.5)*6.31,v=rand(),r=.045+rand()**3*.375
  return [x,-.34+v*.75+r*.27,-.43-v*1.7+rand()*.46,r]
 })
 cobbles(loss,'侵食面の小石',360,()=>{
  const u=rand(),v=.25+rand()*.59,k=notch(u),x=(u-.5)*6.41,z=-.94-1.58*v-3.68*v**16-k*(1.89*sin(v*1.91)+.08*sin(29*u+v*15))*(1-v**13)
  return [x,-.54+v*2.66+k*.146*sin(26*u+v*4)*sin(PI*v),z,.032+rand()**3*.149]
 },soil)
 for(const [x,y,z,a] of [[-2.26,.28,-1.04,.6],[-1.73,.014,-.32,.27],[1.27,.03,-.54,-.43],[2.41,.46,-1.49,.72]]){
  const o=box(loss,'傾いた護岸ブロック',blocks[1],x,y,z,.78,.43,.2);o.rotation.set(-.96,a,.27)
 }
 field(base,'対岸の礫浜',rock,94,35,(u,v)=>[(u-.5)*44,-.45+min(1,v*2.75)*.92+.18*(rand()-.5)*max(0,1-2*v),4.9+v*7,.69+rand()*.49])
 cobbles(base,'水際の玉石',520,()=>{const z=5.3+rand()*1.99,r=.017+rand()**3*.24;return [(rand()-.5)*26,-.45+(z-4.9)*.36+r*.16,z,r]})
 cobbles(base,'背後地の植込み',195,()=>{const x=rand()*42-21;return [x,2.3,x>4||x< -4?-5.71-rand()*.61:-10.68,.18+rand()*.49]},turf)
 const shrubs=woods.children.find(o=>o.name==='低木')
 if(shrubs){
  const o=new T.InstancedMesh(shrubs.geometry,shrubs.material,188),d=new T.Object3D();base.add(o);o.name='道路沿いの低木';o.castShadow=o.receiveShadow=true
  for(let i=0;i<o.count;i++){
   const x=rand()*38-19,h=.84+rand()*.97;d.position.set(x,2.02,abs(x)<4?-10.72:-5.48-rand()*.71)
   d.scale.set(h*1.76,h*.89,h);d.rotation.y=i;d.updateMatrix();o.setMatrixAt(i,d.matrix)
  }
 }
 const blade=[],hue=[]
 for(let i=0;i<1180;i++){
  const x=(rand()-.5)*31,z=-5.95+rand()*2.9
  if(abs(x)<3.26)continue
  const c=new T.Color(rand()<.8?0x829c41:0xb4964d).multiplyScalar(.57+rand()*.7)
  for(let k=0;k<7;k++){
   const dx=(rand()-.5)*.26,dz=(rand()-.5)*.21
   blade.push(x+dx,2.105,z+dz,x+dx+.018,2.105,z+dz+.016,x+dx*1.6,2.14+rand()*.32,z+dz*1.68)
   for(const t of [.49,.61,1.33])hue.push(c.r*t,c.g*t,c.b*t)
  }
 }
 const herbs=new T.BufferGeometry()
 herbs.setAttribute('position',new T.Float32BufferAttribute(blade,3));herbs.setAttribute('color',new T.Float32BufferAttribute(hue,3));herbs.computeVertexNormals()
 mesh(base,'草むら',herbs,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})).castShadow=false
 // 大型土のうは外形の例。背面や根固め等の詳細な断面は原本を参照。
 const sack=valley.material(0,1,2,0x777c7b,.012),belt=mat(0x222329),tie=mat(0x7a817d)
 const bagGeo=new T.LatheGeometry([[0,-.31],[.307,-.31],[.416,-.24],[.455,-.086],[.43,.17],[.37,.258],[.113,.314],[.067,.38],[.13,.45],[0,.44]].map(p=>new T.Vector2(...p)),28)
 const sidewall=bagGeo.attributes.position
 for(let i=0;i<sidewall.count;i++){
  const x=sidewall.getX(i),y=sidewall.getY(i),z=sidewall.getZ(i),a=Math.atan2(x,z)
  const f=1+.024*Math.sin(a*11+y*1.7)+.017*Math.cos(7*a-y*6)
  sidewall.setXYZ(i,x*f,y,z*f)
 }
 bagGeo.computeVertexNormals()
 const knot=new T.TorusGeometry(.079,.015,6,18),loop=new T.TorusGeometry(.168,.023,6,18,PI)
 for(let j=0;j<4;j++)for(let k=0;k<8;k++){
  const bag=group(temp,'大型土のう')
  bag.position.set((k-3.5)*.794,-.119+j*.627,-.67-j*.349)
  bag.rotation.y=rand()*.31-.155;bag.scale.set(1.007,1.126,1.07+rand()*.038)
  mesh(bag,'袋体',bagGeo,sack)
  mesh(bag,'口ひも',knot,tie,0,.376,0).rotation.x=PI/2
  for(let s of [-1,1]){
   mesh(bag,'吊りベルト',loop,belt,0,.212,s*.265)
   for(let side of [-1,1])box(bag,'ベルト',belt,side*.172,-.015,s*.392,.045,.47,.025)
  }
 }
 const pole=group(watch,'監視カメラの例');pole.position.set(3.96,2.15,-3.86)
 box(pole,'基部',blocks[3],0,.12,0,.53,.24,.53);rod(pole,'支柱',metal,0,1.55,0,.068,3.1)
 const head=group(pole,'WEBカメラ');head.position.y=3.08;head.rotation.order='YXZ';head.rotation.y=-.94;head.rotation.x=.66
 box(head,'筐体',white,0,0,0,.42,.31,.69);box(head,'日よけ',metal,0,.163,.061,.461,.038,.829)
 rod(head,'鏡胴',black,0,0,.37,.135,.093).rotation.x=PI/2;rod(head,'レンズ',glass,0,0,.42,.105,.014).rotation.x=PI/2
 const pose=sitePresenters(T,guides)
 guides.children.forEach((o,i)=>{o.position.set(-3.86+i*1.12,.48,7.47);o.scale.setScalar(1.28)})
 const views=[
 [[.32,5.73,15.8],[0,1.36,-1.64]],[[.32,5.73,15.8],[0,1.36,-1.64]],
 [[-6.4,10.3,12.2],[.55,2.38,-6.53]],[[.52,5.02,8.81],[.04,1.03,-1.52]],
 [[4.2,6.45,14.91],[0,1.56,-2.62]],[[-8.1,10.98,10.1],[1.42,2.08,-6.13]],
 [[4.32,3.83,7.7],[.12,.98,-1.53]],[[7.94,7.77,5.37],[2.48,3.01,-2.56]]
 ]
 const points=[[-3.19,1.12,-1.66],[-3.19,1.12,-1.66],[1.49,2.96,-11.96],[-3.19,1.12,-1.66],[0,.8,-2.07],[1.5,2.24,-8.11],[1.15,1.82,-1.32],[3.86,5.23,-3.78]]
 const pin=id=>document.getElementById(id)
 function draw(t,scale,fixed){
  const w=host.clientWidth,h=host.clientHeight,r=scale||min(1.48,devicePixelRatio)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*r)||R.domElement.height!==Math.floor(h*r)){R.setPixelRatio(r);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,f=min(1,max(0,(dt-.4)/4.32)),ease=f*f*(3-2*f)
  const from=i<2||i===6?i:i-1,lerp=k=>V(...views[from][k]).lerp(V(...views[i][k]),ease)
  const at=lerp(1),eye=lerp(0)
  if(!fixed&&i<2){eye.x-=.87*(1-ease);eye.z+=1.13*(1-ease)}
  if(fixed){eye.set(...views[0][0]);at.set(...views[0][1])}
  else if(i===6){eye.x+=2.65*(1-ease);eye.z+=5*(1-ease)}
  intact.visible=i===0;loss.visible=i>0&&i<6;temp.visible=i>=6;watch.visible=i===7
  guides.visible=true
  cam.aspect=w/h;cam.fov=39*max(1,min(1.38,1.58/cam.aspect));cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  const target=V(...points[i])
  pose.forEach(fn=>fn(dt,0,0,target))
  clock.value=t;valley.reflect(cam,at,water);R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)
  for(const [node,q] of [[pin('pin'),target],[pin('pin2'),V(3.19,1.12,-1.66)]]){
   const pt=q.project(cam)
   node.style.left=(pt.x+1)*50+'%';node.style.top=(1-pt.y)*50+'%'
   node.hidden=(node.id==='pin2'&&![0,1,3].includes(i))||dt<.76||abs(pt.x)>.925||abs(pt.y)>.77||pt.z>1
  }
 }
 return {draw,place,woods,canvas:R.domElement}
}
