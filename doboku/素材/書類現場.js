// F-01。実在地の計測値を含まない照査用の合成断面。
window.papersSite=function(host){
 const T=THREE,{sin,cos,abs,min,max,pow,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.035,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','演習図 F-01 施工計画書と擁壁の作業フロー')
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
 const place=group(S,'F-01 工事書類と現場'),people=group(place,'見学場所'),bank=group(place,'地山');bank.position.z=-4;woods.position.z-=4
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
 grid(bank,'作業面',dirt,222,180,(u,v)=>{
  const x=(u-.5)*63,z=v*24-4
  const track=sm(14*(.35-abs(abs(z-2.35)-1.09)))
  return [x,.02*noise(x*4,z*6)-.015*track,z,x*.53,z*.53,(.76+.21*noise(x*1.4,z*2)+.15*rnd()-track*(.21+.095*cos(39*x+abs(z-2.35)*10)))*(.37+.63*sm(z*1.35))]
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
 const body=group(place,'バックホウ')
 body.position.set(-4.25,.013,-.51)
 const tread=group(body,'走行装置')
 for(const d of [-1,1]){
  const z=d*.93
  box(tread,'履帯フレーム',dark,0,.436,z,2.99,.59,.41)
  for(let k=-1;k<=1;k+=2){
   axle(tread,steel,1.42*k,.421,z,.36,.47);axle(tread,black,1.42*k,.421,z,.248,.49)
   axle(tread,rust,1.42*k,.421,z,.131,.5)
   for(let j=0;j<9;j++)axle(tread,metal,1.42*k+.164*cos(j*PI*2/9),.421+.164*sin(j*PI*2/9),z+d*.246,.017,.022)
  }
  for(let j=-3;j<=3;j++){axle(tread,rubber,j*.302,.242,z,.139,.44);axle(tread,steel,j*.302,.242,z,.088,.48)}
  const shoe=(x,y,a)=>{
   const o=box(tread,'履板',dark,x,y,z,.145,.065,.57);o.rotation.z=a
   const r=box(tread,'履板の突起',steel,x-.041*sin(a),y+.041*cos(a),z,.031,.031,.58);r.rotation.z=a
  }
  for(let k=0;k<18;k++)for(let side of [-1,1])shoe(-1.42+(k+.5)*2.84/18,.427+side*.368,side===1?0:PI)
  for(let k=0;k<8;k++)for(let side of [-1,1]){
   const a=(k+.5)*PI/8*side
   shoe(side*1.42+.368*sin(a),.427+.368*cos(a),-a)
  }
 }
 pole(body,'旋回台',black,V(0,.67,0),V(0,.989,0),.78)
 const cab=group(body,'上部旋回体')
 box(cab,'旋回フレーム',black,-.37,1.044,0,3.78,.29,2.38)
 box(cab,'機関室',orange,-1.13,1.67,-.11,2.19,1.022,2.18)
 box(cab,'カウンターウェイト',orange,-2.26,1.61,0,.41,.985,2.24)
 box(cab,'整備口',dark,-1.49,1.74,1,.91,.559,.029)
 for(let j=0;j<13;j++)box(cab,'冷却口',steel,-1.89+j*.064,1.74,1.026,.022,.54,.033)
 box(cab,'側板',orange,-.6,1.61,1.02,.73,.839,.04)
 box(cab,'反射帯',line,-1.32,1.34,1.06,1.94,.051,.006)
 box(cab,'燃料タンク',yellow,.61,1.57,-.76,1.27,.788,.86)
 pole(cab,'排気筒',black,V(-1.51,2.1,-.72),V(-1.51,2.68,-.72),.081)
 pole(cab,'排気口',black,V(-1.51,2.65,-.72),V(-1.65,2.76,-.72),.08)
 const outline=[[-.46,1.17],[1.32,1.17],[1.32,1.95],[1.07,2.99],[-.44,2.99]]
 shape(cab,'運転室',dark,outline,1.01,.713)
 for(const [z,side] of [[1.24,1],[.184,-1]]){
  shape(cab,'窓',glass,[[-.331,1.93],[.464,1.93],[.464,2.863],[-.331,2.863]],.018,z)
  shape(cab,'窓',glass,[[.596,1.52],[1.21,1.52],[1.21,1.95],[.992,2.863],[.596,2.863]],.018,z)
  box(cab,'ドア下部',orange,.069,1.542,z,.868,.58,.051)
  box(cab,'ドアハンドル',black,.343,1.764,z+.053*side,.157,.034,.036)
  pole(cab,'手すり',metal,V(.524,1.338,z+.08*side),V(.524,2.338,z+.08*side),.019)
 }
 box(cab,'前窓',glass,1.228,2.43,.719,.06,.94,.83).rotation.z=.237
 box(cab,'屋根',yellow,.311,3.029,.721,1.703,.093,1.14)
 for(let z of [.31,1.04])box(cab,'作業灯',line,1.104,2.91,z,.13,.12,.24)
 const boom=group(cab,'ブーム');boom.position.set(.55,1.36,-.14)
 shape(boom,'ブーム本体',orange,[[-.17,-.153],[.08,-.27],[2.18,1.82],[4,2.236],[4.04,2.52],[1.97,2.42],[-.14,.137]],.38)
 const arm=group(boom,'アーム');arm.position.set(3.94,2.387,0)
 shape(arm,'アーム本体',orange,[[-.26,.52],[.12,.648],[.276,.28],[.58,-2.43],[.364,-2.51],[-.209,-.28]],.293)
 const bucket=group(arm,'バケット');bucket.position.set(.475,-2.435,0)
 const lip=[[-.16,.09],[.19,.09],[.36,-.38],[.255,-.68],[-.17,-.92],[-1.02,-.93],[-.57,-.66],[-.28,-.51]]
 for(let s of [-1,1])shape(bucket,'側板',steel,lip,.041,.478*s)
 for(let k=0;k<5;k++){
  const [x,y]=lip[k],[u,v]=lip[k+1]
  box(bucket,'底板',dark,(x+u)/2,(y+v)/2,0,Math.hypot(u-x,v-y)+.029,.059,.962).rotation.z=Math.atan2(v-y,u-x)
 }
 for(let k=0;k<5;k++)shape(bucket,'爪',rust,[[-1.14,-.943],[-.82,-.843],[-.75,-.962]],.114,-.4+.2*k)
 for(const part of [arm,bucket,boom]){
  axle(part,black,0,0,0,.162,.51);axle(part,metal,0,0,0,.09,.536)
 }
 const cylinders=[]
 function hydraulic(p,a,part,b){
  const barrel=mesh(p,'シリンダ',new T.CylinderGeometry(.091,.091,1,12),orange)
  const rod=mesh(p,'ピストンロッド',new T.CylinderGeometry(.054,.054,1,12),shine)
  cylinders.push(()=>{
   const end=b.clone().applyEuler(part.rotation).add(part.position),dir=end.clone().sub(a),l=dir.length()
   for(const [o,len,center] of [[barrel,l*.57,.285],[rod,l*.445,.7775]]){
    o.position.copy(a).addScaledVector(dir,center);o.scale.y=len;o.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize())
   }
  })
 }
 for(let z of [.33,-.33])hydraulic(cab,V(1.35,1.176,z-.14),boom,V(2.05,1.99,z))
 hydraulic(boom,V(1.93,2.51,0),arm,V(-.14,.51,0))
 hydraulic(arm,V(.31,.14,0),bucket,V(.32,-.47,0))
 for(const z of [-.085,0,.085]){
  const curve=new T.CatmullRomCurve3([V(-.34,1.12,z),V(-.12,.46,z),V(.24,.78,z),V(1.74,2.32,z),V(2.37,2.48,z),V(3.39,2.52,z)])
  mesh(boom,'油圧ホース',new T.TubeGeometry(curve,26,.028,6),rubber)
 }
 const spoil=group(place,'掘削箇所')
 grid(spoil,'掘削土',soil,76,57,(u,v)=>{
  const x=(u-.5)*6,z=(v-.5)*4.2,y=max(0,1-.19*x*x-.38*z*z)
  return [x+.9,y*(.77+.34*noise(x*3,z*3)+.12*rnd())-.044,z-.59,x*.48,z*.48,.71+.25*rnd()]
 })
 const works=group(place,'擁壁の作業例'),cage=group(works,'鉄筋組立'),forms=group(works,'型枠')
 const ply=valley.material(1,1,1,0xd69857,.013),batten=valley.material(1,1,1,0xc38a56,.01),concrete=valley.material(0,0,1,0xe2e0dc,.011)
 box(works,'均しコンクリート',concrete,0,.08,.86,7.81,.178,2.86)
 const rebar=mt(0x765849,.61,.54)
 const wire=(root,a,b,r=.022)=>pole(root,'鉄筋',rebar,a,b,r)
 for(let j=0;j<=32;j++){
  const x=-3.36+j*.21
  for(let d of [-1,1])wire(cage,V(x,.191,.86+d*.84),V(x,2.513,.86+d*.276))
  wire(cage,V(x,2.513,.584),V(x,2.513,1.136))
 }
 for(let j=0;j<=12;j++)for(let d of [-1,1]){
  const y=.28+.18*j,z=.86+d*(.783-(y-.19)*.242)
  wire(cage,V(-3.37,y,z),V(3.36,y,z),.017)
 }
 for(let side of [-1,1]){
  const face=group(forms,side>0?'手前の型枠（一部省略）':'背面の型枠')
  face.position.set(0,1.38,.86+side*.692);face.rotation.x=-side*.237
  const length=side>0?3:8
  for(let k=0;k<length;k++){
   const x=-3.15+.9*k
   box(face,'せき板',ply,x,0,0,.897,2.463,.051)
   for(let j of [-1,0,1])box(face,'桟木',batten,x+.301*j,0,.075*side,.072,2.47,.104)
   for(let y of [-.96,-.27,.43,1.01]){
    box(face,'横ばた材',metal,x,y,side*.166,.901,.076,.068)
    axle(face,steel,x,y,side*.224,.041,.127)
   }
  }
 }
 const stock=group(place,'資材置き場')
 stock.position.set(3.49,.012,4.08)
 for(let x of [-1.64,0,1.64])box(stock,'台木',batten,x,.092,0,.154,.181,1.11)
 for(let j=0;j<3;j++)for(let k=0;k<11-j;k++){
  const y=.212+j*.061,z=(k-5+.5*j)*.076
  wire(stock,V(-2.08,y,z),V(2.08,y,z),.034)
 }
 for(let x of [-1.59,1.59])box(stock,'帯',steel,x,.27,0,.049,.199,.87)
 // 実習用の観察位置と機材を分ける。実際の安全設備の寸法例には使わない。
 const cone=mt(0xea461b,.09,.47),stripe=mt(0xe9e9e1,.24,.55)
 for(let x of [-7.7,-5.9,-4.1,-.51,1.29,3.09,4.89,6.69]){
  const z=5.34
  box(place,'コーンの台座',rubber,x,.038,z,.409,.063,.409)
  for(const [y,Y,m] of [[.071,.27,cone],[.27,.35,stripe],[.35,.471,cone],[.471,.552,stripe],[.552,.672,cone]]){
   pole(place,'コーン',m,V(x,y,z),V(x,Y,z),.171-.213*y,.171-.213*Y)
  }
 }
 // 鉄筋のリブをまとめて描画する
 const ribs=new T.InstancedMesh(new T.TorusGeometry(.034,.0045,4,12,5.3),rebar,11*78)
 ribs.name='異形棒鋼の節（模式）';stock.add(ribs)
 const o=new T.Object3D()
 for(let j=0;j<11;j++)for(let k=0;k<78;k++){
  const top=j>0&&j<10
  o.position.set(-2.048+k*.053,top?.334:.212,(j-5)*.076)
  o.rotation.set(j*.131,PI*.5,.09);o.updateMatrix();ribs.setMatrixAt(j*78+k,o.matrix)
 }
 const guides=sitePresenters(T,people)
 people.children.forEach((o,i)=>{o.position.set(-3.16+i*1.043,.011,6.34+i*.15);o.scale.setScalar(1.34)})
 // 紙面は参照先PDFの該当箇所を同じ縮尺のまま表示。画像を読み込めない場合は原頁ボタンを利用。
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
 const pages=papersClips.map(([k,url])=>{const img=new Image();img.src=url;return img})
 let current=-1,loaded=false
 const ready=Promise.all(pages.map(p=>p.decode())).then(()=>{loaded=true})
 function page(i){
  if(i===current||!loaded)return
  current=i
  const img=pages[i],data=papersSources[papersClips[i][0]]
  const scale=min(1450/img.width,484/img.height),w=img.width*scale,h=img.height*scale
  const x=(1536-w)/2,y=337-h/2
  ctx.fillStyle='#fffef9';ctx.fillRect(0,0,1536,689)
  ctx.fillStyle='#133d39';ctx.fillRect(0,0,1536,82)
  ctx.font='bold 37px sans-serif';ctx.fillStyle='#fffaf1';ctx.fillText(data.heading,35,55,1060)
  ctx.textAlign='right';ctx.fillStyle='#ffdf8d';ctx.fillText(data.printed+' ・ PDF '+data.page+'頁',1500,55,390);ctx.textAlign='left'
  ctx.drawImage(img,x,y,w,h);ctx.strokeStyle='#bf3125';ctx.lineWidth=5
  const focus=[[.008,.215,.986,.213],[.01,.308,.96,.373],[.001,.015,.993,.956],[.01,.05,.983,.91],[.007,.023,.972,.92],[.008,.025,.984,.96],[.01,.035,.98,.935],[.009,.02,.982,.968]][i]
  ctx.strokeRect(x+w*focus[0]-6,y+h*focus[1]-4,w*focus[2]+12,h*focus[3]+8)
  ctx.fillStyle='#173933';ctx.font='bold 30px sans-serif';ctx.fillText('関東地方整備局　'+data.short+'　令和8年3月　｜　mitsulabが抜粋・赤枠を追加',31,662,1474)
  tex.needsUpdate=true
 }
 const views=[
 [[3.7,2.65,12.89],[-1.73,1.64,.36]],
 [[3.03,2.21,9.48],[-.95,1.82,-.4]],
 [[5.33,3.7,6.08],[.32,1.46,.88]],
 [[-6.12,3.94,10.78],[-.31,1.68,1.39]],
 [[3.52,2.56,10.87],[-1.37,1.17,4]],
 [[5.1,1.11,5.22],[3.56,.362,4.14]],
 [[-5.88,2.31,10.38],[-1.07,1.46,3.01]],
 [[3.85,3.16,11.89],[-.55,1.32,3.47]]]
 function draw(t,scale,mode,turn){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.52)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(7,Math.floor(t/8)),dt=t-i*8,a=sm(dt/4)
  const eye=V(...views[i][0]),at=V(...views[i][1])
  cam.aspect=w/h;cam.fov=43+max(0,1.5-cam.aspect)*21
  eye.z+=1.49*(1-a);eye.x+=(i%2?-1:1)*(1-a)*1.58;eye.y+=.64*(1-a)
  eye.sub(at).applyAxisAngle(V(0,1,0),turn).add(at)
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  const digging=i<2,b=digging?sm(dt/2.7):0
  body.position.x=digging?-4.25:-8.43;body.position.z=digging?-.51:-1.74
  body.rotation.y=digging?0:-.25
  body.visible=digging
  boom.rotation.z=-.093+.217*b;arm.rotation.z=.204-.404*b;bucket.rotation.z=.1-.73*b
  cab.rotation.y=.15*sm((dt-2.41)/2)
  cylinders.forEach(fn=>fn())
  spoil.visible=digging;works.visible=!digging;stock.visible=!digging
  const point=digging?bucket.localToWorld(V(0,-.36,.41)):i===5?V(3.66,.366,4.31):V(-.15,1.98,1.23)
  guides.forEach(fn=>fn(dt,0,0,point))
  const amount=mode===1?0:mode===2?1:sm((dt-(i>=6?.52:2.79))/1.19)
  tablet.visible=loaded&&amount>.001
  if(tablet.visible){
   page(i)
   const span=2*Math.tan(cam.fov*PI/360),k=min(.96*span*cam.aspect/1.74,span*.88)
   tablet.position.set(0,-span*(.086+(1-amount)*1.03),-1).applyQuaternion(cam.quaternion).add(eye)
   tablet.quaternion.copy(cam.quaternion);tablet.rotateX(-.063-(1-amount)*.18);tablet.rotateZ(.008*sin(t))
   tablet.scale.setScalar(k)
  }
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)
  const pin=document.getElementById('pin'),pos=point.clone().project(cam)
  pin.hidden=amount>.01||abs(pos.x)>.93||abs(pos.y)>.79||pos.z>1||i>=6||dt<.67
  pin.style.left=(pos.x+1)*50+'%';pin.style.top=(1-pos.y)*50+'%'
 }
 return {place,woods,draw,ready,canvas:R.domElement}
}
