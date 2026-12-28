// F-04。実在地の計測値を含まない照査用の合成断面。
window.stageSite=function(host){
 const T=THREE,{sin,cos,abs,min,max,pow,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.035,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','演習図 F-04 橋脚フーチング工の段階確認と工事写真')
 const valley=fieldValley(T,R,S,true),woods=valley.landscape()
 woods.position.set(-5,4.35,6);S.add(woods)
 const sky=new T.HemisphereLight(0xe2eeff,0xb5a890,1.56),sun=new T.DirectionalLight(0xffefda,3.3)
 sun.position.set(-9,13,7);sun.castShadow=true
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.4,far:42});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.008;sun.shadow.bias=-.00012
 S.add(sun,sky);S.fog=new T.FogExp2(0xa9bfce,.014)
 let seed=47150
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const group=(p,n)=>{const o=new T.Group();p.add(o);o.name=n;return o}
 const place=group(S,'F-04 段階確認と工事写真'),people=group(place,'見学場所'),bank=group(place,'地山');bank.position.set(0,1.48,-8.8);woods.position.z-=8.8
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
 const field=x=>1.7+.23*sin(.7*x)+.31*cos(.4*x)+.07*sin(2.9*x)
 const crest=x=>4.15+.66*sin(x*.5)+.12*sin(x*1.7)+.05*sin(x*8)
 // 複数の粒径に割れ目を重ね、岩肌の輪郭・色と日陰を同じ位置に作る。
 const hash=Float32Array.from({length:65536},rnd)
 const h=(x,y)=>hash[(x&255)+((y&255)<<8)]
 function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j)
  return (1-v)*(h(i,j)*(1-u)+h(i+1,j)*u)+v*(h(i,j+1)*(1-u)+h(i+1,j+1)*u)-.5
 }
 function joint(x,y){
  let a=10,b=10,c=0
  for(let i=Math.floor(x)-1;i<=Math.floor(x)+1;i++)for(let j=Math.floor(y)-1;j<=Math.floor(y)+1;j++){
   let d=(x-i-.13-.74*h(i,j))**2+(y-j-.13-.74*h(j,-i))**2
   if(d<a){b=a;a=d;c=h(j+2,i-7)}else if(d<b)b=d
  }
  return [sm((b-a)*7),c]
 }
 const rear=(x,y)=>-y*.72+.08*sin(x*1.8)+.13*sin(x*.83+y)+.28*noise(x*.67,y*.73)+.067*noise(x*4,y*5)
 function stone(x,y){
  const q=x+.28*noise(x*3,y*4)+.31*noise(x*.61,y),r=y-.22*x+.21*noise(x*2,y*3)+.21*noise(x*.42,y*1.63)
  const [a,b]=joint(q*1.36+r*.49,r*3.4),[c,d]=joint(q*5.5-r*1.6,r*7)
  return [rear(x,y)+.18*b+.067*a+.041*c+.084*d+.04*noise(9*q,7*r),.39+.44*b+.29*d+.34*noise(x,y*2)+.3*noise(q*2.4,r*9)-.16*(1-a)-.15*(1-c)]
 }
 const rock=valley.material(0,1,1,0xc6cfd5,.019),soil=valley.material(1,0,1,0xc5bca7,.021)
 const grass=valley.material(1,0,1,0x879553,.083),dirt=valley.material(1,0,1,0xd5d4c9,.026)
 const X=u=>{const a=u*2-1;return 10*a+Math.sign(a)*28*max(0,abs(a)-.76)**1.35*4}
 grid(bank,'岩盤面',rock,340,70,(u,v)=>{
  const x=X(u),y=field(x)*(1-v)-.05*v,[z,c]=stone(x,y)
  return [x,y,z,x*.84,y*.84,max(.08,c*(.41+.59*sm(y*3)))]
 })
 grid(bank,'表土',soil,340,52,(u,v)=>{
  const x=X(u),y=field(x)*v+crest(x)*(1-v)
  const cut=.15*noise(x*2,y*1.3)+.065*noise(x*12,y*4)+.04*noise(x*21,y*2)
  const z=v===1?stone(x,y)[0]:rear(x,y)+cut+.16+.032*noise(x*14,y*2)+.059*noise(x*4.3,y*4.7)
  return [x,y,z,x*.43,y*.51,(.72+.46*noise(x*.7,y*3)+.26*noise(2*x,y*9)+.17*rnd()+cut)*(.38+.62*sm((y-field(x))*4))*(.27+.73*sm((crest(x)-y)*2.5))]
 })
 grid(bank,'尾根の草地',grass,210,40,(u,v)=>{
  const x=X(u),y=crest(x),z=rear(x,y)+.49-v*11
  return [x,y-.08+.11*noise(x*4,z*3)+v*(4.34-y)+.23*sin(v*PI),z,x*.65,z*.65,.69+.41*rnd()]
 })
 // 礫と草を結合して描画回数を抑える。地表と同じ高さ関数に沿わせる。
 function scatter(label,count,mat,make,fn){
  const inst=new T.InstancedMesh(make,mat,count),o=new T.Object3D()
  inst.name=label;inst.castShadow=inst.receiveShadow=true;bank.add(inst)
  for(let i=0;i<count;i++){
   const [x,y,z,w,l,d,tilt,tone]=fn(i)
   o.position.set(x,y,z);o.rotation.set(tilt,rnd()*6.28,rnd()*.37);o.scale.set(w,l,d);o.updateMatrix()
   inst.setMatrixAt(i,o.matrix);inst.setColorAt(i,new T.Color().setScalar(tone))
  }
 }
 scatter('岩片',940,rock,new T.DodecahedronGeometry(1),i=>{
  const x=18*rnd()-9,z=.07+pow(rnd(),2)*1.49,w=(.03+.4*pow(rnd(),3))/(.8+z*1.6)
  return [x,w*.12,z,w,w*(.27+rnd()*.56),w*.66,rnd()*.84,.38+rnd()*.54]
 })
 scatter('砂礫',1540,soil,new T.OctahedronGeometry(1),()=>{
  const w=.012+.049*pow(rnd(),3)
  return [17*rnd()-8.5,.003,1.12+6*rnd(),w,w*.39,w*.78,rnd()*.39,.54+rnd()*.69]
 })
 scatter('草むら',1900,mt(0x88a645),new T.ConeGeometry(1,1,3),()=>{
  const x=21*rnd()-10.5,y=crest(x),z=rear(x,y)+.44-rnd()*.68,l=.08+.19*rnd()+.17*noise(x*2,z)
  return [x,y+l*.38-.08,z,.018,l,.023,rnd()*1.7-.77,.23+rnd()*.77]
 })
 // 林縁に生える低木と垂れた枝を植生のメッシュから展開
 const bush=woods.getObjectByName('低木')
 scatter('林縁の低木',104,bush.material,bush.geometry,()=>{
  const x=31*rnd()-15.5,y=crest(x),l=.36+.89*rnd()
  return [x,y-.38,rear(x,y)-.16-rnd()*2.55,l*2.9,l,l*2.4,rnd()*.5,.3+rnd()*.62]
 })
 scatter('林縁の下草',190,bush.material,bush.geometry,()=>{
  const x=25*rnd()-12.5,y=crest(x),l=.18+.46*rnd()
  return [x,y-.15,rear(x,y)+.19,l*2.4,l,l*2.1,rnd()*.66,.41+rnd()*.55]
 })
 scatter('風化した岩片',950,soil,new T.DodecahedronGeometry(1),()=>{
  const x=20*rnd()-10,y=crest(x)*.24+.76*field(x)+rnd()*(crest(x)-field(x))*.7,r=.018+pow(rnd(),3)*.11
  return [x,y,rear(x,y)+.14,r,r*.65,r*.74,rnd()*.44,.39+.56*rnd()]
 })
 const pole=(p,n,m,a,b,r,rt=r)=>{
  const d=b.clone().sub(a),o=mesh(p,n,new T.CylinderGeometry(rt,r,d.length(),16),m)
  o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o
 }
 // 現場の模型。寸法、機械の軌道、仮設の配置には設計上の意味を持たせない。
 // 斜めの視点でも切り取った地形の端が見えないよう、左右と遠景に林を展開。
 grid(place,'林縁の斜面',grass,230,133,(u,v)=>{
  const x=(u-.5)*140,z=29-v*98
  const edge=sm((abs(x)-10)/10)
  return [x,-.19+edge*(4.73+1.21*sin(.43*z)+1.73*noise(x*.13,z*.17))+.22*max(0,-z-10),z,x*.32,z*.32,.52+.42*rnd()]
 })
 const sideTree=woods.getObjectByName('針葉樹')
 scatter('両端の林',304,sideTree.material,sideTree.geometry,()=>{
  const x=(rnd()-.5>0?-1:1)*(12+9*rnd()),z=rnd()*34-16,l=3.33+4.18*rnd()
  return [x,0,z,l,l*1.34,l,.022,.53+.41*rnd()]
 })
 const dark=mt(0x363835,.4,.61),rust=mt(0x775137,.38,.77),shine=mt(0xdeecf0,.86,.18),orange=mt(0xf3a21d,.25,.42)
 const steel=mt(0x5c5550,.63,.43),glass=mt(0x253f48,.43,.13),rubber=mt(0x171918,.04,.94)
 function shape(p,n,m,xy,d,z=0,bevel=.019){
  const s=new T.Shape(xy.map(([x,y])=>new T.Vector2(x,y)))
  s.closePath()
  return mesh(p,n,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:!!bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2}),m,0,0,z-d/2)
 }
 const axle=(p,m,x,y,z,r,w)=>pole(p,'軸',m,V(x,y,z-w/2),V(x,y,z+w/2),r)
 // 作業床と掘削面は四辺の節点を共有。完成時には周囲を地山の高さまで戻す。
 const fill=group(place,'埋戻し'),cage=group(place,'鉄筋組立て'),block=group(place,'フーチング')
 const markers=group(place,'三方向の寸法'),cover=group(place,'かぶりの位置'),foundation=group(place,'均しコンクリート')
 const concrete=valley.material(1,1,2,0xebecea,.009),base=valley.material(0,1,3,0xece4d8,.012)
 const top=1.48
 const grade=group(place,'床掘面')
 function level(p,label,mat,y,w,d){
  grid(p,label,mat,144,88,(u,v)=>{
   const x=(u-.5)*w,z=(v-.5)*d
   return [x,y+.013*noise(2*x,z*3),z,x*.42,z*.46,.83+.32*noise(x*.78,z*.89)+.11*rnd()]
  })
 }
 level(grade,'床掘底面',dirt,0,9,6.8)
 level(fill,'埋戻し上面',dirt,top,13.4,11.2)
 for(let j=0;j<4;j++){
  const s=group(place,'場内外周');s.rotation.y=j*PI*.5
  const a=j%2?3.4:4.5,b=j%2?4.5:3.4
  grid(s,'掘削面',soil,124,38,(u,v)=>{
   const x=(u-.5)*2*(a+2.2*v),z=b+2.2*v
   return [x,v*top+.164*noise(2*x,7*v)*sin(PI*v)-.016*(1-v),z,x*.54,z*.54,(.54+.42*v+.18*rnd()+.35*noise(x*.73,v*4))]
  })
  grid(s,'舗装前の地面',dirt,183,63,(u,v)=>{
   const x=(u-.5)*2*(a+2.2+19*v),z=b+2.2+19*v
   return [x,top+.025*noise(x*3,z*2),z,x*.44,z*.43,.72+.25*rnd()+.21*noise(x*.7,z*1.35)]
  })
  const z=b+2.57
  for(let k=-3;k<=3;k++){
   const x=k*(a+2.5)/3
   pole(s,'防護柵支柱',metal,V(x,top-.1,z),V(x,top+1.06,z),.035)
   box(s,'柵脚',dark,x,top+.07,z,.31,.14,.3)
   pole(s,'保護キャップ',yellow,V(x,top+1.052,z),V(x,top+1.097,z),.041)
  }
  for(const y of [.49,.97])pole(s,'横桟',metal,V(-a-2.58,top+y,z),V(a+2.58,top+y,z),.032)
  for(let k=-2;k<=2;k++)for(let l=0;l<=6;l++){
   const x=k*2.16+.073*l
   pole(s,'注意色',l%2?black:yellow,V(x,top+.97,z),V(x+.073,top+.97,z),.035)
  }
 }
 const cone=mt(0xef4311,.07,.46)
 for(let j=-4;j<=4;j++){
  const x=j*1.86,z=-6.68
  box(place,'コーンベース',rubber,x,top+.038,z,.42,.071,.42)
  for(const [y,Y,m] of [[.07,.27,cone],[.27,.35,line],[.35,.47,cone],[.47,.55,line],[.55,.68,cone]])pole(place,'コーン',m,V(x,top+y,z),V(x,top+Y,z),.17-.21*y,.17-.21*Y)
 }
 box(foundation,'均し面',base,0,.057,0,6.73,.124,4.73)
 const bar=mt(0x705347,.44,.72)
 // 外側の線材の表面が z=1.845。最短距離の模式線はその位置で止める。
 for(let side of [-1,1]){
  for(let j=-14;j<=14;j++){
   const x=j*.2
   for(const y of [.965+.679*side])pole(cage,'横筋',bar,V(x,y,-1.82),V(x,y,1.82),.024)
   pole(cage,'側面の鉄筋',bar,V(x,.286,side*1.82),V(x,1.644,side*1.82),.025)
  }
  for(let j=-9;j<=9;j++){
   const z=j*.2
   pole(cage,'長手方向',bar,V(-2.831,.965+side*.729,z),V(2.831,.965+side*.729,z),.026)
   pole(cage,'端面の鉄筋',bar,V(side*2.83,.24,z),V(side*2.83,1.69,z),.025)
  }
  for(let j=0;j<7;j++)pole(cage,'側面の横筋',bar,V(-2.84,.354+j*.208,side*1.77),V(2.84,.354+j*.208,side*1.77),.023)
 }
 // 支持部は個数・配置・断面を読み取るための図面ではない。
 const pads=new T.InstancedMesh(boxGeo,base,12*8+2*3*(8+5))
 pads.name='スペーサの模式配置';pads.castShadow=pads.receiveShadow=true;cage.add(pads)
 let q=0
 const pad=(x,y,z,a,b,c)=>pads.setMatrixAt(q++,new T.Matrix4().makeScale(a,b,c).setPosition(x,y,z))
 for(let j=-5;j<=6;j++)for(let k=-3;k<=4;k++)pad((j-.5)*.49,.1645,[-1.8,-1.2,-.8,-.2,.2,.8,1.2,1.8][k+3],.135,.091,.146)
 for(const side of [-1,1])for(const y of [.39,.994,1.51]){
  for(let x of [-2.6,-1.8,-1,-.4,.4,1,1.8,2.6])pad(x,y,side*1.9225,.105,.09,.155)
  for(let z of [-1.6,-.8,0,.8,1.6])pad(side*2.9275,y,z,.145,.09,.105)
 }
 const rib=new T.InstancedMesh(new T.TorusGeometry(.025,.0033,4,10,5.6),bar,19*94+29*22)
 const ob=new T.Object3D();let m=0
 rib.name='異形棒鋼の節（模式）';cage.add(rib)
 for(let j=-9;j<=9;j++)for(let k=0;k<94;k++){
  ob.position.set(-2.79+.06*k,1.694,.2*j);ob.rotation.set(0,1.52,.13);ob.updateMatrix();rib.setMatrixAt(m++,ob.matrix)
 }
 for(let j=-14;j<=14;j++)for(let k=0;k<22;k++){
  ob.position.set(.2*j,.322+.06*k,1.82);ob.rotation.set(1.47,.1,0);ob.updateMatrix();rib.setMatrixAt(m++,ob.matrix)
 }
 const anchor=group(place,'アンカーボルトの位置（保護の表現を含む）')
 for(const s of [-1,1])for(const x of [-1.1,-.7,-.3,.3,.7,1.1]){
  const z=.69*s
  pole(anchor,'ボルト',steel,V(x,.29,z),V(x,2.14,z),.039)
  pole(anchor,'保護部',yellow,V(x,1.855,z),V(x,2.18,z),.063)
  pole(anchor,'保護部の縁',orange,V(x,1.875,z),V(x,1.93,z),.072)
 }
 for(let s of [-1,1])for(let y of [.41,1.385])box(cage,'アンカーフレーム模式材',steel,0,y,.69*s,2.52,.102,.22)
 box(block,'コンクリート',concrete,0,.989,0,6,1.74,4)
 const jointMat=mt(0x726c62,.03,.97),edge=mt(0xc5beb1,.02,.9)
 for(let j=0;j<4;j++){
  const p=group(block,'せき板の跡');p.rotation.y=PI*j/2
  const a=j%2?2:3,b=j%2?3:2
  box(p,'継目',jointMat,0,.991,b,2*a,.006,.004)
  for(let i=-a;i<a;i++){
   if(i>-a)box(p,'継目',jointMat,i,.991,b,.006,1.739,.004)
   for(let dx of [.23,.77])for(let y of [.55,1.42]){
    axle(p,jointMat,i+dx,y,b,.026,.005)
    axle(p,edge,i+dx,y,b+.001,.021,.006)
   }
  }
 }
 const hi=new T.MeshBasicMaterial({color:0xffcf38})
 function measure(par,a,b,r=.018){
  const d=b.clone().sub(a),l=d.length();d.normalize()
  pole(par,'寸法線',hi,a,b,r)
  for(const [t,s] of [[a,1],[b,-1]])pole(par,'寸法線端',hi,t,t.clone().addScaledVector(d,min(.135,l*.26)*s),.001,3.27*r)
 }
 measure(markers,V(-3,2,2.11),V(3,2,2.11));measure(markers,V(3.13,2,2),V(3.13,2,-2));measure(markers,V(3.1,.119,2.1),V(3.1,1.859,2.1))
 const blue=new T.MeshBasicMaterial({transparent:true,opacity:.27,color:0x01d7ff,side:T.DoubleSide,depthWrite:false})
 mesh(cover,'表面の想定位置',new T.PlaneGeometry(1.55,1.1),blue,1.2,1.309,2)
 measure(cover,V(1.2,1.31,1.845),V(1.2,1.31,2),.006)
 const guides=sitePresenters(T,people)
 people.children.forEach((o,i)=>{o.position.set(-4.16+i*1.08,top+.014,6.61);o.scale.setScalar(1.47)})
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
 const pages=stageClips.map(([k,url])=>{const img=new Image();img.src=url;return img})
 let current=-1,loaded=false
 const ready=Promise.all(pages.map(p=>p.decode())).then(()=>{loaded=true})
 function page(i){
  if(i===current||!loaded)return
  current=i
  const img=pages[i],data=stageSources[stageClips[i][0]]
  const scale=min(1450/img.width,484/img.height),w=img.width*scale,h=img.height*scale
  const x=(1536-w)/2,y=337-h/2
  ctx.fillStyle='#fffef9';ctx.fillRect(0,0,1536,689)
  ctx.fillStyle='#133d39';ctx.fillRect(0,0,1536,82)
  ctx.font='bold 37px sans-serif';ctx.fillStyle='#fffaf1';ctx.fillText(data.heading,35,55,1060)
  ctx.textAlign='right';ctx.fillStyle='#ffdf8d';ctx.fillText(data.printed+' ・ PDF '+data.page+'頁',1500,55,390);ctx.textAlign='left'
  ctx.drawImage(img,x,y,w,h);ctx.strokeStyle='#bf3125';ctx.lineWidth=5
  const focus=[0,0,1,1]
  ctx.strokeRect(x+w*focus[0]-6,y+h*focus[1]-4,w*focus[2]+12,h*focus[3]+8)
  ctx.fillStyle='#173933';ctx.font='bold 30px sans-serif';ctx.fillText('関東地方整備局　'+data.short+'　令和8年3月　｜　mitsulabが抜粋・赤枠を追加',31,662,1474)
  tex.needsUpdate=true
 }
 const views=[
 [[-5.36,6.46,12.67],[-.52,1.06,1.65]],
 [[4.23,5.42,7.12],[0,.99,0]],
 [[2.18,1.81,2.48],[1.2,1.31,1.92]],
 [[-1.78,4.99,3.19],[.27,1.55,.77]],
 [[-5.89,4.53,10.95],[-.81,1.21,1.99]],
 [[5.33,4.13,6.57],[0,1.08,.1]],
 [[-4.15,2.97,5.41],[-.7,.88,.97]],
 [[-5.36,6.46,12.67],[-.52,1.06,1.65]]]
 function draw(t,scale,mode,turn,aligned=false){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.52)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=sm(dt/4)
  const eye=aligned?V(4.37,4.99,7.17):V(...views[i][0]),at=aligned?V(0,.91,0):V(...views[i][1])
  cam.aspect=w/h;cam.fov=43+max(0,1.5-cam.aspect)*21
  if(!aligned){
   if(i===2){eye.z+=.74*(1-a);eye.x+=.24*(1-a);eye.y+=.34*(1-a)}else{eye.z+=1.49*(1-a);eye.x+=(i%2?-1:1)*(1-a)*1.58;eye.y+=.64*(1-a)}
  }
  eye.sub(at).applyAxisAngle(V(0,1,0),i===2?max(-.42,min(.24,turn)):turn).add(at)
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  cage.visible=i>0&&i<=4;block.visible=i>=5;fill.visible=i===7;grade.visible=!fill.visible
  anchor.visible=foundation.visible=i>0;markers.visible=i===5;cover.visible=i===2
  const point=V(...[[0,.02,.05],[1.1,1.69,1.2],[1.2,1.31,1.92],[0,1.69,1.4],[-2.8,1.65,1.82],[3.09,1.15,2.09],[-.82,.84,2],[-.83,1.49,2.18]][i])
  guides.forEach(fn=>fn(dt,0,0,point))
  const amount=mode===1?0:mode===2?1:sm((dt-2.79)/1.19)
  tablet.visible=loaded&&amount>.001
  if(tablet.visible){
   page(i)
   const span=2*Math.tan(cam.fov*PI/360),k=min(.96*span*cam.aspect/1.74,span*.88)
   tablet.position.set(0,-span*(.086+(1-amount)*1.03),-1).multiplyScalar(.16).applyQuaternion(cam.quaternion).add(eye)
   tablet.quaternion.copy(cam.quaternion);tablet.rotateX(-.063-(1-amount)*.18);tablet.rotateZ(.008*sin(t))
   tablet.scale.setScalar(k*.16)
  }
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)
  const pin=document.getElementById('pin'),pos=point.clone().project(cam)
  pin.hidden=amount>.01||abs(pos.x)>.93||abs(pos.y)>.79||pos.z>1||dt<.67
  pin.style.left=(pos.x+1)*50+'%';pin.style.top=(1-pos.y)*50+'%'
 }
 return {place,woods,draw,ready,canvas:R.domElement}
}
