;(()=>{
 const $=s=>document.getElementById(s),ref=window.slopeRef
 const steps=[
 ['現地確認','設計図書と岩盤を照合する','吹付け厚さが均等になるように施工し、配合は設計図書に従います。施工に影響する湧水やそのおそれがある場合、受注者は設計図書に関して監督職員と協議します。','湧水がまだ出ていなくても、予測される段階で協議する場合があるよ。',['1.一般事項','3.湧水発生時の処置'],'水が出てから協議すればよい？','施工に影響する湧水が予測された場合も協議の対象です。'],
 ['下地処理','付着を妨げるものを除く','岩盤ではごみ、泥土、浮石などを取り除きます。吸水性がある面は事前に吸水させます。土砂面では吹付け圧で散乱しないように打ち固めます。','岩盤と土砂で準備が違うよ。ここでは岩盤上の浮石に注目。',['2.岩盤面への吹付け'],'吸水性のある面では？','事前の吸水も必要です。下地の種類と合わせて原文を確認します。'],
 ['金網設置','隠れる前に金網の固定を見る','補強用金網を設ける場合は、仕上がり面から設計図書で示された間隔を確保し、吹付け等で移動しないように固定します。継手の重ね幅はこの仕様書では10cm以上です。','仕上がり面との間隔と、網同士の重ね幅は別の寸法だよ。',['4.補強用金網の設置'],'画面で重なって見えれば十分？','模型は寸法を表していません。設計図書の間隔と採用仕様書の重ね幅・固定条件を実物と照合します。'],
 ['吹付け','法面に直角に、上から下へ','法面に直角に、上部から順に下部へ吹き付けます。はね返り材料の上には吹き付けず、速やかに取り除きます。他の構造物も汚さないように施工します。','ノズルの向きと、吹付け面が広がる順番を追おう。',['5.吹付け方法','8.吹付け時の不良箇所の排除'],'はね返った材料の上には？','その上への吹付けは禁止されています。速やかに取り除く規定も併せて確認します。'],
 ['中断・再開','中断した端部から再開する例','終了時や休憩時は端部を次第に薄くします。打ち継ぐ場合は、付着を妨げるものを除去・清掃し、湿らせてから吹き付けます。二層以上では層間のはく離を防ぎます。','これは中断があった場合の分岐だよ。接続面の状態に注目。',['6.作業中断時の吹付け端部処理','9.層間はく離の防止'],'清掃したらすぐに再開できる？','この規定では清掃後に湿らせてから吹き付けます。'],
 ['仕上がり','法肩と仕上がりを見返す','法肩では雨水等が浸透しないように地山に沿って巻き込みます。伸縮目地・水抜き孔は設計図書に従います。仕上げを行う場合は付着にも注意します。','施工中に見た金網はもう隠れているね。孔の位置や厚さはこの絵から決められないよ。',['7.吹付け表面仕上げ','10.吹付工の伸縮目地水抜き孔','11.法肩の吹付け'],'模型と同じ位置に水抜き孔を設ける？','配置の指定は模型にはありません。使用する設計図書を照合します。']
 ]
 let t=0,idx=-1,started=0,frame=0,last=-100,running=false,render=()=>{}
 const buttons=steps.map(([name],i)=>{const b=document.createElement('button');b.textContent=(i+1)+' '+name;b.onclick=()=>seek(i*10+(i===3?3.6:i===2?7.2:0));$('stageSteps').append(b);return b})
 function update(time){
  t=Math.min(60,Math.max(0,time));const next=Math.min(5,Math.floor(t/10))
  $('cursor').value=t
  if(next!==idx){
   idx=next;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===idx)))
   const [name,title,text,hint,keys,q,answer]=steps[idx]
   $('phase').textContent=(idx+1)+' / 6　'+name
   $('focusCard').innerHTML='<h3>'+title+'</h3><p>'+text+'</p><div class="guide"><i style="background-image:url(素材/'+(idx%2?'gen':'tsugi')+'.webp)"></i><span><b>'+(idx%2?'ゲン':'ツギ')+'</b>　'+hint+'</span></div><small>関東地方整備局　土木工事共通仕様書<br>令和8年3月改定　3-2-14-3 吹付工</small><br>'+keys.map(k=>ref('c',+k.split('.')[0]>9?164:163,k,'第'+k.split('.')[0]+'項')).join('')+'<details><summary>'+q+'</summary><p>'+answer+'</p></details>'
  }
  render(t)
 }
 function pause(){running=false;cancelAnimationFrame(frame);$('play').textContent=t>=60?'最初から再生':t>0?'続きから':'通して再生'}
 function seek(time){pause();update(time);pause()}
 function tick(ms){if(!running)return;if(ms-last>=44){last=ms;update((ms-started)/1000)}if(t>=60)pause();else frame=requestAnimationFrame(tick)}
 $('play').onclick=()=>{if(running)return pause();if(t>=60)t=0;started=performance.now()-t*1000;running=true;$('play').textContent='一時停止';frame=requestAnimationFrame(tick)}
 $('prevStage').onclick=()=>seek((idx-1)*10)
 $('nextStage').onclick=()=>seek(Math.min(5,idx+1)*10)
 $('cursor').oninput=e=>seek(+e.target.value)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 document.addEventListener('click',e=>{if(e.target.closest('.ref,#focusCard summary'))pause()},true)
 function followStep(){
  const hit=/^#spray-([1-6])$/.exec(location.hash)
  if(!hit)return false
  buttons[Number(hit[1])-1].click()
  requestAnimationFrame(()=>$('construction').scrollIntoView({block:'start'}))
  return true
 }
 if(!followStep())update(0)
 window.addEventListener('hashchange',followStep)
 const T=THREE,host=$('shot'),S=new T.Scene(),cam=new T.PerspectiveCamera(37,1,.03,200),V=(...p)=>new T.Vector3(...p)
 let R
 try{R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})}catch{host.append('3D表示を利用できません。工程ごとの本文と原本をご確認ください。');return}
 host.append(R.domElement);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 const world=fieldValley(T,R,S);world.landscape()
 const sun=new T.DirectionalLight(0xffeed8,3.25);sun.position.set(-6,10,7);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-6,near:.1,far:34});sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.016;sun.shadow.bias=-.00015
 S.add(sun,new T.HemisphereLight(0xe1eeff,0xf5e7d1,1.22));R.toneMappingExposure=1.24
 const G=new T.Group();S.add(G);G.name='法面吹付工'
 const hosts=sitePresenters(T,G)
 const M=(color,metalness=.04,roughness=.8)=>new T.MeshStandardMaterial({color,metalness,roughness,envMap:world.env,envMapIntensity:.31})
 const rock=world.material(0,1,3.4,0xb4a998,.075),topsoil=world.material(1,0,3,0xb1a483,.045),coating=world.material(1,1,3.8,0xc0bbb2,.065)
 const steel=M(0x505459,.63,.38),dark=M(0x272a2b),gold=M(0xefa128,.22,.43),orange=M(0xf26922),white=M(0xe9dfca)
 function mesh(g,m,x=0,y=0,z=0,name='部材',parent=G){
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;o.name=name;parent.add(o);return o
 }
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,12),Rk=new T.IcosahedronGeometry(1,1)
 const positions=Rk.attributes.position
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i)
  const f=1+.147*Math.sin(x*6.41+y*3.82)+.083*Math.cos(7.08*z+4.09*y)
  positions.setXYZ(i,x*f,y*f,z*f)
 }
 Rk.computeVertexNormals()
 function box(x,y,z,w,h,d,mat,name){let m=mesh(cube,mat,x,y,z,name);m.scale.set(w,h,d);return m}
 function join(o,a,b,r){o.position.lerpVectors(a,b,.5);o.scale.set(r,a.distanceTo(b),r);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o}
 const bar=(a,b,r,mat,name)=>join(mesh(tube,mat,0,0,0,name),a,b,r)
 let seed=788
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const {sin,cos,PI}=Math
 const face=(x,y,d=0)=>V(x,y,-.62*y+d)
 box(0,-.12,2,54,.23,12,world.material(0,0,10.4,0xb0b3b4,.016),'作業面')
 box(0,1.91,-4.69,54,3.8,4.4,topsoil,'背面土')
 box(0,3.86,-4.5,54,.17,4.29,world.material(1,0,4,0x819f54,.087),'地山上面')
 function plane(concrete){
  let ge=new T.PlaneGeometry(1,1,concrete?148:358,84),pos=ge.attributes.position
  for(let i=0;i<pos.count;i++){
   const nx=concrete?149:359,u=i%nx/(nx-1),v=Math.floor(i/nx)/84,x=(u-.5)*(concrete?8:54),y=(1-v)*4
   if(!concrete)ge.attributes.uv.setXY(i,u*3,v)
   const layer=sin(y*24+x*5)+.55*cos(y*9-x*1.7)+.25*cos(x*14+y*39)
   pos.setXYZ(i,x,y,-.62*y+(concrete?.195+.013*rnd()+.003*layer:-.064+.046*layer+.051*rnd()+.054*sin(x*2.1)*cos(y*3.1)))
  }
  ge.computeVertexNormals()
  return mesh(ge,concrete?coating:rock,0,0,0,concrete?'吹付け面':'岩盤')
 }
 plane(false)
 const skin=plane(true),lip=box(0,4.014,-2.664,8,.088,.75,coating,'法肩巻込み')
 // 視点移動の端にも地山を連続させる。植生や礫は露出する岩盤の外に置く。
 function perimeter(){
  let seed=3986
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const verts=[],rgb=[],bits=[],shades=[]
  const chip=new T.IcosahedronGeometry(1,0).getAttribute('position')
  for(let j=0;j<1850;j++){
   const x=(noise()-.5)*33
   const side=Math.abs(x)>4.2,y=side?noise()**1.86*4:4.01
   if(!side&&noise()<.32)continue
   let z=side?-.62*y-.008:-3.27-noise()*2.7
   if(side){
    const size=.024+.105*noise()**3,l=.13+.17*noise()
    for(let k=0;k<chip.count;k++){
     const a=chip.getX(k),b=chip.getY(k),c=chip.getZ(k)
     bits.push(x+size*a*1.66,y+b*size*.85,z+size*c-.49*b*size)
     const m=l*(1+.24*b)
     shades.push(m,m*.88,m*.76)
    }
   }
   if(side&&noise()<.58&&y<3.7)continue
   const h=(side?.19:.48)*(.44+.74*noise())
   for(let k=0;k<16;k++){
    const a=k*2.39,dx=cos(a),dz=sin(a),u=x+dx*h*.19,v=z+dz*h*.16,w=h*.032
    verts.push(u-w,y-.032,v,u+w,y-.032,v+.006,u+h*dx*.59,y+h*(.39+noise()*.76),v+h*dz*.66)
    const l=noise()*.51+.44
    rgb.push(.038,.039,.015,.058,.066,.023,l*.24,l*.34,l*.065)
   }
  }
  for(const [v,c,n] of [[verts,rgb,'法肩と周囲の草地'],[bits,shades,'周囲の礫']]){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
   geo.computeVertexNormals()
   const o=mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide}),0,0,0,n)
   o.castShadow=false
  }
 }
 perimeter()

 const ribs=[]
 for(let i=0;i<340;i++){
  const x=(rnd()-.5)*20,y=rnd()*3.83,loose=Math.abs(x)<3.97
  const p=face(x,y,-.059),o=mesh(Rk,i%4?rock:topsoil,...p.toArray(),loose?'付着を妨げる浮石':'周縁岩盤')
  const s=loose?.065+rnd()*.123:.098+rnd()*.231
  o.scale.set(s*1.61,s*.76,s);o.rotation.set(.2+rnd()*.75,rnd()*2,.09+rnd()*.51)
  if(loose)ribs.push([o,1-y/4+.05*rnd()])
 }
 const net=[]
 for(let side of [-1,1]){
  const left=side===-1?-3.94:-.17,right=side===-1?.17:3.94,d=side===-1?.097:.119
  for(let i=0;i<25;i++){
   const x=left+(right-left)*i/24
   net.push([bar(face(x,.046,d),face(x,3.96,d),.009,steel,'補強用金網・縦'),(x+4)/8])
   const y=.046+3.91*i/24
   net.push([bar(face(left,y,d),face(right,y,d),.009,steel,'補強用金網・横'),(side===-1?0:.5)+i/50])
  }
 }
 for(let i=-4;i<=4;i++)for(let j=0;j<4;j++)net.push([bar(face(i*.9,j+.49,-.1),face(i*.9,j+.49,.147),.034,steel,'固定部の模式'),(i+4)/9])
 for(let j=0;j<35;j++){
  const o=mesh(Rk,M([0x465929,0x4a652c,0x738344,0x365339][j%4]),rnd()*25-12.5,3.89,-3.7-rnd()*2.4,'低木')
  o.scale.set(.28+rnd()*.54,.23+rnd()*.4,.24+rnd()*.41)
 }
 for(let side of [-1,1])for(let j=0;j<4;j++){
  const x=side*(4.86+.16*j),z=.72+j*1.46
  box(x,.035,z,.45,.07,.45,dark,'区画')
  for(let i=0;i<5;i++)mesh(new T.CylinderGeometry(.156-.028*(i+1),.156-.028*i,.13,22),i===1||i===3?white:orange,x,.135+.13*i,z,'カラーコーン')
 }
 const tool=new T.Group();G.add(tool);tool.name='吹付けノズルと配管の模式'
 const pipe=(r,l,m,name)=>{let o=new T.Mesh(tube,m);tool.add(o);o.name=name;return o}
 const gun=pipe(0,0,steel,'ノズル'),hose=pipe(0,0,dark,'ホース'),arm=pipe(0,0,gold,'支持アーム'),coupling=pipe(0,0,orange,'継手')
 const mist=new T.BufferGeometry(),pts=new Float32Array(1800);mist.setAttribute('position',new T.BufferAttribute(pts,3))
 const spray=new T.Points(mist,new T.PointsMaterial({size:.026,color:0xddd4be,transparent:true,opacity:.87}));tool.add(spray)
 const seams=[]
 for(const x of [-2.5,2.5])seams.push(bar(face(x,0,.201),face(x,4,.201),.014,dark,'目地位置の模式'))
 for(let i=-2;i<=2;i++)seams.push(bar(face(i*1.46,.47,.18),face(i*1.46,.47,.251),.054,dark,'水抜き孔の模式'))
 const base=skin.geometry.attributes.position,raw=base.array.slice(),cl=v=>Math.max(0,Math.min(1,v))
 const normal=V(0,.62,1).normalize()
 render=time=>{
  const s=Math.min(5,Math.floor(time/10)),f=time/10-s
  ribs.forEach(([o,k])=>o.visible=time<10+8.5*k)
  net.forEach(([o,k])=>o.visible=time>=20+8.5*k)
  const progress=time<30?0:time<40?(time-30)*.06:time<43?.6:time<50?.6+.4*(time-43)/7:1
  skin.visible=lip.visible=progress>0
  const row=progress*12,pass=Math.min(11,Math.floor(row)),a=row-pass
  const X=pass%2?3.95-7.9*a:-3.95+7.9*a,Y=4-(pass+.5)/3
  for(let i=0;i<base.count;i++){
   const z=i*3,x=raw[z],y=raw[z+1],along=(pass%2?X-x:x-X)
   const edge=4-(pass+cl(.5-along*1.96))/3
   const q=progress>=1?1:cl((y-edge)*12+.65+sin(x*26)*.08)
   base.setZ(i,q*raw[z+2]+(1-q)*(-.62*y-.41))
  }
  base.needsUpdate=true;lip.scale.x=Math.min(8,8*row);lip.position.x=(lip.scale.x-8)/2
  lip.position.x=-4+lip.scale.x*.5
  tool.visible=progress>0&&progress<1&&(time<40||time>=43)
  const target=face(X,Y,.179),tip=target.clone().addScaledVector(normal,1.51),tail=tip.clone().addScaledVector(normal,.83)
  join(gun,tip,tail,.091);join(arm,tail,V(5,1.3,5.31),.114);join(coupling,tail,tip.clone().lerp(tail,.74),.129);join(hose,tail.clone().add(V(0,-.135,0)),V(5,.38,5.26),.067)
  if(tool.visible){
   for(let i=0;i<600;i++){
    let t=(i*.618+time*3.28)%1,r=.014+t*(.114+.091*sin(i*49))
    pts[3*i]=X+cos(i*13)*r;pts[3*i+1]=tip.y+(Y-tip.y)*t+sin(i*13)*r;pts[3*i+2]=tip.z+(target.z-tip.z)*t
   }
   mist.attributes.position.needsUpdate=true;spray.frustumCulled=false
  }
  seams.forEach(o=>o.visible=time>=50)
  const views=[[4,3.1,12.2,0,2,-1],[1.9,2.58,5.7,.53,2.1,-1.28],[.9,2.25,4.47,0,2.12,-1.25],[-2.3,4,12.7,0,2.15,-.9],[2,2,5.9,0,1.62,-.87],[4,4.9,12.34,0,2,-1]]
  const v=views[s],q=cl(f*3),w=views[s===5?3:Math.max(s-1,0)]
  const m=v.map((x,i)=>w[i]+(x-w[i])*q*q*(3-2*q))
  if(s===4&&f>.24) m.forEach((x,i)=>m[i]=x+(views[3][i]-x)*cl((f-.24)*4))
  hosts.forEach((fn,j)=>fn(Math.min(4.15,time*.8),j,0,face(X,Y)))
  if(s===3||s===4&&f>.52){
   const near=s===3?cl((f-.28)*4):1
   m[0]-=near*3.38;m[2]-=near*3.4;m[3]+=near*X*.44;m[4]=m[4]*(1-near*.64)+near*.64*Y
  }
  cam.position.set(m[0]-.54*f,m[1],m[2]+(cam.aspect<1.6?1.42:0));cam.lookAt(m[3],m[4],m[5]);R.render(S,cam);window.stageProjection?.(S,cam,host.clientWidth<710||s===3||s===4)
 }
 const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!h)return;cam.aspect=w/h;cam.updateProjectionMatrix();R.setSize(Math.min(1512,w*2),Math.min(1512,w*2)*h/w,false);render(t)}
 new ResizeObserver(size).observe(host);size()
 window.sprayScene={seek,model:G,render}
})()
