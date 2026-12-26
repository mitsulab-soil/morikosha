// A-01。巡回現場と共通の林縁と道路資材、独立した数量比較用の直線区間。
window.pavingSite=function(host){
 const T=THREE,{sin,cos,abs,min,max,pow,PI}=Math,V=(...a)=>new T.Vector3(...a),S=new T.Scene()
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(45,1,.035,200)
 host.prepend(R.domElement);R.domElement.setAttribute('aria-label','演習図 A-01 山道の舗装表層と建造物の範囲')
 const valley=fieldValley(T,R,S,true),woods=valley.landscape()
 woods.position.set(-3,-.35,-10);S.add(woods)
 const sky=new T.HemisphereLight(0xd6e7ff,0x978468,1.45),sun=new T.DirectionalLight(0xffecd0,3.4)
 sun.position.set(-8,11,5);sun.castShadow=true
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.4,far:42});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.008;sun.shadow.bias=-.00012
 S.add(sun,sky);S.fog=new T.FogExp2(0xa9bfce,.014)
 let seed=47150
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const group=(p,n)=>{const o=new T.Group();p.add(o);o.name=n;return o}
 const place=group(S,'A-01 舗装の数量'),people=group(place,'見学場所')
 const mt=(color,m=0,r=.8)=>new T.MeshStandardMaterial({color,roughness:r,metalness:m,envMap:valley.env,envMapIntensity:.48})
 const metal=mt(0xbcc1c2,.55,.44),line=mt(0xe7e4db),yellow=mt(0xffb335),black=mt(0x282527)
 const asphalt=valley.material(0,1,1,0xbababc,.005),concrete=valley.material(0,0,1,0xefebe7,.014)
 const rock=valley.material(0,1,1,0xb4aca2,.095),earth=valley.material(1,0,1,0xaaa394,.05)
 const grass=valley.material(1,0,1,0x819552,.14)
 const boxGeo=new T.BoxGeometry(1,1,1)
 function mesh(root,name,geo,mat,x=0,y=0,z=0){
  const a=new T.Mesh(geo,mat);a.name=name;a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;root.add(a);return a
 }
 function box(root,name,m,x,y,z,w,h,l){const o=mesh(root,name,boxGeo,m,x,y,z);o.scale.set(w,h,l);return o}
 const clamp=t=>min(1,max(0,t)),sm=t=>clamp(t)**2*(3-2*clamp(t))
 const bend=z=>.038*max(0,-10-z)**2-.025*max(0,z-10)**2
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
 // 単位はm。表層を平面4枚に分け、0.80×0.75の蓋とは重ねない。
 const surface=group(place,'表層の分解図'),marks=group(place,'範囲の表示'),measure=group(place,'平均幅員の表示')
 const matTop=valley.material(0,1,1,0x929698,.009)
 
 const r=-.25,l=-3.25,middle=-1.75
 grid(place,'舗装の周囲',asphalt,93,263,(u,v)=>{
  const z=16-v*40,x=bend(z)+7.9*(u-.5)
  return [x,-.055,z,x*.64,z*.64,.94+.055*cos((x-bend(z))*5)+rnd()*.12]
 })
 function piece(root,label,material,x0,x1,z0,z1){
  const geo=new T.BoxGeometry(x1-x0,.05,z1-z0,Math.ceil((x1-x0)*6),1,Math.ceil((z1-z0)*5))
  const {position:p,normal,uv}=geo.attributes,c=[]
  const x=(x0+x1)*.5,z=(z0+z1)*.5
  for(let i=0;i<p.count;i++){
   const X=x+p.getX(i),Z=z+p.getZ(i),top=normal.getY(i)>.5,t=X-bend(Z)
   const stain=top?.94-.09*cos(4.1*t)+.038*sin(Z*2.5+t)+rnd()*.081:.7+rnd()*.33
   uv.setXY(i,top?X*.64:(X+Z)*2,top?Z*.64:p.getY(i)*2)
   c.push(stain,stain,stain)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
  const materialCopy=material.clone();materialCopy.vertexColors=true
  mesh(root,label,geo,materialCopy,x,-.025,z)
 }
 for(const [x0,x1,z0,z1] of [[l,r,-10,1.425],[l,r,2.175,10],[l,-2.85,1.425,2.175],[-2.05,r,1.425,2.175]])
  piece(surface,'表層 50mm',matTop,x0,x1,z0,z1)
 piece(place,'外側線側',asphalt,-3.95,l,-10,10);piece(place,'中央線側',asphalt,r,3.95,-10,10)
 for(const [a,b] of [[-24,-10],[10,16]])grid(place,'前後の道路',asphalt,48,120,(u,v)=>{
  const z=b+v*(a-b),x=bend(z)+7.9*(u-.5)
  return [x,0,z,x*.64,z*.64,.92+.05*cos(x*4)+.11*rnd()]
 })
 const iron=mt(0x232627,.44,.52),steel=mt(0x8a8981,.64,.4)
 const vault=group(place,'建造物の上面 0.80m×0.75m');vault.position.set(-2.45,0,1.8)
 box(vault,'枠',iron,0,-.04,0,.8,.08,.75)
 box(vault,'縁',steel,0,-.002,0,.754,.012,.706)
 box(vault,'溝',black,0,.003,0,.74,.006,.688)
 box(vault,'鋳鉄の蓋',iron,0,.004,0,.727,.009,.671)
 const hatches=new T.InstancedMesh(boxGeo,steel,17*15),d=new T.Object3D()
 hatches.name='滑り止め';hatches.castShadow=hatches.receiveShadow=true
 for(let j=0;j<15;j++)for(let k=0;k<17;k++){
  d.position.set((k-8)*.04,.009,(j-7)*.042)
  d.scale.set(.036,.005,.008);d.rotation.y=(j+k)%2?.81:-.81;d.updateMatrix()
  hatches.setMatrixAt(j*17+k,d.matrix)
 }
 vault.add(hatches)
 for(const z of [-.31,.31])for(const x of [-.318,.318]){
  mesh(vault,'ボルト穴',new T.CylinderGeometry(.018,.018,.007,16),black,x,.011,z)
  mesh(vault,'ボルト',new T.CylinderGeometry(.011,.011,.011,6),steel,x,.013,z)
 }
 const orange=mt(0xf34b15),white=mt(0xf2f0dc),rubber=mt(0x2f3134)
 for(let j=0;j<=8;j++){
  const post=group(place,'コーン（演習用の目印）');post.position.set(.12,.008,-10+2.5*j)
  box(post,'重し',rubber,0,.021,0,.36,.042,.36)
  for(const [k,a,b] of [[0,0,.23],[1,.23,.33],[0,.33,.43],[1,.43,.53],[0,.53,.64]]){
   const radius=h=>.145-h*.183
   mesh(post,'コーン本体',new T.CylinderGeometry(radius(b),radius(a),b-a,24),k?white:orange,0,.042+(a+b)/2,0)
  }
 }
 const shine=new T.MeshBasicMaterial({color:0xffd764}),blue=new T.MeshBasicMaterial({color:0x61f3ed})
 for(const x of [l,r])box(marks,'区間の側辺',shine,x,.018,0,.047,.009,20)
 for(const z of [-10,10])box(marks,'端部',shine,middle,.018,z,3,.009,.063)
 box(measure,'幅の寸法線',blue,middle,.018,3.72,3,.008,.047)
 for(const s of [-1,1])for(const v of [-1,1])box(measure,'矢印',blue,middle+s*1.376,.022,3.72+v*.071,.264,.01,.036).rotation.y=s*v*.59
 const rim=group(place,'建造物の寸法表示')
 for(const x of [-2.85,-2.05])box(rim,'蓋の幅',shine,x,.019,1.8,.012,.003,.75)
 for(const z of [1.425,2.175])box(rim,'蓋の延長',shine,-2.45,.019,z,.8,.003,.012)
 const tint=mesh(marks,'図上の範囲',new T.PlaneGeometry(3,20),new T.MeshBasicMaterial({color:0xfeb936,transparent:true,opacity:.11,depthWrite:false}),middle,.014,0)
 tint.rotation.x=-PI/2;tint.castShadow=false
 const depth=group(surface,'厚さの寸法表示')
 box(depth,'仕上り厚の線',blue,-2.49,-.025,10.004,.008,.05,.003)
 for(const y of [0,-.05])box(depth,'仕上り厚の端',blue,-2.49,y,10.005,.06,.004,.004)
 for(const x of [-3.46,0,3.46]){
  grid(place,x?'外側線':'中央線',x?line:yellow,1,180,(u,v)=>{
   const z=16-40*v
   return [bend(z)+x+(u-.5)*.135,.006,z,u,z,.81+rnd()*.18]
  })
 }
 for(const side of [-1,1]){
  grid(place,'路肩',earth,12,168,(u,v)=>{
   const z=16-40*v
   return [bend(z)+side*(3.94+2.1*u),-.01+.014*rnd(),z,u,z*.53,.75+rnd()*.4]
  })
 }
 const gutter=grid(place,'山側の排水路',concrete,4,175,(u,v)=>{
  const z=16-40*v
  return [bend(z)+[3.95,4.07,4.1,4.53,4.6][u*4],[.06,.06,-.13,-.13,.06][u*4],z,u,z*.54]
 })
 const tube=new T.CylinderGeometry(.063,.063,.9,12),reflector=new T.CylinderGeometry(.057,.057,.023,20)
 const rise=(d,z)=>.055+d*(.96+.09*sin(z*.8)+.073*sin(z*.39+d*2))+.08*sin(9*d+z)*min(1,d)
 grid(place,'植生と露岩の斜面',grass,83,220,(u,v)=>{
  const z=16-40*v,d=11*u,x=bend(z)+4.57+d
  return [x,rise(d,z),z,x*.49,z*.45,.53+.26*sin(11*u+z)+rnd()*.52]
 })

 grid(place,'谷側の斜面',grass,35,80,(u,v)=>{
  const z=16-40*v,x=bend(z)-5.3-u*24
  return [x,-.04-1.5*sin(u*4)+u*2*sin(z*.32),z,x*.3,z*.3]
 })
 // 沿道の波形の防護柵、支柱、反射部。
 for(let j=0;j<18;j++){
  let z=12-j*2.05,x=bend(z)-4.08
  mesh(place,'防護柵の支柱',tube,metal,x,.435,z)
  if(j%3===0){
   box(place,'反射器の台座',metal,x,.964,z,.054,.24,.04)
   mesh(place,'反射器',reflector,yellow,x,1.035,z+.034).rotation.x=PI/2
  }
 }
 grid(place,'波形の防護柵',metal,16,174,(u,v)=>{
  const z=13-36*v
  return [bend(z)-3.98+.047*sin(4*PI*u),.48+.32*u,z,u,z]
 })
 const shapes=Array.from({length:10},()=>{
  const g=new T.DodecahedronGeometry(1,1),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=.93+.097*sin(x*9+y*7)+.068*cos(y*5+z*7)
   p.setXYZ(i,x*r,(y+.09*x)*r,z*r)
  }
  g.computeVertexNormals();return g
 })
 function stones(root,label,count,fn,mat=rock){
  for(let i=0;i<shapes.length;i++){
   const o=new T.InstancedMesh(shapes[i],mat,Math.ceil(count/shapes.length)),d=new T.Object3D()
   o.name=label;o.castShadow=o.receiveShadow=true;root.add(o)
   for(let j=0;j<o.count;j++){
    const [x,y,z,w,h,l]=fn(j*10+i)
    d.position.set(x,y,z);d.scale.set(w,h,l);d.rotation.set(.17*rnd(),rnd()*6.28,.3*rnd());d.updateMatrix()
    o.setMatrixAt(j,d.matrix);o.setColorAt(j,new T.Color().setScalar(.48+rnd()*.87))
   }
  }
 }
 stones(place,'斜面の岩肌',620,()=>{
  const d=rnd()*5+.38,z=rnd()*34-20,r=.13+pow(rnd(),2)*min(1.65,d)
  return [bend(z)+4.59+d,rise(d,z)-.24*r,z,r*.91,r*1.18,r]
 })
 // 林縁の樹木を同じ枝葉データから追加し、曲線の先を林に収める。
 for(const tree of woods.children.filter(o=>o.isInstancedMesh)){
  const a=new T.InstancedMesh(tree.geometry,tree.material,94),d=new T.Object3D()
  a.name='沿道の'+tree.name;place.add(a);a.castShadow=a.receiveShadow=true
  const bush=tree.name==='低木',type=tree.name==='幹'?0:1
  for(let i=0;i<a.count;i++){
   const z=12-34*(i*.618034%1),side=i%2?1:-1,k=.5+.5*sin(i*556.739)
   const x=bend(z)+(side>0?7+3*k:-(z< -7||z>9?7.2:12.6)-k*6),h=bush?.86+k*.9:2.4+k*4
   d.position.set(x,side>0?rise(x-bend(z)-4.57,z)-.36:-1.32,z)
   d.scale.set(h*.91,h,h*.91);d.rotation.y=i;d.updateMatrix();a.setMatrixAt(i,d.matrix)
   if(type)a.setColorAt(i,new T.Color().setScalar(.43+.67*k))
  }
 }
 // 路肩の草を一つのジオメトリに束ねる。
 const blades=[],colors=[]
 for(let i=0;i<1620;i++){
  const z=rnd()*28-17,d=rnd()**2*3.1+.12,side=rnd()<.57?1:-1
  const x=bend(z)+(side===1?4.64+d:-4.2-.38*d)
  const h=side===1?rise(d,z):0
  if(side<0&&z>1&&z<5)continue
  const hue=new T.Color(rnd()<.82?0x728232:0xbb9e68).multiplyScalar(.51+rnd()*.66)
  for(let j=0;j<10;j++){
   const dx=(rnd()-.5)*.28,dz=(rnd()-.5)*.28,len=(.09+rnd()*.38)*(side<0?.61:1)
   blades.push(x+dx,h-.038,z+dz,x+dx+.016,h-.03,z+dz+.014,x+dx*1.9,h+len,z+dz*1.75)
   for(const c of [.47,.53,1.45])colors.push(hue.r*c,hue.g*c,hue.b*c)
  }
 }
 for(let i=0;i<2950;i++){
  const z=rnd()*35-21,u=rnd()**1.6*.22
  const x=bend(z)-5.3-u*24,h=-.075-1.5*sin(u*4)+u*2*sin(z*.32)
  const shade=new T.Color(rnd()<.52?0x739044:0xa0a349).multiplyScalar(.44+rnd()*.64)
  for(let k=0;k<8;k++){
   const dx=(rnd()-.5)*.31,dz=(rnd()-.5)*.31,len=.14+.42*rnd()
   blades.push(x+dx,h,z+dz,x+dx+.024,h,z+dz+.009,x+dx*1.8+.024,h+len,z+dz*1.7)
   for(const f of [.52,.44,1.44])colors.push(shade.r*f,shade.g*f,shade.b*f)
  }
 }
 const tufts=new T.BufferGeometry()
 tufts.setAttribute('position',new T.Float32BufferAttribute(blades,3));tufts.setAttribute('color',new T.Float32BufferAttribute(colors,3));tufts.computeVertexNormals()
 mesh(place,'路肩の草むら',tufts,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})).castShadow=false
 const guides=sitePresenters(T,people)
 people.children.forEach((o,i)=>{o.position.set(-4.42-i*.69,.011,1.75+i*1.23);o.scale.setScalar(1.27)})
 const views=[
 [[-3.48,6.1,17.66],[-1.75,.01,.25]],
 [[-1.76,18.32,.04],[-1.75,0,0]],
 [[-1.92,4.56,7.99],[-1.75,0,3.72]],
 [[-2.78,.62,10.55],[-2.49,.48,10]],
 [[-2.62,1.33,2.62],[-2.45,0,1.8]],
 [[-1.77,17.82,.04],[-1.75,0,0]]
 ]
 const cues=[[[-1.75,.04,10],[-1.75,.04,-10]], [[-1.75,.04,10],[-1.75,.04,-10]],[[l,0,3.72],[r,0,3.72]],[[-2.49,.48,10]],[[-2.45,.02,1.8]],[[-1.75,0,10],[-1.75,0,-10]]]
 function draw(t,scale){
  const w=host.clientWidth,h=host.clientHeight,ratio=scale||min(devicePixelRatio,1.55)
  if(!w||!h)return
  if(R.domElement.width!==Math.floor(w*ratio)||R.domElement.height!==Math.floor(h*ratio)){R.setPixelRatio(ratio);R.setSize(w,h,false)}
  const i=min(5,Math.floor(t/8)),dt=t-i*8,a=sm((dt-.25)/4.2)
  const eye=V(...views[i][0]),at=V(...views[i][1])
  cam.aspect=w/h;cam.fov=42
  if(i===0){eye.y+=2.33*(1-a);eye.z+=1.4*(1-a);at.z+=4.75}
  if(i===1||i===5){eye.y+=1.5*(1-a);eye.x=at.x-.01;eye.z=at.z+.001;cam.fov=2*Math.atan(12.2/(eye.y*cam.aspect))*180/PI}
  if(i===2){eye.y+=1.61*(1-a);eye.x-=1.1*(1-a);at.x-=.39}
  if(i===3){eye.y+=.96*(1-a);eye.z+=1.96*(1-a);at.y-=.43*(1-a)}
  if(i===4){eye.y+=1.29*(1-a);eye.z+=.71*(1-a)}
  marks.visible=i<3||i===5;measure.visible=i===2;depth.visible=i===3;rim.visible=i===4
  surface.position.y=i===3?.505*sm(dt/2.6):0
  if(i===1||i===5)cam.up.set(1,0,0);else cam.up.set(0,1,0)
  cam.position.copy(eye);cam.lookAt(at);cam.updateProjectionMatrix()
  const point=V(...cues[i][0])
  guides.forEach(fn=>fn(dt,0,0,point))
  R.render(S,cam);window.stageProjection?.(S,cam,typeof tablet!=='undefined'&&tablet.visible)
  for(const [j,id] of ['pin','pin2'].entries()){
   const pin=document.getElementById(id),key=cues[i][j]
   if(!key||i===3||i===4||dt<1.08){pin.hidden=true;continue}
   const p=V(...key).project(cam)
   pin.hidden=abs(p.x)>.92||abs(p.y)>.82||p.z>1
   pin.style.left=(p.x+1)*50+'%';pin.style.top=(1-p.y)*50+'%'
  }
 }
 return {place,woods,draw,canvas:R.domElement}
}
