;(()=>{
 const T=THREE,host=document.getElementById('earth'),scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,3,-3,.1,60)
 let R
 try{R=new T.WebGLRenderer({alpha:true,antialias:true})}catch{host.textContent='3Dを表示できません。下の適用条件と原典を確認してください。';return}
 host.append(R.domElement)
 scene.add(new T.HemisphereLight(0xfffae9,0xbcc1d3,2))
 const sun=new T.DirectionalLight(0xfff5dd,2.15);sun.position.set(3,7,4);scene.add(sun)
 const group=new T.Group();scene.add(group);window.earthModel=group
 let flat=false
 function paint(){
  const w=host.clientWidth,h=host.clientHeight,a=w/h,H=Math.max(2.48,4.4/a)
  R.setSize(Math.min(1000,w*1.8),Math.min(1000,w*1.8)*h/w,false)
  cam.position.set(flat?0:4,flat?1.1:5,12);cam.lookAt(0,1.1,0)
  Object.assign(cam,{top:H,bottom:-H,left:-H*a,right:H*a})
  cam.updateProjectionMatrix();R.render(scene,cam)
 }
 function layer(name,points,shade){
  const shape=new T.Shape(points.map(p=>new T.Vector2(...p)))
  const geo=new T.ExtrudeGeometry(shape,{depth:2.7,bevelEnabled:false})
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:shade}))
  mesh.position.z=-1.35;mesh.name=name;group.add(mesh)
 }
 window.roadFace=(fill,n,side)=>{
  group.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});group.clear()
  flat=side
  const a=(n??1.1)*1.1,b=2.2
  layer('地山',[[-3.95,-.52],[3.95,-.52],[3.95,0],...(fill?[]:[[a,0],[-a,b],[-3.95,b]]),[-3.95,0]],0xbc986a)
  if(fill)layer('盛土',[[-3.95,0],[a,0],[-a,b],[-3.95,b]],0xd68933)
  else layer('切土面',[[-a,b],[a,0],[a+.083,0],[-a+.083,b]],0x83786a)
  const x=fill?-3.91:a+.21,y=fill?b:0
  layer('舗装',[[x,y],[x+1.86,y],[x+1.86,y+.12],[x,y+.12]],0x45515b)
  layer('区画線',[[x+.87,y+.12],[x+.94,y+.12],[x+.94,y+.13],[x+.87,y+.13]],0xfff4d4)
  paint()
 }
 new ResizeObserver(paint).observe(host)
})()
