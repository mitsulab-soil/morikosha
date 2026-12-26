(()=>{
const T=window.THREE,gold=0xf5a52b,stone=0xaab7b9,steel=0x437982
let renderer,scene,camera,group
const maps={
 inspect:[['床版','路面にかかる車などの荷重を直接支える部材の一例。'],['主桁','上部構造にかかる荷重を支え、上下部接続部まで伝える。'],['支承部','この例では主桁と橋台の間。上部からの荷重を下部へ伝える。'],['橋台の躯体','支承部からの荷重を支え、基礎や周辺地盤に伝える。'],['基礎','橋台の躯体から受けた荷重を周辺の地盤などに伝える。']],
 road:[['側溝の底面','水の通る底の面。勾配を図面と見比べる場所だよ。'],['継目','隣り合う側溝の境目。この図では部材の境を見やすく強調しているよ。']],
 mountain:[['支柱基礎','支柱の足元で地盤に定着する部分。地面の下を透かして示したよ。'],['ワイヤロープ','支柱の間を横に走る線。初期張力をかけた後の緩みが着眼点だよ。'],['金網','支柱の間の網状の部分。ワイヤロープと色を切り替えて見比べよう。']],
 sabo:[['基礎岩盤面','堰堤の本体が載る岩盤の表面。ここでは打込み前の面を見せているよ。'],['溜水','くぼみに残った水を色で強調したよ。清掃後の状態を考えてみよう。'],['砂','岩盤の上に残る粒を大きく描いているよ。溜水と一緒に原本の記述を探そう。']],
 newroad:[['管渠','路床盛土の中を通る管の例。左右の土との位置関係に注目。'],['両側の盛土','一方だけに圧力が偏らないよう、管の両側から施工する箇所。']]
}
maps.bridge=maps.inspect
maps.types=[['Ｉ桁','横から回して端面のＩ字を見よう。'],['箱桁','端から見ると中空の箱のような断面だよ。'],['トラス橋','横に連なる三角形に注目しよう。'],['アーチ橋','この模型は上に弧を描いたアーチ橋の例だよ。']]
function draw(key){
 group=window.partModel=new T.Group()
 function add(i,x,y,z,geo,c){
 const obj=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.8}))
 obj.position.set(x,y,z);obj.userData={i,c};obj.name=maps[key][i]?.[0]||'背景';group.add(obj);return obj
 }
 const box=(i,x,y,z,w,h,d,c=stone)=>add(i,x,y,z,new T.BoxGeometry(w,h,d),c)
 if(key==='types'){
 box(-1,0,.02,0,5.6,.18,2.05)
 for(let x of [-2.38,2.38])box(-1,x,-.82,0,.52,1.45,2.13)
 for(let z of [-.8,.8]){
 box(0,0,-.36,z,4.67,.5,.08,steel)
 for(let y of [-.1,-.62])box(0,0,y,z,4.67,.09,.33,steel)
 for(let y of [-.10,-.64])box(1,0,y,0,4.67,.08,1.67,steel)
 box(1,0,-.36,z,4.67,.53,.09,steel)
 function line(i,x,y,u,v){
 let o=box(i,(x+u)/2,(y+v)/2,z,Math.hypot(u-x,v-y),.09,.11,steel);o.rotation.z=Math.atan2(v-y,u-x)
 }
 line(2,-2.1,1.26,2.1,1.26)
 for(let j=0;j<8;j++)line(2,-2.1+j*.525,j%2?1.26:.12,-2.1+(j+1)*.525,j%2?.12:1.26)
 for(let j=0;j<20;j++){
 const h=i=>.12+1.32*Math.sin(i*Math.PI/20)
 line(3,-2.35+j*.235,h(j),-2.35+(j+1)*.235,h(j+1))
 if(j%2===0&&j)line(3,-2.35+j*.235,.12,-2.35+j*.235,h(j))
 }
 }
 }else if(key==='inspect'||key==='bridge'){
 box(0,0,1.04,0,5.8,.22,2.45)
 for(let x of [-2.3,2.3]){
 box(4,x,-1.18,0,1.24,.3,2.76,0x73878b)
 box(3,x,-.43,0,.75,1.2,2.36)
 for(let z of [-.8,0,.8])box(2,x,.275,z,.43,.21,.38,0x334455)
 }
 for(let z of [-.8,0,.8]){
 box(1,0,.65,z,5.18,.44,.115,steel)
 for(let y of [.42,.89])box(1,0,y,z,5.18,.08,.33,steel)
 }
 }else if(key==='mountain'){
 for(let x of [-2.4,0,2.4]){box(0,x,-1,0,.7,.8,.78);box(-1,x,.38,0,.14,2.1,.14,steel)}
 for(let i=0;i<4;i++)box(1,0,-.43+i*.56,.12,4.94,.063,.063,0x203939)
 for(let i=0;i<=26;i++)box(2,i*4.8/26-2.4,.4,0,.021,1.76,.021,0x647e76)
 for(let i=0;i<11;i++)box(2,0,-.48+i*.176,0,4.8,.021,.021,0x647e76)
 }else if(key==='sabo'){
 box(0,0,-.5,0,5.3,.72,2.8,0x7d8480)
 for(let i=0;i<14;i++)add(0,i*.39-2.5,-.28,-1,new T.DodecahedronGeometry(.35+Math.cos(i)*.12),stone)
 add(1,-1,-.13,.14,new T.SphereGeometry(1,32,16),0x2d99bf).scale.set(1,.09,.6)
 for(let i=0;i<48;i++)add(2,1+Math.sin(i*3.91)*.67,-.08,Math.cos(i*2)*.52,new T.DodecahedronGeometry(.078),0xb18561)
 }else if(key==='road'){
 for(let i=-1;i<=1;i++){box(0,i*1.78,-.47,0,1.72,.2,1.5);for(let z of [-.65,.65])box(-1,i*1.78,.12,z,1.72,.99,.2)}
 for(let x of [-.89,.89]){box(1,x,-.47,0,.06,.21,1.52,steel);for(let z of [-.65,.65])box(1,x,.12,z,.07,1,.21,steel)}
 }else{
 const sh=new T.Shape();sh.absarc(0,0,.88,0,Math.PI*2,false)
 const hole=new T.Path();hole.absarc(0,0,.69,0,Math.PI*2,true);sh.holes.push(hole)
 add(0,0,0,-1.5,new T.ExtrudeGeometry(sh,{depth:3,bevelEnabled:false}),stone)
 box(-1,0,-1.05,0,5.1,.32,2.9,0x92694e)
 for(let i of [-1,1])for(let y=0;y<5;y++)box(1,i*1.7,y*.29-.75,0,1.6,.28,2.9,y%2?0xb69265:0xd4af79)
 }
 scene.add(group)
}
window.drawParts=(el,s)=>{
 const data=maps[s.id];el.replaceChildren();el.hidden=!data
 if(!data)return
 const types=s.id==='types',bridge=data===maps.inspect||types
 const url=types?'https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_23.pdf#page=19':bridge?'https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_23.pdf#page=24':s.url
 const title=types?'国交省 運用の手引き 表4.4／19頁':bridge?'国交省 道路橋定期点検要領（令和6年3月）運用の手引き 令和7年4月版 表4.7／24頁':s.source+' '+s.section+'／PDF '+url.split('page=')[1]+'頁'
 el.className='card';el.innerHTML='<em>ゲンの立体図鑑　｜　'+(types?'上部構造の形式':bridge?'橋にかかる力の道すじ':'部位を見分ける')+'</em><div class="cutaway"></div><div class="switches"></div><p aria-live="polite"></p><small>橙色が選んだ部分。ドラッグ・左右キーで回転できます。形状・色・配置は模式例です。</small><a rel="noopener" href="'+url+'">'+title+' ↗</a>'
 if(bridge&&!types&&!window.previewEdition)el.insertAdjacentHTML('beforeend','<a href="根拠資料/yobo7_23.pdf#page=24" rel="noopener">手引きの写し 24頁</a>')
 const box=el.querySelector('.cutaway'),row=el.querySelector('.switches')
 let current=0,r=-.44
 function render(){
 if(!group||!renderer)return
 group.rotation.y=r;group.children.forEach(o=>{o.visible=!types||o.userData.i<0||o.userData.i===current;o.material.color.set(o.userData.i===current?gold:o.userData.c)});renderer.render(scene,camera)
 }
 function pick(i){current=i;
 if(s.id==='mountain'){
  const a=el.querySelector('a');a.href=i?s.extra[0].url:s.url
  a.textContent=s.source+' 10-1-11-5 '+(i?'第2項／PDF 10頁':'第1項／PDF 9頁')+' ↗'
 }
 [...row.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));el.querySelector('p').textContent=data[i].join('　');render()}
 data.forEach(([n],i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>pick(i);row.append(b)})
 try{
 if(!renderer){
 renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setSize(760,440,false)
 scene=new T.Scene();scene.add(new T.HemisphereLight(0xffffff,0xf9ead9,1.8))
 const sun=new T.DirectionalLight(0xfff4d7,2.2);sun.position.set(4,8,4);scene.add(sun)
 camera=new T.OrthographicCamera(-3.7,3.7,2.15,-2.15,.1,50)
 }
 if(group){scene.remove(group);group.children.forEach(o=>{o.geometry.dispose();o.material.dispose()})}
 camera.position.set(0,bridge?3.4:6.1,11);camera.lookAt(0,0,0)
 draw(s.id)
 const cv=renderer.domElement;box.append(cv);cv.tabIndex=0;cv.setAttribute('aria-label','回転する立体図。左右の矢印キーで操作')
 let x
 cv.onpointerdown=e=>{x=e.clientX;cv.setPointerCapture(e.pointerId)}
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)){r+=(e.clientX-x)*.014;x=e.clientX;render()}}
 cv.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){r+=e.key==='ArrowLeft'?-.35:.35;render();e.preventDefault()}}
 }catch(e){box.textContent='3D表示を利用できないため、項目を選んで解説をお読みください。';console.warn(e)}
 pick(0)
}
})()
