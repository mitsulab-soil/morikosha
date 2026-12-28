// 完成した橋の説明用モデル。位置・寸法・材料の例示であり、個別工事の設計値ではない。
window.handoverSite=function(host,shared=false){
 const {T,R,S,V,world,bridge:place,camera:cam,mountains:woods,talk:guides,people,rod,box,mesh,group,metal,concrete,old,silver,dark,black,yellow,teal,gravel,rail,drain,frame,deck,finish}=window.createSteelField(host,true)
 const {sin,cos,abs,PI,min,max}=Math,sm=x=>(x=min(1,max(0,x)),x*x*(3-2*x))
 R.domElement.setAttribute('aria-label','完成検査と引継ぎ　道路橋の上部工')
 const steel=metal(0x53636b,.67,.44),rubber=metal(0x151916,.04,.84),axle=(p,m,x,y,z,r,w)=>rod(p,'軸',m,[x,y,z-w/2],[x,y,z+w/2],r)
 const road=group(place,'橋面と取付道路'),gutter=group(road,'排水部の模式表現')
 const surf=world.material(0,0,1,0x878887,.013)
 const stripe=world.material(1,1,1,0xffffff,.002)
 function strip(x,w,z,d,y,m,name){
  const geo=new T.PlaneGeometry(w,d),uv=geo.attributes.uv
  for(let i=0;i<4;i++)uv.setXY(i,(x+uv.getX(i)*w-w/2)*.76,(z+uv.getY(i)*d-d/2)*.76)
  const a=mesh(road,name,geo,m,x,y,z);a.rotation.x=-PI/2;a.castShadow=false
 }
 // 桝を舗装で塞がないよう、橋面の表層を開口沿いに分割。
 for(const [x,w,z,d] of [[0,11.54,-.24,3.12],[-.865,9.81,1.56,.48],[5.165,1.21,1.56,.48]]){
  box(road,'舗装の断面',dark,x,3.491,z,w,.042,d)
  strip(x,w,z,d,3.522,surf,'橋面舗装')
 }
 drain.position.y=.024
 for(let s of [-1,1]){
  box(gutter,'桝の縁',steel,4.3+s*.247,3.497,1.56,.025,.06,.48)
  box(gutter,'桝の縁',steel,4.3,3.497,1.56+s*.224,.493,.06,.032)
 }
 const paint=metal(0x4d6369,.45,.55)
 for(const point of [[4.3,2.99,1.57],[4.32,2.88,1.94],[4.6,2.82,1.94]]){
  mesh(gutter,'排水管曲がり部',new T.SphereGeometry(.085,24,12),paint,...point)
 }
 for(const h of [1.01,1.65]){
  box(gutter,'取付金具',silver,4.673,h+.026,1.94,.122,.042,.065)
  box(gutter,'固定部',steel,4.732,h+.026,1.94,.034,.184,.166)
 }
 rod(gutter,'取り出し管',paint,[4.3,3.15,1.57],[4.3,2.99,1.57],.08)
 rod(gutter,'排水管',paint,[4.3,2.99,1.57],[4.32,2.88,1.94],.08)
 rod(gutter,'排水管',paint,[4.32,2.88,1.94],[4.6,2.82,1.94],.08)
 rod(gutter,'縦管',paint,[4.6,2.82,1.94],[4.6,.67,1.94],.08)
 for(let h of [1.01,1.65,2.15,2.74])rod(gutter,'管の継ぎ目',silver,[4.6,h,1.94],[4.6,h+.053,1.94],.092)
 for(let s of [-1,1]){
  const x=s*5.819
  box(road,'伸縮部の目地',rubber,x,3.461,0,.098,.12,3.62)
  for(let k=0;k<67;k++)box(road,'伸縮部の金物',steel,x+(k%2?1:-1)*.011,3.511,(k-33)*.054,.071,.023,.041)
  box(road,'橋台背面の路盤',gravel,10.96*s,3.404,0,10.18,.218,4.39)
  strip(s*10.96,10.18,0,3.6,3.522,surf,'取付道路の舗装')
  for(const d of [-1,1]){
   if(s>0)strip(0,11.53,d*1.23,.09,3.531,stripe,'外側線')
   strip(s*10.96,10.18,d*1.23,.09,3.531,stripe,'取付道路の外側線')
   box(road,'路肩',old,s*10.96,3.565,d*1.967,10.18,.177,.32)
   for(let j=0;j<9;j++){
    const a=s*(6.132+1.18*j)
    box(road,'路側の支柱',silver,a,3.972,d*1.967,.11,.65,.09)
    box(road,'支柱の反射材',yellow,a,4.244,d*1.915,.092,.067,.015)
   }
   for(let h of [3.927,4.043])box(road,'路側防護柵',silver,s*10.96,h,d*1.897,10.16,.121,.062)
  }
  for(let j=-5;j<=5;j++){
   const x=j*1.086
   for(let y of [3.84,4.07,4.303]){
    box(rail,'横材の継手',steel,x,y,1.96*s,.118,.093,.097)
    axle(rail,silver,x,y,2.013*s,.016,.021)
   }
   for(let a of [-1,1])for(let b of [-1,1])rod(rail,'基部のボルト',silver,[x+a*.084,3.698,1.96*s+b*.076],[x+a*.084,3.724,1.96*s+b*.076],.017)
  }
 }
 // 林床の切れ目を上流の湾曲した川岸と奥行きの異なる樹冠でつなぐ。
 let seed=810
 const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
 const leaf=woods.getObjectByName('低木'),patches=new T.InstancedMesh(leaf.geometry,leaf.material,420)
 const tmpPlant=new T.Object3D();patches.name='河畔の低木';patches.castShadow=patches.receiveShadow=true;place.add(patches)
 for(let i=0;i<420;i++){
  const side=i%2?1:-1,t=rnd()
  let x=side*(5.1+10*rnd()),z=-4.6-8.4*t,y=1.03,l=.51+1.5*rnd()
  if(i>280){
   z=-12.8-8*t;x=side*(2.4+1.7*rnd()-t*1.81)+t*3.54;y=-.33+t*.57;l=.75+1.21*rnd()
  }else if(i>177){
   x=side*(8.69+7.3*rnd());z=-2.71-rnd()*2.8;y=1.07;l=1.32+1.53*rnd()
  }
  tmpPlant.position.set(x,y,z);tmpPlant.rotation.set(.08,PI*2*rnd(),.08);tmpPlant.scale.set(l*1.63,l,l*1.63);tmpPlant.updateMatrix()
  patches.setMatrixAt(i,tmpPlant.matrix);patches.setColorAt(i,new T.Color().setScalar(.36+.52*rnd()))
 }
 for(const side of [-1,1]){
  const flank=group(road,'橋台背面の法面');flank.rotation.y=side>0?0:PI
  for(let d of [-1,1]){
   const g=new T.PlaneGeometry(1,1,43,24),p=g.attributes.position,u=g.attributes.uv
   for(let i=0;i<p.count;i++){
    const a=u.getX(i),v=u.getY(i)
    p.setXYZ(i,8.78+a*7.28,3.42-v*2.83+.098*sin(17*a)*sin(PI*v),d*(2.18+4.01*v));u.setXY(i,2*a,1.85*v)
   }
   g.computeVertexNormals()
   const grass=world.material(1,0,2,0x8f9c59,.022);grass.side=T.DoubleSide;mesh(flank,'草付き',g,grass)
  }
 }
 if(shared)return {T,R,S,V,world,place,cam,woods,guides,people,rod,box,mesh,group,metal,concrete,old,silver,dark,black,yellow,teal,gravel,rail,drain,frame,deck,finish,steel,rubber,axle,road,gutter,patches,surf,stripe}
 // 橋面の実績を推定せず、図と現場の対応位置だけを輪郭で示す。
 const overlay=group(place,'橋の輪郭線'),line=new T.MeshBasicMaterial({color:0x91fcfa,toneMapped:false})
 const ink=new T.MeshBasicMaterial({color:0xffd561,toneMapped:false})
 for(const side of [-1,1]){
  for(let y of [3.242,3.465,3.66])rod(overlay,'外形線',line,[-5.78,y,side*2.122],[5.78,y,side*2.122],.015)
  for(let y of [2.353,3.231])rod(overlay,'桁の外形',line,[-5.64,y,side*1.68],[5.64,y,side*1.68],.017)
  for(let j=-5;j<=5;j++)rod(overlay,'支柱の位置',line,[j*1.086,3.66,side*2.024],[j*1.086,4.34,side*2.024],.012)
  rod(overlay,'横材の位置',line,[-5.74,4.34,side*2.024],[5.74,4.34,side*2.024],.012)
 }
 const marks=group(place,'寸法の見る方向'),span=rod(marks,'長さ方向',ink,[-5.62,2.791,1.71],[5.62,2.791,1.71],.019)
 for(const x of [-5.62,5.62])rod(marks,'端部',ink,[x,2.58,1.71],[x,3,1.71],.02)
 const views=[
 [[-7.4,5.91,12.04],[-.64,2.38,0],[.8,2.95,1.5]],
 [[-4.64,2.85,6.94],[-6.14,2.03,3.06],[-6.1,1.98,3.44]],
 [[.57,2.81,12.55],[0,2.38,.17],[.3,2.791,1.71]],
 [[2.84,3.7,3.99],[4.44,2.9,1.71],[4.6,2.73,1.94]],
 [[3.54,5.09,12.47],[.2,2.58,.37],[.04,3.58,2.115]],
 [[2.92,5.04,.18],[4.08,3.5,1.42],[4.3,3.526,1.55]],
 [[-6.38,10.6,7.07],[0,3.15,.02],[-.03,3.55,1.23]],
 [[8.68,5.9,11.21],[.52,2.31,.04],[.32,2.88,1.51]]]
 // 同一の3D頂点から投影線をまとめ、手で描いた図との位置の差を防ぐ。
 const strokes=[],cache=new Map(),tmp=V()
 place.updateMatrixWorld(true)
 for(const part of [frame,deck,rail,drain,gutter,place.getObjectByName('支承')])part.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh)return
  if(!cache.has(o.geometry))cache.set(o.geometry,new T.EdgesGeometry(o.geometry,34))
  const p=cache.get(o.geometry).attributes.position
  for(let j=0;j<p.count;j++){
   tmp.fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld)
   strokes.push(tmp.x,tmp.y,tmp.z)
  }
 })
 cache.forEach(g=>g.dispose());cache.clear()
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(strokes,3))
 const draft=new T.LineSegments(geo,new T.LineBasicMaterial({color:0x72faff,toneMapped:false,transparent:true,opacity:.72,depthTest:false,depthWrite:false}))
 draft.name='上部工の投影線';draft.renderOrder=8;S.add(draft)
 const drawing=new T.Scene(),inkCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const tint=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({color:0x052842,transparent:true,opacity:.79,depthTest:false,depthWrite:false}));drawing.add(tint)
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
 axle(tablet,metal,0,.365,.048,.009,.007)
 tablet.traverse(o=>{o.castShadow=o.receiveShadow=false;o.frustumCulled=false})
 const pages=handoverClips.map(([k,url])=>{const img=new Image();img.src=url;return img})
 let current=-1,loaded=false
 const ready=Promise.all(pages.map(p=>p.decode())).then(()=>{loaded=true})
 function page(i){
  if(i===current||!loaded)return
  current=i
  const img=pages[i],data=handoverSources[handoverClips[i][0]]
  const scale=min(1450/img.width,484/img.height),w=img.width*scale,h=img.height*scale
  const x=(1536-w)/2,y=337-h/2
  ctx.fillStyle='#fffef9';ctx.fillRect(0,0,1536,689)
  ctx.fillStyle='#133d39';ctx.fillRect(0,0,1536,82)
  ctx.font='bold 37px sans-serif';ctx.fillStyle='#fffaf1';ctx.fillText(data.heading,35,55,1060)
  ctx.textAlign='right';ctx.fillStyle='#ffdf8d';ctx.fillText(data.printed+' ・ PDF '+data.page+'頁',1500,55,390);ctx.textAlign='left'
  ctx.drawImage(img,x,y,w,h);ctx.strokeStyle='#bf3125';ctx.lineWidth=5
  const focus=i===6?[.004,.734,.991,.252]:[0,0,1,1]
  ctx.strokeRect(x+w*focus[0]-6,y+h*focus[1]-4,w*focus[2]+12,h*focus[3]+8)
  ctx.fillStyle='#173933';ctx.font='bold 30px sans-serif';ctx.fillText('関東地方整備局　'+data.short+'　令和8年3月　｜　mitsulabが抜粋・赤枠を追加',31,662,1474)
  tex.needsUpdate=true
 }
 function draw(t,scale,mode,turn,aligned=false){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.52)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=sm(dt/3.45)
  const eye=V(...views[i][0]),at=V(...views[i][1]),point=V(...views[i][2])
  cam.aspect=w/h;cam.fov=42+max(0,1.5-cam.aspect)*24
  if(!aligned){
   eye.z+=1.07*(1-a);eye.x+=(i%2?-1:1)*(1-a)*1.39;eye.y+=.41*(1-a)
  }else{
   eye.set(4.53,5.41,12.25);at.set(0,2.81,.2);point.set(0,3.26,2.1)
  }
  eye.sub(at).applyAxisAngle(V(0,1,0),turn).add(at)
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  marks.visible=i===2&&!aligned;span.scale.y=max(.01,11.24*sm(dt/1.61));span.position.x=-5.62+span.scale.y*.5
  overlay.visible=aligned?aligned===2:i===4&&dt>.6
  guides.forEach(fn=>fn(dt,0,0,i===1?V(-4.62,2.39,6.7):point))
  const amount=mode===1?0:mode===2?1:sm((dt-2.79)/1.19)
  tablet.visible=loaded&&amount>.001
  if(tablet.visible){
   page(i)
   const span=2*Math.tan(cam.fov*PI/360),k=min(.96*span*cam.aspect/1.74,span*.88)
   tablet.position.set(0,-span*(.086+(1-amount)*1.03),-1).multiplyScalar(.16).applyQuaternion(cam.quaternion).add(eye)
   tablet.quaternion.copy(cam.quaternion);tablet.rotateX(-.063-(1-amount)*.18);tablet.rotateZ(.008*sin(t))
   tablet.scale.setScalar(k*.16)
  }
  const lines=aligned===3&&!tablet.visible
  draft.visible=false
  finish.draw(t,false);window.stageProjection?.(S,cam,tablet.visible||lines)
  if(lines){
   const previous=R.autoClear;R.autoClear=false
   R.render(drawing,inkCam)
   draft.visible=true;draft.layers.set(1);cam.layers.set(1)
   const background=S.background;S.background=null
   R.render(S,cam);S.background=background;cam.layers.set(0);R.autoClear=previous
  }
  const pin=document.getElementById('pin'),pos=point.clone().project(cam)
  pin.hidden=!!aligned||amount>.01||abs(pos.x)>.93||abs(pos.y)>.79||pos.z>1||dt<.67
  pin.style.left=(pos.x+1)*50+'%';pin.style.top=(1-pos.y)*50+'%'
 }
 return {place,woods,draft,cam,draw,ready,canvas:R.domElement}
}
