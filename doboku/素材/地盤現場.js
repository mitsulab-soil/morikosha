// G-01。実在地の計測値を含まない照査用の合成断面。
window.groundSite=function(host){
 const T=THREE,{sin,cos,abs,min,max,pow,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.035,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','演習図 G-01 推定岩盤線と現地の比較')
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
 const place=group(S,'G-01 地盤の照査'),people=group(place,'見学場所')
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
 const {plan,field,crest}=profileG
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
 grid(place,'岩盤面',rock,610,104,(u,v)=>{
  const x=X(u),y=field(x)*(1-v)-.05*v,[z,c]=stone(x,y)
  return [x,y,z,x*.84,y*.84,max(.08,c*(.41+.59*sm(y*3)))]
 })
 grid(place,'表土',soil,610,82,(u,v)=>{
  const x=X(u),y=field(x)*v+crest(x)*(1-v)
  const cut=.15*noise(x*2,y*1.3)+.065*noise(x*12,y*4)+.04*noise(x*21,y*2)
  const z=v===1?stone(x,y)[0]:rear(x,y)+cut+.16+.032*noise(x*14,y*2)+.059*noise(x*4.3,y*4.7)
  return [x,y,z,x*.43,y*.51,(.72+.46*noise(x*.7,y*3)+.26*noise(2*x,y*9)+.17*rnd()+cut)*(.38+.62*sm((y-field(x))*4))*(.27+.73*sm((crest(x)-y)*2.5))]
 })
 grid(place,'尾根の草地',grass,210,40,(u,v)=>{
  const x=X(u),y=crest(x),z=rear(x,y)+.49-v*11
  return [x,y-.08+.11*noise(x*4,z*3)+v*(4.34-y)+.23*sin(v*PI),z,x*.65,z*.65,.69+.41*rnd()]
 })
 grid(place,'作業面',dirt,222,180,(u,v)=>{
  const x=(u-.5)*63,z=v*24-4
  const track=sm(14*(.35-abs(abs(z-2.35)-1.09)))
  return [x,.02*noise(x*4,z*6)-.015*track,z,x*.53,z*.53,(.76+.21*noise(x*1.4,z*2)+.15*rnd()-track*(.21+.095*cos(39*x+abs(z-2.35)*10)))*(.37+.63*sm(z*1.35))]
 })
 // 礫と草を結合して描画回数を抑える。地表と同じ高さ関数に沿わせる。
 function scatter(label,count,mat,make,fn){
  const inst=new T.InstancedMesh(make,mat,count),o=new T.Object3D()
  inst.name=label;inst.castShadow=inst.receiveShadow=true;place.add(inst)
  for(let i=0;i<count;i++){
   const [x,y,z,w,l,d,tilt,tone]=fn(i)
   o.position.set(x,y,z);o.rotation.set(tilt,rnd()*6.28,rnd()*.37);o.scale.set(w,l,d);o.updateMatrix()
   inst.setMatrixAt(i,o.matrix);inst.setColorAt(i,new T.Color().setScalar(tone))
  }
 }
 scatter('岩片',1780,rock,new T.DodecahedronGeometry(1),i=>{
  const x=18*rnd()-9,z=.07+pow(rnd(),2)*1.49,w=(.03+.4*pow(rnd(),3))/(.8+z*1.6)
  return [x,w*.12,z,w,w*(.27+rnd()*.56),w*.66,rnd()*.84,.38+rnd()*.54]
 })
 scatter('砂礫',1540,soil,new T.OctahedronGeometry(1),()=>{
  const w=.012+.049*pow(rnd(),3)
  return [17*rnd()-8.5,.003,1.12+6*rnd(),w,w*.39,w*.78,rnd()*.39,.54+rnd()*.69]
 })
 scatter('草むら',5400,mt(0x88a645),new T.ConeGeometry(1,1,3),()=>{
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
 const station=group(place,'測量機')
 station.position.set(2.85,.012,4.88);station.rotation.y=1.16
 for(let i=0;i<3;i++){
  const a=i*PI*2/3+.2,v=V(sin(a)*.61,0,cos(a)*.61),top=V(sin(a)*.09,1.33,cos(a)*.09)
  const foot=t=>v.clone().lerp(top,t)
  pole(station,'脚の先端',black,v,foot(.11),.006,.034)
  pole(station,'脚',metal,foot(.11),foot(.56),.023)
  for(const side of [-1,1]){
   const off=V(.024*cos(a)*side,0,-.024*sin(a)*side)
   pole(station,'脚の支柱',yellow,foot(.39).add(off),top.clone().add(off),.017)
  }
  pole(station,'締付部',black,foot(.36),foot(.4),.049)
 }
 for(const [y,r,m] of [[1.34,.14,metal],[1.38,.11,black],[1.42,.106,yellow]])pole(station,'台座',m,V(0,y,0),V(0,y+.044,0),r)
 for(const s of [-1,1])box(station,'支持部',yellow,.094*s,1.57,0,.067,.28,.15)
 box(station,'取手',black,0,1.726,0,.217,.026,.04)
 pole(station,'望遠鏡',line,V(0,1.594,-.134),V(0,1.594,.099),.062)
 pole(station,'接眼部',black,V(0,1.594,.1),V(0,1.594,.163),.036)
 box(station,'操作部',black,0,1.47,.104,.209,.095,.046)
 box(station,'表示',mt(0x87b9c1),-.034,1.47,.13,.113,.075,.01)
 for(let i=0;i<9;i++)box(station,'操作キー',line,.045+.02*(i%3),1.445+.022*Math.floor(i/3),.13,.015,.013,.009)
 const staff=group(place,'標尺')
 staff.position.set(-3.85,.009,1.9)
 box(staff,'尺',line,0,1.6,0,.098,3.2,.047)
 const red=mt(0xba3121)
 for(let k=0;k<32;k++){
  const mat=k%10<5?red:black
  box(staff,'目盛',mat,-.031,.05+k*.1,.024,.031,.091,.005)
  for(let j=0;j<5;j++)box(staff,'目盛',mat,-.006,.011+k*.1+.02*j,.024,.059,.01,.006)
 }
 const initial=group(place,'当初の推定岩盤線'),actual=group(place,'現地の線')
 const ink=color=>new T.MeshBasicMaterial({color,toneMapped:false})
 const trace=(parent,fn,col,dash)=>{
  const m=ink(col),base=ink(0x26261e)
  for(let k=0;k<(dash?30:1);k++){
   const left=dash?-6+k*.4:-6,len=dash?.255:12
   const pts=Array.from({length:dash?7:241},(_,j)=>{
    const x=left+len*j/(dash?6:240),y=fn(x);return V(x,y,rear(x,y)+.448)
   })
   for(const rim of [true,false]){
    const path=new T.CatmullRomCurve3(pts.map(v=>v.clone().add(V(0,0,rim?-.029:0))))
    const o=mesh(parent,'照合線',new T.TubeGeometry(path,pts.length-1,rim?.029:.021,6),rim?base:m)
    o.castShadow=o.receiveShadow=false
   }
  }
 }
 trace(initial,plan,0xffdb55,true);trace(actual,field,0x6df8ff,false)
 const guides=sitePresenters(T,people)
 people.children.forEach((o,i)=>{o.position.set(-2.75+i*1.07,.013,4.29+i*.34);o.scale.setScalar(1.45)})
 const views=[
 [[-2.2,2.44,13.2],[0,2.47,0]],
 [[2.27,2.08,5.76],[.8,2.31,-1.2]],
 [[.8,2.4,7.94],[.8,2.3,-1.1]],
 [[-5.4,2.42,9.94],[-.93,1.7,.99]],
 [[-2.8,2.62,5.3],[-.9,1.98,-.7]],
 [[3.66,3.28,12.1],[.3,2.22,-.38]]]
 function draw(t,scale,mode,turn,probe){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.55)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(5,Math.floor(t/8)),dt=t-i*8,a=sm(dt/5)
  const eye=V(...views[i][0]),at=V(...views[i][1])
  cam.aspect=w/h;cam.fov=44+max(0,1.5-cam.aspect)*21
  eye.z+=1.49*(1-a);eye.x+=(i%2?-1:1)*(1-a)*1.48;eye.y+=.72*(1-a)
  if(i===0&&w<490)eye.y+=1.14
  if(probe!=null){
   const focus=profileG.at(i,probe),y=(plan(focus)+field(focus))*.5
   at.set(focus,y,rear(focus,y)+.448)
   eye.set(focus,y+.5,at.z+3.4)
  }
  eye.sub(at).applyAxisAngle(V(0,1,0),turn).add(at)
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  initial.visible=mode===0||mode===2;actual.visible=mode===1||mode===2
  const x=profileG.at(i,probe),p=fn=>V(x,fn(x),rear(x,fn(x))+.448)
  guides.forEach(fn=>fn(dt,0,0,p(mode===0?plan:field)))
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)
  for(const [j,id] of ['pin','pin2'].entries()){
   const pin=document.getElementById(id),point=p(j?field:plan).project(cam)
   pin.hidden=!(j?actual:initial).visible||(dt<1.08&&probe==null)||abs(point.x)>.93||abs(point.y)>.8||point.z>1
   pin.style.left=(point.x+1)*50+'%';pin.style.top=(1-point.y)*50+'%'
  }
 }
 return {place,woods,draw,canvas:R.domElement}
}
