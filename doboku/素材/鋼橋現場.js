;window.createSteelField=function(host,completed){
'use strict'
const pin=document.getElementById('spot')
try{
const T=THREE,V=(...v)=>new T.Vector3(...v),R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
host.appendChild(R.domElement)
R.domElement.setAttribute('aria-label','鋼橋の架設、床版工と付属物の学習用3D模型')
const S=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.02,180)
const world=fieldValley(T,R,S,true),mountains=world.landscape()
R.toneMappingExposure=1.24;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
const sun=new T.DirectionalLight(0xfff1d8,3.1);sun.position.set(-8,17,10);sun.castShadow=true
Object.assign(sun.shadow.camera,{near:.5,far:49,left:-15,right:15,bottom:-11,top:13});sun.shadow.camera.updateProjectionMatrix()
sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.009;sun.shadow.bias=-.000075
S.add(sun,new T.HemisphereLight(0xd8edff,0xe8d7bb,1.29))
function group(parent,name,...pos){
 const o=new T.Group();o.name=name;parent.add(o);if(pos.length)o.position.set(...pos);return o
}
const bridge=group(S,'鋼橋上部 施工の説明例'),joint=group(S,'トルシア形高力ボルト 接合部の拡大模型')
const {sin,cos,PI,abs,max,min}=Math,cl=x=>max(0,min(1,x)),smooth=x=>cl(x)**2*(3-2*cl(x))
const metal=(color,metalness=.19,roughness=.52)=>new T.MeshStandardMaterial({color,metalness,roughness,envMap:world.env,envMapIntensity:.59})
const mat=(n,scale,tint,bump)=>world.material(n%2,Math.floor(n/2),scale,tint,bump)
const concrete=mat(3,1.2,0xeae8df,.052),old=mat(3,1.6,0xb4afa2,.056),gravel=mat(0,7,0xbab095,.07),grass=mat(1,5,0x759252,.1)
const teal=metal(0x276477,.39,.42),rim=metal(0x478195),dark=metal(0x242b30),silver=metal(0xc3c7c4,.72,.33),rust=metal(0x83472c,.55,.72),yellow=metal(0xf6a921),white=metal(0xfffcf0),black=metal(0x181b1b),glass=metal(0x233d49,.67,.22),red=metal(0xca4227)
const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,12),nut=new T.CylinderGeometry(1,1,1,6)
function mesh(parent,name,g,m,x=0,y=0,z=0){
 const o=new T.Mesh(g,m);parent.add(o);o.name=name;o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o
}
function box(parent,name,m,x,y,z,w,h,d){
 const o=mesh(parent,name,cube,m,x,y,z);o.scale.set(w,h,d);return o
}
function span(o,a,b,r){
 o.position.lerpVectors(a,b,.5);o.scale.set(r,a.distanceTo(b),r);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o
}
const rod=(p,name,m,a,b,r,g=tube)=>span(mesh(p,name,g,m),V(...a),V(...b),r)
const area=group(bridge,'谷と河岸')
const water=mesh(area,'河川',new T.BoxGeometry(11,.2,39),mat(4,5,0x639395,.11),0,-.266,-2.5)
water.castShadow=false;water.material.color.setHex(0x77a59a)
world.reflectionSurface(water.material)
box(area,'川底',gravel,0,-.72,1,26,.35,29)
let seed=933
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
// 上流は折れた流路と両岸の岩でつなぎ、林床の直線状の端を隠す。
for(const side of [-1,1]){
 const bank=new T.PlaneGeometry(1,1,22,40),pos=bank.attributes.position
 for(let k=0;k<pos.count;k++){
  const u=k%23/22,v=Math.floor(k/23)/40
  const edge=1.2+2.7*v+.25*sin(9*v+side)+.1*rnd()
  pos.setXYZ(k,side*(edge+u*5.8),-.32+min(1,u*2.6)*(.81+.47*v)+.125*rnd(),-14.7+9*v)
 }
 bank.computeVertexNormals()
 const green=grass.clone();green.side=T.DoubleSide
 mesh(area,'上流の岸',bank,green)
}
const boulder=new T.DodecahedronGeometry(1,0)
for(let i=0;i<80;i++){
 const o=mesh(area,'上流の岩',boulder,gravel,(rnd()-.5)*8,-.21,-10.6-rnd()*2.9)
 const r=.1+rnd()*.46;o.rotation.y=rnd()*4;o.scale.set(r*1.45,r*.68,r)
}
const bearings=group(bridge,'支承'),markers=group(bridge,'測量の目印'),scope=group(bridge,'検測の機器')
const people=group(bridge,'見学位置'),talk=sitePresenters(T,people)
for(const [j,o] of people.children.entries()){o.position.set(-7.21+j*.92,1.105,3.36);o.scale.setScalar(1.63)}
for(const s of [-1,1]){
 box(area,'河岸',gravel,s*10.2,.27,0,10.6,1.64,25)
 box(area,'草地',grass,s*10.2,1.081,-8.3,10.58,.09,8.25)
 for(let i=0;i<46;i++){
  const x=s*(4.91+rnd()*8),z=-4.78-rnd()*7,r=.17+rnd()*.48
  const o=mesh(area,'河岸の植生',boulder,grass,x,1.1,z)
  o.scale.set(r*1.4,r,r);o.rotation.y=rnd()*3.14
 }
 for(let i=0;i<184;i++){
  const r=.09+rnd()*.31,x=s*(4.04+.9*rnd()),z=rnd()*23-11
  let o=mesh(area,'護岸の石',boulder,gravel,x,.12+(abs(x)-4)*.63,z)
  o.scale.set(r*1.44,r,r);o.rotation.set(rnd(),rnd(),rnd())
 }
 box(bridge,'橋台',concrete,5.43*s,.69,0,1.37,2.49,4.82)
 box(bridge,'橋座',concrete,5.37*s,1.985,0,1.52,.26,4.87)
 box(bridge,'胸壁',concrete,6.03*s,2.75,0,.29,1.3,4.82)
 for(const side of [-1,1]){
  box(bridge,'翼壁',old,7.4*s,2.23,side*2.33,2.75,2.23,.21)

 }
 box(bridge,'背面の盛土',gravel,s*11.1,2.21,0,9.86,2.22,4.45)
 for(let z of [-1.48,0,1.48]){
  let x=5.28*s
  box(markers,'支承位置の目印',red,x,2.12,z,.54,.009,.014)
  box(markers,'位置の中心',red,x,2.12,z,.014,.009,.54)
  box(bearings,'下沓の位置',silver,x,2.15,z,.52,.07,.51)
  box(bearings,'支承本体',dark,x,2.241,z,.38,.114,.395)
  box(bearings,'上沓の位置',silver,x,2.32,z,.49,.044,.46)
  for(let a of [-1,1])for(let b of [-1,1])rod(bearings,'定着部',dark,[x+a*.211,2.184,z+b*.21],[x+a*.211,2.21,z+b*.21],.024,nut)
 }
}
for(let d of [-1,1])for(let i=0;i<4;i++){
 const x=-8.36+i*.91
 box(area,'区画柵の柱',silver,x,1.63,d>0?2.55:4.07,.05,1.11,.06)
}
for(const z of [2.55,4.07])for(let h of [1.6,2.13])box(area,'区画柵',yellow,-7, h,z,2.81,.04,.04)
for(let i=0;i<3;i++){
 const a=i*PI*2/3
 rod(scope,'三脚',yellow,[-6.14+.36*sin(a),1.1,3.08+.36*cos(a)],[-6.14,2.32,3.08],.028)
}
box(scope,'測量器の台座',dark,-6.14,2.35,3.08,.24,.1,.24)
box(scope,'測量器',yellow,-6.14,2.5,3.08,.29,.23,.24)
rod(scope,'望遠鏡',dark,[-6.31,2.54,3.08],[-5.95,2.54,3.08],.067)
const measure=group(bridge,'検測位置の図示')
for(let s of [-1,1])rod(measure,'端のマーク',white,[5.28*s,2.14,1.48],[5.28*s,2.82,1.48],.021)
const distance=rod(measure,'支承間距離の図示',yellow,[-5.28,2.8,1.48],[5.28,2.8,1.48],.026)
const frame=group(bridge,'鋼桁の組立体')
for(const z of [-1.48,0,1.48]){
 box(frame,'主桁の腹板',teal,0,2.792,z,11.26,.81,.055)
 for(const y of [2.369,3.215])box(frame,'主桁のフランジ',rim,0,y,z,11.26,.054,.36)
 for(let j=-4;j<=4;j++){
  const x=j*1.32
  box(frame,'垂直補剛材',teal,x,2.79,z,.037,.8,.297)
  for(let l of [-1,1])for(let k=0;k<4;k++)rod(frame,'補剛材付近のボルト',rim,[x+l*.08,2.54+.157*k,z+.022],[x+l*.08,2.54+.157*k,z+.049],.02,nut)
 }
}
for(let j=-2;j<=2;j++)for(let s of [-1,1]){
 box(frame,'横桁',teal,2.64*j,2.8,s*.74,.065,.51,1.48)
 for(const y of [2.54,3.06])box(frame,'横桁フランジ',rim,2.64*j,y,s*.74,.184,.036,1.48)
 if(j<2)for(const d of [-1,1])rod(frame,'横構',rim,[2.64*j,2.49,s*.74+d*.69],[2.64*j+2.64,2.49,s*.74-d*.69],.037)
}
const crane=group(bridge,'クレーン架設の位置関係'),rig=group(crane,'吊り装置'),wires=[]
{
// 外観を見分けるための模型。機種・寸法・吊り方や設置条件を指定するものではない。
const ochre=metal(0xd8870f,.29,.44),paint=metal(0xf4aa17,.24,.37),edging=metal(0xffcc4b,.27,.38)
const graphite=metal(0x30373c,.44,.51),rubber=metal(0x191b1d,.025,.92),inset=metal(0x0d1518,.09,.66)
const chrome=metal(0xd5dadd,.86,.18),windowTint=metal(0x426876,.42,.14),stripe=metal(0xeb552c,.23,.41)
windowTint.envMapIntensity=1.26
const cb=(n,m,x,y,z,a,b,c)=>box(crane,n,m,x,y,z,a,b,c)
const cylinder=new T.CylinderGeometry(1,1,1,28)
const shaft=(n,m,a,b,r)=>rod(crane,n,m,a,b,r,cylinder)
function panel(name,material,path,z,depth,edge=.014,parent=crane){
 const outline=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)))
 outline.closePath()
 const shape=new T.ExtrudeGeometry(outline,{depth:depth-edge*2,bevelEnabled:edge>0,bevelSize:edge,bevelThickness:edge,bevelSegments:2})
 return mesh(parent,name,shape,material,0,0,z-depth/2+edge)
}
// Lower frame and wheel arches.
cb('走行フレーム',graphite,8.79,3.891,0,4.34,.3,1.18)
cb('車体',ochre,8.79,4.155,0,4.39,.243,1.61)
cb('点検歩廊',graphite,8.79,4.312,0,4.48,.067,1.91)
for(const s of [-1,1]){
 cb('泥よけ',paint,8.79,4.245,s*.925,4.4,.087,.113)
 for(const x of [7.03,10.54])cb('泥よけの垂れ',rubber,x,3.923,s*.774,.05,.605,.367)
 cb('前端部',paint,6.62,4.043,s*.474,.206,.41,.708)
 cb('灯火ケース',graphite,6.51,4.037,s*.586,.038,.183,.367)
 cb('前照灯',white,6.485,4.034,s*.55,.021,.103,.178)
 cb('方向指示器',stripe,6.483,4.033,s*.701,.023,.101,.066)
}
cb('前面グリル',inset,6.502,4.075,0,.064,.26,.79)
for(let i=0;i<3;i++)cb('前面ルーバー',graphite,6.463,4.008+i*.072,0,.026,.023,.784)
cb('バンパー',graphite,6.487,3.783,0,.167,.152,1.71)
cb('ナンバープレート',white,6.395,3.794,.14,.032,.12,.265)
// One shared tread mesh. Sidewall, shoulders and alternating recessed lugs are separate rings.
const tread=(()=>{
 const pts=[],idx=[],bands=[[-.184,.233],[-.184,.339],[-.172,.393],[-.138,.42],[-.045,.429],[-.032,.415],[.032,.415],[.045,.429],[.138,.42],[.172,.393],[.184,.339],[.184,.233]]
 const count=112
 for(let j=0;j<bands.length;j++){
  const [z,r]=bands[j]
  for(let k=0;k<count;k++){
   const a=2*PI*(k+abs(z)*7.4)/count
   const radius=r-(j>=3&&j<=8&&k%4===0?.024:0)
   pts.push(radius*cos(a),radius*sin(a),z)
   if(j>0){
    const l=(j-1)*count+k,q=(j-1)*count+(k+1)%count
    idx.push(l,q,l+count,q,q+count,l+count)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals()
 return geo
})()
for(const x of [7.56,8.934,10.008]){
 shaft('車軸',graphite,[x,3.753,-.72],[x,3.753,.72],.14)
 for(const s of [-1,1]){
  mesh(crane,'タイヤ',tread,rubber,x,3.753,s*.763)
  const hub=(name,m,a,b,r)=>shaft(name,m,[x,3.753,s*a],[x,3.753,s*b],r)
  hub('ホイール',silver,.57,.946,.237)
  hub('ホイール内側',graphite,.945,.954,.192)
  hub('ハブ',ochre,.951,.984,.128)
  hub('ハブキャップ',dark,.981,.997,.068)
  if(s===1)for(let k=0;k<8;k++){
   const a=k*PI/4,x1=x+cos(a)*.101,y=3.753+sin(a)*.101
   rod(crane,'ホイールナット',chrome,[x1,y,.98],[x1,y,1.002],.014,nut)
  }
 }
}
for(const x of [6.837,10.738])for(const s of [-1,1]){
 const z=s*1.748
 cb('敷板',old,x,3.365,z,.626,.09,.624)
 shaft('接地板',graphite,[x,3.41,z],[x,3.472,z],.197)
 shaft('ジャッキロッド',chrome,[x,3.468,z],[x,3.818,z],.078)
 cb('アウトリガー格納部',graphite,x,3.908,s*.597,.292,.269,1.04)
 cb('アウトリガー張出部',silver,x,3.906,s*1.409,.227,.181,.75)
 shaft('ジャッキ筒',paint,[x,3.789,z],[x,4.287,z],.122)
 shaft('端部金具',graphite,[x,4.266,z],[x,4.333,z],.133)
 for(let y of [3.84,4.055])shaft('注意色',stripe,[x,y,z],[x,y+.083,z],.125)
}
// Upper rotating chassis. Sloped windscreen, rubber seals, side mirror and access steps.
shaft('旋回輪',graphite,[8.885,4.33,0],[8.885,4.48,0],.724)
shaft('旋回輪上縁',silver,[8.885,4.449,0],[8.885,4.478,0],.735)
cb('旋回台',paint,8.885,4.585,0,3.22,.227,1.756)
panel('運転室',paint,[[7.27,4.606],[8.49,4.606],[8.49,5.681],[8.41,5.816],[7.55,5.816],[7.235,5.081]],.649,.902,.028)
const front=panel('前面ガラス',windowTint,[[7.235,5.087],[7.515,5.751],[7.48,5.751],[7.2,5.087]],.649,.782,.003)
panel('側窓枠',inset,[[7.304,5.038],[8.455,5.038],[8.455,5.728],[7.586,5.728]],1.122,.036,.006)
panel('側面ガラス',windowTint,[[7.37,5.084],[8.404,5.084],[8.404,5.68],[7.619,5.68]],1.148,.017,.002)
cb('窓柱',graphite,7.987,5.383,1.16,.044,.63,.027)
cb('扉の取手',dark,8.312,4.963,1.117,.136,.034,.022)
cb('庇',edging,7.962,5.826,.649,.994,.062,.989)
cb('天窓',glass,7.91,5.865,.649,.58,.019,.677)
cb('ミラーアーム',graphite,7.344,5.235,1.209,.037,.036,.299)
cb('サイドミラー',inset,7.336,5.27,1.36,.089,.219,.102)
for(let k=0;k<3;k++)cb('ステップ',silver,8.267,3.864+k*.202,1.003,.408,.031,.236)
for(let d of [-1,1])cb('ステップ支柱',graphite,8.267+d*.208,4.053,.984,.034,.505,.128)
cb('機器カバー',ochre,9.227,4.807,.645,1.31,.443,.575)
cb('通気口',inset,9.222,4.81,.939,.888,.281,.019)
for(let j=0;j<9;j++)cb('通気口の桟',graphite,8.873+j*.088,4.81,.953,.037,.277,.021)
panel('カウンターウエイト',graphite,[[9.877,4.633],[10.609,4.633],[10.609,5.335],[10.499,5.498],[9.877,5.498]],0,1.857,.029)
for(let j=0;j<3;j++)cb('後部斜線',edging,10.009+j*.214,5.098,.955,.084,.37,.016).rotation.z=-.379
cb('ウエイト分割線',inset,10.248,4.827,.958,.721,.026,.018)
shaft('巻上ドラム',graphite,[9.587,5.322,-.752],[9.587,5.322,.351],.268)
for(let s of [-.744,.34])shaft('巻上ドラム側板',yellow,[9.587,5.322,s-.025],[9.587,5.322,s+.025],.329)
// Telescoping sections, collars, hydraulic barrel and rod, top sheave.
const heel=V(9.33,4.96,-.23),head=V(0,11.1,0),normal=V(6.14,9.33,0).normalize()
const along=(u,h=0,z=0)=>heel.clone().lerp(head,u).addScaledVector(normal,h).add(V(0,0,z))
function segment(label,m,a,b,width,depth){
 const obj=span(mesh(crane,label,cube,m),a,b,width);obj.scale.z=depth;return obj
}
for(let j=0;j<4;j++){
 const a=[0,.314,.582,.809][j],b=[.314,.582,.809,1][j],w=.565-j*.079
 segment('伸縮ブーム',j===0?paint:j===1?ochre:graphite,along(a),along(b),w,w*.865)
 segment('ブーム端補強帯',j<2?graphite:yellow,along(b-.014),along(b),w+.084,w*.865+.079)
 segment('ブーム上端',j<2?edging:silver,along(a+.007,w*.467,w*.429),along(b-.016,w*.467,w*.429),.028,.02)
}
shaft('起伏シリンダ',ochre,[8.095,4.58,-.188],[6.52,6.39,-.167],.144)
shaft('ロッド',chrome,[6.52,6.39,-.167],[5.6,7.39,-.14],.083)
shaft('ピボット',graphite,[5.6,7.39,-.39],[5.6,7.39,.108],.117)
shaft('ブーム軸',graphite,[9.33,4.96,-.689],[9.33,4.96,.233],.173)
rod(crane,'ドラムからのワイヤ',dark,[9.574,5.591,-.204],[0,11.303,0],.017)
shaft('先端滑車',inset,[0,11.1,-.176],[0,11.1,.176],.208)
for(let s of [-1,1]){
 shaft('先端側板',paint,[0,11.1,s*.178],[0,11.1,s*.213],.19)
 shaft('滑車軸',silver,[0,11.1,s*.208],[0,11.1,s*.229],.064)
 wires.push(rod(crane,'巻上索',dark,[.068*s,11.1,0],[.068*s,6.48,0],.019))
 for(let d of [-1,1]){
  const ax=s*3.38,az=d*1.48
  rod(rig,'吊り索',graphite,[0,5.994,0],[ax,3.331,az],.024)
  rod(rig,'吊り索端の金具',silver,[ax*.957,3.446,az*.957],[ax,3.331,az],.039)
  box(rig,'吊り位置の金具',ochre,ax,3.297,az,.174,.115,.192)
 }
}
panel('フックブロック',paint,[[-.207,6.235],[-.207,6.47],[.207,6.47],[.207,6.235],[.09,6.127],[-.09,6.127]],0,.287,.018,rig)
rod(rig,'滑車軸',graphite,[0,6.335,-.168],[0,6.335,.168],.078)
for(let k of [-1,1])box(rig,'ブロック注意色',inset,.129*k,6.329,.149,.054,.184,.012).rotation.z=-.324
mesh(rig,'フック',new T.TorusGeometry(.093,.034,8,18,PI*1.62),graphite,0,6.046,0).rotation.z=1.47
}

const form=group(bridge,'型枠の模式表示'),bars=group(bridge,'床版の鉄筋'),drain=group(bridge,'排水桝'),deck=group(bridge,'床版コンクリート'),rail=group(bridge,'地覆と防護柵')
for(let side of [-1,1]){
 box(form,'側面型枠',old,0,3.35,side*2.14,11.62,.26,.055)
 box(rail,'地覆',concrete,0,3.565,side*1.96,11.56,.19,.307)
 for(let j=-5;j<=5;j++){
  const x=j*1.086
  box(rail,'支柱基部',dark,x,3.677,side*1.96,.238,.04,.231)
  box(rail,'防護柵支柱',silver,x,4,side*1.96,.074,.66,.085)
 }
 for(const y of [3.84,4.07,4.303])rod(rail,'防護柵横材',silver,[-5.74,y,1.96*side],[5.74,y,1.96*side],.044)
}
for(const [z,w] of [[-1.885,.45],[-.74,1.1],[.74,1.1],[1.885,.45]])box(form,'底面型枠',old,0,3.191,z,11.57,.1,w)
for(let j=-5;j<=5;j++)box(form,'型枠の受材の例',old,j*1.1,3.08,0,.09,.1,4.31)
for(let y of [3.283,3.393]){
 for(let j=-25;j<=25;j++){
  const x=j*.223
  rod(bars,'幅方向の鉄筋',rust,[x,y,-2.04],[x,y,x>4.02&&x<4.59?1.32:2.04],.014)
 }
 for(let j=-9;j<=9;j++){
  const z=j*.22
  const line=(a,b)=>rod(bars,'橋軸方向の鉄筋',rust,[a,y+.03,z],[b,y+.03,z],.014)
  if(z>1.34&&z<1.8){line(-5.64,4.02);line(4.58,5.64)}else line(-5.64,5.64)
 }
}
box(drain,'排水桝本体',dark,4.3,3.27,1.57,.48,.4,.42)
for(let j=0;j<9;j++)box(drain,'格子',silver,4.1+.05*j,3.487,1.57,.024,.03,.405)
const slab=box(deck,'打込み範囲',concrete,0,3.356,0,11.58,.228,4.22)
const level=group(bridge,'高さ確認の図示')
for(let s of [-1,1])for(let j=0;j<10;j++)box(level,'標尺',j%2?white:red,4.85*s,.05+j*.1,1.27,.078,.1,.05)
const stroke=rod(level,'測量範囲の図示',yellow,[-4.85,.77,1.27],[4.85,.77,1.27],.018)
// 接合の例は架設順と独立して表示する。ボルト本数・間隔・回転角は規格値ではない。
const plates=group(joint,'連結板'),bolts=group(joint,'トルシア形高力ボルト'),tips=group(joint,'ピンテール'),lines=group(joint,'マーキング')
for(let s of [-1,1]){
 box(joint,'鋼材',teal,2.61*s,2.2,0,5.18,3.03,.13)
 box(joint,'接触面',silver,1.035*s,2.2,.068,2.03,2.55,.01)
 box(joint,'フランジ',rim,2.61*s,3.76,0,5.19,.17,1.32)
 box(joint,'フランジ',rim,2.61*s,.64,0,5.19,.17,1.32)
}
const outline=new T.Shape()
outline.moveTo(-2.06,-1.29);outline.lineTo(2.06,-1.29);outline.lineTo(2.06,1.29);outline.lineTo(-2.06,1.29);outline.closePath()
for(let j of [-3,-2,-1,1,2,3])for(let k=-1;k<=1;k++){
 const hole=new T.Path(),x=j*.59-Math.sign(j)*.22,y=k*.77
 hole.absarc(x,y,.128,0,PI*2,true);outline.holes.push(hole)
 rod(joint,'孔の奥',black,[x,y+2.2,.073],[x,y+2.2,.076],.126)
}
mesh(plates,'連結板',new T.ExtrudeGeometry(outline,{depth:.139,bevelEnabled:false,curveSegments:16}),metal(0x426877),0,2.2,.0765)
const nuts=[]
for(let j of [-3,-2,-1,1,2,3])for(let k=-1;k<=1;k++){
 const x=j*.59-Math.sign(j)*.22,y=2.2+k*.77
 rod(bolts,'座金',silver,[x,y,.21],[x,y,.27],.24)
 const cap=group(bolts,'ナット',x,y,0);nuts.push(cap)
 rod(cap,'六角ナット',dark,[0,0,.27],[0,0,.506],.201,nut)
 rod(bolts,'ボルト',silver,[x,y,.504],[x,y,.589],.11)
 rod(tips,'ピンテール',dark,[x,y,.588],[x,y,.853],.075)
 box(lines,'座金の印',white,x,y+.205,.275,.025,.06,.01)
 box(cap,'ナットの印',white,0,.144,.508,.026,.078,.013)
 box(lines,'ボルトの印',white,x,y+.087,.594,.025,.044,.012)
}
const baseViews=[
 [[-5.8,6.32,15.5],[-1.26,1.7,0],[-5.28,2.13,1.48]],
 [[-1.47,3.84,4.7],[-5.28,2.14,.85],[-5.28,2.28,1.48]],
 [[-5.6,7.25,20.9],[1.14,5.29,0],[0,3,1.48]],
 [[-3.16,8.15,13.8],[0,3.15,0],[3.96,3.24,1.48]],
 [[1.84,6.33,4.65],[3.65,3.3,1.21],[4.3,3.49,1.57]],
 [[-2,10.94,10.09],[0,3.4,0],[0,3.48,0]],
 [[6.17,6.05,6.9],[3.6,3.59,.54],[4.85,3.87,1.27]],
 [[-4.5,6.5,14],[0,2.8,0],[1.08,3.97,1.96]]
]
const detailViews=[
 [[-2.8,3.51,5.81],[0,2.2,.44],[-.94,2.56,.07]],
 [[1.31,3.25,4.11],[0,2.2,.3],[.37,2.35,.32]],
 [[.98,2.75,2.63],[.37,2.2,.35],[.37,2.2,.59]]
]
const finish=window.bridgeFinish({T,R,S,world,camera,sun,bridge,joint,water,area,crane,frame,rig,host,concrete,old,gravel,teal,rim,dark,silver,yellow,glass,rust,black,barGroup:bars})
// 完成検査では架設機械を外した同じ橋を使用する。既存の工程画面のイベントは登録しない。
if(completed){
 joint.visible=false
 for(const o of [crane,form,bars,level,scope,measure,markers]){if(completed==='guide')o.visible=false;else bridge.remove(o)}
 bridge.name='完成検査と引継ぎ　橋梁上部工の例'
 return {T,R,S,V,world,bridge,camera,mountains,talk,people,rod,box,mesh,group,metal,concrete,old,silver,dark,black,yellow,teal,gravel,rail,drain,frame,deck,finish,scope,markers,measure,bearings,form,bars,crane,level,slab,rig,wires,span,baseViews}
}
// 注目位置を拡大し、ドラッグ後はその画角を保つ。映像用の出力には反映しない。
const field=document.getElementById('construction'),btn=id=>document.getElementById(id)
let zoom=1,drag=null,manual=null,offsetX=0,offsetY=0,lastStage=''
function refresh(){
 host.classList.toggle('magnified',zoom>1)
 btn('less').disabled=zoom===1
 btn('more').disabled=zoom===4
 btn('power').textContent=zoom+'倍'
 btn('resetLens').textContent=zoom===1?'赤い輪を拡大':manual?'注目点に戻す':'全体に戻す'
}
function zoomTo(v){
 zoom=v
 if(v===1)manual=null
 refresh();window.bridgeTimeline.redraw()
}
btn('lens').hidden=false
btn('more').onclick=()=>zoomTo(min(4,zoom+.5))
btn('less').onclick=()=>zoomTo(max(1,zoom-.5))
btn('resetLens').onclick=()=>{const keep=!!manual;manual=null;zoomTo(zoom===1?2:keep?zoom:1)}
btn('expand').onclick=()=>{
 const wide=field.classList.toggle('wide')
 btn('expand').setAttribute('aria-pressed',String(wide))
 btn('expand').textContent=wide?'解説を横に戻す':'大きく表示'
 host.scrollIntoView({block:'start'})
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!document.querySelector('dialog[open]')){
  if(zoom>1)zoomTo(1)
  else if(field.classList.contains('wide'))btn('expand').click()
 }
})
host.addEventListener('pointerdown',e=>{
 if(zoom===1||!e.isPrimary||e.button!==0)return
 host.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,u:offsetX,v:offsetY}
})
host.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id||zoom===1)return
 manual=[drag.u+(drag.x-e.clientX)/zoom/host.clientWidth,drag.v+(drag.y-e.clientY)/zoom/host.clientHeight]
 refresh();window.bridgeTimeline.redraw()
})
host.addEventListener('lostpointercapture',()=>{drag=null})
refresh()
function render(time,detail){
 const w=host.clientWidth,h=host.clientHeight
 if(!w||!h)return
 const ratio=min(window.steelCaptureScale||devicePixelRatio,1.65)
 if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
 const views=detail?detailViews:baseViews,j=min(views.length-1,Math.floor(time/10)),dt=time-10*j
 const t=dt/10
 bridge.visible=!detail;joint.visible=detail;mountains.visible=!detail
 const [eye,at,focus]=views[j].map(p=>V(...p))
 if(detail){
  plates.position.x=0;plates.position.z=1.14*(1-smooth((time-3)/6))
  bolts.visible=tips.visible=time>=10
  tips.visible=time>=10&&time<22
  lines.visible=time>=12.4
  for(const cap of nuts){
   cap.rotation.z=-.96*smooth((time-20)/2)
   cap.children[1].visible=lines.visible
  }
  if(j===0)plates.position.x=2.85*(1-smooth((time-4)/5))
 }else{
  const dy=3.94*(1-smooth((time-21)/7.5))
  people.visible=j===0||j===2||j===7;scope.visible=markers.visible=measure.visible=j===0
  distance.scale.y=10.56*max(.01,smooth((time-1)/5));distance.position.x=-5.28+distance.scale.y*.5
  bearings.visible=j>0
  bearings.position.y=0
  frame.visible=j>=2;frame.position.y=dy
  crane.visible=j===2;rig.position.y=dy
  wires.forEach((o,k)=>{const x=k?.068:-.068;span(o,V(x,11.1,0),V(x,6.48+dy,0),.019)})
  level.visible=j===3||j===6;level.position.y=j===3?3.243:3.471
  form.visible=j===4||j===5;bars.visible=j===4||j===5;drain.visible=j>=4
  deck.visible=j>=5;rail.visible=j===7
  slab.scale.x=11.58*max(.001,smooth((time-50.5)/8.8));slab.position.x=-5.79+.5*slab.scale.x
  if(j===2)focus.y+=dy
  if(j===5)focus.x=slab.position.x+.5*slab.scale.x
  if(j===1)eye.lerp(V(-3.7,3.14,3.18),smooth((dt-2)/7))
  if(j===4)eye.lerp(V(3.48,5.2,3.12),smooth((dt-2)/7))
  if(j===3||j===6){stroke.scale.y=9.7*max(.002,smooth((dt-1)/4));stroke.position.x=-4.85+stroke.scale.y*.5}
  talk.forEach(fn=>fn(dt,0,0,focus))
  if(j===7){
   const s=smooth((dt-2.2)/5)
   eye.lerp(V(6,4.95,6.6),s);at.lerp(V(1.09,3.65,1.6),s)
  }
 }
 if(j&&dt<1.1){
  const f=smooth(dt/1.1)
  const from=!detail&&j===2?V(-3.7,3.14,3.18):!detail&&j===5?V(3.48,5.2,3.12):V(...views[j-1][0])
  eye.lerp(from,1-f);at.lerp(V(...views[j-1][1]),1-f)
 }
 camera.position.copy(eye);camera.aspect=w/h
 camera.fov=(detail?37:j===2?39:42)*min(1.33,max(1,1.49/camera.aspect))
 camera.lookAt(at)
 if(camera.view?.enabled)camera.clearViewOffset()
 camera.updateMatrixWorld();camera.updateProjectionMatrix()
 if(lastStage!==detail+':'+j){
  lastStage=detail+':'+j;manual=drag=null;refresh()
 }
 if(zoom>1&&!window.steelCaptureScale){
  const point=focus.clone().project(camera),margin=.5/zoom
  const center=v=>min(1-margin,max(margin,v))
  offsetX=center(manual?manual[0]:(1+point.x)*.5)
  offsetY=center(manual?manual[1]:(1-point.y)*.5)
  camera.setViewOffset(w,h,(offsetX-margin)*w,(offsetY-margin)*h,w/zoom,h/zoom)
 }
 finish.draw(time,detail);window.stageProjection?.(S,camera,detail)
 const q=focus.project(camera),x=w*(1+q.x)*.5,y=h*(1-q.y)*.5
 pin.hidden=x<16||x>w-16||y<38||y>h-33||q.z>1||dt<1.12&&j>0
 pin.style.left=x+'px';pin.style.top=y+'px'
}
window.bridgeFilm={bridge,joint,mountains,render,renderer:R}
new ResizeObserver(()=>window.bridgeTimeline.redraw()).observe(host);window.bridgeTimeline.redraw()
}catch(err){
 host.append('3Dを開始できません。各工程の解説と原本は閲覧できます。')
 console.error(err)
}
}
if(document.getElementById('shot'))window.createSteelField(document.getElementById('shot'))
