// 写真を用いない現場の景観。胡蝶島の「樹冠での明暗・空の反射・暖色の日光と寒色の遠景」を小規模な現場に合わせたもの。
window.fieldValley=function(T,R,S,steel=false){
 const {sin,cos,abs,pow,PI,exp}=Math, V=(...p)=>new T.Vector3(...p), C=n=>new T.Color(n)
 let seed=3874
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const source=Float32Array.from({length:65536},()=>rnd()-.5)
 function noise(x,y,d=256,e=d){
  const a=Math.floor(x),b=Math.floor(y)
  let u=x-a,v=y-b;u*=u*(3-2*u);v*=v*(3-2*v)
  const i=a&(d-1),j=(a+1)&(d-1),k=(b&(e-1))*256,l=((b+1)&(e-1))*256
  return (1-v)*((1-u)*source[i+k]+u*source[j+k])+v*((1-u)*source[i+l]+u*source[j+l])
 }
 const grain=(u,v,k)=>noise(u*k,v*k,k)
 function pixels(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const ctx=c.getContext('2d'),p=ctx.createImageData(w,h),a=p.data
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4)paint(a,i,x/w,y/h),a[i+3]=255
  ctx.putImageData(p,0,0)
  let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
 }
 const cache=[]
 function material(x,y,repeat,tint,height){
  const n=y*2+x,[red,green,blue,gain]=[[119,123,126,1],[174,142,111,.96],[128,126,119,.94],[193,191,180,.48],[161,163,161,.18]][n]
  cache[n]??=pixels(512,512,(a,i,u,v)=>{
   if(n===4)v*=4
   const low=grain(u,v,4)*.5+grain(u,v,8)*.4+grain(u,v,16)*.31
   const mid=grain(u,v,32)*.52+grain(u,v,64)*.44+grain(u,v,128)*.38
   const fine=grain(u,v,256),graininess=rnd()-.5
   let val=(low*(n===0?25:49)+mid*(n===2?74:42)+fine*63+graininess*79)*gain
   if(n===0)val+=Math.sign(fine)*fine*fine*95
   if(n===1||n===2)val+=Math.min(0,abs(fine+.39*mid)-.09)*280
   if(n===3)val+=noise(u*128,v*8,128,8)*17+noise(u*32,v*2,32,2)*25-10*(v<.002)
   a[i]=red+val;a[i+1]=green+val;a[i+2]=blue+val
  })
  let map=cache[n].clone();map.colorSpace=T.SRGBColorSpace;map.repeat.set(repeat,repeat);map.needsUpdate=true
  const bumpMap=map.clone();bumpMap.colorSpace=T.NoColorSpace;bumpMap.needsUpdate=true
  return new T.MeshStandardMaterial({map,bumpMap,bumpScale:height,color:tint,roughness:n===4?.17:.89,metalness:n===4?.25:.015})
 }
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02
 S.fog=new T.FogExp2(0xb4cad9,.019)
 const sky=pixels(steel?2048:1024,steel?1024:512,(a,i,u,v)=>{
  const h=Math.max(0,.5-v)*Math.PI,k=Math.min(1,h*1.95)**.55
  let cloud=grain(u,v*2,8)*.53+grain(u,v*2,16)*.47+grain(u,v*2,32)*.36+grain(u,v*2,64)*.18+grain(u,v*2,128)*.1
  if(steel)cloud+=.14*noise(335*u,845*v)+.088*noise(680*u,1940*v)+.038*noise(1100*u,1830*v)
  const c=Math.min(1,Math.max(0,(cloud-(steel?.142:.08))*4))*Math.min(1,15*h)
  const glow=50*exp(-62*((u-.32)**2+(v-.39)**2))
  a[i]=188-k*118+c*119+glow;a[i+1]=213-k*71+c*79+glow;a[i+2]=228-k*34+c*43+glow
  if(steel){a[i]=166-k*132+c*88+glow;a[i+1]=194-k*94+c*73+glow;a[i+2]=220-k*66+c*55+glow}
  if(v>.5)a[i]=a[i+1]=a[i+2]=85
 })
 sky.mapping=T.EquirectangularReflectionMapping;sky.colorSpace=T.SRGBColorSpace
 S.background=sky
 const pmrem=new T.PMREMGenerator(R),env=pmrem.fromEquirectangular(sky).texture;pmrem.dispose()
 function landscape(){
  const root=new T.Group();root.name='流域の樹林と稜線';S.add(root)
  function mesh(geo,mat,name){
   const m=new T.Mesh(geo,mat);m.name=name;m.receiveShadow=true;root.add(m);return m
  }
  function land(w,h,sample,name,params={}){
   const geo=new T.PlaneGeometry(1,1,w,h),pos=geo.attributes.position,colors=[],uv=geo.attributes.uv
   for(let i=0;i<pos.count;i++){
    const [x,y,z,c,s,t]=sample(uv.getX(i),uv.getY(i))
    pos.setXYZ(i,x,y,z);colors.push(c.r,c.g,c.b);if(s!=null)uv.setXY(i,s,t)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
   return mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,...params}),name)
  }
  const forestMap=steel?pixels(512,512,(a,i,u,v)=>{
   const k=185+56*grain(u,v,8)+57*grain(u,v,64)+94*grain(u,v,128)+69*grain(u,v,256)+52*(rnd()-.5)
   a[i]=k;a[i+1]=k+6;a[i+2]=k+2
  }):null
  if(steel){forestMap.repeat.set(9,1.5);forestMap.colorSpace=T.SRGBColorSpace}
  for(let j=0;j<3;j++){
   const r=[37,63,93][j],peak=(steel?[8,13.5,21]:[6.1,11.5,18])[j]
   land(420,20,(u,v)=>{
    const a=(u-.5)*3.95,k=a*2.7+j*4.06
    const top=peak*(1+.4*noise(k,23)+.26*noise(3*k,8)+.15*noise(9*k,4)+.084*noise(27*k,52)+.028*noise(153*k,20))
    const rad=r-(1-v)*r*.42+2.7*noise(k*4,v*2)+.8*noise(k*19,v*12)
    const c=C([0x3f523c,0x375245,0x2c4551][j]).multiplyScalar(.6+v*.46+.38*noise(k*11,v*9)+.41*rnd())
    return [sin(a)*rad,top*v-1.65+.35*rnd(),-cos(a)*rad,c]
   },'山並み '+(j+1),steel?{map:forestMap,bumpMap:forestMap,bumpScale:.24}:{})
  }
  const bend=z=>Math.max(0,-z-12)*.42
  const channel=(x,z)=>Math.max(0,Math.min(1,(2.55-abs(x-bend(z)))*1.06,(-z-10)*.63,(21+z)*.68))
  const ground=(x,z)=>steel?base(x,z)*(1-channel(x,z))-.62*channel(x,z):base(x,z)
  const base=(x,z)=>-.08+Math.max(0,-z-12.5)*(.34+.36*noise(x*.12,z*.14))+.12*noise(x*.7,z*.8)
  land(160,46,(u,v)=>{
   let x=(u-.5)*83,z=-11.8-v*31
   return [x,ground(x,z),z,C(0x596237).multiplyScalar(.68+rnd()*.44),x,z]
  },'林床')
  // 樹冠は三次元の枝と葉群。葉は枝先に重ねた小葉の透過テクスチャで描き、樹種ごとに一括描画。
  const leaf=document.createElement('canvas');leaf.width=leaf.height=256
  const b=leaf.getContext('2d')
  for(let j=0;j<19;j++){
   let th=j*2.4,x=128+cos(th)*rnd()*78,y=128+sin(th)*rnd()*79
   b.strokeStyle='#645b3e';b.lineWidth=2;b.beginPath();b.moveTo(128,128);b.lineTo(x,y);b.stroke()
   for(let i=0;i<61;i++){
    const a=rnd()*PI*2,d=42*rnd(),f=118+Math.floor(137*rnd())
    b.fillStyle='rgb('+f+','+f+','+(f*.93)+')';b.beginPath();b.ellipse(x+cos(a)*d,y+sin(a)*d,2+rnd()*6,1+rnd()*3,a,0,PI*2);b.fill()
   }
  }
  const leafMap=new T.CanvasTexture(leaf);if(steel)leafMap.colorSpace=T.SRGBColorSpace
  const foliage=new T.MeshLambertMaterial({color:0xffffff,map:leafMap,alphaTest:.29,side:T.DoubleSide,vertexColors:true})
  const bark=new T.MeshLambertMaterial({color:0x4b3b2a})
  const trunk=new T.CylinderGeometry(.011,steel?.023:.05,.78,6).translate(0,.39,0)
  for(let j=0;j<4;j++){
   const conifer=j===2, bush=j===3
   const pos=[],norm=[],uv=[],colors=[],indices=[]
   for(let i=0;i<(bush?26:84);i++){
    const a=i*2.4,d=i/(bush?26:84),q=conifer?(.18*(1-d)):.21*Math.sqrt(1-(2*d-1)**2),l=q*(.48+.61*rnd())
    const x=l*cos(a),y=.34+d*.67,z=l*sin(a),s=.168+rnd()*.125
    const n=V(cos(a),rnd()*.67+.18,sin(a)).normalize(),lat=V(-sin(a),0,cos(a)),up=V().crossVectors(n,lat).normalize()
    const tint=C([0x537544,0x6d863f,0x3a6047,0x899c4a][j]).multiplyScalar((.45+d*.56)*(.65+.75*rnd()))
    for(let [xx,yy] of [[0,0],[1,0],[1,1],[0,1]]){
     const p=V(x,y,z).addScaledVector(lat,(xx-.5)*s).addScaledVector(up,(yy-.5)*s)
     pos.push(...p.toArray());norm.push(...n.toArray());uv.push(xx,yy);colors.push(tint.r,tint.g,tint.b)
    }
    const t=i*4;indices.push(t,t+1,t+2,t,t+2,t+3)
   }
   let geo=new T.BufferGeometry();for(const [key,p,k] of [['position',pos,3],['normal',norm,3],['uv',uv,2],['color',colors,3]])geo.setAttribute(key,new T.Float32BufferAttribute(p,k));geo.setIndex(indices)
   let count=steel?(bush?290:208):(bush?245:94)
   const stems=new T.InstancedMesh(trunk,bark,count),canopy=new T.InstancedMesh(geo,foliage,count)
   stems.name='幹';canopy.name=conifer?'針葉樹':bush?'低木':'広葉樹';root.add(stems,canopy)
   for(let i=0;i<count;i++){
    let x=(rnd()-.5)*(bush?47:65),z=bush?-12.05-rnd()*3:-13.4-rnd()*(steel?12:8),h=bush?.46+rnd()*.97:1.8+rnd()*(abs(x)<4?1.55:4.7)
    if(steel&&channel(x,z)>.03)x=bend(z)+(x<bend(z)?-1:1)*(2.82+abs(x-bend(z)))
    if(steel)canopy.setColorAt(i,new T.Color().setScalar(.36+rnd()*.65))
    const o=new T.Object3D();o.position.set(x,ground(x,z)-.14,z);o.rotation.y=rnd()*6.28;o.scale.set(h*(bush?1.8:1),h,h*(bush?1.8:1));o.updateMatrix()
    stems.setMatrixAt(i,o.matrix);canopy.setMatrixAt(i,o.matrix)
   }
  }
  return root
 }

 // 水面からの反射像を同じ地形・堤体から算出。外部画像は使用しない。
 const reflected=new T.WebGLRenderTarget(steel?768:640,steel?480:360)
 const mirror=new T.PerspectiveCamera(),reflection=new T.Matrix4(),clip=[new T.Plane(V(0,1,0),.166)]
 function reflectionSurface(m){
  m.onBeforeCompile=shader=>{
   shader.uniforms.valleyMirror={value:reflected.texture}
   shader.uniforms.valleyProject={value:reflection}
   shader.vertexShader='varying vec3 valleyPos;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvalleyPos=(modelMatrix*vec4(transformed,1.)).xyz;')
   shader.fragmentShader='varying vec3 valleyPos;\nuniform sampler2D valleyMirror;\nuniform mat4 valleyProject;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',[
    'vec4 projected=valleyProject*vec4(valleyPos,1.);',
    'vec2 texCoord=0.5+0.5*projected.xy/projected.w;',
    'vec2 q=valleyPos.xz;',
    'vec2 wave=texture2D(bumpMap,q*vec2(.23,.62)).rr-.5;',
    'wave.x=texture2D(bumpMap,q*vec2(.091,.26)).r-.5;',
    'texCoord+=wave*vec2(.22,.5)+vec2(.002,.004)*sin(q.x*13.+q.y*35.);',
    'vec3 colorMirror=texture2D(valleyMirror,clamp(texCoord,.001,.999)).rgb;',
    'float incidence=abs(normalize(cameraPosition-valleyPos).y);',
    'float fresnel=.32+.57*pow(1.-incidence,3.);',
    'outgoingLight=mix(outgoingLight*.52,colorMirror*.86,fresnel);',
    '#include <opaque_fragment>'
   ].join('\n'))
  }
 }
 function reflect(cam,look,river){
  const height=river.position.y+river.geometry.parameters.height*.5
  mirror.copy(cam);mirror.position.y=height*2-cam.position.y;mirror.lookAt(look.x,height*2-look.y,look.z)
  mirror.updateMatrixWorld();reflection.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  const previous=R.getRenderTarget(),planes=R.clippingPlanes,auto=R.shadowMap.autoUpdate
  river.visible=false;R.setRenderTarget(reflected);R.clippingPlanes=clip;R.shadowMap.autoUpdate=false
  try{R.render(S,mirror)}finally{river.visible=true;R.setRenderTarget(previous);R.clippingPlanes=planes;R.shadowMap.autoUpdate=auto}
 }
 return {env,material,landscape,reflect,reflectionSurface}
}

