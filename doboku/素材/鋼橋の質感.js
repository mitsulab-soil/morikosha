// 個別工事の設計値を含まない、教材用の表面・日照・撮影効果。
window.bridgeFinish=function({T,R,S,world,camera,sun,bridge,joint,water,area,crane,frame,rig,host,concrete,old,gravel,teal,rim,dark,silver,yellow,glass,rust,black,barGroup}){
 const {sin,cos,abs,floor,PI,pow,sqrt,min,max}=Math,V=(...p)=>new T.Vector3(...p)
 let seed=2384
 function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const table=Float32Array.from({length:65536},()=>rng()-.5)
 function n(x,y){
  const a=floor(x),b=floor(y),i=a&255,j=(a+1)&255,k=(b&255)*256,l=((b+1)&255)*256
  let u=x-a,v=y-b;u*=u*(3-2*u);v*=v*(3-2*v)
  return (1-v)*((1-u)*table[i+k]+u*table[j+k])+v*((1-u)*table[i+l]+u*table[j+l])
 }
 const clamp=x=>max(0,min(1,x))
 function tile(size,paint){
  const c=document.createElement('canvas');c.width=c.height=size
  const ctx=c.getContext('2d'),data=ctx.createImageData(size,size),a=data.data
  for(let y=0,k=0;y<size;y++)for(let x=0;x<size;x++,k+=4){
   const col=paint(x,y,x/size,y/size)
   if(typeof col==='number'){a[k]=col;a[k+1]=col;a[k+2]=col}
   else {a[k]=col[0];a[k+1]=col[1];a[k+2]=col[2]}
   a[k+3]=255
  }
  ctx.putImageData(data,0,0)
  return c
 }
 function tex(c,srgb=true){
  const t=new T.CanvasTexture(c)
  t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
  return t
 }
 const form=tile(1024,(x,y,u,v)=>{
  const patch=n(14*u,14*v)*29+n(37*u,37*v)*21+n(112*u,112*v)*15
  const lines=n(68*u,4*v)*25+n(251*u,7*v)*17+n(466*u,13*v)*10
  const pin=max(0,n(x*.33,y*.32)-.32)*242
  const seam=(x%256<2||y%512<2)?-30:(x%256===2||y%512===2)?12:0
  const board=n(floor(x/256),floor(y/512))*15
  const k=193+patch+lines-pin+board+seam+(rng()-.5)*39
  return [k+2,k,k-5]
 })
 const formCtx=form.getContext('2d')
 for(let x=64;x<1024;x+=128)for(let y=64;y<1024;y+=128){
  const g=formCtx.createRadialGradient(x,y,0,x,y,5)
  g.addColorStop(0,'#575047');g.addColorStop(.52,'#857d73');g.addColorStop(.74,'#e4deda');g.addColorStop(1,'#bab6ae11')
  formCtx.fillStyle=g;formCtx.fillRect(x-6,y-6,12,12)
 }
 const stone=tile(512,(x,y,u,v)=>{
  const cracks=n(u*13,v*17)+n(u*56,v*61)*.54+n(u*132,v*109)*.3
  const k=157+cracks*68+57*n(u*192,v*192)+(rng()-.5)*72-25*max(0,1-abs(cracks-.11)*38)
  return [k+3,k+1,k-7]
 })
 const earth=tile(512,(x,y,u,v)=>{
  const s=n(6*u,6*v)*38+n(18*u,18*v)*22+n(x*.24,y*.24)*64+n(x*.46,y*.46)*54
  const k=158+s+(rng()-.5)*84
  return [k+8,k,k-14]
 })
 const paint=tile(512,(x,y,u,v)=>225+12*n(9*u,10*v)+15*n(67*u,53*v)+18*n(155*u,195*v)+24*(rng()-.5))
 const brushed=tile(512,(x,y,u,v)=>184+37*n(13*u,13*v)+37*n(78*u,63*v)+17*n(67*u,210*v)+56*(rng()-.5))
 const pebble=earth.getContext('2d')
 for(let i=0;i<6800;i++){
  const x=rng()*512,y=rng()*512,r=.15+pow(rng(),3)*3.8,k=floor(109+100*rng()),angle=6.28*rng()
  for(const j of [0,1]){
   pebble.beginPath();pebble.ellipse(x,y+j*.63,r,r*.65,angle,0,PI*2)
   pebble.fillStyle=j?'rgb('+k+','+(k-3)+','+(k-12)+')':'#524b41';pebble.fill()
  }
 }
 const maps=new Map()
 function dress(m,c,bump,rough,metal){
  if(!maps.has(c))maps.set(c,[tex(c),tex(c,false)])
  const [map,bumpMap]=maps.get(c)
  Object.assign(m,{map,bumpMap,bumpScale:bump,roughness:rough,roughnessMap:bumpMap,metalness:metal,envMap:world.env,envMapIntensity:.52})
  m.needsUpdate=true
 }
 dress(concrete,form,.014,.99,.017);dress(old,form,.017,1,.02);dress(gravel,earth,.048,1,.01)
 concrete.color.setHex(0xf5f3ee);old.color.setHex(0xdedbd4);gravel.color.setHex(0xb5aa95)
 for(const m of [teal,rim,yellow])dress(m,paint,.0027,.55,.27)
 dress(dark,brushed,.004,.73,.62);dress(silver,brushed,.003,.52,.72)
 dress(black,paint,.009,.94,.02);dress(rust,brushed,.009,.85,.42)
 glass.color.setHex(0x42677d);glass.roughness=.13;glass.metalness=.53;glass.envMapIntensity=1.46
 const wet=concrete.clone();dress(wet,stone,.006,.75,.035);wet.color.setHex(0xeae7e0)
 const rockMats=[0xa8a294,0xb5b1ae,0x8d9294,0xc6c2b2,0x9b8c80].map(c=>{
  const m=new T.MeshStandardMaterial({color:c});dress(m,stone,.055,1,.035);return m
 })
 // 球を平らにつぶしてばらつきを与え、上流と護岸の石を個別の形状にする。
 const stones=Array.from({length:12},()=>{
  const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position,s=rng()*91
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),d=1+.18*n(s+x*3,y*2+z*1.5)+.13*n(x*4+z*6,y*3)
   p.setXYZ(i,x*d,min(.69,y*d),z*d)
  }
  g.computeVertexNormals()
  return g
 })
 const bevelCache=new Map()
 function roundedBox(w,h,d,rad){
  const key=[w,h,d,rad].join('/')
  if(bevelCache.has(key))return bevelCache.get(key)
  const g=new T.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,no=g.attributes.normal
  for(let i=0;i<p.count;i++){
   const a=[p.getX(i),p.getY(i),p.getZ(i)],size=[w,h,d]
   const nn=V(...a.map(t=>abs(t)>.45?Math.sign(t):0)).normalize()
   no.setXYZ(i,nn.x*w,nn.y*h,nn.z*d)
   const q=a.map((t,j)=>Math.sign(t)*(.5-rad/size[j])+nn.getComponent(j)*rad/size[j])
   p.setXYZ(i,...q)
  }
  bevelCache.set(key,g);return g
 }
 const metricCache=new Map()
 function physicalBox(o,scale,r){
  const [w,h,d]=o.scale.toArray(),key=[w,h,d,scale,r].join('_')
  if(metricCache.has(key)){o.geometry=metricCache.get(key);return}
  const g=r?roundedBox(w,h,d,min(r,.34*min(w,h,d))).clone():o.geometry.clone()
  const uv=g.attributes.uv,p=g.attributes.position
  const stride=p.count/6
  for(let i=0;i<p.count;i++){
   const face=floor(i/stride),x=p.getX(i)*w,y=p.getY(i)*h,z=p.getZ(i)*d
   uv.setXY(i,(face<2?z:x)/scale+.39,(face===2||face===3?z:y)/scale+.57)
  }
  o.geometry=g;metricCache.set(key,g)
 }

 const boltMetal=dark.clone();boltMetal.color.setHex(0x6f7879);boltMetal.roughness=.49;boltMetal.metalness=.68
 for(const root of [bridge,joint])root.traverse(o=>{
  if(!o.isMesh)return
  if(o.name==="上流の岩"&&abs(o.position.x)<1.26)o.position.y-=.43
  if(/上流の岩|護岸の石/.test(o.name)){
   o.geometry=stones[floor(rng()*stones.length)];o.material=rockMats[floor(rng()*5)];return
  }
  if(o.name==='打込み範囲')o.material=wet
  if(o.name==='連結板')dress(o.material,paint,.005,.69,.37)
  if(o.name==='六角ナット')o.material=boltMetal
  if(o.geometry.type==='BoxGeometry'&&o.geometry.parameters.width===1){
   const m=o.material
   if(m===concrete||m===old)physicalBox(o,3.6,.021)
   else if(m===gravel)physicalBox(o,2.4,0)
   else if(m===wet)physicalBox(o,3.6,0)
   else if([teal,rim,yellow,glass,silver,dark].includes(m)&&min(...o.scale.toArray())>.028)physicalBox(o,1.4,.008)
  }
 })
 // 露出ねじ、座金、ナットの面取り。呼び径・ピッチ・形状の選定には使わない。
 function edgeCylinder(segments,bevel){
  const g=new T.CylinderGeometry(1,1,1,segments,3),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const y=p.getY(i),edge=abs(y)>.48,scale=edge?1-bevel:1
   p.setXYZ(i,p.getX(i)*scale,edge?y:Math.sign(y)*(.5-bevel*.55),p.getZ(i)*scale)
  }
  g.computeVertexNormals()
  return g
 }
 const hex=edgeCylinder(6,.09),ring=edgeCylinder(40,.032),thread=new T.TorusGeometry(.108,.0065,6,36)
 const extra=[]
 joint.traverse(o=>{
  if(o.name==='六角ナット')o.geometry=hex
  if(o.name==='座金'||o.name==='ボルト'||o.name==='ピンテール')o.geometry=ring
  if(o.name==='ボルト')for(let i=0;i<4;i++){
   const t=new T.Mesh(thread,boltMetal);t.name='ねじ山の表現';t.position.set(o.position.x,o.position.y,.516+.019*i);t.rotation.x=.02;t.receiveShadow=true
   extra.push([o.parent,t])
  }
 })
 extra.forEach(([parent,o])=>parent.add(o))
 // 細かな凹凸と、下向きの面に対する自然な減光。
 const rebar=new T.CylinderGeometry(1,1,1,16,1)
 const ribTexture=tile(256,(x,y)=>{let a=sin(.393*y+.049*x);return 155+69*max(0,a)**5+31*(rng()-.5)})
 const rib=tex(ribTexture,false);rib.repeat.set(1,10)
 rust.bumpMap=rib;rust.bumpScale=.008;rust.color.setHex(0x846758)
 barGroup.children.forEach(o=>{o.geometry=rebar})
 // 両岸を水際まで連続した曲面にする。案内役のいる範囲は元の標高を維持。
 function surface(name,cols,rows,sample,m){
  const geo=new T.PlaneGeometry(1,1,cols,rows),p=geo.attributes.position,uv=geo.attributes.uv,colors=[]
  for(let k=0;k<p.count;k++){
   const [x,y,z,u,v,f]=sample((k%(cols+1))/cols,floor(k/(cols+1))/rows)
   p.setXYZ(k,x,y,z);uv.setXY(k,u,v)
   colors.push(f,f,f)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
  const mat=m.clone();mat.vertexColors=true;mat.side=T.DoubleSide
  const o=new T.Mesh(geo,mat);o.name=name;area.add(o);o.castShadow=o.receiveShadow=true
 }
 const toe=(z,s)=>3.58+.27*n(z*1.3,s)+.2*sin(z*1.53+s)+.12*n(z*4.5,s)
 const slope=(x,z,s)=>-.37+clamp((x-toe(z,s))/1.56)*1.46+.15*n(x*2,z*2)*clamp((5.6-x)*2)
 const oldGround=area.children.filter(o=>['河岸','河岸の植生','草地'].includes(o.name))
 for(const o of oldGround)area.remove(o)
 const blade=[],color=[],tri=[]
 function cluster(x,y,z,r,summer){
  for(let j=0;j<8;j++){
   const a=rng()*PI*2,h=r*(.27+rng()),w=h*(.02+.05*rng()),cx=x+cos(a)*r*.29,cz=z+sin(a)*r*.29
   const dx=w*cos(a),dz=w*sin(a),lean=h*.46
   const i=blade.length/3
   blade.push(cx-dx,y,cz-dz,cx+dx,y,cz+dz,cx+sin(a)*lean,y+h,cz+cos(a)*lean)
   const tint=new T.Color(summer?0x7d8933:0xbc9a59).multiplyScalar(.46+rng())
   for(const l of [.31,.5,1.44])color.push(tint.r*l,tint.g*l,tint.b*l)
   tri.push(i,i+1,i+2)
  }
 }
 for(const side of [-1,1]){
  surface('砂礫の河岸',84,156,(u,v)=>{
   const z=v*26-12.5,x=u*13+2.95
   let y=slope(x,z,side)
   if(z< -4.6)y+=clamp((-z-4.6)/1.8)*(.4+.51*n(x*.6,z*.51))*clamp((x-4.8)*.45)
   return [side*x,y,z,x*.45,z*.45,.76+.39*n(x*1.5,z)+.31*rng()]
  },gravel)
  for(const s of [-1,1]){
   surface('取付部の盛土斜面',38,24,(u,v)=>{
    const x=8.56+u*8,z=2.2+v*3.75*clamp((x-8.5)*.85)
    const y=3.311-v*2.39+.14*v*n(x*1.7,z*2)
    return [side*x,y,z*s,x*.43,v*2,.77+.41*rng()]
   },gravel)
  }
  for(let i=0;i<1350;i++){
   const z=rng()*19.8-11.42,x=4.43+rng()*min(z< -4.5?9.3:.72,3.7)
   if(z<2.55&&z> -2.55||z>2.5&&x>5.01)continue
   const y=slope(x,z,side)+(z< -4.6?clamp((-z-4.6)/1.8)*(.4+.51*n(x*.6,z*.51))*clamp((x-4.8)*.45):0)
   if(n(x*.8,z*1.51)>.01)cluster(side*x,y-.056,z,.11+rng()*.44,rng()>.19)
  }
  const pebbles=new T.InstancedMesh(stones[2],rockMats[1],430)
  const dummy=new T.Object3D()
  pebbles.name='砂礫と水際の玉石';pebbles.receiveShadow=true
  for(let i=0;i<pebbles.count;i++){
   const z=rng()*20.4-11.63,x=3.9+rng()*2.32,r=.019+pow(rng(),3)*.142
   dummy.position.set(side*x,slope(x,z,side)+r*.16,z)
   dummy.rotation.set(rng(),PI*rng(),rng());dummy.scale.set(r*1.23,r*.64,r)
   dummy.updateMatrix();pebbles.setMatrixAt(i,dummy.matrix);pebbles.setColorAt(i,new T.Color().setScalar(.36+rng()*.84))
  }
  area.add(pebbles)
 }
 const herbs=new T.BufferGeometry()
 herbs.setAttribute('position',new T.Float32BufferAttribute(blade,3));herbs.setAttribute('color',new T.Float32BufferAttribute(color,3))
 herbs.setIndex(tri);herbs.computeVertexNormals()
 const tufts=new T.Mesh(herbs,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 tufts.name='川岸の草むら';tufts.receiveShadow=true;area.add(tufts)
 // 水面は橋梁の同一シーンを反射させ、細かな流れと深浅の変化を重ねる。
 const clock={value:0},surfaceShader=water.material.onBeforeCompile
 water.material.onBeforeCompile=s=>{
  surfaceShader(s)
  s.uniforms.wTime=clock
  s.fragmentShader='uniform float wTime;\n'+s.fragmentShader
  s.fragmentShader=s.fragmentShader.replace('vec2 q=valleyPos.xz;',[
   'vec2 q=valleyPos.xz; q.y-=wTime*.27;',
   'float eddy=sin(q.y*3.1+q.x*5.3+sin(q.x*6.1-q.y*1.8));',
   'q+=vec2(.04,.033)*eddy;'
  ].join('\n')).replace('wave*vec2(.22,.5)','wave*vec2(.33,.58)')
  s.fragmentShader=s.fragmentShader.replace('outgoingLight=mix(outgoingLight*.52,colorMirror*.86,fresnel);',[
   'float shoal=smoothstep(2.24,4.17,abs(q.x)+eddy*.14);',
   'vec3 depthTint=mix(vec3(.019,.087,.084),vec3(.167,.161,.11),shoal);',
   'float fleck=pow(max(0.,sin(q.y*31.+cos(q.x*16.3+q.y*4.1)*1.8+eddy*2.)),18.);',
   'float foam=smoothstep(.32,.98,eddy)*shoal*fleck;',
   'outgoingLight=mix(depthTint*(.88+eddy*.12)+outgoingLight*.14,colorMirror*vec3(.61,.73,.74),fresnel*.79)+.22*foam;'
  ].join('\n'))
 }
 water.material.customProgramCacheKey=()=> 'steel-river-2'
 S.fog=new T.FogExp2(0xa2bdcc,.0115)
 R.toneMappingExposure=1.09
 sun.position.set(-12.8,14.7,8.1);sun.color.setHex(0xffedd3);sun.intensity=3.54
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.005;sun.shadow.bias=-.000072
 S.children.find(o=>o.isHemisphereLight).intensity=1.14
 // 接触陰影は画面上の深度差から求め、文字と注目位置には作用させない。
 const fx=R.capabilities.isWebGL2&&R.extensions.has('EXT_color_buffer_float')
 let rt,post,quad,ortho
 if(fx){
  rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:2})
  quad=new T.Scene();ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  post=new T.ShaderMaterial({
   uniforms:{rgb:{value:rt.texture},depthTex:{value:rt.depthTexture},pixel:{value:new T.Vector2()},plane:{value:new T.Vector2(camera.near,camera.far)}},
   depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`
   uniform sampler2D rgb,depthTex;
   uniform vec2 pixel,plane;
   varying vec2 st;
   float zAt(vec2 u){
    float v=texture2D(depthTex,u).r;
    return plane.x*plane.y/max(.0001,plane.y-v*(plane.y-plane.x));
   }
   void main(){
    vec3 c=texture2D(rgb,st).rgb;
    float z=zAt(st),occ=0.;
    float radius=clamp(132./z,4.,17.);
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float phi=grain*3.14159;
    vec2 rot=vec2(cos(phi),sin(phi));
    for(int j=0;j<8;j++){
     vec2 stepUV=rot*pixel*radius*(float(j)+1.)*.125;
     float a=z-zAt(st+stepUV), b=z-zAt(st-stepUV);
     float bias=.0008*z+.00065;
     float fa=smoothstep(bias,bias*6.,a)*(1.-smoothstep(.055,.46,abs(a)));
     float fb=smoothstep(bias,bias*6.,b)*(1.-smoothstep(.055,.46,abs(b)));
     occ+=(fa+fb)*smoothstep(0.,2.6*bias,a+b);
     rot=mat2(-.73737,.67549,-.67549,-.73737)*rot;
    }
    c*=1.-min(.42,occ*.062);
    vec2 r=st-.5;
    c*=1.035-.31*dot(r,r);
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb=clamp((gl_FragColor.rgb-.44)*1.049+.435+(grain-.5)*.011,0.,1.);
   }`
  })
  quad.add(new T.Mesh(new T.PlaneGeometry(2,2),post))
 }
 function draw(time,detail){
  clock.value=time
  if(!detail)world.reflect(camera,camera.getWorldDirection(V()).multiplyScalar(10).add(camera.position),water)
  const w=R.domElement.width,h=R.domElement.height
  if(!fx||w*h>3100000){R.render(S,camera);return}
  if(rt.width!==w||rt.height!==h)rt.setSize(w,h)
  post.uniforms.pixel.value.set(1/w,1/h)
  R.setRenderTarget(rt);R.render(S,camera)
  R.setRenderTarget(null);R.render(quad,ortho)
 }
 return {draw}
}
