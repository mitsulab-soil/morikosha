// 完成直後の橋と共通の部材を使用。損傷の再現には使用しない。
window.periodicSite=function(host){
 const {T,R,S,V,world,place,cam,woods,guides,people,rod,box,mesh,group,metal,concrete,old,silver,dark,black,yellow,teal,gravel,rail,drain,frame,deck,finish,steel,rubber,axle,road,gutter,patches,surf,stripe}=window.handoverSite(host,true)
 const {sin,cos,abs,PI,min,max}=Math,sm=x=>(x=min(1,max(0,x)),x*x*(3-2*x))
 place.name='道路橋の定期点検　位置を示す模型'
 R.domElement.setAttribute('aria-label','道路橋の定期点検　主桁・支承部・床版と路下条件の3D図解')
 const cross=group(place,'橋の下の道路'),bank=place.getObjectByName('谷と河岸')
 // 竣工時の床版下面。架設画面の打込み中の質感は引き継がない。
 const slab=deck.getObjectByName('打込み範囲')
 slab.material=concrete.clone();slab.name='床版'
 // 支承まわりの板の端に面取りを加え、日陰でも境界がわかるようにする。
 const bearing=place.getObjectByName('支承')
 for(const o of bearing.children){
  if(o.name==='定着部')continue
  const m=o.material.clone()
  if(o.name==='支承本体'){m.color.setHex(0x394245);m.metalness=.16;m.roughness=.75}
  else{m.color.setHex(0xc2c5bd);m.metalness=.34;m.roughness=.62}
  o.material=m
 }
 // 河畔の柵を点検者側に残し、架空の切通しにも区画を設ける。
 for(const o of bank.children)if(o.name.startsWith('区画柵'))cross.add(o.clone())
 for(const h of [1.6,2.13]){
  for(const g of [bank,cross])box(g,'区画柵の端部',yellow,-5.61,h,3.31,.04,.04,1.52)
 }
 const vehicles=[],asphalt=surf.clone(),grass=world.material(1,0,3,0x809965,.014),red=metal(0xb23a2a),glazing=metal(0x2b3e46,.53,.1)
 // 路下を差し替えるときも、橋とカメラの位置は維持。
 const ground=-1.43
 function sheet(name,m,x,y,z,w,l){
  const g=new T.PlaneGeometry(w,l),uv=g.attributes.uv
  for(let k=0;k<4;k++)uv.setXY(k,uv.getX(k)*w*.47,uv.getY(k)*l*.47)
  const o=mesh(cross,name,g,m,x,y,z);o.rotation.x=-PI/2;o.castShadow=false
 }
 sheet('切通しの舗装',asphalt,0,ground,0,9.5,98)
 for(let j=-13;j<=13;j++)sheet('センターライン',stripe,0,ground+.009,j*3.44,.083,1.88)
 for(const s of [-1,1]){
  box(cross,'切通しの地盤',old,15.13*s,-.34,0,20.84,2.88,98)
  box(cross,'壁頂部',concrete,4.738*s,1.149,0,.195,.104,98)
  const g=new T.PlaneGeometry(98,2.542),uv=g.attributes.uv
  for(let k=0;k<4;k++)uv.setXY(k,uv.getX(k)*27.24,uv.getY(k)*.716)
  mesh(cross,'壁面',g,concrete,s*4.705,-.171,0).rotation.y=-s*PI/2
  for(const side of [-1,1]){
   for(let j=0;j<10;j++)box(cross,'転落防止柵の支柱',steel,4.773*s,1.569,side*(2.563+j*1.358),.059,.915,.062)
   for(const h of [1.573,2.005])rod(cross,'転落防止柵の横材',silver,[s*4.773,h,2.563*side],[s*4.773,h,14.791*side],.034)
  }
  sheet('草地',grass,15.14*s,1.104,0,20.81,98)
  sheet('外側線',stripe,2.81*s,ground+.01,0,.096,98)
  box(cross,'縁石',concrete,3.33*s,ground+.049,0,.23,.144,98)
  box(cross,'路側部',old,4.07*s,ground+.01,0,1.21,.121,98)
  for(let j=-12;j<=12;j++){
   const z=j*2.88
   box(cross,'路側支柱',steel,s*3.67,ground+.43,z,.084,.73,.084)
   box(cross,'反射材',yellow,s*3.67,ground+.77,z,.089,.065,.085)
   box(cross,'壁面の目地',dark,s*4.702,-.17,z,.019,2.51,.022)
  }
  for(const h of [.51,.65])box(cross,'防護柵',silver,3.58*s,ground+h,0,.07,.139,72)
  const car=group(cross,s===1?'乗用車':'小型車'),wheels=[],paint=metal(s===1?0xd4d6cf:0x466685,.44,.26)
  // 車体を水平断面から形成。屋根と窓柱、扉の継ぎ目を別部品にする。
  const lift=s===1 ? .085 : 0
  function shell(name,mat,rows){
   const pos=[],idx=[],N=24
   for(const [j,[y,w,z0,z1,r]] of rows.entries()){
    for(let k=0;k<N;k++){
     const a=Math.floor(k/6),t=a*PI/2+k%6*PI/10
     pos.push((a===0||a===3?1:-1)*(w-r)+r*cos(t),y,(a<2?z1-r:z0+r)+r*sin(t))
     const p=j*N+k,q=j*N+(k+1)%N
     if(j>0)idx.push(p-N,p,q,q,q-N,p-N)
    }
   }
   for(let k=2;k<N;k++){const b=(rows.length-1)*N;idx.push(b,b+k,b+k-1)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()
   mesh(car,name,g,mat)
  }
  shell('車体',paint,[[.218,.71,-1.836,1.775,.225],[.29,.779,-1.89,1.85,.218],[.54,.807,-1.91,1.86,.219],[.63,.797,-1.896,1.827,.23],[.736,.775,-1.875,1.51,.235],[.836,.768,-1.821,1.085,.139],[.853,.736,-1.765,.943,.147]])
  shell('窓',glazing,[[.852,.736,-1.76,.943,.149],[1.04,.715,-1.59,.76,.172],[1.34+lift,.621,-1.334,.294,.183]])
  shell('屋根',paint,[[1.335+lift,.635,-1.358,.319,.164],[1.387+lift,.612,-1.339,.289,.173],[1.434+lift,.545,-1.24,.221,.214]])
  box(car,'前面グリル',rubber,0,.514,1.85,.796,.18,.04)
  for(let h of [.512,.56,.61])box(car,'グリルの横桟',silver,0,h,1.879,.773,.017,.009)
  box(car,'後面のモール',silver,0,.681,-1.897,1.09,.029,.033)
  box(car,'制動灯',red,0,1.354+lift,-1.351,.286,.024,.021)
  for(const k of [-1,1]){
   box(car,'ナンバー',stripe,0,.391,k===1?1.864:-1.916,.313,.149,.023)
   box(car,'前照灯',stripe,k*.541,.604,1.832,.327,.115,.047).rotation.y=k*.123
   box(car,'尾灯',red,k*.562,.633,-1.874,.269,.161,.064).rotation.y=-k*.133
   box(car,'方向指示灯',stripe,k*.562,.629,-1.912,.209,.029,.045)
   rod(car,'前窓柱',paint,[k*.688,.844,.89],[k*.58,1.349+lift,.288],.037)
   rod(car,'後窓柱',paint,[k*.69,.845,-1.71],[k*.583,1.36+lift,-1.302],.064)
   for(const z of [-.221,-1.026]){
    rod(car,'窓柱',dark,[k*.736,.84,z],[k*.627,1.36+lift,z-.067],.043)
    rod(car,'扉の継ぎ目',steel,[k*.793,.273,z],[k*.808,.62,z],.005)
    box(car,'ハンドル',silver,k*.793,.727,z+.121,.029,.035,.169)
   }
   box(car,'ミラー',paint,k*.771,.927,.702,.195,.108,.174)
   box(car,'鏡面',glazing,k*.776,.926,.616,.166,.085,.023)
   for(const l of [-1,1]){
    const wheel=group(car,'車輪',k*.744,.294,l*1.149);wheels.push(wheel)
    rod(wheel,'タイヤ',rubber,[-.108,0,0],[.108,0,0],.294,new T.CylinderGeometry(1,1,1,28))
    rod(wheel,'ホイール',silver,[0,0,0],[k*.116,0,0],.187)
    for(let m=0;m<5;m++)box(wheel,'スポーク',dark,k*.119,0,0,.01,.281,.035).rotation.x=m*PI/5
    rod(wheel,'ハブ',silver,[k*.12,0,0],[k*.125,0,0],.045)
   }
  }
  car.rotation.y=s===1?0:PI
  vehicles.push(t=>{
   const z=t*3.18+(s===1?-7.42:-9.18)
   car.position.set(s*1.44,ground,s*z);for(const w of wheels)w.rotation.x=z/.28
  })
 }
 // 跨道橋の道路は河岸の林床より奥まで通し、両側を低木でつなぐ。
 const brush=new T.InstancedMesh(patches.geometry,patches.material,336)
 brush.name='道路沿いの植生';brush.receiveShadow=brush.castShadow=true;cross.add(brush)
 let seed=444
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const twig=new T.Object3D()
 for(let i=0;i<brush.count;i++){
  const distant=i<288,h=.52+random()*(distant?2.36:.75)
  twig.position.set((i%2?1:-1)*(5.66+random()*(distant?13:4.4)),1.02,distant?-4.8-random()*31:5.25+random()*7)
  twig.scale.set(h*1.7,h,h*1.7);twig.rotation.y=random()*6.28;twig.updateMatrix()
  brush.setMatrixAt(i,twig.matrix);brush.setColorAt(i,new T.Color().setScalar(.36+random()*.62))
 }
 // 縦管の下端は切通しの壁際で折り返す。
 rod(cross,'縦管の接続部',steel,[4.6,.67,1.94],[4.6,.54,1.94],.08)
 rod(cross,'接続管',steel,[4.6,.54,1.94],[4.79,.54,1.94],.08)
 mesh(cross,'曲管',new T.SphereGeometry(.08,14,8),steel,4.6,.54,1.94)
 const views=[
 [[-7.4,5.91,12.04],[-.64,2.38,0],[.8,2.95,1.53]],
 [[-1.56,2.18,5.86],[-4.88,2.42,1.37],[-5.28,2.246,1.676]],
 [[-4.51,2.35,2.63],[-5.27,2.251,1.53],[-5.27,2.247,1.678]],
 [[-4.65,2.616,2.13],[-5.04,2.449,1.51],[-5.04,2.398,1.508]],
 [[.37,2.562,.64],[1.53,3.194,.796],[1.53,3.242,.796]],
 [[2.55,4.42,13.18],[-.48,1.62,.18],[-.07,-.23,1.62]],
 [[-5.52,4.43,12.83],[-.89,1.76,0],[.36,2.96,1.53]],
 [[8.68,5.9,11.21],[.52,2.31,.04],[.32,2.88,1.51]]]
 const tablet=group(place,'電子書類'),c=document.createElement('canvas')
 c.width=1536;c.height=689
 const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const face=new T.MeshBasicMaterial({map:tex,toneMapped:false})
 const panel=mesh(tablet,'原本の抜粋',new T.PlaneGeometry(1.536,.689),face,0,0,.044)
 const rim=box(tablet,'外枠',dark,0,0,0,1.62,.777,.081)
 box(tablet,'保護ケース',rubber,0,0,-.006,1.645,.797,.057)
 for(let d of [-1,1]){
  box(tablet,'滑り止め',black,d*.82,0,0,.046,.684,.076)
  for(let j=-7;j<8;j++)box(tablet,'グリップ',steel,.82*d,j*.039,.04,.034,.006,.005)
 }
 axle(tablet,silver,0,.365,.048,.009,.007)
 tablet.traverse(o=>{o.castShadow=o.receiveShadow=false;o.frustumCulled=false})
 const pages=periodicClips.map(([k,url])=>{const img=new Image();img.src=url;return img})
 let current=-1,loaded=false
 const ready=Promise.all(pages.map(p=>p.decode())).then(()=>{loaded=true})
 function page(i){
  if(i===current||!loaded)return
  current=i
  const img=pages[i],data=periodicSources[periodicClips[i][0]]
  const scale=min(1450/img.width,484/img.height),w=img.width*scale,h=img.height*scale
  const x=(1536-w)/2,y=337-h/2
  ctx.fillStyle='#fffef9';ctx.fillRect(0,0,1536,689)
  ctx.fillStyle='#133d39';ctx.fillRect(0,0,1536,82)
  ctx.font='bold 37px sans-serif';ctx.fillStyle='#fffaf1';ctx.fillText(({0:'1〜2　適用範囲・点検の頻度',6:'5（1）〜（2）　望ましい措置と診断',7:'6（1）　記録する情報の一部'})[i]||data.heading,35,55,1060)
  ctx.textAlign='right';ctx.fillStyle='#ffdf8d';ctx.fillText(data.printed+' ・ PDF '+data.page+'頁',1500,55,390);ctx.textAlign='left'
  ctx.drawImage(img,x,y,w,h);ctx.strokeStyle='#bf3125';ctx.lineWidth=5
  const focus=[0,0,1,1]
  ctx.strokeRect(x+w*focus[0]-6,y+h*focus[1]-4,w*focus[2]+12,h*focus[3]+8)
  ctx.fillStyle='#173933';ctx.font='bold 30px sans-serif';ctx.fillText(data.title+' ｜ mitsulabが抜粋・赤枠を追加',31,662,1474)
  tex.needsUpdate=true
 }
 function draw(t,scale,mode,turn,aligned=false){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.52)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=sm(dt/2.62)
  const eye=V(...views[i][0]),at=V(...views[i][1]),point=V(...views[i][2])
  cam.aspect=w/h;cam.fov=42+max(0,1.5-cam.aspect)*24

  const overpass=(i===5&&aligned!==1)||i===6
  woods.position.z=overpass?-25:0;bank.visible=!overpass;patches.visible=!overpass;cross.visible=overpass
  if(overpass){
   vehicles.forEach(fn=>fn(dt))
   if(i===5)point.y=ground
  }
  if(i===4){eye.x-=.11*(1-a);eye.y-=.008*(1-a)}
  else eye.addScaledVector(eye.clone().sub(at),(.35+(i===2||i===3 ? .78 : 0))*(1-a))
  const clamp=i===4 ? .135 : i===3 ? .21 : .52
  eye.sub(at).applyAxisAngle(V(0,1,0),max(-clamp,min(clamp,turn))).add(at)
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  guides.forEach(fn=>fn(dt,0,0,point))
  const fillAmount=[.08,.23,.46,.42,.16,.07,.08,.08][i]
  S.children.find(o=>o.isHemisphereLight).intensity=1.14+fillAmount
  const amount=mode===1?0:mode===2?1:sm((dt-2.79)/1.19)
  tablet.visible=loaded&&amount>.001
  if(tablet.visible){
   page(i)
   const span=2*Math.tan(cam.fov*PI/360),k=min(.96*span*cam.aspect/1.74,span*.88)
   tablet.position.set(0,-span*(.086+(1-amount)*1.03),-1).multiplyScalar(.092).applyQuaternion(cam.quaternion).add(eye)
   tablet.quaternion.copy(cam.quaternion);tablet.rotateX(-.063-(1-amount)*.18);tablet.rotateZ(.008*sin(t))
   tablet.scale.setScalar(k*.092)
  }
  finish.draw(t,overpass);window.stageProjection?.(S,cam,tablet.visible)
  const pin=document.getElementById('pin'),pos=point.clone().project(cam)
  pin.hidden=amount>.01||abs(pos.x)>.93||abs(pos.y)>.79||pos.z>1||dt<.67
  pin.style.left=(pos.x+1)*50+'%';pin.style.top=(1-pos.y)*50+'%'
 }
 return {place,woods,cam,draw,ready,canvas:R.domElement}
}
