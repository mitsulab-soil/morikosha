// 災-01の教材用形状。撮影地点や災害原因、実測値を示さない。
window.cutShoulder=function(ctx){
 const {T,group,place,grid,stones,bend,earth,asphalt,rock,grass,metal,line,yellow,mesh,tube,box,reflector,rnd,sm}=ctx
 const {cos,sin,abs,PI,max,min}=Math
 const prior=group(place,'災-01 被災前'),fail=group(place,'災-01 路肩の欠損')
 const depth=z=>sm((3.67-abs(z+.08*sin(z*5.2)))/1.64)
 const rim=z=>-3.95+depth(z)*(2.17+.25*sin(z*2.4)+.13*cos(10*z)+.06*sin(25*z))
 const dark=asphalt.clone();dark.color.multiplyScalar(.38)
 const strata=earth.clone();strata.color.setHex(0xa49788)
 const slab=earth.clone();slab.color.setHex(0x675c51)
 const bedrock=rock.clone();bedrock.color.setHex(0xb3a799)
 for(const [root,wet] of [[prior,false],[fail,true]]){
  const edge=z=>wet?rim(z):-3.95
  grid(root,'車道',asphalt,64,440,(u,v)=>{
   const z=16-40*v,x=edge(z)+(3.95-edge(z))*u
   return [x+bend(z),0,z,(x+bend(z))*.74,z*.74,.78+.14*sin(x*4.1)+.07*cos(z*.4+x)+rnd()*.124]
  })
  for(const side of [-1,0,1]){
   grid(root,side?'外側線':'中央線',side?line:yellow,2,700,(u,v)=>{
    const z=16-40*v,x=side*3.46+(u-.5)*.13
    return [bend(z)+max(edge(z),x),x<edge(z)?0:.007,z,u,z,.73+rnd()*.23]
   })
  }
  const loss=z=>wet?depth(z):0
  grid(root,'谷側の路肩',earth,12,360,(u,v)=>{
   const z=16-40*v,x=edge(z)-1.36*(1-loss(z))*u
   return [bend(z)+x,-.007+.011*rnd(),z,x*.62,z*.62,.74+.38*rnd()]
  })
  const down=(u,z)=>-.025-3.45*(1-cos(min(1,u*1.66)*PI/2))-.21*u-.38*u*sin(.79*z)
  const side=(u,z)=>bend(z)+edge(z)-1.36*(1-loss(z))-u*12
  grid(root,'谷側の斜面',grass,65,230,(u,v)=>{
   const z=16-40*v,x=side(u,z)
   return [x,down(u,z)-loss(z)*max(0,1-u*1.48)*3.6,z,x*.32,z*.32,.8+.22*rnd()]
  })
  // 林床と路肩の境に不規則な草の房をまとめて配置。
  const blades=[],colors=[]
  for(let k=0;k<2010;k++){
   const z=(rnd()-.5)*17,u=rnd()**1.4*.33
   if(wet&&abs(z)<3.53+rnd()*.8)continue
   const x=side(u,z),y=down(u,z)-.018,h=.08+.35*rnd()
   const tint=new T.Color(rnd()>.6?0xa5a339:0x718a28).multiplyScalar(.42+rnd()*.89)
   for(let j=0;j<8;j++){
    const a=(rnd()-.5)*.28,b=(rnd()-.5)*.28
    blades.push(x+a,y,z+b,x+a+.017,y,z+b+.012,x+a*1.55,y+h*rnd(),z+b*1.77)
    for(const f of [.56,.51,1.31])colors.push(f*tint.r,f*tint.g,f*tint.b)
   }
  }
  const tuft=new T.BufferGeometry()
  tuft.setAttribute('position',new T.Float32BufferAttribute(blades,3));tuft.setAttribute('color',new T.Float32BufferAttribute(colors,3));tuft.computeVertexNormals()
  mesh(root,'斜面の下草',tuft,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})).castShadow=false
  const sag=z=>wet?sm((4.2-abs(z))/3.96):0
  for(let j=0;j<18;j++){
   const z=12-j*2.05,d=sag(z),x=bend(z)-4.08-.52*d,y=.435-1.48*d
   mesh(root,'防護柵の支柱',tube,metal,x,y,z).rotation.z=.57*d
   if(j%3===0&&d<.01){
    box(root,'反射器の台座',metal,x,.964,z,.054,.24,.04)
    mesh(root,'反射器',reflector,yellow,x,1.035,z+.034).rotation.x=PI/2
   }
  }
  grid(root,'波形の防護柵',metal,16,300,(u,v)=>{
   const z=13-36*v,d=sag(z)
   return [bend(z)-3.98+.047*sin(4*PI*u)-(.52+.18*u)*d,.48+.32*u-1.48*d,z,u,z]
  })
 }
 // 上下の層は識別のための模式表現で、実際の断面構成ではない。
 for(const [name,m,y,h] of [['破断面の舗装',dark,0,.095],['破断面の下部',slab,.095,.21]]){
  grid(fail,name,m,256,7,(u,v)=>{
   const z=3.7-u*7.4,x=bend(z)+rim(z)-v*.026-(name.includes("下部")?.022:0)
   return [x,-(y+h*v)*depth(z),z,z*1.6,v,.72+.46*rnd()]
  })
 }
 const face=(u,z)=>{
  const a=depth(z),x=bend(z)+rim(z)-1.36*(1-a)
  return [x-a*(.042+.46*u+3.7*u*u+.15*sin(z*3+u*8)*u),-.298*a-3.82*u*a-.034*u,z]
 }
 grid(fail,'露出した路肩',strata,98,251,(u,v)=>{
  const z=3.69-7.38*v,[x,y]=face(u,z),noise=sin(u*PI)*depth(z)
  return [x+.128*noise*(rnd()-.5),y+noise*(.21*sin(8*z+u*21)+.155*(rnd()-.5)),z,z*.73,y*.68,.59+.47*rnd()+.14*cos(16*u+z)]
 })
 stones(fail,'崩落面の石',430,i=>{
  const z=5.87*(rnd()-.5),u=.07+.78*rnd(),[x,y]=face(u,z),r=.02+.29*rnd()**4
  return [x,y,z,r,.84*r,r*.91]
 },bedrock)
 stones(fail,'破断面の砂礫',390,()=>{
  const z=(rnd()-.5)*6.21,r=.008+.042*rnd()**3
  return [bend(z)+rim(z)+rnd()**3*.49,.009,z,r,r*.44,r*.88]
 },slab)
 for(let k=0;k<7;k++){
  const z0=-2.52+.79*k,r=.26+.64*rnd()
  grid(fail,'舗装の裂け目',dark,1,15,(u,v)=>{
   const z=z0+v*.29+.045*sin(v*26+k)+.058*cos(v*11+k*3)
   return [bend(z)+rim(z0)+r*v+.018*u,.012,z,u,v,.5]
  })
 }
 grid(place,'山側の路肩',earth,12,168,(u,v)=>{
  const z=16-40*v
  return [bend(z)+3.94+2.1*u,-.01+.014*rnd(),z,u,z*.53,.75+rnd()*.4]
 })
 // 案内役は欠損部から離れた説明用の舞台に立たせる。
 const desk=group(place,'説明用の舞台（現地施設ではない）')
 const timber=metal.clone();timber.color.setHex(0x8f6950);timber.metalness=0
 for(let j=0;j<16;j++)box(desk,'板',timber,-8.25,-.02,-1.19+j*.135,3.1,.115,.131)
 for(const z of [-1.22,-.22,.78]){
  box(desk,'支柱',timber,-6.76,-2.3,z,.096,5.53,.096)
  if(z!==-.22)box(desk,'支柱',timber,-8.85,-2.3,z,.096,5.53,.096)
 }
 for(const h of [.21,.44]){
  box(desk,'横木',timber,-6.76,h,-.22,.064,.062,2.11)
  for(const z of [-1.22,.78])box(desk,'端の横木',timber,-7.805,h,z,2.1,.062,.064)
 }
 return function(i,dt,eye,at,target,fixed){
  prior.visible=!i;fail.visible=!!i
  const a=fixed?1:sm(dt/4.5)
  eye.set(-9.7-1.53*a,10.4-4.55*a,8.48-2.64*a)
  at.set(-2.68,-.63,.02)
  target.set(bend(3.36)-3.95,-.04,3.36)
  return new T.Vector3(bend(-3.36)-3.95,-.04,-3.36)
 }
}
