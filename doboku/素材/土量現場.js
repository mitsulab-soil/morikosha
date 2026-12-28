// E-02。実在地の計測値を含まない照査用の合成断面。
window.earthworkSite=function(host){
 const T=THREE,{sin,cos,abs,min,max,pow,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.035,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','道路の掘削範囲と二つの横断面を表示する演習模型')
 const valley=fieldValley(T,R,S,true),woods=valley.landscape()
 woods.position.set(-5,4.35,6);S.add(woods)
 const sky=new T.HemisphereLight(0xe2eeff,0xb5a890,1.56),sun=new T.DirectionalLight(0xffefda,3.3)
 sun.position.set(-19,36,12);sun.target.position.set(0,0,-9);S.add(sun.target);sun.castShadow=true
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:.4,far:85});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.008;sun.shadow.bias=-.00012
 S.add(sun,sky);S.fog=new T.FogExp2(0xa9bfce,.014)
 let seed=47150
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const group=(p,n)=>{const o=new T.Group();p.add(o);o.name=n;return o}
 const place=group(S,'E-02 道路の掘削土量'),people=group(place,'見学場所')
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
 const earth=valley.material(1,0,1,0x9f7962,.063),rubble=valley.material(0,1,1,0xb7aa8f,.14)
 const grass=valley.material(1,0,1,0x68a757,.047),surface=valley.material(1,0,1,0xcdcec6,.055)
 const dark=mt(0x1c3438),rubber=mt(0x1a2121),steel=metal
 const prism=group(place,'掘削区間'),fill=group(prism,'掘削前の地山'),faceGroup=group(place,'移動横断面')
 const guide=group(place,'寸法と測点'),border=group(guide,'道路中心線と測点間'),ink=color=>new T.MeshBasicMaterial({color,toneMapped:false})
 const amber=ink(0xffc64b),aqua=ink(0x71eddf),ivory=ink(0xfff8d9),tint=mt(0x8d5135)
 const height=z=>1+clamp(-z/20),top=z=>4+1.5*height(z)
 const track=x=>Math.exp(-((abs(x)-2.49)**2)/.082)+.75*Math.exp(-((abs(x)-1.03)**2)/.075)
 grid(prism,'施工基面',surface,122,288,(u,v)=>{
  const x=-4+8*u,z=50-145*v,d=track(x)
  return [x,0,z,x*.46,z*.39,.8+.18*rnd()-.24*d+.056*cos(z*31)*d+.04*sin(x*3+z)]
 })
 for(const side of [-1,1]){
  grid(prism,'掘削面',earth,35,290,(u,v)=>{
   const z=50-145*v,h=height(z),x=(4+u*h*1.5)*side
   return [x,u*h,z,z*.51,u*h*.86,.68+rnd()*.25+.09*sin(u*PI)+.075*cos(u*h*26+sin(z*.75))+.063*sin(z*11+u*.7)]
  })
  grid(prism,'現地盤の外側',grass,96,290,(u,v)=>{
   const z=50-145*v,x=side*(top(z)+u*69),d=max(0,abs(x)-8)
   return [x,height(z)+sm(d/8)*(.74*sin(z*.52)+3.72+1.32*cos(x*.78)+.48*rnd()),z,x*.35,z*.42,.68+.14*rnd()+.12*sin(x/2-z/3)]
  })
 }
 // 顔を出す断面とその奥だけを一緒に動かし、前後の面を混ぜない。
 const cover=grid(fill,'掘削前の地盤面',surface,38,150,(u,v)=>[u,0,-v,u*6,v*8,.72+.17*rnd()+.04*sin(u*43)])
 const wall=grid(faceGroup,'土層の模式断面',earth,94,36,(u,v)=>{
  const f=sin(35*v+u*5)+.75*cos(u*13+v*24)
  return [u,v,0,u*5,v*1.36,.92+.15*rnd()+.11*f-(v>.8?.25:0)]
 })
 const rods=[]
 for(let i=0;i<4;i++)rods.push(box(faceGroup,['施工基面の幅','右の辺','現地盤線','左の辺'][i],i===2?aqua:amber,0,0,.032,1,.06,.045))
 function section(k,L){
  const h=1+k,w=4+1.5*h
  faceGroup.position.z=-k*L
  const pos=wall.geometry.attributes.position
  for(let n=0;n<pos.count;n++){
   const y=h*Math.floor(n/95)/36
   pos.setXYZ(n,(n%95/47-1)*(4+1.5*y),y,0)
  }
  pos.needsUpdate=true;wall.geometry.computeBoundingSphere()
  const points=[[-4,0],[4,0],[w,h],[-w,h]]
  for(let i=0;i<4;i++){
   const [x,y]=points[i],[u,v]=points[(i+1)%4],rod=rods[i]
   rod.scale.x=Math.hypot(u-x,v-y)+.038;rod.rotation.z=Math.atan2(v-y,u-x)
   rod.position.set((x+u)*.5,(y+v)*.5,.045)
  }
  const c=cover.geometry.attributes.position,uv=cover.geometry.attributes.uv
  for(let n=0;n<c.count;n++){
   const z=-20*k-(96-20*k)*Math.floor(n/39)/150,x=(n%39/19-1)*top(z)
   c.setXYZ(n,x,height(z),z);uv.setXY(n,x*.42,z*.42)
  }
  c.needsUpdate=true;uv.needsUpdate=true;cover.geometry.computeVertexNormals();cover.geometry.computeBoundingSphere()
 }
 // 法肩の草、小礫。描画はそれぞれまとめて行う。
 const blades=[],colors=[]
 for(let i=0;i<11800;i++){
  const z=rnd()*53-38,side=rnd()<.5?-1:1,x=side*(top(z)+.1+6*rnd()**1.38)
  const d=max(0,abs(x)-8),y=height(z)+sm(d/8)*(.74*sin(z*.52)+3.72+1.32*cos(x*.78))-.018
  if(abs(x)<8&&abs(z)<2.5&&side<0)continue
  const b=.08+.46*rnd()**2
  const c=new T.Color([0x6e802f,0xa99d46,0x7b823e,0x45552a][Math.floor(rnd()*4)])
  for(let j=0;j<4;j++){
   const sx=x+.25*(rnd()-.5),sz=z+.24*(rnd()-.5)
   blades.push(sx,y,sz,sx+.036,y,sz+.022,sx+(rnd()-.5)*.21,y+b*rnd()+.05,sz+.17*(rnd()-.5))
   for(const f of [.42,.8,1.64])colors.push(c.r*f,c.g*f,c.b*f)
  }
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(blades,3));geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals()
 mesh(prism,'法肩の下草',geom,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})).castShadow=false
 const pebbles=new T.InstancedMesh(new T.DodecahedronGeometry(1),rubble,2350),dummy=new T.Object3D()
 pebbles.name='礫';pebbles.receiveShadow=true;prism.add(pebbles)
 for(let j=0;j<pebbles.count;j++){
  const r=.013+.108*rnd()**4,z=17-58*rnd(),x=4-.97*rnd()**2
  dummy.position.set((j%2?1:-1)*x,.007,z);dummy.scale.set(r,.48*r,r*.8);dummy.rotation.set(.26*rnd(),rnd()*6,.61*rnd());dummy.updateMatrix();pebbles.setMatrixAt(j,dummy.matrix)
 }
 // 目盛りは演習用。A・Bの文字を現場と同じ座標に保持する。
 function sign(lbl,col){
  const station=group(guide,'測点 '+lbl)
  const c=document.createElement('canvas');c.width=256;c.height=256
  const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,256,256);g.strokeStyle='#fff5d3';g.lineWidth=10;g.strokeRect(10,10,236,236)
  g.fillStyle='#fff6dc';g.textAlign='center';g.font='bold 205px sans-serif';g.fillText(lbl,128,198)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  box(station,'測点標柱',metal,0,.492,0,.086,.984,.086)
  for(let k=0;k<4;k++)box(station,'反射帯',ivory,0,.15+k*.28,0,.09,.12,.09)
  box(station,'断面記号 '+lbl,new T.MeshBasicMaterial({map,toneMapped:false}),0,1.52,0,1.14,1.14,.048)
  return station
 }
 const left=sign('A','#984222'),right=sign('B','#065253')
 left.position.set(5.86,1,0)
 const axial=box(border,'中心線上の距離',amber,0,.049,-10,.085,.048,20)
 const ends=[0,1].map(i=>box(border,'断面位置 '+(i?'B':'A'),aqua,0,.042,-i*20,7.98,.037,.089))
 // 法肩の外側だけに植生を配置。比較の切り口の前には置かない。
 const forest=group(prism,'沿道の植生')
 const trunk=woods.getObjectByName('幹')
 for(const name of ['低木','広葉樹','針葉樹']){
  const can=woods.getObjectByName(name),low=name==='低木',count=low?370:118
  const stems=new T.InstancedMesh(trunk.geometry,trunk.material,count)
  const leaves=new T.InstancedMesh(can.geometry,can.material,count),d=new T.Object3D()
  stems.name='沿道の幹';leaves.name='沿道の'+name;forest.add(stems,leaves)
  leaves.castShadow=true;leaves.receiveShadow=true;stems.castShadow=true
  for(let j=0;j<count;j++){
   const sign=j%2?1:-1,z=-4.4-47*rnd(),x=sign*(low?top(z)+.85+rnd()**1.35*7:9.52+rnd()*11)
   const s=low?.31+1.32*rnd():(2.1+5.19*rnd())*min(1,.74+.047*(-z-4))
   const y=height(z)+sm(max(0,abs(x)-8)/8)*(.74*sin(z*.52)+3.72+1.32*cos(x*.78))
   d.position.set(x,y-.12,z);d.rotation.y=rnd()*PI*2;d.scale.set(s*(low?1.36:1),s,s*(low?1.36:1));d.updateMatrix()
   leaves.setMatrixAt(j,d.matrix);stems.setMatrixAt(j,d.matrix)
   leaves.setColorAt(j,new T.Color().setScalar(.45+.75*rnd()))
  }
 }
 // 土の表面に浅い履帯跡と砕石を重ねる。路面形状を説明する規格値ではない。
 const traces=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mt(0x604331),1200)
 traces.name='地表の跡';traces.receiveShadow=true;prism.add(traces)
 for(let j=0;j<1200;j++){
  const z=12-.115*Math.floor(j/2),x=(j%2?1:-1)*1.16+.16*sin(z*.33)
  dummy.position.set(x,.002,z);dummy.rotation.set(0,.08*sin(z*.25)+.028*rnd(),0)
  dummy.scale.set(.22+.23*rnd(),.002,.021+.048*rnd());dummy.updateMatrix()
  traces.setMatrixAt(j,dummy.matrix);traces.setColorAt(j,new T.Color().setScalar(.72+.87*rnd()))
 }
 const guides=sitePresenters(T,people)
 people.children.forEach((o,i)=>{o.position.set(-7.09-.91*i,1.013,.36+i*.32);o.scale.setScalar(1.86)})
 // 案内役が見比べる測量機の模型。設置・操作の標準を示すものではない。
 const device=group(place,'測量機の例')
 device.position.set(-6.16,1.026,1.52)
 for(let i=0;i<3;i++){
  const leg=group(device,'三脚');leg.rotation.y=i*2*PI/3
  box(leg,'脚',yellow,.25,.69,0,.069,1.405,.074).rotation.z=.317
  box(leg,'金具',metal,.391,.249,0,.048,.488,.054).rotation.z=.317
 }
 box(device,'架台',metal,0,1.344,0,.36,.095,.328)
 const head=group(device,'望遠鏡')
 box(head,'本体',yellow,0,1.525,0,.312,.328,.238)
 box(head,'操作面',dark,-.172,1.54,0,.055,.15,.22)
 mesh(head,'対物レンズ',new T.CylinderGeometry(.085,.085,.351,18),black,0,1.61,0).rotation.z=PI*.5
 const dims=group(place,'断面に対応する演習寸法')
 function badge(value,bg){
  const cvs=document.createElement('canvas');cvs.width=400;cvs.height=120
  const g=cvs.getContext('2d')
  g.fillStyle=bg;g.fillRect(0,0,400,120)
  g.fillStyle='#fffbe8';g.textAlign='center';g.font='bold 78px sans-serif';g.fillText(value,200,87,374)
  const map=new T.CanvasTexture(cvs);map.colorSpace=T.SRGBColorSpace
  const label=mesh(dims,value,new T.PlaneGeometry(1,.3),new T.MeshBasicMaterial({map,depthTest:false,toneMapped:false,fog:false}))
  label.renderOrder=11;label.castShadow=label.receiveShadow=false
  return label
 }
 const tags=[badge('11.0 m','#006359'),badge('14.0 m','#006359'),badge('8.0 m','#824914'),badge('1.0 m','#28454e'),badge('2.0 m','#28454e')]
 const measure=box(dims,'演習断面の高さ',ivory,0,0,0,.035,1,.055)
 function annotate(i,dt,z,H,amount){
  dims.visible=(i===2||i===3&&dt>=1.85)&&amount<.01
  if(!dims.visible)return
  const isB=i===3
  tags[0].visible=tags[3].visible=!isB
  tags[1].visible=tags[4].visible=isB
  const front=V(0,.5,z).distanceTo(cam.position)
  const width=front*(cam.aspect<1.4?.21:.165)
  measure.position.set(1.66,H/2,z+.036);measure.scale.y=H
  for(const [j,pt] of [[isB?1:0,V(0,H,z)],[2,V(0,0,z)],[isB?4:3,V(1.66,H*.5,z)]]){
   const o=tags[j]
   o.position.copy(pt).add(V(j>=3?width*.58:0,j===2?-width*.208:j<2?width*.21:0,0).applyQuaternion(cam.quaternion))
   o.quaternion.copy(cam.quaternion);o.scale.setScalar(j>=3?width*.86:width)
  }
 }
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
 const pages=earthworkClips.map(([k,url])=>{const img=new Image();img.src=url;return img})
 let current=-1,loaded=false
 const ready=Promise.all(pages.map(p=>p.decode())).then(()=>{loaded=true})
 function page(i){
  if(i===current||!loaded)return
  current=i
  const img=pages[i],data=earthworkSources[earthworkClips[i][0]]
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

 function draw(t,scale,mode,turn,aligned=false,offset){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.55)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=sm(dt/3.48),L=earthValues().length
  const moving=offset!==undefined
  const k=moving?sm(offset/5.8):i===3?sm(dt/1.85):i===5&&!aligned?sm(dt/3.45):0
  const visible=moving||aligned===1||(!aligned&&[0,1,2,3,5].includes(i))
  prism.scale.z=L/20;woods.position.set(0,1.98,-L-8)
  right.position.set(7.38,2,-L);axial.scale.z=L;axial.position.z=-L*.5;ends[1].position.z=-L
  faceGroup.visible=fill.visible=visible;border.visible=!visible
  if(visible)section(k,L)
  head.rotation.y=.14+.87*sm(dt/3.2)
  const z=-L*k,H=1+k,far=1+(L-20)*.024
  const views=[
   [[-5.35+2*a,6.1-a*2,15.8-1.6*a],[-.84,.74,-.51]],
   [[6.8-3*a,6.65-2*a,13.8-1.8*a],[0,.91,-1]],
   [[-1.5+1.5*a,4.5-2.5*a,15.4-.67*a],[0,.82,0]],
   [[.02,4.35-1.8*a,z+17.5],[0,1.22,z]],
   [[-12*far+4*a,23*far,(-L*.5+16*far)], [0,.32,-L*.5]],
   [[-3.8,7.55,z+16.6],[0,H*.6,z-.68]],
   [[7.25,11.5,14.4-2.5*a],[0,.63,-L*.28]],
   [[-12.7+1.45*a,12.2+1.35*a,15.3],[-1.1,.79,-L*.24]]]
  const [from,to]=views[i],eye=V(...from),at=V(...to)
  eye.sub(at).applyAxisAngle(V(0,1,0),max(-.36,min(.36,turn))).add(at)
  for(const pole of [left,right]){
   const sign=pole.children[pole.children.length-1]
   sign.lookAt(eye)
  }
  const point=visible?V(0,H*.52,z+.064):V(0,.11,-L*(i===4?.5:.37))
  cam.aspect=w/h;cam.fov=44+max(0,1.56-cam.aspect)*24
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
  annotate(i,dt,z,H,amount)
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)

  const pin=document.getElementById('pin'),pos=point.clone().project(cam)
  pin.hidden=amount>.01||abs(pos.x)>.93||abs(pos.y)>.79||pos.z>1||dt<.67
  pin.style.left=(pos.x+1)*50+'%';pin.style.top=(1-pos.y)*50+'%'
 }
 return {place,woods,cam,draw,ready,canvas:R.domElement}
}
