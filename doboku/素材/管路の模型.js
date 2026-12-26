// 寸法や現地の作業方法を指定しない立体模式図。局所座標の +Z を管軸とする。
window.makeDuctModel=host=>{
 const T=THREE,{PI,cos,sin}=Math,V=(...a)=>new T.Vector3(...a)
 const S=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.025,175)
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false})
 R.domElement.setAttribute('aria-label','道路の管路部を示す立体模式図');host.prepend(R.domElement)
 const world=fieldValley(T,R,S,false),woods=world.landscape()
 woods.position.set(-1,-.14,-4)
 // 道路が曲がる部分には木を置かず、谷の斜面は路面の下を通す。
 const matrix=new T.Matrix4()
 const occupied=(x,z)=>z> -15.68?Math.abs(x)<7.12:x<8.5?Math.abs(Math.hypot(8.5-x,z+15.68)-8.5)<7.12:Math.abs(z+24.18)<7.12
 for(const o of woods.children){
  if(o.name==='林床'||o.name==='山並み 1'){
   const p=o.geometry.attributes.position
   for(let j=0;j<p.count;j++){
    const x=p.getX(j)-1,z=p.getZ(j)-4
    if(occupied(x,z)||occupied(x,z+1)||occupied(x,z-1)||occupied(x-1,z)||occupied(x+1,z))p.setY(j,Math.min(-.11,p.getY(j)))
   }
   p.needsUpdate=true;o.geometry.computeVertexNormals()
  }
  if(!o.isInstancedMesh)continue
  for(let j=0;j<o.count;j++){
   o.getMatrixAt(j,matrix)
   const a=matrix.elements
   let x=a[12]-1,z=a[14]-4
   if(j%3===0){
    x=(j%2?1:-1)*(8.3+2.8*(1+sin(j*4.12)))
    z=1.4-16.2*(.5+.5*cos(j*2.835))
    a[12]=x+1;a[14]=z+4;a[13]=.076
   }else if(occupied(x,z)){
    x=-7.9-5*(1+cos(j*5.267))
    a[12]=x+1;a[13]=-.04+Math.max(0,-z-17.5)*.14
   }
   o.setMatrixAt(j,matrix)
  }
  o.instanceMatrix.needsUpdate=true
 }
 S.backgroundIntensity=1
 const sun=new T.DirectionalLight(0xffeed4,3.15);sun.position.set(3.3,7.4,4.6);sun.castShadow=true
 const size=innerWidth<720?1024:2048
 sun.shadow.mapSize.set(size,size);Object.assign(sun.shadow.camera,{left:-4.7,right:4.7,top:4.7,bottom:-4.7,near:.2,far:24})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00018;sun.shadow.normalBias=.003
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;S.add(sun,new T.HemisphereLight(0xcfe6ff,0xf1dac0,1.53))
 const put=(p,o,n,x=0,y=0,z=0)=>{p.add(o);o.name=n;o.position.set(x,y,z);return o}
 const group=(p,n,...a)=>put(p,new T.Group(),n,...a)
 const mesh=(p,n,g,m,...a)=>{const o=put(p,new T.Mesh(g,m),n,...a);o.castShadow=o.receiveShadow=true;return o}
 const mat=(color,metalness=.07,roughness=.58)=>new T.MeshStandardMaterial({color,roughness,metalness,envMap:world.env,envMapIntensity:.75})
 const dark=mat(0x202a32),inner=mat(0x17232b),pvc=mat(0x485564,.21,.41),zinc=mat(0x96a0a5,.68,.31),blue=mat(0x087b98,.19,.36),red=mat(0xd04a22),yellow=mat(0xffae12),ivory=mat(0xeee7d7),wood=mat(0xb57038),terracotta=mat(0x984723,.07,.76)
 const concrete=world.material(1,1,1,0xd2d2cf,.009),road=world.material(0,0,1,0x868889,.016),sub=world.material(0,1,1,0xbfb2a5,.026),earth=world.material(1,0,1,0xaf8c63,.032),grass=world.material(1,0,1,0x85a55d,.038)
 const block=(p,n,m,x,y,z,a,b,c)=>{
  const g=new T.BoxGeometry(a,b,c),uv=g.attributes.uv
  if(m.map)for(let i=0;i<24;i++){const side=i>>2;uv.setXY(i,uv.getX(i)*(side<2?c:a),uv.getY(i)*(side===2||side===3?c:b))}
  return mesh(p,n,g,m,x,y,z)
 }
 function cylinder(p,n,m,r,h,x,y,z,ax=0){
  const o=mesh(p,n,new T.CylinderGeometry(r,r,h,32),m,x,y,z)
  if(ax===1)o.rotation.z=-PI/2
  if(ax===2)o.rotation.x=PI/2
  return o
 }
 function ring(p,n,m,x,y,z,r,w=.012){return mesh(p,n,new T.TorusGeometry(r,w,10,56),m,x,y,z)}
 function rounded(w,h,r){
  const a=w/2,b=h/2,g=new T.Shape()
  g.moveTo(-a+r,-b);g.lineTo(a-r,-b);g.quadraticCurveTo(a,-b,a,-b+r)
  g.lineTo(a,b-r);g.quadraticCurveTo(a,b,a-r,b)
  g.lineTo(-a+r,b);g.quadraticCurveTo(-a,b,-a,b-r)
  g.lineTo(-a,-b+r);g.quadraticCurveTo(-a,-b,-a+r,-b);return g
 }
 function perforated(p,n,m,sh,holes,size,x,y,z,len,bevel=.007){
  for(const [a,b] of holes){const c=new T.Path();c.absarc(a,b,size,0,PI*2,true);sh.holes.push(c)}
  return mesh(p,n,new T.ExtrudeGeometry(sh,{depth:len-2*bevel,curveSegments:22,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2}),m,x,y,z-len/2+bevel)
 }
 function hollow(p,n,m,x,y,z,r,len){
  const s=new T.Shape();s.absarc(0,0,r,0,2*PI,false)
  const o=perforated(p,n,m,s,[[0,0]],r*.85,x,y,z,len,.0025)
  const geo=new T.CylinderGeometry(.845*r,.845*r,len-.035,40,1,true)
  const shade=inner.clone();shade.side=T.BackSide
  mesh(p,'内面',geo,shade,x,y,z).rotation.x=PI/2
  return o
 }
 const place=group(S,'電線共同溝と情報ボックス工　管路部'),land=group(place,'谷の道路'),work=group(place,'管路部の展示模型')

 // 断面模型の台と、道路の両脇に続く草地。
 block(land,'断面展示台',sub,0,-1.62,-7,29.2,.19,18.9)
 block(land,'展示地盤',grass,0,-1.814,-4,82,.21,72)
 block(land,'樹林下の草地',grass,0,-.34,-21,79,.39,35)
 function curvedRoad(n,r,w,mat,h){
  const g=new T.PlaneGeometry(1,1,2,60),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const t=(p.getY(i)+.5)*PI/2,rad=r+p.getX(i)*w
   p.setXYZ(i,8.5-rad*cos(t),h,-15.68-rad*sin(t))
   g.attributes.uv.setXY(i,p.getX(i)*.6,p.getZ(i)*.6)
  }
  g.computeVertexNormals()
  const m=mat.clone();m.side=T.DoubleSide
  mesh(land,n,g,m)
 }
 curvedRoad('山裾を回る道',8.5,13,road,.019)
 for(const r of [4.1,12.9,8.5])curvedRoad('区画線',r,.108,ivory,.028)
 block(land,'山裾を回る道',road,20.5,-.06,-24.18,24,.151,13)
 for(const z of [-19.78,-24.18,-28.58])block(land,'区画線',ivory,20.5,.026,z,24,.01,.11)

 block(land,'路床',earth,0,-1.06,-9,29,1,22.5)
 block(land,'路盤',sub,0,-.64,-9,17,.26,22.5)
 block(land,'舗装端面',road,0,-.035,-9.2,13,.11,13)
 block(land,'遠方の盛土',grass,0,-.46,-24,38,.83,18)

 block(land,'道路の断面',earth,0,-.3,-9.2,13,.42,13)
 for(const side of [-1,1]){
  const x=side*3.84
  block(land,'路肩の地盤',earth,x,-.31,-.22,5.32,.4,4.94)
  block(land,'舗装',road,x,-.052,-.22,5.32,.116,4.94)
  block(land,'道路外側線',ivory,side*4.4,.012,-6.83,.11,.011,17.7)
  block(land,'草地',grass,side*9.1,-.21,-8.88,5.2,.48,22.26)
  for(let k=0;k<8;k++){
   const z=1.9-k*2.35
   cylinder(land,'防護柵支柱',zinc,.058,.8,side*5.45,.4,z)
   cylinder(land,'支柱頭',ivory,.064,.035,side*5.45,.808,z)
  }
  for(const y of [.46,.655])block(land,'防護柵のビーム',zinc,side*5.39,y,-6.4,.072,.18,17)
 }
 for(let z=-4;z>-15;z-=3.4)block(land,'区画線',ivory,0,.022,z,.085,.011,1.65)
 const cones=group(land,'背景のカラーコーン')
 for(const x of [-3.1,3.1])for(let i=0;i<6;i++){
  const root=group(cones,'カラーコーン',x,.013,1-i*1.86)
  block(root,'台座',dark,0,.025,0,.43,.05,.43)
  for(let j=0;j<5;j++)mesh(root,'反射帯と本体',new T.CylinderGeometry(.161-(j+1)*.027,.161-j*.027,.121,20),j%2?ivory:red,0,.11+.12*j,0)
 }
 const floorPad=block(work,'模型の台座',concrete,0,-.452,-.248,2.34,.116,4.89)
 const faceZ=2.03
 const bundle=group(work,'単管の列'),pipes=[],guides=[]
 const centers=[-.72,-.24,.24,.72],at=-.127
 for(const x of centers){
  const g=group(bundle,'単管',x,at,0);pipes.push(g)
  hollow(g,'管本体',pvc,0,0,-.16,.179,4.38)
  for(const z of [-1.25,.44]){
   hollow(g,'接続部',dark,0,0,z,.193,.21)
   for(const a of [-.084,.084])ring(g,'継ぎ輪の縁',pvc,0,0,z+a,.193,.005)
  }
  ring(g,'管口',zinc,0,0,faceZ-.012,.166,.012)
 }
 const spacers=group(bundle,'敷設間隔を保つスペーサ')
 for(const z of [-1.87,-.35,1.36]){
  perforated(spacers,'スペーサの例',yellow,rounded(1.94,.48,.063),centers.map(x=>[x,0]),.193,0,at,z,.081,.003)
  block(spacers,'スペーサの脚',dark,0,-.379,z,1.97,.03,.13)
 }
 const casing=group(work,'特殊部等への取付位置の例')
 perforated(casing,'取付け部',concrete,rounded(2.294,.65,.018),centers.map(x=>[x,-.054]),.202,0,-.073,1.934,.185)
 const guidePlane=mesh(casing,'切口をそろえる垂直面',new T.PlaneGeometry(2.22,.816),new T.MeshBasicMaterial({color:0xffd45a,transparent:true,opacity:.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),0,-.038,faceZ)
 guidePlane.castShadow=false
 for(const y of [-.438,.368])block(casing,'切口の参照線',yellow,0,y,faceZ,2.22,.014,.009)
 const filled=group(work,'埋戻し後の例')
 perforated(filled,'管を取り巻く地盤',earth,rounded(2.346,.512,.009),centers.map(x=>[x,.01]),.204,0,-.137,-.19,4.388,.002)
 for(const x of centers)guides.push(ring(filled,'確認対象を示す輪',yellow,x,at,2.066,.185,.016))
 const multi=group(work,'多孔管の接合'),multiEnds=[]
 for(const z of [-1.45,-.1,1.25]){
  const g=group(multi,'多孔管ブロック',0,-.038,z);multiEnds.push(g)
  const holes=[]
  for(const x of [-.51,-.17,.17,.51])for(const y of [-.164,.164])holes.push([x,y])
  perforated(g,'八孔の説明模型',terracotta,rounded(1.405,.707,.036),holes,.135,0,0,0,1.348)
  for(const [x,y] of holes){
   const m=terracotta.clone();m.color.multiplyScalar(.065);m.side=T.BackSide
   mesh(g,'貫通孔',new T.CylinderGeometry(.133,.133,1.33,36,1,true),m,x,y,0).rotation.x=PI/2
  }
  for(const side of [-1,1])block(g,'接合部の縁',mat(0x67321b),0,.351,side*.662,1.35,.003,.011)
 }
 const hammer=group(work,'テストハンマ',.18,.67,.67)
 cylinder(hammer,'ハンドル',wood,.025,.87,.04,0,0,1)
 cylinder(hammer,'打音部',zinc,.049,.225,-.383,0,0)
 cylinder(hammer,'握り',dark,.036,.25,.38,0,0,1)
 const rack=group(work,'単管の間隔を示す記号')
 for(let j=0;j<3;j++){
  const x=(j-1)*.48
  block(rack,'間隔の幅',ivory,x,.137,1.35,.48,.014,.014)
  for(const s of [-1,1])block(rack,'管の中心',ivory,x+.24*s,.137,1.35,.014,.09,.014)
 }
 const lane=group(work,'管内の縦断模型'),shell=new T.Shape()
 shell.absarc(0,0,.45,PI*.7,PI*1.97,false)
 shell.absarc(0,0,.382,PI*1.97,PI*.7,true);shell.closePath()
 perforated(lane,'管の切断面',pvc,shell,[],0,0,.06,0,4.21,.003)
 for(const z of [-1.57,1.57]){
  block(lane,'展示用支持台',dark,0,-.315,z,.86,.167,.22)
 }
 const carriage=group(lane,'試験器具の動き',0,.06,0)
 const cleaning=group(carriage,'清掃用品')
 cylinder(cleaning,'毛ブラシ芯',wood,.074,.38,0,0,.225,2)
 for(let k=0;k<12;k++)cylinder(cleaning,'毛ブラシ',k%2?wood:yellow,.368,.017,0,0,.058+.032*k,2)
 for(let k=0;k<10;k++){
  const o=mesh(cleaning,'雑布',new T.SphereGeometry(.35,28,18),ivory,sin(k)*.016,cos(k)*.021,-.452+k*.029)
  o.scale.z=.12;o.rotation.set(.1*sin(k),.11*cos(k),0)
 }
 const mandrel=group(carriage,'マンドレルの模式例')
 cylinder(mandrel,'芯',zinc,.278,.72,0,0,0,2)
 for(const z of [-.303,.303]){
  cylinder(mandrel,'端部',blue,.336,.129,0,0,z,2)
  ring(mandrel,'端部の縁',zinc,0,0,z,.326,.016)
 }
 const bobbin=group(carriage,'配管用ボビンの模式例')
 cylinder(bobbin,'胴',red,.19,.53,0,0,0,2)
 for(const z of [-.264,.264]){
  cylinder(bobbin,'つば',yellow,.34,.087,0,0,z,2)
  cylinder(bobbin,'軸受',zinc,.09,.116,0,0,z,2)
 }
 const wire=cylinder(lane,'引通し線',dark,.016,1,0,.06,0,2)
 const staff=group(place,'案内役'),actors=sitePresenters(T,staff)
 const [tsugi,gen]=staff.children
 for(const [k,a] of staff.children.entries()){a.scale.setScalar(1.2);a.position.set(-1.69,.01,k?.87:-.22)}
 const smooth=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t))
 const views=[
  [[3.72,2.25,5.96],[-.36,.04,.38]],[[2.14,1.43,4.65],[-.31,.23,.5]],
  [[2.06,2.29,4.18],[-.27,.085,.75]],[[3.36,1.96,3.25],[-.26,.06,.69]],
  [[.94,.83,5.64],[-.22,-.014,1.43]],[[.69,.68,5.57],[-.19,.007,1.48]],
  [[4.51,2.32,2.07],[-.33,.16,0]]
 ]
 let width=0,height=0
 function draw(i,t,turn=0,zoom=1){
  const w=host.clientWidth,h=host.clientHeight
  if(w!==width||h!==height){
   width=w;height=h;R.setPixelRatio(Math.min(devicePixelRatio,1.65,1700/Math.max(w,h)));R.setSize(w,h,false)
  }
  bundle.visible=[0,2,4,5].includes(i);multi.visible=i===1||i===3
  hammer.visible=i===1;casing.visible=i===4;filled.visible=i===5
  lane.visible=i>=6;spacers.visible=i!==5;cleaning.visible=i===6;mandrel.visible=i===7;bobbin.visible=i===8
  const a=smooth(t/3.3)
  rack.visible=i===2
  const front=i===4||i===5
  tsugi.position.set(front?-1.41:-1.58,.01,front?.88:-.24)
  gen.position.set(front?-2.2:-1.84,.01,front?.64:1.05)
  pipes.forEach((g,k)=>{g.position.y=at;g.position.z=i===4?-(1-smooth((t-.15*k)/2.1))*(k%2?.27:.14):0})
  multiEnds[2].position.z=1.25+(i===3?.27*(1-smooth((t-.35)/2.5)):0)
  hammer.position.y=.428+.32*(.5+.5*cos(2*PI*t/1.82))
  hammer.rotation.z=.19*(.5+.5*cos(2*PI*t/1.82))
  hammer.position.y+=.383*sin(hammer.rotation.z)
  const k=Math.min(3,Math.floor(4*t/7))
  guides.forEach((o,j)=>o.visible=j===k)
  carriage.position.z=-1.59+3.18*smooth(t/6.9)
  wire.scale.y=2.64-carriage.position.z;wire.position.z=(carriage.position.z+2.64)/2
  const point=[V(.24,.05,.94),V(-.20,hammer.position.y-.111-.383*sin(hammer.rotation.z),.67),V(.002,at+.16,1.36),V(.35,.32,multiEnds[2].position.z-.674),V(.24,.028,faceZ),V(centers[k],at+.175,2.077)][i]||V(0,.34,carriage.position.z)
  const [eye,focus]=views[Math.min(i,6)].map(v=>V(...v))
  const narrow=Math.max(0,Math.min(1,(1.6-w/h)/.64))
  if(i>=6)focus.z=carriage.position.z*.21
  const factor=(1+.115*(1-a)+narrow*.09)/zoom
  eye.sub(focus).applyAxisAngle(V(0,1,0),turn).multiplyScalar(factor).add(focus)
  // 画面の上に案内役の顔と吹き出しの空間を残す。
  if(i!==0){eye.y+=.21;focus.y+=.21}
  cam.aspect=w/h;cam.fov=38+12*narrow;cam.position.copy(eye);cam.lookAt(focus);cam.updateProjectionMatrix()
  actors.forEach((fn,j)=>fn(t,0,0,point,j===i%2?'聴講':'説明'))
  R.render(S,cam)
  const project=p=>{const q=p.clone().project(cam);return [(q.x+1)*.5,(1-q.y)*.5,q.z]}
  const guide=i%2?tsugi:gen
  return {point:project(point),speaker:project(guide.position.clone().add(V(0,1.24,0)))}
 }
 return {draw,place,woods,cam,canvas:R.domElement,scene:S,dispose:()=>R.dispose()}
}
