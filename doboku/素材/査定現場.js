// 町道「災-01」と同じ地形・路肩を使用。断面は地表の交線のみを説明する模式表現。
window.assessmentSite=function(host){
 return patrolSite(host,true,scene=>{
 const {T,S,cam,R,place,woods,people,guides,bend,mt,black,metal,group,box,mesh,sm,V,collapse}=scene
 const {sin,cos,PI,abs,max,min}=Math
 const dark=mt(0x24353e),rubber=mt(0x252f36),steel=mt(0x566774,.5)
 // 架空の案内役用の観覧台。現場施工の見本ではない。
 const desk=place.getObjectByName('説明用の舞台（現地施設ではない）')
 const wood=desk.getObjectByName('板').material
 const leg=mt(0x524536,.36,.54)
 for(const z of [-1.22,.78]){
  box(desk,'後端の柱',wood,-9.72,-2.28,z,.1,5.55,.1)
  box(desk,'床の支持材',leg,-8.255,-.143,z,3.1,.142,.095)
  for(const h of [.21,.44])box(desk,'端の横木',wood,-9.294,h,z,.93,.062,.064)
  for(const x of [-7.8,-9.28]){
   const w=x<-9?.87:2.09
   box(desk,'斜材',leg,x,-1.4,z,.082,Math.hypot(w,2.3),.076).rotation.z=(x<-9?-1:1)*Math.atan(w/2.3)
  }
 }
 for(const x of [-9.72,-8.85,-6.76]){
  box(desk,'床下の横架材',leg,x,-.136,-.22,.112,.18,2.1)
  box(desk,'斜材',leg,x,-1.42,-.22,.086,3.05,.086).rotation.x=.71
 }
 for(const h of [.21,.44])box(desk,'奥の横木',wood,-9.72,h,-.22,.065,.061,2.01)
 const mat=mt(0x48604b)
 for(const x of [-9.1,-8.48]){
  box(desk,'資料台の脚',leg,x,.256,-.99,.041,.49,.043)
 }
 box(desk,'資料台',mat,-8.79,.5,-.96,.76,.044,.41)
 box(desk,'見取図',mt(0xe8e6d8),-8.79,.528,-.96,.59,.008,.33)
 for(const d of [-1,1])box(desk,'見取図の道路',mat,-8.79,.535,-.96+d*.06,.52,.004,.007).rotation.y=.15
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
 box(tablet,'レンズ',metal,0,.365,.048,.013,.013,.007)
 tablet.traverse(o=>{o.castShadow=o.receiveShadow=false;o.frustumCulled=false})

 const ready=Promise.resolve()
 R.domElement.setAttribute('aria-label','町道の被災例。災害報告と国庫負担申請の根拠を表示')
 S.background=new T.Color(0x7f9483)
 let current=-1
 function page(i){
  if(i===current)return
  current=i
  const data=assessmentSources[i]
  {
   ctx.fillStyle='#fffdf5';ctx.fillRect(0,0,1536,689)
   ctx.fillStyle='#123e38';ctx.fillRect(0,0,1536,99)
   ctx.font='bold 48px sans-serif';ctx.fillStyle='#fff6da';ctx.fillText(data.short+'　'+data.heading,39,66,1135)
   ctx.font='bold 32px sans-serif';ctx.fillText('e-Gov 法令検索',1220,64)
   const font=data.clip.length>150?39:data.clip.length>104?48:54
   ctx.font='bold '+font+'px sans-serif'
   const lines=[];let s=''
   for(const ch of data.clip){
    if(ctx.measureText(s+ch).width>1335&&!/^[、。）」]/.test(ch)){lines.push(s);s=''}
    s+=ch
   }
   lines.push(s)
   const h=font*1.43,y=343-lines.length*h/2
   if(y<131)throw Error('条文の表示領域が不足 '+i)
   ctx.strokeStyle='#ad3423';ctx.lineWidth=6;ctx.strokeRect(47,y-18,1442,h*lines.length+36)
   ctx.fillStyle='#122d29'
   lines.forEach((s,k)=>ctx.fillText(s,81,y+h*(k+.77),1374))
   ctx.fillStyle='#24473b';ctx.font='bold 32px sans-serif'
   ctx.fillText(data.title+'　｜　条文抜粋　2026年12月26日取得',45,645,1440)
   tex.needsUpdate=true
  }
 }
 const section=group(place,'横断の位置（図解）')
 const paint=new T.MeshBasicMaterial({color:0xffc33b,toneMapped:false})
 const guide=box(section,'横断線',paint,0,.08,0,1,.048,.078)
 guide.castShadow=false
 // 路面メッシュの左右端と、中心線の法線との交点を線形補間する。
 const roots=['災-01 被災前','災-01 路肩の欠損'].map(n=>place.getObjectByName(n))
 const normal=V(1,0,-(bend(.01)-bend(-.01))/.02).normalize(),center=V(bend(0),0,0)
 const axis=p=>normal.z*(p.x-center.x)-normal.x*p.z
 function row(g,j){
  const a=g.attributes.position,n=g.parameters.widthSegments+1
  return v=>{
   const t=Math.min(g.parameters.heightSegments,v*g.parameters.heightSegments)
   const k=Math.floor(t)*n+j
   const u=V().fromBufferAttribute(a,k)
   return t%1?u.lerp(V().fromBufferAttribute(a,k+n),t%1):u
  }
 }
 const cuts=roots.map(root=>{
  const road=root.getObjectByName('車道').geometry
  const outer=root.getObjectByName('谷側の路肩'),slope=root.getObjectByName('谷側の斜面')
  const p=row(outer.geometry,outer.geometry.parameters.widthSegments),q=row(slope.geometry,0)
  const seam=new T.PlaneGeometry(1,1,1,720),pos=seam.attributes.position
  for(let k=0;k<=720;k++){
   const a=p(k/720),b=q(k/720)
   pos.setXYZ(k*2,a.x+.009,a.y,a.z)
   pos.setXYZ(k*2+1,b.x-.017,b.y-.017,b.z)
  }
  seam.computeVertexNormals()
  const mat=mt(0x6a5038);mat.side=T.DoubleSide
  mesh(root,'路肩の法肩接続面',seam,mat)
  return [0,road.parameters.widthSegments].map(j=>{
   const point=row(road,j)
   let lo=0,hi=1
   for(let n=0;n<32;n++){
    const mid=(lo+hi)*.5
    if(axis(point(mid))<0)lo=mid;else hi=mid
   }
   return point(lo)
  })
 })
 guide.rotation.y=-Math.atan2(normal.z,normal.x)
 const edge=group(place,'路肩の位置（図解）')
 const dots=[]
 for(let j=0;j<20;j++){
  const z=-3.1+j*.32
  const o=box(edge,'被災前の縁',paint,bend(z)-3.95,.08,z,.065,.054,.172)
  o.rotation.y=-.036*(4-z);o.castShadow=false;dots.push(o)
 }
 const views=[
  [[-10.8,9,11],[-9.9,5.3,8],[-2.52,-.3,.18],[-1.55,.02,.32]],
  [[-9.8,5.8,4.4],[-7.75,3.75,2.85],[-3.22,-.54,.18],[-1.64,-.52,.4]],
  [[-5.2,9.1,-7],[-3.39,6.35,-5],[-2.44,-.22,-1.04],[-2.28,.04,-2.82]],
  [[-11,6.1,8.1],[-9.42,5.6,5.7],[-3.12,-.2,.02],[-3.662,.07,0]],
  [[-7,13,5],[-5.4,10.75,2.4],[-1.91,-.6,0],[-1.37,.03,.0]],
  [[-.72,13,1.23],[-.6,10,.12],[-.6,0,0],[-1.37,.09,0]],
  [[-4.2,5.6,5.7],[-3.95,3.67,4.1],[-1.84,-.24,.21],[-1.49,.04,.3]],
  [[-10.2,6.73,-3.7],[-11.9,8.9,-3.3],[-3.83,-.26,.1],[-2.41,.04,2.06]]
 ]
 function draw(t,scale,mode,turn,aligned=false){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.55)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=aligned?1:sm(dt/3.55)
  const before=i===3||(i===5&&aligned===1)
  collapse(before?0:1,dt,V(),V(),V(),true)
  const [from,to,look,p]=views[i],eye=V(...from).lerp(V(...to),a),at=V(...look),point=V(...p)
  section.visible=i===5;edge.visible=i===3||i===4
  dots.forEach((o,k)=>o.visible=k<4+Math.floor(dt*12))
  if(i===5){
   const [left,right]=cuts[before?0:1]
   guide.scale.x=right.distanceTo(left);guide.position.copy(left).lerp(right,.5);guide.position.y=.08
   point.copy(left);point.y=.09
  }
  eye.sub(at).applyAxisAngle(V(0,1,0),i===7?max(-.15,min(.15,turn)):turn).add(at)
  cam.aspect=w/h;cam.fov=44+max(0,1.56-cam.aspect)*21
  cam.up.set(0,1,0);if(i===5)cam.up.set(normal.z,0,-normal.x);cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  guides.forEach(fn=>fn(dt,0,0,point))
  const amount=mode===1?0:mode===2?1:sm((dt-3.65)/.946)
  tablet.visible=amount>.001
  if(tablet.visible){
   page(i)
   const span=2*Math.tan(cam.fov*PI/360),k=min(.96*span*cam.aspect/1.74,span*.88)
   tablet.position.set(0,-span*(.086+(1-amount)*1.03),-1).multiplyScalar(.092).applyQuaternion(cam.quaternion).add(eye)
   tablet.quaternion.copy(cam.quaternion);tablet.rotateX(-.063-(1-amount)*.18);tablet.rotateZ(.008*sin(t))
   tablet.scale.setScalar(k*.092)
  }
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)

  const pin=document.getElementById('pin'),v=point.clone().project(cam)
  pin.hidden=amount>.01||abs(v.x)>.92||abs(v.y)>.78||v.z>1||dt<.7
  pin.style.left=(v.x+1)*50+'%';pin.style.top=(1-v.y)*50+'%'
 }
 return {place,woods,cam,draw,ready,canvas:R.domElement}
 })
}
