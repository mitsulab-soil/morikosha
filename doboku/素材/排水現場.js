// 説明用の分解図。設定値を実務寸法、作業条件や流量の根拠としない。
window.drainageSite=function(host){
 const T=THREE,{sin,cos,abs,min,max,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.021,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','山道の側溝と集水ます　施工・巡回・清掃の模式図')
 const world=fieldValley(T,R,S,true),woods=world.landscape()
 woods.position.set(-4,1.28,-3)
 const sky=new T.HemisphereLight(0xddeeff,0xbba580,1.45),sun=new T.DirectionalLight(0xffedde,3.74)
 sun.position.set(5.1,10,-4.6);sun.castShadow=true
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.4,far:38});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.002;sun.shadow.bias=-.00011
 S.add(sun,sky);S.fog=new T.FogExp2(0xadbdce,.017)
 let seed=55216
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const group=(p,n)=>{const o=new T.Group();p.add(o);o.name=n;return o}
 const place=group(S,'側溝と集水ます'),road=group(place,'片勾配の山道'),people=group(road,'見学場所')
 road.rotation.z=-.026
 const mt=(c,m=0,r=.83)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,envMap:world.env,envMapIntensity:.48})
 const silver=mt(0xc4c7c4,.54,.45),steel=mt(0x53636c,.49,.49),yellow=mt(0xf6b432),black=mt(0x252a2a),dark=mt(0x343b40,.32),rubber=mt(0x1e2426)
 const concrete=world.material(1,1,1,0xe3e4e1,.009),old=world.material(1,1,1,0xadafa9,.016)
 const gravel=world.material(0,1,1,0xb5a997,.047),soil=world.material(1,0,1,0x9b885a,.043),green=world.material(1,0,1,0x7d9d54,.077)
 const asphalt=world.material(0,0,1,0x999b9b,.013),white=world.material(0,0,1,0xffffff,.005)
 white.emissive.setHex(0x565855)
 const clamp=t=>min(1,max(0,t)),sm=t=>clamp(t)**2*(3-2*clamp(t))
 function mesh(root,name,geo,mat,x=0,y=0,z=0){
  const a=new T.Mesh(geo,mat);a.name=name;a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;root.add(a);return a
 }
 const cube=new T.BoxGeometry(),shapes=new Map()
 function box(parent,name,m,x,y,z,w,h,d){
  if(!m.map){const o=mesh(parent,name,cube,m,x,y,z);o.scale.set(w,h,d);return o}
  const key=[w,h,d].join('/')
  if(!shapes.has(key)){
   const g=new T.BoxGeometry(w,h,d,3,3,3),p=g.attributes.position,uv=g.attributes.uv
   const b=min(.006,w*.045,h*.045,d*.045)
   for(let k=0;k<p.count;k++){
    const side=Math.floor(k/16),s=[w,h,d],q=[p.getX(k),p.getY(k),p.getZ(k)]
    for(let a=0;a<3;a++){
     if(Math.floor(side/2)!==a)q[a]=Math.sign(q[a])*(abs(q[a])>s[a]*.4?s[a]/2-b*.42:s[a]/2-b*1.75)
     else if(k%4===0||k%4===3||k%16<4||k%16>=12)q[a]-=Math.sign(q[a])*b*.42
    }
    p.setXYZ(k,...q)
    uv.setXY(k,(side<2?q[2]:q[0])*.68+.43,(side===2||side===3?q[2]:q[1])*.68+.61)
   }
   g.computeVertexNormals();shapes.set(key,g)
  }
  return mesh(parent,name,shapes.get(key),m,x,y,z)
 }
 const tube=new T.CylinderGeometry(1,1,1,14)
 function rod(p,n,m,a,b,r){
  const v=V(...a),u=V(...b),o=mesh(p,n,tube,m);o.position.lerpVectors(v,u,.5);o.scale.set(r,v.distanceTo(u),r)
  o.quaternion.setFromUnitVectors(V(0,1,0),u.sub(v).normalize());return o
 }
 const axle=(p,m,x,y,z,r,w)=>rod(p,'軸',m,[x,y,z-w/2],[x,y,z+w/2],r)
 function surface(p,n,m,nx,nz,fn){
  const geo=new T.PlaneGeometry(1,1,nx,nz),a=geo.attributes.position,uv=geo.attributes.uv,c=[]
  for(let k=0;k<a.count;k++){
   const [x,y,z,w=1]=fn(k%(nx+1)/nx,Math.floor(k/(nx+1))/nz)
   a.setXYZ(k,x,y,z);uv.setXY(k,x*.71,z*.71);c.push(w,w,w)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals()
  const mat=m.clone();mat.vertexColors=true;mat.side=T.DoubleSide
  return mesh(p,n,geo,mat)
 }
 const section=group(road,'地盤の断面')
 box(section,'基礎地盤',gravel,0,-1.26,-.421,28,.567,2.213)
 box(section,'地盤の下層',soil,0,-2.045,0,30,1.01,12)
 for(const s of [-1,1])box(section,'側溝下の地盤',gravel,7.349*s,-.914,-.146,13.31,.13,1.16)
 const verge=group(road,'路肩舗装'),edge=group(road,'地山と植生')
 const bend=x=>.011*max(0,abs(x)-11)**2
 const height=(x,z)=>{const d=max(0,-z-.76);return -.011+d*(.51+.083*sin(x*.57)+.064*cos(x*.31+d))+.18*sin(d*2+x)*min(1,d)}
 surface(edge,'山裾の法面',green,176,73,(u,v)=>{
  const x=(u-.5)*62,z=-.595-v*21
  return [x,height(x,z)+rnd()*.11*v,z,.67+rnd()*.44]
 })
 const bushes=woods.getObjectByName('低木'),thicket=new T.InstancedMesh(bushes.geometry,bushes.material,580)
 edge.add(thicket);thicket.name='斜面の低木';thicket.castShadow=thicket.receiveShadow=true
 const ob=new T.Object3D()
 for(let k=0;k<thicket.count;k++){
  const x=(rnd()-.5)*39,z=-2.42-rnd()*14,h=.34+rnd()*1.66
  ob.position.set(x,height(x,z)-.09,z);ob.rotation.y=rnd()*6.28;ob.scale.set(h*1.72,h,h*1.52);ob.updateMatrix()
  thicket.setMatrixAt(k,ob.matrix);thicket.setColorAt(k,new T.Color().setScalar(.33+.57*rnd()))
 }
 const rockGeom=new T.DodecahedronGeometry(1,0)
 function scatter(parent,name,count,material,fn){
  const a=new T.InstancedMesh(rockGeom,material,count);a.name=name;parent.add(a);a.receiveShadow=a.castShadow=true
  for(let k=0;k<count;k++){
   const [x,y,z,r,h]=fn(k);ob.position.set(x,y,z);ob.rotation.set(.24*rnd(),6*rnd(),.24*rnd());ob.scale.set(r,h,r*.82);ob.updateMatrix()
   a.setMatrixAt(k,ob.matrix);a.setColorAt(k,new T.Color().setScalar(.4+rnd()*.68))
  }
 }
 scatter(edge,'斜面の露岩',500,gravel,()=>{const x=(rnd()-.5)*35,z=-2.86-rnd()*8,h=.22+.9*rnd();return [x,height(x,z),z,h,h*.76]})
 const leaves=[],colors=[]
 for(let i=0;i<12200;i++){
  const x=(rnd()-.5)*26,z=-.65-5.3*rnd(),y=height(x,z)-.01
  if(x<1.32&&x>-2.15&&z>-2.1)continue
  for(let j=0;j<5;j++){
   const h=(.026+rnd()**2*.288)*(.73+.32*sin(x*4+z*3)),d=.006+rnd()*.014,c=new T.Color().setHSL(.16+.076*rnd(),.36+.24*rnd(),.13+rnd()*.187)
   leaves.push(x-d,y,z,x+d,y,z,x+h*(1.44*rnd()-.53),y+h,z+h*(rnd()-.4))
   for(const l of [.48,.6,1.27])colors.push(c.r*l,c.g*l,c.b*l)
  }
 }
 const blades=new T.BufferGeometry()
 blades.setAttribute('position',new T.Float32BufferAttribute(leaves,3));blades.setAttribute('color',new T.Float32BufferAttribute(colors,3));blades.computeVertexNormals()
 mesh(edge,'路肩の草',blades,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})).castShadow=false
 const pave=surface(road,'車道',asphalt,200,88,(u,v)=>{
  const x=62*(u-.5),z=.59+v*6.52
  return [x,(z-.59)*.015,z+bend(x),.88+.081*sin(z*4.2)+rnd()*.14]
 })
 for(const [z,m] of [[1.26,white],[3.87,yellow],[6.47,white]])surface(road,'区画線',m,172,2,(u,v)=>{
  const x=62*(u-.5)
  return [x,.003+(z-.59)*.015,z+v*.103+bend(x),.76+.25*rnd()]
 })
 const front=box(road,'路盤',gravel,0,-.243,4.03,38,.47,6.84)
 for(const side of [-1,1]){
  box(verge,'路肩表面',asphalt,side*8.15,-.103,.501,15.12,.206,.188)
  box(road,'山側の路肩',gravel,side*8.15,-.326,-.505,15.12,.641,.191)
 }
 for(const sign of [-1,1])box(road,'側溝の基面',gravel,sign*8.04,-.708,0,14.90,.284,.86)
 
 // 下端と隅角の拡散光の差を頂点色で表現。
 
 function interior(o){
  o.material=o.material.clone();o.material.vertexColors=true
  const g=o.geometry.clone(),p=g.attributes.position,c=[]
  for(let i=0;i<p.count;i++){
   const a=o.name==='底版' ? .62-.32*sm((abs(p.getZ(i))-.14)/.17):.64+.34*sm((p.getY(i)+.223)/.332)
   c.push(a,a,a)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));o.geometry=g
 }
 const gutter=group(road,'プレキャストＵ型側溝'),units=[]
 for(const side of [-1,1]){
  for(let k=0;k<9;k++){
   const x=side*(1.39+1.6*k),unit=group(gutter,'Ｕ型側溝');unit.position.x=x
   box(unit,'底版',concrete,0,-.508,0,1.59,.118,.82)
   for(let j of [-1,1])box(unit,'側壁',concrete,0,-.225,j*.358,1.59,.45,.104)
   for(const o of unit.children)interior(o)
   if(side===-1)units.push(unit)
   if(k>0){
    const joint=group(unit,'側溝の継目')
    box(joint,'底面の継目',old,-side*.8,-.508,0,.012,.118,.82)
    for(const j of [-1,1])box(joint,'壁の継目',old,-side*.8,-.225,j*.358,.012,.45,.104)
   }
  }
 }
 const inlet=group(road,'集水桝'),wall=group(inlet,'手前の壁'),grate=group(inlet,'集水桝の蓋')
 box(inlet,'基礎',gravel,0,-.889,0,1.39,.177,1.335)
 box(inlet,'桝の底版',concrete,0,-.722,0,1.18,.159,1.18)
 for(const s of [-1,1]){
  box(inlet,'小型水路との接続部',old,s*.533,-.546,0,.114,.194,.875)
  for(const k of [-1,1])box(inlet,'開口側の縦壁',concrete,s*.533,-.361,k*.393,.114,.565,.175)
  box(inlet,'側端部',concrete,s*.533,-.04,0,.114,.08,.949)
  box(inlet,'桝の縁',concrete,s*.571,-.041,0,.038,.082,.95)
  box(s===1?wall:inlet,'桝の側壁',concrete,0,-.321,s*.535,1.18,.642,.11)
  box(grate,'受枠',steel,s*.51,-.048,0,.076,.059,.945)
  box(grate,'端部材',steel,0,-.042,s*.458,1.095,.075,.036)
  for(const k of [-1,1]){
   mesh(grate,'蓋の留め部',new T.CylinderGeometry(.025,.025,.012,6),silver,s*.511,-.011,k*.368)
   if(s===1)box(grate,'補強材',steel,k*.246,-.042,0,.014,.058,.877)
  }
 }
 for(let i=-14;i<=14;i++)box(grate,'格子の主部材',steel,i*.032,-.038,0,.009,.074,.886)
 for(let i=-4;i<=4;i++)box(grate,'横材',silver,0,-.009,i*.097,.964,.009,.008)
 const sand=group(road,'堆積土砂'),rain=group(road,'降雨の模式表示')
 const mound=(x,z)=>-.451+.399*Math.exp(-(((x+1.01)/.543)**2+((z+.071)/.239)**2))
 surface(sand,'堆積面',soil,68,36,(u,v)=>{
  const x=-2.28+1.69*u,z=-.305+.61*v
  return [x,mound(x,z)+rnd()*.024,z,.7+.49*rnd()]
 })
 scatter(sand,'土砂と礫',440,soil,()=>{const x=-.657-1.32*rnd(),z=-.268+rnd()*.519,r=.012+.041*rnd()**2;return [x,mound(x,z)+.014,z,r,.76*r]})
 const stream=group(road,'開水路の流水'),water=world.material(0,2,1,0x578e97,.026)
 water.roughness=.133;water.metalness=.13;water.envMap=world.env;water.envMapIntensity=1.1
 const profile=(x,clog)=>clog?-.113-.181*sm((x+1.29)/.71):-.308
 const run=surface(stream,'水面',water,240,15,(u,v)=>{const x=(u-.5)*28;return [x,-.3,(v-.5)*.618,.87+.16*rnd()]})
 const pool=box(stream,'ますの水面',water,0,-.317,0,.962,.019,.97)
 const wave=run.geometry.attributes.position
 const streaks=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0xeafffa,transparent:true,opacity:.54}),98)
 streaks.name='流下の目印';stream.add(streaks)
 function flow(t,clog){
  const mat=run.material
  mat.color.setHex(clog?0xb7a278:0x718881)
  mat.map.offset.x=mat.bumpMap.offset.x=-t*.47
  pool.material.color.copy(mat.color);pool.position.y=profile(.02,clog)-.016
  for(let k=0;k<wave.count;k++){
   const x=wave.getX(k),z=wave.getZ(k)
   wave.setY(k,profile(x,clog)+.005*sin(x*14+z*13-t*8)+.003*sin(x*27-z*9-t*17))
  }
  wave.needsUpdate=true;run.geometry.computeVertexNormals()
  for(let k=0;k<streaks.count;k++){
   const x=(k*.487+t*.645)%8-6.3
   const d=clog?sm((x+2.19)/.68)*sm((-x-.29)/.31):0
   const z=(1-d)*.258*sin(k*17.39)+d*(.228+.04*sin(k*1.63))
   ob.position.set(x,profile(x,clog)+.0045,z);ob.scale.set(.022+.038*(1+sin(k)),.0014,.0032)
   ob.rotation.set(0,.052*cos(k+t),clog?-.13*d:0);ob.updateMatrix();streaks.setMatrixAt(k,ob.matrix)
  }
  streaks.instanceMatrix.needsUpdate=true
 }
 const circles=new T.InstancedMesh(new T.RingGeometry(.91,1,24),new T.MeshBasicMaterial({color:0xe0f2ed,side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.34}),51)
 circles.name='水面の雨紋';rain.add(circles)
 function ripple(t,clog){
  for(let k=0;k<circles.count;k++){
   const age=(k*.729+t*1.94)%1,x=-5.76+(k*.619%7.17),z=.186*sin(97.2*k),r=.004+age*.074
   const y=profile(x,clog)
   const visible=(abs(x)>.681&&(!clog||mound(x,z)+.056<y))?r:.00001
   ob.position.set(x,y+.006,z);ob.rotation.set(-PI/2,0,0);ob.scale.set(visible*1.21,visible,1);ob.updateMatrix()
   circles.setMatrixAt(k,ob.matrix)
  }
  circles.instanceMatrix.needsUpdate=true
 }
 const drops=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0xbad1d8,opacity:.46,transparent:true,depthWrite:false}),770)
 drops.name='雨滴';rain.add(drops)
 function shower(t){
  for(let k=0;k<drops.count;k++){
   ob.position.set(5.6*sin(k*31.77)-1,.085+((k*1.348+60-t*4.91)%5),3.45*sin(k*13.55))
   ob.rotation.set(0,0,.095);ob.scale.set(.0026,.092,.0026);ob.updateMatrix();drops.setMatrixAt(k,ob.matrix)
  }
  drops.instanceMatrix.needsUpdate=true
 }
 // 桝を横から見るときだけ手前を切り欠く。水路勾配・断面は誇張した例。
 const work=group(road,'区画の模式表示')
 for(let j=-3;j<=3;j++){
  const x=1.76*j
  box(work,'コーンベース',rubber,x,.047,1.54,.392,.067,.392)
  for(let h=0;h<5;h++){
   const radius=a=>.14-a*.023
   mesh(work,'カラーコーン',new T.CylinderGeometry(radius(h+1),radius(h),.107,24),h%2?white:mt(0xd3471e),x,.134+h*.107,1.54)
  }
 }
 const guides=sitePresenters(T,people)
 box(road,'観察場所',old,-.38,.085,-1.58,3.23,.962,1.521)
 box(road,'観察場所の天端',concrete,-.38,.535,-1.58,3.26,.064,1.546)
 for(const k of [-1,1])for(let y of [.985,1.349])box(road,'区画の横材',yellow,-.375+k*1.5,y,-1.55,.034,.032,1.393)
 for(const k of [-1,1])box(road,'区画の支柱',steel,-.375+k*1.5,.977,-2.228,.041,.826,.04)
 people.children.forEach((o,i)=>{o.position.set(-1.23+i*.996,.568,-1.354);o.scale.setScalar(1.28)})
 for(let i=-2;i<=1;i++)box(road,'区画の支柱',steel,i+.124,.977,-.854,.041,.826,.04)
 for(let y of [.985,1.349])box(road,'区画の横材',yellow,-.375,y,-.859,3.055,.032,.038)
 const views=[
  [[-3.49,2.931,4.292],[-2.218,.315,-.17],[-2.23,-.33,.012]],
  [[-2.763,1.145,.502],[-2.19,-.243,0],[-2.19,-.449,-.025]],
  [[.831,.715,2.044],[-.112,-.448,.045],[-.533,-.449,.106]],
  [[1.172,.698,1.082],[.29,-.032,.314],[.047,-.004,.477]],
  [[-4.581,2.11,4.781],[-.34,.356,-.12],[-.422,-.01,.07]],
  [[-2.602,1.346,1.422],[-.96,-.133,.021],[-1.018,-.058,-.07]],
  [[2.383,1.973,3.169],[-.77,.302,-.066],[-1.015,-.061,-.07]],
  [[-1.15,1.222,1.899],[0,.062,.026],[.273,-.003,.362]]]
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
 const pages=drainageClips.map(([k,url])=>{const img=new Image();img.src=url;return img})
 let current=-1,loaded=false
 const ready=Promise.all(pages.map(p=>p.decode())).then(()=>{loaded=true})
 function page(i){
  if(i===current||!loaded)return
  current=i
  const img=pages[i],data=drainageSources[drainageClips[i][0]]
  const scale=min(1450/img.width,484/img.height),w=img.width*scale,h=img.height*scale
  const x=(1536-w)/2,y=337-h/2
  ctx.fillStyle='#fffef9';ctx.fillRect(0,0,1536,689)
  ctx.fillStyle='#133d39';ctx.fillRect(0,0,1536,82)
  ctx.font='bold 37px sans-serif';ctx.fillStyle='#fffaf1';ctx.fillText(data.heading,35,55,1060)
  ctx.textAlign='right';ctx.fillStyle='#ffdf8d';ctx.fillText(data.printed+' ・ PDF '+data.page+'頁',1500,55,390);ctx.textAlign='left'
  ctx.drawImage(img,x,y,w,h);ctx.strokeStyle='#bf3125';ctx.lineWidth=5
  const focus=[0,0,1,1]
  ctx.strokeRect(x+w*focus[0]-6,y+h*focus[1]-4,w*focus[2]+12,h*focus[3]+8)
  ctx.fillStyle='#173933';ctx.font='bold 30px sans-serif';ctx.fillText(data.title+' ｜ mitsulabが抜粋・赤枠を追加',31,662,1474)
  tex.needsUpdate=true
 }
 function draw(t,scale,mode,turn,aligned=false,offset=0){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.55)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=sm(dt/2.33)
  const rainNow=i===4||i===5,clog=i===6||i===5&&aligned!==1
  for(const [k,unit] of units.entries()){
   const u=i===0?sm((dt-.868*k)/.84):1
   unit.visible=u>0;unit.position.y=.838*(1-u)
  }
  section.visible=i===2;wall.visible=i!==2;verge.visible=i!==2;front.visible=i!==2;pave.visible=i!==2
  if(i===2)for(const g of road.children)if(g.name==='区画線')g.visible=false
  if(i!==2)for(const g of road.children)if(g.name==='区画線')g.visible=true
  grate.visible=i>=3;grate.position.y=i===3||i===7 ? .785*(1-sm(dt/1.77)):0
  work.visible=!rainNow&&i!==2
  sky.intensity=rainNow?1.77:1.42;sun.intensity=rainNow?1.43:3.57
  S.fog.density=rainNow ? .034:.019
  pave.material.roughness=rainNow ? .265:.88;pave.material.color.setHex(rainNow?0x686e71:0xa4a3a4)
  stream.visible=rainNow||i===6||i===7;sand.visible=clog;rain.visible=rainNow
  if(stream.visible)flow(dt+offset,clog)
  if(rain.visible){shower(dt+offset);ripple(dt+offset,clog)}
  const coords=x=>V(...x).applyQuaternion(road.quaternion)
  const eye=coords(views[i][0]),at=coords(views[i][1]),point=coords(views[i][2])
  if(i===0){const k=min(2,Math.floor(dt/.87));point.copy(coords([-1.39-1.6*k,units[k].position.y,-.359]))}
  if(i===5)point.y+=clog?0:-.216
  if(i===2&&dt<1.32)point.copy(coords([-.071,-.834,.58]))
  if(i===3||i===7)point.y+=grate.position.y
  if(i!==5)eye.addScaledVector(eye.clone().sub(at),(.32+(i===1||i===3 ? .5:0))*(1-a))
  if(i===0){
   const narrow=clamp((1.42-w/h)/.24)
   const shift=(point.x-at.x)*narrow*.64
   eye.x+=shift;at.x+=shift
  }
  sun.position.set(i===1?-3.55:5.1,10,i===1?-1.08:-4.6)
  const angle=i===1||i===2 ? .171 : .45
  eye.sub(at).applyAxisAngle(V(0,1,0),max(-angle,min(angle,turn))).add(at)
  cam.aspect=w/h;cam.fov=43+max(0,1.56-cam.aspect)*24
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  guides.forEach(fn=>fn(dt,0,0,point))
  const amount=mode===1?0:mode===2?1:sm((dt-3.65)/.946)
  tablet.visible=loaded&&amount>.001
  if(tablet.visible){
   page(i)
   const span=2*Math.tan(cam.fov*PI/360),k=min(.96*span*cam.aspect/1.74,span*.88)
   tablet.position.set(0,-span*(.086+(1-amount)*1.03),-1).multiplyScalar(.092).applyQuaternion(cam.quaternion).add(eye)
   tablet.quaternion.copy(cam.quaternion);tablet.rotateX(-.063-(1-amount)*.18);tablet.rotateZ(.008*sin(t))
   tablet.scale.setScalar(k*.092)
  }
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)
  const second=document.getElementById('pin2'),edgePoint=coords([.269,0,.59]).project(cam)
  second.hidden=i!==3||dt<1.81||amount>.01||abs(edgePoint.x)>.92||abs(edgePoint.y)>.78
  second.style.left=(edgePoint.x+1)*50+'%';second.style.top=(1-edgePoint.y)*50+'%'
  const pin=document.getElementById('pin'),pos=point.clone().project(cam)
  pin.hidden=amount>.01||abs(pos.x)>.93||abs(pos.y)>.79||pos.z>1||dt<.67
  pin.style.left=(pos.x+1)*50+'%';pin.style.top=(1-pos.y)*50+'%'
 }
 return {place,woods,cam,draw,ready,canvas:R.domElement}
}
