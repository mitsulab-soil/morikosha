;(()=>{
 const $=id=>document.getElementById(id)
 const board=$('geoBox'),relief=$('relief'),rise=$('rise'),layer=$('layer'),profile=$('profile')
 const places=[[317,327,'秩父'],[337,185,'皆野'],[353,106,'長瀞']]
 const buttons=[...document.querySelectorAll('.mapPlaces button')]
 const grid=(x,y)=>heights[y*512+x]
 let X=317,Y=327,flat=false,mapped=false,redraw=()=>{},shape=()=>{},ready=false
 const locus=()=>[1814+(X>>8),803+(Y>>8),X%256,Y%256]
 const limit=n=>Math.max(0,Math.min(511,Math.round(n)))
 function chart(){
  const w=profile.clientWidth,h=profile.clientHeight
  if(!w||!h)return
  const d=Math.min(devicePixelRatio,2),c=profile.getContext('2d')
  profile.width=w*d;profile.height=h*d;c.scale(d,d)
  const left=41,right=w-9,a=x=>left+(right-left)*x/511,b=n=>h-25-n/2200*(h-42)
  c.font='12px sans-serif';c.fillStyle='#3d5751';c.textAlign='right'
  for(let z of [0,500,1000,1500,2000]){
   c.fillText(z,left-6,b(z)+4);c.strokeStyle='#c7d9c8';c.beginPath();c.moveTo(left,b(z));c.lineTo(right,b(z));c.stroke()
  }
  c.fillText('m',left-6,14)
  c.beginPath();for(let j=0;j<512;j++)c.lineTo(a(j),b(grid(j,Y)))
  c.strokeStyle='#285f50';c.lineWidth=1.65;c.stroke()
  c.lineTo(right,b(0));c.lineTo(left,b(0));c.closePath();c.fillStyle='#77aa7e8a';c.fill()
  c.fillStyle='#16473c';c.fillText('東',right,h-6);c.textAlign='left';c.fillText('西',left,h-6)
  const u=a(X),v=b(grid(X,Y))
  c.beginPath();c.moveTo(u,7);c.lineTo(u,b(0));c.strokeStyle='#ae4328';c.stroke()
  c.fillStyle='#ae4328';c.beginPath();c.arc(u,v,4.8,0,Math.PI*2);c.fill()
  c.textAlign=u>w-100?'right':'left';c.font='bold 13px sans-serif';c.fillText(grid(X,Y).toFixed(2)+' m',u+(u>w-100?-5:5),14)
  profile.setAttribute('aria-label','東西断面での選択点の標高 '+grid(X,Y).toFixed(2)+' m')
 }
 profile.onclick=e=>{const b=profile.getBoundingClientRect();select((e.clientX-b.left-41)*511/(b.width-50),Y)}
 function guide(){
  const i=places.findIndex(([x,y])=>x===X&&y===Y)
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
  const det=$('localQuestion')
  const msg=board.hasAttribute('data-covered')?['手前の山に隠れたよ。真上から見てみよう。','斜めから見えないときは？','選択点の標高は変わりません。「真上から」に切り替えると、同じ格子点を確認できます。']:mapped?['地図と断面、同じ位置を指しているよ。','赤い点は施設そのものの高さ？','印は標高タイルの一つの格子点です。地図にある橋やダムなどの高さは読み取れません。']:flat?['東西の線に沿って、谷を探そう。','下の断面は、どの向きに切ったの？','赤い点を通る東西の並びです。左が西、右が東。「北 → 南」で別の断面を選べます。']:['高さを変えても、標高の値は同じだよ。','高さを変えると標高も変わる？','画面上の起伏を強調する倍率だけが変わります。印の標高は国土地理院の同じ格子点の値です。']
  det.open=false;det.querySelector('summary').textContent=msg[1];det.querySelector('p').textContent=msg[2]
  board.dataset.guide=flat&&!mapped?'gen':'tsugi';board.dataset.hint=msg[0]
  $('atLabel').textContent=(i<0?'選択点':places[i][2]+'付近')+'　'+grid(X,Y).toFixed(2)+' m'
 }
 function select(x,y){
  X=limit(x);Y=limit(y)
  $('east').value=X;$('south').value=Y
  const [tx,ty,col,row]=locus()
  $('gridPoint').textContent='標高 '+grid(X,Y).toFixed(2)+' m　タイル 11 / '+tx+' / '+ty+' の '+(row+1)+'行 '+(col+1)+'列'
  guide();chart();redraw()
 }
 const hashList=['chichibu','minano','nagatoro']
 function locate(){
  const i=hashList.indexOf(location.hash.slice(1))
  if(i>=0)select(...places[i])
 }
 buttons.forEach((el,i)=>el.onclick=()=>{
  select(...places[i])
  try{history.replaceState(null,'','#'+hashList[i])}catch{}
 })
 window.addEventListener('hashchange',locate)
 $('east').oninput=e=>select(+e.target.value,Y);$('south').oninput=e=>select(X,+e.target.value)
 function orient(on){
  flat=on;$('flat').setAttribute('aria-pressed',String(on));$('tilt').setAttribute('aria-pressed',String(!on))
  guide();redraw()
 }
 $('flat').onclick=()=>orient(true);$('tilt').onclick=()=>orient(false)
 rise.oninput=()=>{$('mult').value=rise.value+'倍';shape();redraw()}
 layer.disabled=true
 layer.onclick=()=>{
  mapped=!mapped;layer.setAttribute('aria-pressed',String(mapped))
  layer.textContent=mapped?'地形だけ見る':'地図を重ねる';guide();redraw()
 }
 const root='https://cyberjapandata.gsi.go.jp/xyz/'
 function proof(map){
  const [x,y,u,v]=locus(),t='11/'+x+'/'+y,credit='出典　国土地理院　地理院タイル　'+t
  if(map){
   const x0=Math.max(0,u-6),y0=Math.max(0,v-6)
   showSource({title:'標準地図　選択点の周辺 ／ '+t,credit,url:root+'std/'+t+'.png',file:'根拠資料/秩父/'+x+'_'+y+'.png',boxes:[[x0/2.56,y0/2.56,(Math.min(256,u+7)-x0)/2.56,(Math.min(256,v+7)-y0)/2.56]]})
  }else{
   const lines=[]
   for(let j=Math.max(0,v-1);j<=Math.min(255,v+1);j++){
    const r=Y+j-v
    const val=grid(X,r).toFixed(2)+' m'
    lines.push([(j+1)+'行 '+(u+1)+'列　'+(v===j?'選択点':''),val,j===v])
   }
   showSource({title:'標高タイル ／ '+t,credit:credit+'（数値の表示を小数第2位に統一し単位を付加）',url:root+'dem/'+t+'.txt',lines})
  }
 }
 $('demProof').onclick=()=>proof(false);$('mapProof').onclick=()=>proof(true)
 document.querySelectorAll('[data-dam]').forEach(b=>b.onclick=()=>{
  const code=b.dataset.dam,year=code==='05_ura'||code==='06_taki'?2024:2025
  const name=year+'_'+code,ura=code.startsWith('05')
  const rects=ura?[[42.9,13.2,46.5,2.35],[10.9,18.95,78.2,4.55],[10.9,31.8,78.2,4.5]]:[[43.7,13.2,45.7,2.35],[11.8,18.95,77.6,4.55],[11.8,23.45,77.6,5.7]]
  showSource({title:(ura?'浦山ダム':'滝沢ダム')+'　1. 施設諸元 ／ PDF 1頁',credit:'出典　水資源機構『'+year+'年 水質年報』',url:'https://www.water.go.jp/honsya/honsya/torikumi/kankyo/suisitu/pdf/'+year+'/2/'+name+'.pdf#page=1',file:'根拠資料/秩父/'+name+'_1.png',boxes:rects})
 })
 select(X,Y);locate()
 try{
  const T=THREE,R=new T.WebGLRenderer({canvas:relief,antialias:true,alpha:true}),stage=new T.Scene(),cam=new T.OrthographicCamera(-21,21,17,-17,.1,300)
  const geo=new T.PlaneGeometry(1,1,511,511),atlas=document.createElement('canvas')
  atlas.width=atlas.height=512
  const tex=new T.CanvasTexture(atlas);tex.colorSpace=T.SRGBColorSpace
  const pos=geo.attributes.position,uv=geo.attributes.uv,origin=Math.atan(Math.sinh(Math.PI*(1-1608/2048))),scale=6378.137
  const dx=2*Math.PI*scale*Math.cos(origin)/524288
  const ramp=[[0,0xcde1a4],[260,0x81b67a],[610,0x3a8063],[1050,0x888659],[1450,0xba9f81],[3100,0xfffcf1]].map(([z,c])=>[z,new T.Color(c)])
  const colors=new Float32Array(heights.length*3),color=new T.Color()
  for(let y=0;y<512;y++){
   const lat=Math.atan(Math.sinh(Math.PI*(1-2*(803+(y+.5)/256)/2048)))
   for(let x=0;x<512;x++){
    const j=y*512+x,h=heights[j]
    pos.setXYZ(j,(x-255.5)*dx,(lat-origin)*scale,h/1000)
    uv.setXY(j,(x+.5)/512,1-(y+.5)/512)
    const i=Math.max(1,ramp.findIndex(([z])=>z>=h)),[z,a]=ramp[i-1],[zz,b]=ramp[i]
    color.copy(a).lerp(b,(h-z)/(zz-z)).toArray(colors,j*3)
   }
  }
  geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.computeVertexNormals();geo.computeBoundingSphere()
  const plain=new T.MeshStandardMaterial({vertexColors:true,roughness:1}),map=new T.MeshBasicMaterial({map:tex}),mesh=new T.Mesh(geo,plain)
  const path=new T.BufferGeometry(),track=new T.BufferAttribute(new Float32Array(512*3),3)
  path.setAttribute('position',track)
  const line=new T.Line(path,new T.LineBasicMaterial({color:0xad4021}))
  line.frustumCulled=false
  const sun=new T.DirectionalLight(0xfff6e2,2.05);sun.position.set(-55,48,46)
  stage.add(mesh,line,new T.AmbientLight(0xffffff,1.45),sun)
  R.setPixelRatio(Math.min(devicePixelRatio,1.65))
  const ray=new T.Raycaster(),pt=new T.Vector3()
  shape=()=>{mesh.scale.z=Number(rise.value)}
  shape()
  redraw=()=>{
   const w=relief.clientWidth,h=relief.clientHeight
   if(!w||!h)return
   const zoom=flat?17.3:15.6,half=Math.max(zoom,16.6*h/w)
   R.setSize(w,h,false);cam.left=-half*w/h;cam.right=-cam.left;cam.top=half;cam.bottom=-half
   cam.position.set(0,flat?0:-84,flat?100:68);cam.lookAt(0,0,flat?0:1);cam.updateProjectionMatrix()
   mesh.material=mapped?map:plain
   for(let x=0;x<512;x++){
    const j=Y*512+x
    track.setXYZ(x,pos.getX(j),pos.getY(j),pos.getZ(j)*mesh.scale.z+.018)
   }
   track.needsUpdate=true
   R.render(stage,cam)
   pt.fromBufferAttribute(pos,Y*512+X).applyMatrix4(mesh.matrixWorld).project(cam)
   const point=$('point')
   // 正射影で東西軸は画面の横軸。選択列の手前側の頂点を投影し、山に隠れた位置へ印を重ねない。
   const p=new T.Vector3()
   let covered=false
   if(!flat)for(let row=Y+1;row<512;row++){
    p.fromBufferAttribute(pos,row*512+X).applyMatrix4(mesh.matrixWorld).project(cam)
    if(p.y>=pt.y-1e-7){covered=true;break}
   }
   if(board.hasAttribute('data-covered')!==covered){
    board.toggleAttribute('data-covered',covered);guide()
   }
   point.style.left=(1+pt.x)*50+'%';point.style.top=(1-pt.y)*50+'%';point.hidden=covered
  }
  relief.onclick=e=>{
   const b=relief.getBoundingClientRect()
   ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam)
   const hit=ray.intersectObject(mesh)[0]
   if(hit)select(hit.uv.x*512-.5,(1-hit.uv.y)*512-.5)
  }
  $('showFromAbove').onclick=()=>orient(true)
  let done=0
  maps.forEach((src,i)=>{
   const pic=new Image()
   pic.onload=()=>{atlas.getContext('2d').drawImage(pic,i%2*256,Math.floor(i/2)*256);if(++done===4){tex.needsUpdate=true;ready=true;layer.disabled=false;redraw()}}
   pic.src=src
  })
  new ResizeObserver(()=>{chart();redraw()}).observe(board)
  relief.addEventListener("webglcontextlost",fallback)
  window.watershed={mesh,cam,line,select,get xy(){return [X,Y]},get ready(){return ready},tex}
  redraw()
 }catch(e){fallback()}
 function fallback(){
  if(board.hasAttribute('data-static'))return
  board.setAttribute('data-static','')
  $('colorKey').hidden=true
  board.removeAttribute('data-covered')
  mapped=true;flat=true
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  canvas.setAttribute('aria-label','国土地理院の標準地図。地図を選ぶと断面が変わります。')
  canvas.style.cssText='width:100%;height:auto;display:block;cursor:crosshair'
  relief.replaceWith(canvas)
  canvas.onclick=e=>{const b=canvas.getBoundingClientRect();select((e.clientX-b.left)/b.width*512-.5,(e.clientY-b.top)/b.height*512-.5)}
  maps.forEach((src,i)=>{
   const image=new Image()
   image.onload=()=>canvas.getContext('2d').drawImage(image,i%2*256,Math.floor(i/2)*256)
   image.src=src
  })
  redraw=()=>{
   const point=$('point')
   point.style.left=(X+.5)/5.12+'%';point.style.top=(Y+.5)/5.12+'%';point.hidden=false
  }
  shape=()=>{}
  const note=document.querySelector('.terrain .chips')
  note.textContent='立体表示を使えないため、標準地図と断面を表示します。'
  note.className='stillNote'
  document.querySelector('.terrain .card p').textContent='地図上の位置か下のスライダーで、標高と断面を確認できます。'
  new ResizeObserver(chart).observe(board)
  select(X,Y)
 }
})()
