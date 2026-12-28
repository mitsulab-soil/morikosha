(()=>{
'use strict'
const $=s=>document.querySelector(s),canvas=$('#screen canvas')
const views=[
 ['下流からの全景','堤頂長 372 m　堤高 156 m','荒川水系浦山川にある重力式コンクリートダムです。堤頂長は左右の岸を結ぶ方向の長さです。天端の標高400.0 mから基礎岩盤の標高244.0 mを引くと、堤高の156 mになります。','地上から見える高さと堤高は同じ？','堤高は基礎岩盤から天端まで。図で下端を探してみてね。',[-61,171,480],[0,97,48],31,[0,1,6,7]],
 ['下流から見上げる','天端のアーチ','浦山ダムの頂部には、旧秩父橋をイメージしたアーチがあります。形や並びは学習用に簡略化しています。','橋の形を取り入れた場所はどこ？','天端のすぐ下です。左右に続く弧を目でたどってみよう。',[5,23,242],[0,97,48],52,[2,1]],
 ['天端付近の二つの開口','非常用洪水吐　幅11.5 m × 高さ5.1 m が2か所','浦山ダムの非常用洪水吐はゲートのない自然越流方式です。計画を越えるような非常に大きな洪水でダムが満水になると、ここから放流します。','二つの開口にはゲートがある？','この非常用洪水吐にはありません。常用洪水吐にはゲートがあります。',[10,155,70],[0,151,10],23,[3,4]],
 ['上流から見た貯水池','秩父さくら湖　標高を比べる','平常時最高貯水位の標高393.3 mと洪水貯留準備水位の標高372.0 m。その差は21.3 mです。下の三つの値で、水面と天端の間隔を比べてください。','堤頂長の372 mと、標高372.0 mは同じもの？','堤頂長は左右岸方向の長さ。洪水貯留準備水位は水面の標高を表しています。',[92,217,-373],[0,113,-12],34,[5,6,1,0,8]],
 ['下流側の開口','常用洪水吐　自然調節方式','浦山ダムでは洪水時にダムに水を貯め、堤体の常用洪水吐から少しずつ下流へ放流する自然調節方式を採用しています。常用洪水吐には高圧ローラゲートがあります。模型は下流側の出口を示しています。','常用と非常用、どちらにゲートがある？','このダムでは常用洪水吐です。頂部付近の非常用洪水吐は自然越流方式です。',[8,131,115],[0,122,30],22,[4,3]]
]
const pins=[
 [[0,156,16],'天端','天端はダムの一番高いところ。下端の基礎岩盤と合わせて断面図で確認できます。'],
 [[36,152,16],'アーチ','天端の下に連なる弧を見てください。旧秩父橋をイメージした部分です。'],
 [[7.25,151.8,10],'非常用洪水吐','幅11.5 m、高さ5.1 mの開口が二つ。中央の仕切りの左右を見比べてください。'],
 [[0,149.3,-72],'貯水池','表示は選択した公表標高の模式図です。現在の水位や実際の湖岸線を示すものではありません。'],
 [[0,122,30.45],'常用洪水吐','高圧ローラゲートの公表寸法は幅4.17 m、高さ4.592 m。ここで示す下流側の開口の寸法や位置は模式表現です。']
]
const evidence=window.urayamaEvidence
const levels=[['平常時最高貯水位',393.3],['洪水貯留準備水位',372],['最低水位',304]]
let which=0,elevation=393.3
const fmt=n=>n.toFixed(1)
const met=n=>fmt(n)+' m'
const outline=$('#sectionGraph')
const levelButtons=Array.from(document.querySelectorAll('#levelChoice button'))
function drawLevel(){
 const [name,el]=levels[which],y=42+(400-el)*1.05
 levelButtons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===which)))
 $('#difference').textContent='天端から水面まで　400.0 − '+fmt(el)+' ＝ '+met(400-el)
 $('#screen').dataset.gap=met(400-el)
 $('#diagramCaption').textContent=name+'　標高 '+met(el)
 $('#waterline').setAttribute('y1',y);$('#waterline').setAttribute('y2',y)
 $('#wedge').setAttribute('y',y);$('#wedge').setAttribute('height',205.8-y)
 $('#deltaArrow').setAttribute('y2',y)
 outline.setAttribute('aria-label',name+'の標高は'+met(el)+'。天端との標高差は'+met(400-el))
}
const evidencePic='根拠資料/浦山/断面図_PDF2.png'
const pop=$('#damEvidence')
function cite(k){
 const item=evidence.items[k],pdf=item.source==='dam'
 const b=document.createElement('button')
 b.type='button';b.dataset.document=k
 b.textContent=item.heading+'　'+(pdf?'PDF 2頁':'Web原文')
 b.onclick=()=>{
  $('#proofTitle').textContent=b.textContent
  $('#originalLink').href=$('#proofURL').textContent=evidence.url[item.source]
  $('#copyLink').textContent='原本URLをコピー'
  $('#proofBody').replaceChildren()
  $('#proofZoom').hidden=!pdf;$('#proofZoom').textContent='図を拡大';$('#proofZoom').setAttribute('aria-pressed','false')
  $('#proofBody').classList.remove('zoom')
  if(pdf){
   const wrap=document.createElement('div'),img=new Image()
   wrap.className='profileCopy'
   img.src=evidencePic;img.alt='水資源機構　浦山ダム断面図　天端、基礎岩盤、各水位の標高'
   wrap.append(img)
   const rects=i===3||b.closest('#plotRefs')?[[24,9.1,22.7,5.8],[.3,19.8,37,5],[.3,39.7,37,5],[.3,73.1,21.8,9.3],[32.5,89.5,22,5.8]]:[[24,9.1,22.7,5.8],[11.2,47,12.8,9.2],[32.5,89.5,22,5.8]]
   for(const [x,y,w,h] of rects){
    const box=document.createElement('i')
    box.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
    wrap.append(box)
   }
   $('#proofBody').append(wrap)
  }else{
   for(const line of item.lines){
    const p=document.createElement('p');p.className='passage'
    p.textContent=line;$('#proofBody').append(p)
   }
  }
  $('#proofCredit').textContent='出典　独立行政法人水資源機構'+(['kanri','shogen','dam'].includes(item.source)?' 荒川ダム総合管理所':'')+'　'+evidence.checked+'取得。mitsulabが'+(pdf?'原図のみを抜粋し赤枠を追加。':'該当本文を抜粋し、改行・余白を整えて赤枠を追加。ページ番号のないWeb資料です。')
  pop.showModal();pop.scrollTop=0;$('#proofBody').scrollTo(0,0)
 }
 return b
}
$('#proofZoom').onclick=()=>{
 const zoom=$('#proofBody').classList.toggle('zoom')
 $('#proofZoom').textContent=zoom?'図を縮小':'図を拡大'
 $('#proofZoom').setAttribute('aria-pressed',String(zoom))
 $('#proofBody').scrollTo(0,0)
}
$('#copyLink').onclick=async()=>{
 try{await navigator.clipboard.writeText($('#proofURL').textContent);$('#copyLink').textContent='コピーしました'}
 catch{$('#copyLink').textContent='URLを選択してコピーしてください'}
}
$('#proofClose').onclick=()=>pop.close()
$('#plotRefs').append(cite(6),cite(5))
drawLevel()
const pin=$('#pin'),note=$('#focusNote')
function showNote(open){
 note.hidden=!open;pin.setAttribute('aria-expanded',open);pin.textContent=open?'−':'+'
 pin.setAttribute('aria-label',pins[i][1]+'の解説を'+(open?'閉じる':'開く'))
 note.textContent=pins[i][1]+'　'+pins[i][2]
}
pin.onclick=()=>showNote(note.hidden)
let i=0,move=()=>{},zoom=1,yaw=0,pitch=0
const sections=['overview','arch','spill','lake','regular']
const levelKeys=['normal','reserve','minimum']
const quick=Array.from(document.querySelectorAll('#quickLevel button'))
function select(n,lv=which,keepPose=false){
 if(!keepPose){zoom=1;yaw=pitch=0}
 i=n;showNote(false)
 const v=views[i]
 which=lv;elevation=levels[which][1];drawLevel()
 $('#where').textContent=v[0]
 $('#topic').textContent=v[1]
 $('#fact').textContent=v[2]
 $('#source').textContent='水資源機構　原文と図をこの画面で確認'
 $('#damAsk').open=false
 $('#damAsk summary').textContent=v[3]
 $('#tip').textContent=v[4]
 $('#damRefs').replaceChildren(...v[8].map(cite))
 $('#quickLevel').hidden=$('#levelSummary').hidden=i!==3
 $('#levelSummary').textContent=levels[which][0]+'　標高 '+met(elevation)+'　｜　模型'
 quick.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===which)))
 document.querySelectorAll('.urayama nav button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 move()
}
function go(n,lv=which,keepPose=false){
 select(n,lv,keepPose)
 try{history.replaceState(null,'','#'+(n===3?levelKeys[lv]:sections[n]))}catch{}
}
document.querySelectorAll('.urayama nav button').forEach((b,j)=>b.onclick=()=>go(j))
levelButtons.forEach((b,j)=>b.onclick=()=>{go(3,j);$('#screen').scrollIntoView({block:'start',behavior:'instant'})})
quick.forEach((b,j)=>b.onclick=()=>go(3,j,true))
function locate(){
 const key=location.hash.slice(1),j=levelKeys.indexOf(key)
 if(j>=0)select(3,j)
 else select(Math.max(0,sections.indexOf(key)))
}
locate();window.addEventListener('hashchange',locate)
try{
 const T=THREE,V=(...p)=>new T.Vector3(...p),clamp=T.MathUtils.clamp
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),S=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.4,3800)
 R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
 R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true
 const dam=new T.Group();S.add(dam);dam.name='浦山ダム 諸元による学習模型 1単位1m'
 const land=new T.Group();S.add(land);land.name='模式地形'
 S.fog=new T.FogExp2(0xbdd5e1,.00089)
 S.add(new T.HemisphereLight(0xd4e6ff,0xb3a48f,1.32))
 const sun=new T.DirectionalLight(0xfff0d5,2.24);sun.position.set(-246,363,181);sun.target.position.set(0,85,40)
 sun.castShadow=true;Object.assign(sun.shadow.camera,{near:2,far:880,left:-232,right:232,bottom:-200,top:200});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.14;sun.shadow.bias=-.00013;S.add(sun,sun.target)
 let state=2587
 const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
 const {abs,sin,cos,floor,max,min,pow}=Math
 const table=Float32Array.from({length:65536},()=>rand()-.5)
 function noise(x,y){
  let a=floor(x),b=floor(y),u=x-a,v=y-b
  u*=u*(3-2*u);v*=v*(3-2*v)
  const p=(a,b)=>table[(a&255)+((b&255)<<8)]
  return (1-v)*((1-u)*p(a,b)+u*p(a+1,b))+v*((1-u)*p(a,b+1)+u*p(a+1,b+1))
 }
 function bitmap(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const ctx=c.getContext('2d'),d=ctx.createImageData(w,h)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let n=(y*w+x)*4,[r,g,b]=draw(x,y)
   d.data.set([r,g,b,255],n)
  }
  ctx.putImageData(d,0,0)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t
 }
 const surface=bitmap(1024,1024,(x,y)=>{
  let dirt=max(0,noise(x*.064,y*.004)+.3*noise(x*.34,y*.012)),layer=floor(y/16)
  let n=171+23*noise(x*.01,y*.009)+11*noise(x*.068,y*.131)+18*noise(floor(x/57),layer)-dirt*81+(rand()-.5)*31
  if(y%16===0)n-=22
  if(x%57===0)n-=9
  if(x%171<2)n-=40
  if(y%16===1)n+=8
  if(x%14===2&&y%8===3)n-=29
  return [n+4,n+2,n-3]
 })
 const sky=bitmap(1024,384,(x,y)=>{
  let k=y/384,w=max(0,noise(x*.021,y*.025)+.45*noise(x*.07,y*.11)+.23*noise(x*.22,y*.23)-.07)*118
  return [80+143*k+w,145+89*k+w,197+45*k+w]
 })
 sky.wrapT=T.ClampToEdgeWrapping;S.background=sky
 const solid=(color,params={})=>new T.MeshStandardMaterial({color,roughness:.88,...params})
 const cement=solid(0xffffff,{map:surface,bumpMap:surface,bumpScale:.15,side:T.DoubleSide}),stone=solid(0xa59e90),trim=solid(0xc6c1b3),steel=solid(0x434947),shadow=solid(0x42423b),blue=solid(0x273c45),roof=solid(0x635754)
 const grain=surface.clone();grain.repeat.set(.16,.135);grain.needsUpdate=true
 for(const m of [stone,trim]){m.color.set(m===stone?0xe8e5e0:0xfbfaf5);m.map=grain;m.bumpMap=grain;m.bumpScale=.08}
 const unit=new T.BoxGeometry()
 function mesh(g,m,name,group=dam){
  const o=new T.Mesh(g,m);o.name=name;o.castShadow=true;o.receiveShadow=true;group.add(o);return o
 }
 function box(name,x,y,z,w,h,d,m,group){
  const o=mesh(unit,m,name,group);o.position.set(x,y,z);o.scale.set(w,h,d);return o
 }
 function sheet(name,p,m,u,v,group){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.setIndex([0,1,2,0,2,3])
  g.setAttribute('uv',new T.Float32BufferAttribute([0,0,u,0,u,v,0,v],2));g.computeVertexNormals()
  return mesh(g,m,name,group)
 }
 // 公表値は堤高・堤頂長と非常用開口の幅・高さ。敷高と勾配は模型用で、設備図面の数値ではない。
 const top=156,bottom=0,span=372,width=11.5,opening=5.1,sill=149.3,soffit=sill+opening
 const front=y=>10+(sill-y)*.73
 const face=(a,b,y,h,z=0)=>sheet('堤体下流面',[[a,y,front(y)+z],[b,y,front(y)+z],[b,h,front(h)+z],[a,h,front(h)+z]],cement,(b-a)/90,(h-y)/96)
 face(-186,186,bottom,sill)
 sheet('上流面',[[186,0,-7],[-186,0,-7],[-186,sill,-7],[186,sill,-7]],cement,4.14,1.55)
 for(const s of [-1,1]){
  const x=s*186
  sheet('端部',[[x,0,-7],[x,0,front(0)],[x,sill,10],[x,sill,-7]],cement,1,1.5)
  const edge=1.5+width
  box('天端下の壁',s*(186+edge)/2,(soffit+sill)/2,1.5,186-edge,opening,17,stone)
  box('越流部の敷面',s*(1.5+width/2),sill-.24,1.5,width,.48,17,stone)
  for(let j=0;j<11;j++){
   const mid=s*(21+15*j)
   box('アーチ奥',mid,149.8,10.1,15,7.8,.25,shadow)
   box('壁柱',mid-s*7.5,soffit-5,13,1.05,10,6,stone)
   const shape=new T.Shape()
   shape.moveTo(-7.5,0);shape.lineTo(-7.5,-6.3)
   shape.quadraticCurveTo(0,3.4,7.5,-6.3)
   shape.lineTo(7.5,0);shape.closePath()
   const arc=mesh(new T.ExtrudeGeometry(shape,{depth:6.1,curveSegments:28,bevelEnabled:false}),stone,'天端アーチ')
   arc.position.set(mid,soffit,10)
  }
  for(let j=0;j<12;j++){
   let x=s*(13.5+j*15)
   const o=box('堤体の縦目地',x,sill*.5,front(sill*.5)+.08,.19,sill*1.238,.14,steel);o.rotation.x=-Math.atan(.73)
  }
  const guide=box('導流壁',s*13.55,83,front(83)+1.8,1.15,160,4.3,stone);guide.rotation.x=-Math.atan(.73)
  box('側壁',s*14.5,17,144,2.5,11,86,stone)
 }
 box('中央の隔壁',0,(soffit+sill)/2,3.9,3,opening,21.8,trim)
 box('天端',0,(top+soffit)/2,4,span,top-soffit,24,trim)
 box('天端の通路',0,156.03,4,span,.06,20,steel)
 for(const z of [-7.5,15.5]){
  box('高欄の基部',0,156.27,z,372,.56,.8,stone)
  for(let j=-185;j<=185;j+=2)box('高欄支柱',j,156.85,z,.095,.91,.095,steel)
  for(const y of [156.87,157.24])box('高欄',0,y,z,372,.08,.08,steel)
 }
 for(let j=-168;j<=168;j+=24){
  box('照明柱',j,159.1,13,.14,6.2,.14,steel);box('照明',j,162.24,12.6,.56,.32,1.2,trim)
 }
 function building(x,y,z,w,h,d){
  box('建屋',x,y+h/2,z,w,h,d,trim);box('屋根',x,y+h,z,w+1,.67,d+1,roof)
  for(let s of [-1,1]){
   for(let k=-2;k<=2;k++){
    const cx=x+k*w*.185
    box('窓',cx,y+h*.66,z+s*d*.5,w*.16,h*.25,.12,blue)
    box('窓枠',cx,y+h*.66,z+s*(d*.5+.07),.08,h*.25,.07,trim)
    box('水切り',cx,y+h*.52,z+s*(d*.5+.09),w*.172,.12,.32,trim)
   }
   box('庇',x,y+h*.812,z+s*(d*.5+.31),w+.3,.17,.8,stone)
   box('扉',x,y+1.4,z+s*(d*.5+.02),1.86,2.8,.12,steel)
   box('縦樋',x+w*.49,y+h*.5,z+s*(d*.5+.09),.16,h,.17,steel)
   for(let k=-1;k<=1;k++)box('側窓',x+s*w*.5,y+h*.66,z+k*d*.208,.16,h*.25,d*.17,blue)
  }
 }
 building(-30,156,0,12,9,12);building(8,156,0,11,7,11);building(48,156,-4,9,8,13)
 building(-42,19,123,28,12,23);box('建屋の基礎',-42,10,123,34,19,28,stone)
 const outlet=box('常用洪水吐の位置の例',0,122,front(122)+.12,4.8,6.4,.36,solid(0x161e1d))
 outlet.rotation.x=-Math.atan(.73)
 for(const x of [-2.65,2.65]){
  const wall=box('開口の側部',x,122,front(122)+.45,.55,7,1.25,stone)
  wall.rotation.x=outlet.rotation.x
 }
 box('減勢部の水面',0,15,152,28,.6,101,solid(0x437b7b))
 box('下流の河道',0,14.4,360,26,1,320,solid(0x518584))
 const lake=bitmap(256,256,(x,y)=>{let n=noise(x*.022,y*.18)*24+rand()*9;return [44+n,105+n,111+n]})
 lake.repeat.set(7,17)
 const datum=244
 const water=box('貯水池',0,149.3-.5,-593.5,680,1,1173,solid(0xffffff,{map:lake,bumpMap:lake,bumpScale:.1,roughness:.44}),land)
 function height(x,z){
  const d=abs(x),v=max(0,1-abs(z-42)/165),lakeSide=clamp((-z-8)/185,0,1)
  const rise=max(0,d-14-130*lakeSide)
  // 説明用の谷。低い水位でも堤体側から上流へ水面が連続するよう低水路を確保。
  const valley=lakeSide*123*clamp((d-12)/134,0,1)**1.25
  const y=13.3+rise*(.68+.26*v)+valley+lakeSide*18+max(0,-z-570)*.18
  const k=clamp((d-24)/170+max(0,abs(z)-440)/300,0,1)
  const w=85*noise(x*.006,z*.007)+45*noise(x*.014,z*.013)+13*noise(x*.042,z*.052)+4*noise(x*.19,z*.17)
  const ground=y+k*w+max(0,abs(z)-400)*.28
  // 模式地形。堤体両端を地山に確実に取り付け、上流面の外側から湖水が回り込まないようにする。
  const ease=t=>{const a=clamp(t,0,1);return a*a*(3-2*a)}
  const seat=ease((d-98)/70)*(1-ease((d-205)/110))*(1-ease((abs(z-4)-21)/104))
  const shoulder=159+(d-186)*.82+min(1,abs(d-186)/30)*w*.16
  const joined=ground+(shoulder-ground)*seat
  // 水面メッシュの両側と上流端を地表で覆う。
  const rim=max(0,160+min(0,d-330)*1.1,160+min(0,-z-1150)*.8)
  return min(417,max(joined,rim))
 }
 const g=new T.PlaneGeometry(1900,2400,360,468);g.rotateX(-Math.PI/2)
 const pos=g.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
  let x=pos.getX(i),z=pos.getZ(i),y=height(x,z)
  pos.setY(i,y)
  let c=new T.Color(z<0&&y<153?(y<61?0x84796b:y<130?0x907f6b:0x998671):abs(x)<24?0x8b8173:0x37432c)
  c.multiplyScalar(.58+rand()*.53);colors.push(...c.toArray())
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
 // 模式地形の細かな凹凸と汀線の質感。植生位置の乱数は変えない。
 const saved=state
 const bed=bitmap(512,512,(x,y)=>{
  const grain=(rand()-.5)*45,rock=noise(x*.072,y*.059),clay=noise(x*.019,y*.021)
  const stripe=noise(x*.013,y*.16+1.4*clay)
  const n=221+grain+rock*64+clay*43+stripe*35-58*max(0,.55-abs(rock)*9)
  return [n+2,n,n-3]
 })
 state=saved
 bed.repeat.set(56,70)
 const uv=g.attributes.uv
 for(let i=0;i<pos.count;i++)uv.setY(i,uv.getY(i)+pos.getY(i)/3100)
 mesh(g,solid(0xffffff,{vertexColors:true,map:bed,bumpMap:bed,bumpScale:.115}),'谷地形',land)
 function trees(pine){
  // Build an original branching canopy texture on intersecting planes.
  const card=document.createElement('canvas');card.width=384;card.height=512
  const pen=card.getContext('2d')
  pen.fillStyle='#443a2a';pen.fillRect(188,125,8,386)
  for(let i=0;i<670;i++){
   const h=rand(),f=(pine?pow(h,.76):Math.sqrt(1-(h*2-1)**2))
   const x=192+f*(rand()-.5)*292,y=41+395*h,a=rand()*6.28
   const light=70+rand()*172+40*(1-h)
   for(let j=0;j<56;j++){
    let angle=rand()*6.28,r=rand()*29
    let v=floor(light-r*.52+(rand()-.5)*72)
    pen.fillStyle='rgb('+v+','+v+','+v+')'
    pen.beginPath();pen.ellipse(x+cos(angle)*r,y+sin(angle)*r,1.4+rand()*4,1+rand()*2,a+angle,0,6.29);pen.fill()
   }
  }
  const leaf=new T.CanvasTexture(card)
  const geo=new T.BufferGeometry(),pts=[],uv=[],ns=[],idx=[]
  for(let j=0;j<3;j++){
   const a=j*Math.PI/3,r=pine?1.42:1.72
   for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
    pts.push(cos(a)*(2*x-1)*r,(y-.5)*(pine?5:3.1),sin(a)*(2*x-1)*r)
    uv.push(x,y);ns.push(cos(a)*(2*x-1)*.6,.8,sin(a)*(2*x-1)*.6)
   }
   let t=j*4;idx.push(t,t+1,t+2,t,t+2,t+3)
  }
  for(const [key,arr,n] of [['position',pts,3],['normal',ns,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(arr,n))
  geo.setIndex(idx)
  const o=new T.InstancedMesh(geo,new T.MeshLambertMaterial({map:leaf,side:T.DoubleSide,alphaTest:.44}),pine?13000:9000)
  o.name=pine?'針葉樹':'広葉樹';const obj=new T.Object3D()
  const tints=pine?[0x263a23,0x32452b,0x385036,0x304027]:[0x5d733e,0x6d8541,0x586839,0x496539,0x88944e]
  for(let n=0;n<o.count;n++){
   let x=(rand()-.5)*1450,z=(rand()-.5)*1700
   if(n%3){x=(rand()-.5)*710;z=(rand()-.46)*710}
   let h=height(x,z),r=(1.85+rand()*3.7)*(abs(z)>380?2.05:1)
   if(abs(x)<29&&z<540&&z> -575||z<0&&h<155||abs(x)<191&&z> -13&&z<front(h)+9||x< -17&&x> -68&&z>92&&z<153){n--;continue}
   obj.position.set(x,h+r*(pine?1.22:.66),z);obj.rotation.y=rand()*6.28;obj.rotation.x=.26*(rand()-.5);obj.rotation.z=.3*(rand()-.5);obj.scale.set(r,r*(.8+rand()*.41),r);obj.updateMatrix()
   o.setMatrixAt(n,obj.matrix);o.setColorAt(n,new T.Color(tints[floor(rand()*tints.length)]).multiplyScalar(.76+floor(rand()*10)*.065))
  }
  o.castShadow=true;o.receiveShadow=true;land.add(o)
 }
 trees(true);trees(false)
 const reflected=new T.WebGLRenderTarget(640,360)
 const mirror=new T.PerspectiveCamera(),reflection=new T.Matrix4(),clip=[new T.Plane(V(0,1,0),-149.3)]
 function reflectionSurface(m){
  m.onBeforeCompile=shader=>{
   shader.uniforms.valleyMirror={value:reflected.texture}
   shader.uniforms.valleyProject={value:reflection}
   shader.vertexShader='varying vec3 valleyPos;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvalleyPos=(modelMatrix*vec4(transformed,1.)).xyz;')
   shader.fragmentShader='varying vec3 valleyPos;\nuniform sampler2D valleyMirror;\nuniform mat4 valleyProject;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',[
    'vec4 projected=valleyProject*vec4(valleyPos,1.);',
    'vec2 texCoord=0.5+0.5*projected.xy/projected.w;',
    'vec2 q=valleyPos.xz;',
    'vec2 wave=texture2D(bumpMap,q*vec2(.23,.62)).rr-.14;',
    'wave.x=texture2D(bumpMap,q*vec2(.091,.26)).r-.14;',
    'texCoord+=wave*vec2(.03,.06)+vec2(.002,.004)*sin(q.x*13.+q.y*35.);',
    'vec3 colorMirror=texture2D(valleyMirror,clamp(texCoord,.001,.999)).rgb;',
    'float incidence=abs(normalize(cameraPosition-valleyPos).y);',
    'float fresnel=.32+.57*pow(1.-incidence,3.);',
    'outgoingLight=mix(outgoingLight*.52,colorMirror*.86,fresnel);',
    '#include <opaque_fragment>'
   ].join('\n'))
  }
 }
 function reflect(cam,look,river){
  const height=river.position.y+river.scale.y*.5
  clip[0].constant=-height
  mirror.copy(cam);mirror.position.y=height*2-cam.position.y;mirror.lookAt(look.x,height*2-look.y,look.z)
  mirror.updateMatrixWorld();reflection.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  const previous=R.getRenderTarget(),planes=R.clippingPlanes,auto=R.shadowMap.autoUpdate
  river.visible=false;R.setRenderTarget(reflected);R.clippingPlanes=clip;R.shadowMap.autoUpdate=false
  try{R.render(S,mirror)}finally{river.visible=true;R.setRenderTarget(previous);R.clippingPlanes=planes;R.shadowMap.autoUpdate=auto}
 }
 reflectionSurface(water.material)
 const dims={span,top,bottom,width,opening,datum,crest:datum+top}
 window.urayama={dam,land,dims,select,cam,water,clip,views,pins,height}
 let scheduled=false
 function render(){
  scheduled=false
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  if(canvas.width!==floor(w*R.getPixelRatio())||canvas.height!==floor(h*R.getPixelRatio()))R.setSize(w,h,false)
  const yLake=elevation-datum
  water.position.y=yLake-.5
  pins[3][0][1]=yLake
  let v=views[i],target=V(...v[6])
  if(i===3)target.y=120 // 3水位を同一画角で比較
  const vector=V(...v[5]).sub(target)
  let a=new T.Spherical().setFromVector3(vector)
  a.theta+=i===1?clamp(yaw,-.046,.046):yaw;a.phi=clamp(a.phi+(i===1?min(.001,pitch):pitch),.6,i===1?1.965:1.67)
  cam.position.copy(target).add(V().setFromSpherical(a))
  cam.aspect=w/h;cam.fov=2*Math.atan(Math.tan(v[7]*Math.PI/360)*max(1,[1.53,.85,1.2,1.37,1.08][i]/cam.aspect)/zoom)*180/Math.PI
  cam.lookAt(target);cam.updateProjectionMatrix();if(i===3||i===2)reflect(cam,target,water);R.render(S,cam)
  const q=V(...pins[i][0]).project(cam),x=(q.x+1)*w/2,y=(1-q.y)*h/2
  pin.hidden=q.z>1||x<20||x>w-20||y<20||y>h-20||(x>w-70&&y<176)
  if(pin.hidden)showNote(false)
  pin.style.left=x+'px';pin.style.top=y+'px'
 }
 move=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(render)}}
 new ResizeObserver(move).observe(canvas)
 document.querySelectorAll('#scale button').forEach((b,j)=>b.onclick=()=>{if(j===2)return select(i);zoom=clamp(zoom*(j===0?1.27:1/1.27),.84,4);move()})
 let start
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=[yaw,pitch,e.clientX,e.clientY]}
 canvas.onlostpointercapture=()=>start=null
 canvas.onpointermove=e=>{if(!start)return;yaw=clamp(start[0]-(e.clientX-start[2])*.002/zoom,-.26,.26);pitch=clamp(start[1]-(e.clientY-start[3])*.0015/zoom,-.45,i===0?.015:.1);move()}
 render()
}catch(e){pin.hidden=true;$('#fail').hidden=false;console.error(e)}
})()
