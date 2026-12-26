;(()=>{
const data={
 power:['電気','電線','送電・配電に使う電線を見てみましょう。一般送配電事業では、事業者が維持・運用する送電用・配電用の電気工作物を使って電気の託送供給などを行います。','一般送配電事業者、送電事業者、配電事業者など','電気事業法 第２条第１項第８号','339AC0000000170#Mp-At_2','２',0xd9432b,'電線には、一定の通信の線も含まれるよ。'],
 gas:['都市ガス','ガス管','ガスを運ぶ導管です。一般ガス導管事業では、事業者が維持・運用する導管を使って供給区域で託送供給を行います。対象から除かれる場合は原文を確認してください。','一般ガス導管事業者、特定ガス導管事業者、ガス製造事業者','ガス事業法 第２条第５項','329AC0000000051#Mp-At_2','３',0xe9910b,'ガス管の事業者は、共同溝法の第２条第３項第３号だよ。'],
 water:['上水道','水管','飲み水に適した水を供給する水道。水道法の水道施設には、取水・貯水・導水・浄水・送水・配水の各施設があります。対象や管理の要件は第８項で確認できます。','水道事業者、水道用水供給事業者','水道法 第３条第１項・第８項','332AC0000000177#Mp-At_3','４',0x1388ce,'浄水・配水施設は、管理者の要件も見よう。'],
 sewer:['下水道','下水道管','下水には、汚水と雨水があります。下水道は、下水を排除する排水施設、接続する処理施設や、これらを補うポンプ施設・貯留施設などを含む仕組みです。対象外の施設もあるので第２号を確認してください。','公共下水道管理者、流域下水道管理者、都市下水路管理者','下水道法 第２条第１号・第２号','333AC0000000079#Mp-At_2','６',0x00815e,'雨水も「下水」に含まれるよ。']
}
const $=id=>document.getElementById(id),src=window.conduitSources,host=$('utilityStage')
const quiz={
 power:['電線は電力用だけかな？','共同溝法第2条第4項では、認定電気通信事業者の設ける電線について、認定電気通信事業の用に供するものに限ると定めています。','definition'],
 gas:['公益事業者にはガス製造事業者も入る？','入ります。共同溝法では、一般ガス導管事業者、特定ガス導管事業者とともに挙げられています。','joint'],
 water:['浄水と配水、どちらも水道施設？','どちらも第3条第8項に列挙されています。建築物に設けられたものの除外や、管理の要件にも注目してください。','service'],
 sewer:['下水道にはどんな施設が入る？','排水施設やこれに接続する処理施設、これらを補うポンプ施設や貯留施設などです。第2号の除外規定も確認しましょう。','service']
}
let halt=()=>{},cur='power',refresh=()=>{},phase=-1,view='oblique',drawScene=()=>{}
const chapters=[
 ['survey','発注者','設計図書には何を示す？','発注者は、作業場、工事用通路、作業場に近接した地域の埋設物について、管理者の協力を得て位置、規格、構造、埋設年次を調べます。管理者・関係機関と協議確認の上、保安に必要な措置を設計図書に記載し、施工者に明示するよう努めます。','位置だけでなく、埋設年次にも注目だよ。','調査結果を踏まえて、誰と協議する？','埋設物の管理者と関係機関です。設計図書への記載と明示の表現も原文で確認しましょう。','位置・規格・構造・埋設年次','surface'],
 ['compare','発注者又は施工者','平面の位置と深さを照らし合わせる','施工前に、埋設物の管理者等が保管する台帳と設計図面を照合し、平面の位置と深さを確認します。細心の注意のもとで試掘等を行い、種類・位置・規格・構造等を原則目視で確認します。埋設物管理者の情報で当該項目をあらかじめ特定できる場合や、学会その他で技術的に認められた方法及び基準に基づく探査で確認した場合については、次頁まで続くただし書を確認してください。','平面と深さ、両方を見比べよう。','第2項のただし書はどこまで？','25頁の末尾から26頁の冒頭までです。台帳と設計図面を照合しただけで例外に当たると判断せず、条件を原文で確認してください。','台帳と設計図面　／　平面・深さ','plan'],
 ['report','発注者又は施工者','試掘等で確認したとき、誰に報告する？','試掘等で埋設物を確認した場合は、その位置（平面・深さ）や周辺地質の状況等の情報を、道路管理者と埋設物の管理者に報告します。深さは原則として標高で表示します。','道路管理者のほかに、誰に報告する？','深さは原則何で表す？','標高で表示します。第3項の末尾にある「原則として」も含めて読みましょう。','報告先　道路管理者 ＋ 埋設物の管理者','depth'],
 ['unknown','施工者','工事中に管理者不明の埋設物を発見','施工者は、必要に応じて専門家の立ち会いを求め、埋設物に関する調査を再度行います。安全を確認した後に措置します。','管理者の分からない管。措置の前に何を確かめる？','再調査のあとに必要なことは？','安全を確認した後に措置します。主体は施工者です。第4項で専門家の立ち会いについても確認してください。','工事中に発見した場合の分岐','oblique']
]
const rects=[[[11.9,49.2,80.1,18.45]],[[11.9,69,80.1,18.7],[14,9.5,78,8.95]],[[11.9,19.6,80.1,13.65]],[[11.9,34.4,80.1,13.65]]]
function source42(i,j){
 const page=i===0||i===1&&!j?25:26
 return showSource({title:'土木工事編　第42 第'+(i+1)+'項　冊子・PDF '+page+'頁'+(i===1?(j?'（ただし書の続き）':'（26頁にも続く）'):''),credit:'出典　国土交通省「建設工事公衆災害防止対策要綱」令和元年9月2日告示第496号　土木工事編 第7章',url:'https://www.mlit.go.jp/totikensangyo/const/content/001304729.pdf#page='+page,file:'根拠資料/共同溝/公衆災害防止_'+page+'.png',boxes:[rects[i][j]]})
}
function scene(){
 const row=chapters[phase];view=row[8]
 document.querySelectorAll('.checkSteps a').forEach((a,i)=>i===phase?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'))
 $('actor').textContent='第42 第'+(phase+1)+'項　／　'+row[1]
 $('utilKind').textContent=row[2];$('utilDetail').textContent=row[3]
 $('reportTo').textContent=row[7]
 $('levelCaution').hidden=phase!==2
 const det=$('localQuestion');det.open=false
 det.querySelector('summary').textContent=row[5];det.querySelector('p').textContent=row[6]
 $('fieldRefs').replaceChildren()
 rects[phase].forEach((r,j)=>{
  const b=document.createElement('button');b.className='leaf'
  b.textContent=phase===1?j?'26頁　ただし書の続き':'25頁　本文・ただし書の冒頭':(phase===0?'25':'26')+'頁　第'+(phase+1)+'項の原文'
  b.onclick=()=>source42(phase,j);$('fieldRefs').append(b)
 })
 host.dataset.guide=phase%2?'gen':'tsugi';host.dataset.hint=row[4]
 drawScene()
}
function mode(k){
 halt()
 phase=chapters.findIndex(c=>c[0]===k)
 const isSite=phase>=0
 for(const id of ['buriedIntro','fieldStory','fieldViews','national','actor','sectionCaution'])$(id).hidden=!isSite
 for(const id of ['conduitIntro','usualControls','regional','utilLinks','quickAct'])$(id).hidden=isSite
 document.querySelectorAll('#utilMode a').forEach((a,i)=>i===+isSite?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 if(isSite)scene()
 else $('siteLabel').hidden=true
 return isSite
}
function choose(){
 const id=location.hash.slice(1)
 if(mode(id))return
 cur=Object.hasOwn(data,id)?id:'power'
 const d=data[cur],p=quiz[cur]
 document.querySelectorAll('#util .pick a').forEach(a=>{if(a.hash==='#'+cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 $('utilName').textContent=d[0]+'　／　'+d[1]+'　模型'
 $('utilKind').textContent=d[0]+'　／　'+d[1];$('utilDetail').textContent=d[2]
 $('utilWho').textContent='共同溝法の公益事業者の例　'+d[3]+'。'
 $('utilSource').textContent=d[4]
 $('utilAct').textContent='共同溝法 第２条第３項第'+d[6]+'号・第４項・第５項'
 const det=$('localQuestion');det.open=false
 det.querySelector('summary').textContent=p[0];det.querySelector('p').textContent=p[1];$('quickAct').dataset.part=p[2]
 host.dataset.guide=['gas','sewer'].includes(cur)?'gen':'tsugi'
 host.dataset.hint=d[8]
 refresh()
}
document.querySelectorAll('[data-part],#quickAct').forEach(b=>b.onclick=()=>{
 const k=b.dataset.part
 if(k==='location'||k==='before'){
  const j=k==='location'?2:3
  return showSource({title:'共同溝工事　10-11-5-1 第'+j+'項　冊子10-88頁 ／ PDF 88頁',credit:'出典　関東地方整備局『土木工事共通仕様書』令和8年3月改定、第10編 道路編',...src.page,boxes:j===2?[[15.8,30.05,72.2,6.15]]:[[15.8,36.15,72.2,11.94]]})
 }
 const law=src.laws[k==='service'?cur:'joint'],item=Number(data[cur][6].normalize('NFKC'))
 const keys=k==='service'?Object.keys(law.parts).sort():k==='definition'?['4','5']:['3','3-'+item,'4','5']
 const lines=keys.map(x=>[x.includes('-')?'第'+x.split('-')[0]+'項第'+x.split('-')[1]+'号':'第'+x+'項',law.parts[x],x.includes('-')||!keys.some(y=>y.startsWith(x+'-'))])
 showSource({title:law.law+'　第'+law.article+'条',credit:'出典　e-Gov法令検索　'+law.since+'施行版',url:law.url,lines})
})
window.addEventListener('hashchange',choose);choose()
try{
 const T=THREE,G=window.utilityModel=new T.Group(),scene=new T.Scene()
 G.name='共同溝　四設備の比較模型';scene.add(G)
 const cam=new T.OrthographicCamera(-6,6,3.75,-3.75,.1,70),r=new T.WebGLRenderer({antialias:true,alpha:true})
 r.setPixelRatio(Math.min(devicePixelRatio,2));host.append(r.domElement)
 r.domElement.setAttribute('aria-label','共同溝の比較模型。上の四つの設備名でも選択できます。')
 const sun=new T.DirectionalLight(0xfff4db,2.5);sun.position.set(-4,9,7)
 scene.add(sun,new T.HemisphereLight(0xfffaff,0xc0cadf,1.65))
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.25,far:33})
 sun.shadow.normalBias=.015;sun.shadow.bias=-.00015
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 let seed=2771
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const c=document.createElement('canvas');c.width=c.height=512
 const ctx=c.getContext('2d'),pic=ctx.createImageData(512,512)
 for(let j=0;j<pic.data.length;j+=4){
  const n=190+rand()*63-(rand()<.042?rand()*115:0)
  pic.data.set([n+3,n+2,n,255],j)
 }
 ctx.putImageData(pic,0,0)
 for(let i=0;i<280;i++){
  ctx.fillStyle='rgba(20,20,10,.07)';ctx.fillRect(rand()*512,rand()*512,rand()*5,rand()*18)
 }
 const grain=new T.CanvasTexture(c);grain.colorSpace=T.SRGBColorSpace
 function mat(color,roughness=.61,metalness=.08,extra={}){return new T.MeshStandardMaterial({color,roughness,metalness,...extra})}
 const concrete=mat(0xe2ded1,.84,0,{map:grain,bumpMap:grain,bumpScale:.012}),paving=mat(0x53565a,.94,0,{map:grain,bumpMap:grain,bumpScale:.035})
 const steel=mat(0x909ca3,.41,.52),dark=mat(0x233238),ink=mat(0x303d43),cu=mat(0xf1aa65,.39,.48)
 const structure=new T.Group();structure.name='道路と共同溝の断面';G.add(structure)
 const sets={},colored=[],hit=[],targets={}
 function put(base,name,geo,paint,x,y,z){
  const m=new T.Mesh(geo,paint);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;m.name=name;base.add(m)
  if(base.userData.kind){m.userData.kind=base.userData.kind;hit.push(m)}
  return m
 }
 const cube=new T.BoxGeometry()
 function box(name,x,y,z,w,h,d,paint=concrete,parent=structure){
  const obj=put(parent,name,cube,paint,x,y,z);obj.scale.set(w,h,d);return obj
 }
 box('底版',0,-2.05,0,7,.32,5)
 for(let x of [-3.35,0,3.35])box(x?'側壁':'隔壁',x,-.37,0,.29,3.12,5)
 box('頂版',0,1.29,0,7,.3,5)
 box('路盤の模式表現',0,1.58,0,7.2,.3,5,mat(0xb09773,.9,0,{map:grain}))
 box('舗装面',0,1.83,0,7.5,.22,5,paving)
 for(let z of [-2,-.68,.68,2])box('区画線',0,1.95,z,.09,.022,.84,mat(0xfff8df))
 for(let x of [-3,3]){
  box('歩道',x,2,0,1.49,.15,5)
  for(let z=-2;z<=2;z++)box('縁石',x*.78,2.045,z,.15,.22,.986)
  box('路肩の線',x*.68,1.944,0,.08,.012,5,mat(0xf6efe1))
 }
 for(let k of Object.keys(data)){
  const group=sets[k]=new T.Group();group.name=data[k][0]+'　'+data[k][1];group.userData.kind=k;G.add(group)
 }
 function pipe(k,x,y,rad){
  const g=sets[k],paint=mat(data[k][7],.44,.16),cable=k==='power',inner=rad*(cable ? .7 : .86)
  colored.push([paint,k])
  function ring(name,outer,inside,depth,z,color){
   const s=new T.Shape(),hole=new T.Path()
   s.absarc(0,0,outer,0,Math.PI*2,false)
   if(inside){hole.absarc(0,0,inside,0,Math.PI*2,true);s.holes.push(hole)}
   const geo=new T.ExtrudeGeometry(s,{depth,steps:1,curveSegments:28,bevelEnabled:false})
   return put(g,name,geo,color,x,y,z-depth/2)
  }
  const shell=ring(data[k][1],rad,inner,5.7,0,paint)
  targets[k]=shell
  if(cable){
   ring('電線の断面　模式表現',inner,inner*.64,5.72,0,ink)
   ring('芯の模式表現',inner*.64,0,5.74,0,cu)
  }else{
   ring('内面',inner,inner-.008,5.68,0,dark)
   for(let z of [-1.35,1.35]){
    ring('接続部の模式表現',rad+.067,rad-.003,.16,z,paint)
    for(const dz of [-.07,.07])ring('接続部の縁',rad+.077,rad+.063,.022,z+dz,steel)
   }
  }
  for(let z of [-1.92,0,1.92]){
   const edge=x<0?-3.2:3.2
   const a=cable?-3.2:Math.min(edge,x-rad-.11),b=cable?-.96:Math.max(edge,x+rad+.11)
   if(!cable||x< -2.7){
    box('受け材の模式表現',(a+b)/2,y-rad-.05,z,b-a,.1,.18,steel,g)
    box('取付部の模式表現',edge*.991,y-rad-.11,z,.08,.29,.25,steel,g)
   }
   if(!cable)ring('支持部の模式表現',rad+.029,rad-.002,.094,z,steel)
  }
 }
 for(let i=0;i<4;i++)pipe('power',-2.73+i*.47,.48,.18)
 pipe('gas',1.84,.37,.43);pipe('water',-1.67,-1.07,.61);pipe('sewer',1.84,-1.05,.67)
 // 地中の配置を説明する同一模型。要綱は数値を示す根拠には使わない。
 const field=new T.Group(),skin=new T.Group(),tube=new T.Group(),trace=new T.Group()
 field.name='埋設物の事前確認　模式断面';skin.name='道路面';tube.name='埋設管の例';trace.name='平面位置の補助線'
 scene.add(field);field.add(skin,tube,trace)
 const dirt=mat(0xb99268,.94,0,{map:grain,bumpMap:grain,bumpScale:.038})
 const bed=mat(0x997252,.91,0,{map:grain,bumpMap:grain,bumpScale:.04})
 const soil=box('地盤の模式断面',0,-.4,0,8,2.75,5.1,dirt,skin)
 box('地盤下部',0,-1.98,0,8,.47,5.1,bed,skin)
 box('道路の下層',0,1.09,0,8,.24,5.1,concrete,skin)
 box('道路上面',0,1.32,0,8,.23,5.1,paving,skin)
 for(let x of [-3.7,3.7]){
  box('路側',x,1.49,0,.6,.19,5.1,concrete,skin)
  box('区画線',x*.845,1.441,0,.073,.01,5.1,mat(0xffffef),skin)
 }
 for(let z of [-2,-.65,.7,2])box('道路の線',0,1.441,z,.08,.013,.84,mat(0xffecab),skin)
 for(let z of [-2,-1,0,1,2])box('縁石',-3.46,1.55,z,.14,.25,.984,concrete,skin)
 const housing=mat(0xb85429,.48,.15)
 const main=put(tube,'地中の管の例',new T.CylinderGeometry(.43,.43,5.10,48),housing,1.35,-.58,0)
 main.rotation.x=Math.PI/2
 for(let sign of [-1,1]){
  const disk=put(tube,'埋設管の断面',new T.CircleGeometry(.348,48),ink,1.35,-.58,2.553*sign)
  disk.rotation.y=sign<0?Math.PI:0
 }
 for(let z of [-1.4,1.15]){
  const join=put(tube,'管の継ぎ目の例',new T.CylinderGeometry(.49,.49,.2,48),housing,1.35,-.58,z)
  join.rotation.x=Math.PI/2
 }
 for(let j=-2;j<=2;j++)box('平面位置の模式表示',1.35,1.48,j,.42,.02,.78,mat(0xe97c36),trace)
 const depthGuide=new T.Group();field.add(depthGuide);depthGuide.name='標高の読み方を示す補助線'
 for(let i=0;i<15;i++)box('高さのガイド',-3.65+i*.5,-.58,2.67,.28,.033,.032,mat(0xffe1a2),depthGuide)
 const play=$('playSection'),scrub=$('sectionTime')
 const seconds={surface:0,plan:2,oblique:5,depth:10}
 let elapsed=0,raf=0,pose=null
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const modeLabels={surface:'道路面',plan:'平面の位置',depth:'管と地盤の断面',oblique:'斜めの断面'}
 let angle=-.32,tilt=.29,solo=false
 function render(){
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  G.visible=phase<0;field.visible=!G.visible
  if(phase>=0){
   field.rotation.set(pose?.[0]??(['plan','surface'].includes(view)?Math.PI/2:view==='depth'?0:.32),pose?.[1]??(view==='oblique'?-.33:0),0,'XYZ')
   tube.visible=!['surface','plan'].includes(view)
   trace.visible=view==='plan';depthGuide.visible=view==='depth'&&phase===2
   housing.color.set(phase===3?0x6d6966:0xb85429)
   $('siteLabel').hidden=view==='surface'
   $('siteLabel').textContent=view==='plan'?'橙の破線　管の平面位置':phase===3?'管理者不明の例':view==='depth'&&phase===2?'破線は高さの例　測定位置の指定なし':'管の切り口'
   $('utilName').textContent=modeLabels[view]+'　／　模式図'
  }
  const span=phase>=0?5.05:solo?3.6:5.32
  cam.left=-span;cam.right=span;cam.top=span*h/w;cam.bottom=-cam.top;cam.updateProjectionMatrix()
  G.rotation.set(tilt,angle,0,'XYZ')
  G.position.set(0,0,0)
  if(solo){
   const center=targets[cur].position.clone()
   center.z=0
   if(cur==='power')center.x=-2.025
   G.position.copy(center.negate().applyEuler(G.rotation))
  }
  cam.position.set(0,0,15);r.render(scene,cam)
 }
 function switchSolo(on){
  solo=on;structure.visible=!on
  for(const [k,g] of Object.entries(sets))g.visible=!on||k===cur
  $('isolate').setAttribute('aria-pressed',String(on));$('isolate').textContent=on?'共同溝に戻す':'選んだ設備だけ見る'
  for(const [paint,k] of colored)paint.color.set(cur===k?data[k][7]:0x94a4aa)
  render()
 }
 refresh=()=>switchSolo(solo)
 function ui(){
  $('viewTime').textContent=Math.floor(elapsed)+' / 10秒';scrub.value=elapsed
  play.textContent=raf?'Ⅱ 一時停止':elapsed>=10?'▶ もう一度':elapsed>0?'▶ 続きから':'▶ 断面まで再生'
 }
 halt=()=>{cancelAnimationFrame(raf);raf=0;ui()}
 function moveTo(t){
  if(phase<0)return
  const ease=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)}
  elapsed=Math.min(10,Math.max(0,t))
  const x=elapsed
  const next=x<2?'surface':x<3.6?'plan':x<7.8?'oblique':'depth'
  const one=motion.matches?+(x>=3.6):ease((x-3.6)/1.4),two=motion.matches?+(x>=7.8):ease((x-6.3)/1.5)
  pose=[(1-one)*Math.PI/2+.32*(one-two),-.33*(one-two)]
  const changed=view!==next
  view=next
  if(changed){
   document.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.view===view)))
   host.dataset.hint=view==='plan'?'橙の破線は、管を上から見た位置だよ。':view==='depth'?chapters[phase][4]:view==='oblique'?'同じ管を、今度は横から見てみよう。':'まずは道路の上から見てみよう。'
  }
  ui()
  if(changed||one>0&&one<1||two>0&&two<1||!raf||field.rotation.x!==pose[0]||field.rotation.y!==pose[1])render()
 }
 play.onclick=()=>{
  if(raf)return halt()
  if(elapsed>=10)elapsed=0
  const start=performance.now()-elapsed*1000
  let last=-1e4
  const tick=now=>{
   if(now-last>=32){moveTo((now-start)/1000);last=now}
   if(elapsed>=10)return halt()
   raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick);ui()
 }
 scrub.oninput=()=>{const t=+scrub.value;halt();moveTo(t)}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()})
 new MutationObserver(()=>{if(document.querySelector('dialog[open]'))halt()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)halt()}).observe(host)
 drawScene=()=>{
  halt();pose=null;elapsed=seconds[view];ui()
  host.dataset.hint=chapters[phase][4]
  document.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.view===view)))
  render()
 }
 document.querySelectorAll('[data-view]').forEach(el=>el.onclick=()=>{view=el.dataset.view;drawScene()})
 new ResizeObserver(()=>{r.setSize(host.clientWidth,host.clientHeight,false);render()}).observe(host)
 $('isolate').onclick=()=>switchSolo(!solo)
 $('turnLeft').onclick=()=>{angle-=.28;render()};$('turnRight').onclick=()=>{angle+=.28;render()}
 $('frontView').onclick=()=>{angle=tilt=0;render()};$('startView').onclick=()=>{angle=-.32;tilt=.29;switchSolo(false)}
 const ray=new T.Raycaster()
 let drag=null
 host.onpointerdown=e=>{if(phase>=0||!e.isPrimary)return;host.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,false]}
 host.onpointermove=e=>{if(!drag||!host.hasPointerCapture(e.pointerId))return
  if(Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>5)drag[3]=true
  if(drag[3]){angle=drag[2]+(e.clientX-drag[0])*.012;render()}
 }
 host.onlostpointercapture=()=>drag=null
 host.onpointerup=e=>{
  if(!drag||drag[3]||solo)return
  const b=host.getBoundingClientRect()
  ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam)
  const first=ray.intersectObjects([...hit,...structure.children])[0]
  if(first?.object.userData.kind)location.hash=first.object.userData.kind
 }
 window.utilities={cam,targets,sets,structure,host,field,trace,depthGuide,main,moveTo,render}
 r.domElement.addEventListener('webglcontextlost',useStill)
 if(phase>=0)drawScene();else refresh()
}catch(e){useStill()}
function useStill(){
 if(host.hasAttribute('data-static'))return
 halt()
 host.setAttribute('data-static','')
 host.onpointerup=host.onpointermove=host.onpointerdown=null
 const img=new Image(),info=document.createElement('p')
 info.textContent='立体表示を使えないため、同じ模型を静止画で表示します。設備名や項目を選んでください。'
 host.querySelector('canvas')?.remove()
 host.append(img);host.after(info)
 info.className='stillNote'
 $('fieldViews').style.display='none'
 $('usualControls').style.display='none'
 $('sectionCaution').textContent='模型の色や位置は架空です。試掘方法や掘削の可否を示しません。'
 $('siteLabel').style.display='none'
 drawScene=refresh=()=>{
  const id=phase<0?cur:chapters[phase][0]
  $('utilName').textContent=(phase<0?data[cur][1]:['道路面','平面位置の例','断面の例','管理者不明の例'][phase])+'　／　静止模型'
  img.alt=$('utilName').textContent;img.src='素材/共同溝_'+id+'.webp'
 }
 refresh()
}
})()
