// E-03。費目を対比する架空の資材置場と講習用の模型。
window.costGuideSite=function(host){
 const T=THREE,{sin,cos,abs,min,max,pow,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.035,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','山間の資材置場で説明ボードを囲むこびと')
 const valley=fieldValley(T,R,S,true),woods=valley.landscape()
 woods.position.set(-3,-.7,-8);S.add(woods)
 const sky=new T.HemisphereLight(0xe2eeff,0xb5a890,1.56),sun=new T.DirectionalLight(0xffefda,3.3)
 sun.position.set(-13,23,11);sun.target.position.set(0,0,0);S.add(sun.target);sun.castShadow=true
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.4,far:85});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.008;sun.shadow.bias=-.00012
 S.add(sun,sky);S.fog=new T.FogExp2(0xa9bfce,.014)
 let seed=47150
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const group=(p,n)=>{const o=new T.Group();p.add(o);o.name=n;return o}
 const place=group(S,'E-03 請負工事費の構成'),people=group(place,'見学場所')
 const mt=(color,m=0,r=.8)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m,envMap:valley.env,envMapIntensity:.48})
 const metal=mt(0xbcc1c2,.55,.44),line=mt(0xe7e4db),yellow=mt(0xffb335),black=mt(0x282527)
 const boxGeo=new T.BoxGeometry(1,1,1)
 function mesh(root,name,geo,mat,x=0,y=0,z=0){
  const a=new T.Mesh(geo,mat);a.name=name;a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;root.add(a);return a
 }
 function box(root,name,m,x,y,z,w,h,l){const o=mesh(root,name,boxGeo,m,x,y,z);o.scale.set(w,h,l);return o}
 const clamp=t=>min(1,max(0,t)),sm=t=>clamp(t)**2*(3-2*clamp(t))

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
 const dark=mt(0x163832,.35,.61),steel=mt(0x656c70,.42),rubber=mt(0x252628),red=mt(0xd54219)
 const cement=valley.material(1,1,1,0xeeeeeb,.0013),wood=mt(0x986a48)
 grid(place,'砕石敷きの資材置場',valley.material(0,1,1,0xb9b9b4,.035),130,140,(u,v)=>{
  const x=42*u-21,z=19-45*v
  const mark=Math.sin(x*2.94+.021*z*z)
  return [x,0,z,x*.56,z*.56,.91+.11*mark+.22*rnd()]
 })
 function plate(parent,label,x,y,z,w,h,paint){
  const pic=document.createElement('canvas')
  pic.width=1152;pic.height=Math.round(pic.width*h/w)
  const g=pic.getContext('2d'),map=new T.CanvasTexture(pic)
  map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
  const sign=mesh(parent,label,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}),x,y,z)
  sign.castShadow=false
  const draw=(fn)=>{g.save();fn(g,pic.width,pic.height);g.restore();map.needsUpdate=true}
  draw(paint);return draw
 }
 function text(bg,fg,name){return (g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='bold '+Math.floor(.66*h)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(name,w*.5,h*.52,w*.91)}}
 const edge=group(place,'林縁と外周柵')
 const verts=[],shades=[]
 for(const [x,z,yaw,count] of [[-10,-8.19,0,11],[-10,7.81,PI/2,8],[12,-8.19,-PI/2,8]]){
  const run=group(edge,'柵の延長');run.position.set(x,0,z);run.rotation.y=yaw
  box(run,'基礎縁石',cement,count,.11,0,2*count,.22,.18)
  const wires=new T.InstancedMesh(boxGeo,steel,count*29),d=new T.Object3D()
  wires.name='外周の金網';let nn=0
  function wire(X,Y,W,H){
   d.position.set(X,Y,0);d.scale.set(W,H,.008);d.updateMatrix()
   wires.setMatrixAt(nn++,d.matrix)
  }
  for(let j=0;j<=count;j++){
   box(run,'柵柱',metal,2*j,.91,0,.05,1.63,.05)
   if(j===count)break
   for(const v of [.29,1.61])box(run,'枠材',steel,2*j+1,v,0,2,.037,.04)
   for(let k=1;k<=19;k++)wire(2*j+k*.1,.95,.009,1.32)
   for(let k=1;k<=10;k++)wire(2*j+1,.29+.12*k,2,.009)
  }
  run.add(wires)
  for(let j=0;j<150*count;j++){
   const u=rnd()*count*2,v=-.13-rnd()**1.1*4.5
   const ox=x+cos(yaw)*u+sin(yaw)*v,oz=z-sin(yaw)*u+cos(yaw)*v
   const h=.24+rnd()*(.33+.18*abs(v))
   const col=new T.Color(rnd()<.24?0x999841:0x546b2d).multiplyScalar(.57+rnd()*.7)
   for(let k=0;k<9;k++){
    const a=ox+.28*(rnd()-.5),b=oz+.28*(rnd()-.5)
    verts.push(a,0,b,a+.05,0,b+.023,a+.27*(rnd()-.5),h*(.34+rnd()),b+.26*(rnd()-.5))
    for(const lum of [.42,.43,1.55])shades.push(col.r*lum,col.g*lum,col.b*lum)
   }
  }
 }
 const lawn=new T.BufferGeometry()
 lawn.setAttribute('position',new T.Float32BufferAttribute(verts,3));lawn.setAttribute('color',new T.Float32BufferAttribute(shades,3));lawn.computeVertexNormals()
 mesh(edge,'外周の茂み',lawn,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})).castShadow=false
 for(const x of [-7.65,8]){
  mesh(edge,'照明柱',new T.CylinderGeometry(.042,.088,5.45,12),metal,x,2.72,-7.41)
  box(edge,'灯具',steel,x,5.48,-7.24,.39,.112,.54).rotation.x=-.24
  box(edge,'カバー',line,x,5.42,-7.16,.35,.051,.36).rotation.x=-.24
 }
 const office=group(place,'現場事務所');office.position.set(2,0,-5.5)
 const wall=mt(0xdedfd9,.13),glass=mt(0x46606e,.6,.15)
 box(office,'外壁',wall,0,1.46,0,6.12,2.56,2.72)
 for(const s of [-1,1]){
  box(office,'基礎',cement,2.6*s,.09,0,.35,.18,2.68)
  box(office,'隅柱',dark,3.05*s,1.46,1.368,.095,2.65,.093)
  box(office,'梁',dark,0,1.46+1.25*s,1.38,6.18,.14,.098)
 }
 for(let k=0;k<58;k++)box(office,'外壁の縦リブ',line,-2.94+k*.103,1.46,1.37,.019,2.41,.018)
 box(office,'屋根',steel,0,2.84,0,6.46,.16,3.13)
 for(let i=0;i<44;i++)box(office,'折板',metal,i*.145-3.14,2.935,0,.056,.047,3.12)
 for(const x of [-1.88,.16,2.09]){
  const door=x>1,w=door?.84:1.65,h=door?2:1.12,y=door?1.29:1.62
  box(office,'枠',steel,x,y,1.405,w+.09,h+.1,.078)
  box(office,door?'出入口':'引違い窓',door?metal:glass,x,y,1.448,w,h,.023)
  if(door){
   box(office,'小窓',glass,x,y+.43,1.466,.61,.68,.02)
   box(office,'取手',black,x-.32,y,1.5,.028,.34,.054)
   box(office,'沓脱ぎ',cement,x,.076,1.69,1.14,.152,.52)
  }else{
   box(office,'縦框',metal,x,y,1.47,.038,h,.045)
   for(let k=0;k<7;k++)box(office,'日除け',steel,x,y+.5-k*.055,1.464,w,.033,.015)
   box(office,'水切り',metal,x,y-h/2,1.46,w+.13,.04,.15)
  }
 }
 plate(office,'事務所表示',2.09,2.46,1.444,1.24,.238,text('#163c36','#fff','現場事務所'))
 const pipes=group(place,'材料の例　コンクリート管')
 for(const z of [-.26,-1.65]){
  box(pipes,'枕木',wood,-2.8,.065,z,3.66,.13,.14)
  for(let k=0;k<4;k++)for(const side of [-1,1]){
   box(pipes,'転がり止め',wood,-4.12+k*.88+side*.294,.196,z,.101,.104,.14).rotation.z=side*.57
  }
 }
 for(let k=0;k<4;k++){
  const pipe=group(pipes,'中空管');pipe.position.set(-4.12+k*.88,.53,-.97)
  const profile=[[.4,-1.21],[.4,.98],[.383,1],[.383,1.2],[.373,1.21],[.319,1.21],[.312,1.2],[.312,-1.21],[.4,-1.21]].map(([x,y])=>new T.Vector2(x,y))
  const geo=new T.LatheGeometry(profile,72),uv=geo.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setY(j,(geo.attributes.position.getY(j)+1.21)/2.42)
  mesh(pipe,'コンクリート管',geo,cement).rotation.x=PI/2
  const stripe=mesh(pipe,'識別帯',new T.CylinderGeometry(.3835,.3835,.027,64,1,true),dark,0,0,1.066)
  stripe.rotation.x=PI/2
 }
 const fence=group(place,'安全施設の例')
 for(let i=0;i<6;i++){
  const x=-9.2+i*1.64,z=2.25
  box(fence,'脚',rubber,x,.056,z,.28,.112,.58)
  box(fence,'支柱',red,x,.52,z,.068,1.04,.068)
  if(i<5)for(const y of [.39,.88]){
   box(fence,'横桟',red,x+.82,y,z,1.62,.14,.05)
   for(let k=0;k<4;k++)box(fence,'反射帯',line,x+.2+k*.4,y,z,.198,.138,.054)
  }
 }
 plate(fence,'材料置場表示',-3.46,.64,2.29,1.22,.37,text('#fff9e2','#b1321b','資 材 置 場'))
 const board=group(place,'説明ボード');board.position.set(2.28,0,-.54)
 for(const s of [-1,1]){
  box(board,'脚',steel,s*.93,.04,0,.12,.08,.65)
  box(board,'縦枠',metal,s*.93,1.06,0,.042,2.05,.044)
 }
 box(board,'掲示板',dark,0,1.394,0,2.12,1.315,.08)
 box(board,'受け皿',metal,0,.72,.061,2.12,.032,.13)
 const boardDraw=plate(board,'費目の解説',0,1.394,.043,2.046,1.24,()=>{})
 let lastBoard=-1
 function updateBoard(i,dt){
  const active=dt<.88?0:dt<1.7?1:dt<2.48?2:3
  const id=i*4+active
  if(id===lastBoard)return
  lastBoard=id
  boardDraw((g,w,h)=>{
   const rows=[
    ['設計書を読む','純工事費','＋ 現場管理費','工事原価'],
    ['材料の設計単価','買入価格','買入れに要する費用','購入場所から現場までの運賃'],
    ['直接工事費','材料費','労務費','直接経費'],
    ['安全施設等','共通仮設費','安全費','安全施設等に要する費用'],
    ['安全講習','現場労働者の研修訓練','現場管理費','安全訓練等に要する費用'],
    ['企業の継続運営','一般管理費の各費目','＋ 付加利益','一般管理費等'],
    ['請負工事費','工事価格','＋ 消費税等相当額','請負工事費'],
    ['適用の確認','国土交通省直轄','令和8年4月1日から適用','第5　特例を確認']
   ][i]
   g.fillStyle='#fcf9e9';g.fillRect(0,0,w,h)
   g.fillStyle='#154739';g.fillRect(0,0,w,161)
   g.fillStyle='#fffadc';g.font='bold 94px sans-serif';g.textBaseline='middle';g.textAlign='center';g.fillText(rows[0],576,86,1036)
   g.font='bold 71px sans-serif'
   for(let j=1;j<4;j++){
    const y=109+j*159
    g.fillStyle=j===active?'#ffdd8d':'#e1eae1';g.fillRect(43,y-63,1066,126)
    g.fillStyle='#123931';g.fillText(rows[j],576,y+4,992)
   }
  })
 }
 const guides=sitePresenters(T,people)
 const classTeam=group(place,'研修を受ける人'),learn=sitePresenters(T,classTeam)
 classTeam.children.forEach((o,i)=>{o.position.set(1.45+i*1.6,0,1.13+i*.12);o.scale.setScalar(1.04);o.name='講習参加者'+(i+1)})
 const views=[
 [[-1.7,4.25,8.61],[.28,.91,-.46],[2.23,1.67,-.49]],
 [[-1.32,1.22,1.99],[-2.84,.58,-.05],[-2.36,.78,.13]],
 [[-1.03,2.15,4.23],[-2.09,.65,-.03],[-3.24,.86,.01]],
 [[-1.36,1.47,6.01],[-2.54,.7,2.25],[-2.65,.87,2.28]],
 [[2.81,1.74,4.55],[2.23,1.04,.13],[2.28,1.66,-.49]],
 [[1.86,1.46,2.97],[2.13,1.17,-.48],[2.28,.994,-.49]],
 [[2.69,1.51,2.95],[2.28,1.29,-.48],[2.28,1.67,-.49]],
 [[.79,2.31,4.64],[2.03,1.16,-.38],[2.28,.994,-.49]]
 ]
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
 const pages=costGuideClips.map(([k,url])=>{const img=new Image();img.src=url;return img})
 let current=-1,loaded=false
 const ready=Promise.all(pages.map(p=>p.decode())).then(()=>{loaded=true})
 function page(i){
  if(i===current||!loaded)return
  current=i
  const img=pages[i],data=costGuideSources[costGuideClips[i][0]]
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

 function draw(t,scale,mode,turn){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.55)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=sm(dt/3.48)
  updateBoard(i,dt)
  const [eye,at,point]=views[i].map(x=>V(...x))
  const dir=eye.clone().sub(at).multiplyScalar(1+(1-a)*(i===1?.07:.19))
  eye.copy(at).add(dir.applyAxisAngle(V(0,1,0),turn*.62+.044*(1-a)))
  cam.aspect=w/h;cam.fov=44+max(0,1.56-cam.aspect)*24
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  const poses=[
   [[.26,0,.23],[3.91,0,.3]],
   [[-.88,0,.28],[-.12,0,.14]],
   [[-1.16,0,.34],[-.38,0,.14]],
   [[-1.83,0,2.96],[-1.11,0,2.94]],
   [[.59,0,-.45],[3.93,0,-.39]],
   [[.89,0,.05],[3.65,0,.05]],
   [[.92,0,-.11],[3.6,0,-.08]],
   [[.83,0,-.24],[3.66,0,.1]]
  ]
  const attention=i===4&&dt<1.12?V(2.27,1.05,1.59):i>=4?V(2.27,1.1,-.49):point
  guides.forEach((fn,k)=>{
   const o=people.children[k];o.position.set(...poses[i][k])
   o.scale.setScalar(1.43);fn(dt,0,0,attention,k===i%2?'説明':'同席')
  })
  classTeam.visible=i===4||i===0
  learn.forEach(fn=>fn(5.1+t,0,0,point,'聴講'))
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

  const pin=document.getElementById('pin'),pos=point.clone().project(cam)
  pin.hidden=(i===0||i>=4)||amount>.01||abs(pos.x)>.93||abs(pos.y)>.79||pos.z>1||dt<.67
  pin.style.left=(pos.x+1)*50+'%';pin.style.top=(1-pos.y)*50+'%'
 }
 // 画面内の物体を奥行き順に選択。地面・背景は選択対象外。
 const ray=new T.Raycaster()
 function pick(x,y){
  if(tablet.visible)return 'page'
  const items=[pipes,fence,board,people,...(classTeam.visible?[classTeam]:[])]
  ray.setFromCamera(new T.Vector2(x,y),cam)
  const hit=ray.intersectObjects(items,true).find(h=>!h.object.material.transparent)
  if(!hit)return ''
  let g=hit.object
  while(g&&g.parent!==place)g=g.parent
  return g===pipes?'material':g===fence?'facility':g===board&&classTeam.visible?'training':g===people||g===classTeam||g===board?'ask':''
 }
 return {place,woods,cam,pick,draw,ready,canvas:R.domElement}
}
