/* 仕事ごとに一つの確認事項を示す。位置関係を強調した模式模型であり施工図ではない。 */
;(() => {
  const T=window.THREE
  const spec='https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page='
  const check='https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_1.pdf#page=1'
  const tasks=[
    {name:'新設',title:'鋼橋の架設前に、どこを測る？',focus:'橋座と支承の位置',page:39,section:'10-4-5-1 第2項',
      hint:'桁を載せる前に、左右の橋座の高さと支承どうしの距離を見よう。',
      text:'受注者は橋座高と支承間距離を検測し、結果を監督職員に提示します。設計図書の値と異なるときは、測量結果を速やかに提出して指示を受けます。',
      at:[0,.34,.45],zoom:5.8},
    {name:'改修',title:'鋼橋の支承を取り替えるとき',focus:'桁と橋脚の間の支承',page:133,section:'10-16-21-3 第1〜3項',
      hint:'桁の下にある支承が見えるかな。撤去するときは周りの部材にも目を向けよう。',
      text:'受注者は既設支承の撤去時に他の部分を傷めないようにし、補修計画を施工計画書に記載します。設計図書の条件と合わなければ監督職員と協議します。',
      at:[.12,.43,.82],zoom:2.6},
    {name:'耐震補強',title:'RC橋脚に鋼板を巻く工法の例',focus:'橋脚を囲む鋼板',page:135,section:'10-16-24-4 第1・2項',
      hint:'鋼板の内側にある橋脚に注目。鉄筋の位置はどうやって確かめるのかな。',
      text:'受注者は施工前に橋脚・基礎の形状や鉄筋の位置、近くの地下構造物、腐食に関わる環境などを調査します。既設橋脚の鉄筋位置の確認方法は、事前に監督職員と協議します。',
      at:[0,-.73,.2],zoom:4.1},
    {name:'塗り替え',title:'橋の塗装は、下地から',focus:'塗装する鋼桁の表面',page:110,section:'10-14-17-3 第2項・表10-14-2',
      hint:'桁の表面に注目。どこまで古い塗膜を落とすかは、設計図書の種別と表を照らし合わせよう。',
      text:'受注者は塗装前にさび落としと清掃を行います。素地調整の種別ごとに、さびや旧塗膜の扱いと作業方法を表で確認できます。',
      at:[.9,.95,.83],zoom:3.6},
    {name:'点検',title:'いまの状態を、どう把握する？',focus:'上部と下部の接続部の例',page:1,section:'第1・4項、第5項（3）',
      hint:'桁と橋脚のつなぎ目が見えるかな。接続部だけでなく、上部構造と下部構造にも目を向けよう。',
      text:'対象は道路法上の道路にある橋長2.0m以上の道路橋です。耐荷性能や耐久性能、使用目的への適合性の評価に必要な情報を、近接目視か同等の評価ができる方法で集めます。',
      at:[0,.49,.75],zoom:3.3},
    {name:'取り壊し（撤去）',title:'旧橋の撤去では、橋の下にも注目',focus:'撤去する床版と下を流れる川',page:108,section:'10-14-14-7 第1・2・5項',
      hint:'この橋の下には川が流れているよ。撤去で出るコンクリート片や、使う資材が落ちないための対策を確認しよう。',
      text:'受注者は振動や騒音、粉塵、汚濁水などによる第三者への被害を防ぎ、舗装版・床版の破砕や撤去の工法を検討します。河川や供用道路上などでは落下防止対策を講じ、河道や交通の確保に努めます。',
      at:[1.6,-.16,.12],zoom:5.8}
  ]
  const root=document.createElement('section')
  root.id='bridgeTasks';root.setAttribute('aria-label','橋の仕事を選ぶ')
  document.querySelector('#field > .row').after(root)
  root.innerHTML='<div class="btTabs" role="group" aria-label="橋の仕事">'+tasks.map(t=>'<button type="button" aria-expanded="false" aria-controls="btBody">'+t.name+'</button>').join('')+
    '</div><div id="btBody" hidden><div class="btLeft"><div class="btStage"></div><div class="btControls"><b></b><button type="button" aria-pressed="false">寄って見る</button><button type="button" aria-label="模型の向きを戻す">向きを戻す</button></div></div><div class="btText" aria-live="polite"></div></div>'
  const buttons=[...root.querySelectorAll('.btTabs button')]
  const body=root.querySelector('#btBody'),stage=root.querySelector('.btStage')
  const [zoom,reset]=root.querySelectorAll('.btControls button')
  let selected=-1,renderer,scene,camera,model,yaw,pitch,close=false,drag=null
  // 切り替え時に前の模型を破棄。表示中の模型だけをGLB書き出し対象とする。
  function clear(){
    if(!model)return
    scene.remove(model)
    const mats=new Set(),geos=new Set()
    model.traverse(o=>{if(o.isMesh){mats.add(o.material);geos.add(o.geometry)}})
    mats.forEach(m=>m.dispose());geos.forEach(g=>g.dispose())
    window.bridgeTaskModel=model=null
  }
  // Original material grain for the explanatory section models, shared
  // across work changes. No site imagery is used.
  const textures=new Map()
  function surface(kind){
    if(textures.has(kind))return textures.get(kind)
    const canvas=document.createElement('canvas');canvas.width=canvas.height=256
    const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(256,256)
    let seed=793
    const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
    const rain=Array.from({length:256},()=>Math.pow(random(),5)*24)
    for(let y=0;y<256;y++)for(let x=0;x<256;x++){
      const band=Math.sin(x*.14+y*.02)*3+Math.sin(y*.069-x*.037)*4
      const value=kind==='concrete'?230+band-rain[x]*(y/256)+random()*22-(random()<.014?66:0):
       kind==='water'?221+random()*8+Math.sin(x*.21+Math.cos(y*.056)*3)*12+band:
       kind==='paving'?171+random()*81+band:222+band+random()*13-rain[x]*.23+Math.sin(y*Math.PI/255)*11
      const k=(y*256+x)*4
      pixels.data[k]=pixels.data[k+1]=pixels.data[k+2]=value;pixels.data[k+3]=255
    }
    ctx.putImageData(pixels,0,0)
    if(kind==='concrete')for(let j=0;j<3;j++)for(let k=0;k<4;k++){
      ctx.fillStyle='#9f9c93';ctx.beginPath();ctx.arc(32+k*64,42+j*86,1.64,0,Math.PI*2);ctx.fill()
    }
    const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.name=kind;t.anisotropy=4
    textures.set(kind,t);return t
  }
  function build(i){
    const g=new T.Group(),palette=new Map(),cube=new T.BoxGeometry(1,1,1)
    g.name='橋の仕事・'+tasks[i].name
    const gold=0xffad25,stone=0xd5d3ca,shadow=0x879e9c,iron=0x286277,slate=0x45555c
    function box(name,x,y,z,w,h,d,color){
      if(!palette.has(color)){
        const kind=color===stone?'concrete':color===0x59a1b3?'water':color===slate?'paving':'steel'
        const map=surface(kind),metal=kind==='steel'
        const mat=new T.MeshStandardMaterial({color,map,roughness:metal?.54:.89,metalness:metal?.16:0,bumpMap:map,bumpScale:metal?.002:.004})
        mat.name=kind+' '+color.toString(16);palette.set(color,mat)
      }
      const m=new T.Mesh(cube,palette.get(color));m.name=name
      m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;g.add(m);return m
    }
    const head=new T.CylinderGeometry(.5,.5,1,6)
    function bolt(name,x,y,z,size,face=false){
      const m=box(name,x,y,z,size,.54*size,size,0xa3b0b1)
      m.geometry=head;if(face)m.rotation.x=Math.PI/2
    }
    const support=i===1||i===4
    box('河床',0,-1.99,0,8.28,.22,3.68,0x948371)
    box('川',0,-1.82,0,6.78,.17,3.67,0x59a1b3)
    for(let j=0;j<13;j++)box('水面',Math.sin(j*13)*2.7,-1.729,Math.sin(j*2.1)*1.44,.035,.009,.28,0x99cfce)
    for(const n of [-1,1]){
      box('岸',n*3.7,-1.15,0,.88,1.46,3.67,0x9aa680)
      box('橋台',n*3.4,-.742,0,.58,2.04,2.54,stone)
      box('橋台の底版',n*3.4,-1.71,0,.84,.22,2.84,stone)
      box('橋台の橋座',n*3.4,.37,0,.68,.18,2.6,i===0?gold:stone)
    }
    box('橋脚 柱',0,-.912,0,.82,1.694,1.29,stone)
    box('橋脚・基部',0,-1.723,0,1.16,.127,1.636,stone)
    for(const s of [-1,1]){
      box('橋脚・張出部',0,-.13,s*.754,1.036,.176,.491,stone).rotation.x=-s*.45
      box('梁の縁',0,.412,s*1.28,1.15,.061,.05,stone)
    }
    box('橋脚 梁',0,.19,0,1.13,.53,2.55,i===0?gold:stone)
    if(i===2){
      for(const d of [-1,1]){
        box('鋼板・側面',d*.44,-.87,0,.06,1.66,1.42,gold)
        box('鋼板・正面と背面',0,-.87,d*.68,.84,1.66,.07,gold)
        box('鋼板の縁',0,-.88,d*.718,.014,1.572,.006,0xb87520)
        for(const edge of [-1,1])box('鋼板の縁部',edge*.423,-.88,d*.713,.013,1.607,.009,0xc88721)
      }
    }
    for(const x of [-3.39,-.29,.29,3.39])for(const z of [-.86,0,.86]){
      const c=i===0||support&&Math.abs(x)<1?gold:slate
      box('支承・下側',x,.49,z,.39,.06,.41,c)
      box('支承・中央',x,.59,z,.29,.15,.3,c===gold?0xc77011:0x172f39)
      for(const dx of [-1,1])for(const dz of [-1,1])bolt('支承の取付部',x+dx*.166,.534,z+dz*.174,.04)
      for(const y of [.535,.651])box('支承の端部',x,y,z,.315,.019,.319,c===gold?0xf8b44f:0x57656b)
      box('支承・上側',x,.69,z,.39,.06,.41,c)
    }
    if(i===0)return g
    for(const n of [-1,1]){
      const x=n*1.83
      for(const z of [-.86,0,.86]){
        const c=i===3&&z>0?gold:iron
        box('主桁・腹板',x,1.01,z,3.59,.5,.065,c)
        for(const y of [.755,1.265])box('主桁・フランジ',x,y,z,3.59,.07,.26,c)
        for(const sign of [-1,1]){
          const join=x+sign*.98
          box('主桁の継手・添接板',join,1.01,z+.046,.254,.382,.026,c)
          if(z>0)for(let r=-1;r<2;r++)for(const k of [-.086,-.032,.032,.086])bolt('継手のボルト頭',join+k,1.01+r*.119,z+.067,.033,true)
        }
        for(const dx of [-1.54,-.53,.53,1.54])box('主桁・補剛材',x+dx,1.01,z,.052,.44,.21,c)
      }
      for(const dx of [-1.54,.53,1.54])box('横桁',x+dx,1.07,0,.065,.32,1.66,iron)
      box('床版',x,1.39,0,3.64,.18,2.52,i===5?gold:stone)
      box('舗装',x,1.5,0,3.64,.055,2.26,i===5?0xe89a2c:slate)
      for(const dx of [-1.28,-.42,.42,1.28])box('区画線',x+dx,1.532,0,.45,.009,.042,0xfffef4)
      for(const d of [-1,1]){
        box('地覆',x,1.561,d*1.185,3.64,.16,.16,stone)
        box('路側線',x,1.531,d*.96,3.618,.006,.031,0xfffef4)
        for(let j=-3;j<=3;j++)box('高欄の基部',x+j*.54,1.657,d*1.18,.095,.042,.1,slate)
        for(let j=-3;j<=3;j++)box('高欄 柱',x+j*.54,1.77,d*1.18,.033,.31,.04,shadow)
        for(const y of [1.77,1.92])box('高欄 横材',x,y,d*1.18,3.64,.033,.034,shadow)
      }
    }
    return g
  }
  function paint(){
    if(!model||selected<0||!stage.clientWidth)return
    const w=stage.clientWidth,h=stage.clientHeight
    if(!h)return
    const half=close?tasks[selected].zoom/2:Math.max(2.95,4.92*h/w)
    camera.left=-half*w/h;camera.right=-camera.left;camera.top=half;camera.bottom=-half
    const target=new T.Vector3(...(close?tasks[selected].at:[0,selected===0?-.44:0,0]))
    camera.position.setFromSphericalCoords(19,Math.PI/2-pitch,yaw).add(target)
    camera.lookAt(target);camera.updateProjectionMatrix()
    const canvas=renderer.domElement
    if(canvas.clientWidth!==canvas.width/renderer.getPixelRatio()||canvas.clientHeight!==canvas.height/renderer.getPixelRatio())renderer.setSize(w,h,false)
    renderer.render(scene,camera)
  }
  function orientation(){yaw=.49;pitch=selected===0?.47:selected===5?.35:.18;paint()}
  function init(){
    if(renderer)return
    scene=new T.Scene();camera=new T.OrthographicCamera(-5,5,3,-3,.1,60)
    renderer=new T.WebGLRenderer({antialias:true,alpha:true})
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
    scene.add(new T.HemisphereLight(0xfffef8,0xcbd6dc,1.74))
    const sun=new T.DirectionalLight(0xfff9e7,1.75)
    sun.position.set(-3,7,5);sun.castShadow=true
    sun.shadow.mapSize.set(1024,1024)
    Object.assign(sun.shadow.camera,{left:-5,right:5,top:4,bottom:-4,near:.1,far:22})
    sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.009;sun.shadow.bias=-.00024
    scene.add(sun)
    const cv=renderer.domElement
    stage.replaceChildren(cv);cv.tabIndex=0
    cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
    cv.onpointermove=e=>{
      if(!drag||!cv.hasPointerCapture(e.pointerId))return
      yaw-=(e.clientX-drag[0])*.012
      pitch=Math.max(-.24,Math.min(1.28,pitch+(e.clientY-drag[1])*.008))
      drag=[e.clientX,e.clientY];paint()
    }
    cv.onlostpointercapture=()=>{drag=null}
    cv.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
      e.preventDefault()
      yaw+=e.key==='ArrowLeft'?-.22:e.key==='ArrowRight'?.22:0
      pitch=Math.max(-.24,Math.min(1.28,pitch+(e.key==='ArrowUp'?.14:e.key==='ArrowDown'?-.14:0)))
      paint()
    }
    new ResizeObserver(paint).observe(stage)
  }
  function magnify(on){
    close=on
    zoom.textContent=on?'全体に戻す':'寄って見る'
    zoom.setAttribute('aria-pressed',String(on))
    paint()
  }
  function choose(i){
    clear();selected=i
    buttons.forEach((b,n)=>b.setAttribute('aria-expanded',String(i===n)))
    body.hidden=i<0
    if(i<0)return
    const t=tasks[i],inspection=i===4
    const source=inspection?'国土交通省 道路橋定期点検要領（技術的助言）令和6年3月':'関東地方整備局 土木工事共通仕様書 令和8年3月 第10編'
    const url=inspection?check:spec+t.page
    const sub=i===3?[139,'10-16-25-3']:i===5?[132,'10-16-19-7']:null
    const clause=(url,caption)=>'<div class="line"><a href="'+url+'">'+caption+' →</a></div>'
    root.querySelector('.btText').innerHTML='<h2>'+t.title+'</h2><div class="speak"><i aria-hidden="true"></i><span><b>ツギ</b>　'+t.hint+'</span></div><p>'+t.text+'</p><div class="btSource">'+source+clause(url,t.section+' ／ '+(inspection?'':'冊子10-'+t.page+'・')+'PDF '+t.page+'頁')+
      (sub?clause(spec+sub[0],'道路修繕からの参照 '+sub[1]+' ／ PDF '+sub[0]+'頁'):'')+
      (i===2?clause('https://www.ktr.mlit.go.jp/chiba/chiba00134.html','千葉国道事務所　鋼板巻き立てによる耐震補強の事例'):'')+'</div><small>'+(inspection?'要領の適用範囲と自治体の点検要領を確認してください。':'契約で採用した仕様書・設計図書と自治体の基準を確認してください。')+'</small>'
    const pages=Object.entries(window.crossPages||{}).filter(([,row])=>row.group===i)
    const refs=root.querySelector('.btSource')
    const tag=(a,k)=>{a.dataset.guardKey=k;a.dataset.site='bridge'}
    for(const a of refs.querySelectorAll('a')){
      const match=pages.find(([,row])=>row.url===a.href)
      if(match)tag(a,match[0])
    }
    if(pages.length>2){
      const menu=document.createElement('details'),title=document.createElement('summary')
      title.textContent='項目を選んで原文を見る'
      menu.className='btRead';menu.append(title)
      for(const [k,r] of pages.slice(1)){
       if(k.endsWith('Ref'))continue
       const a=document.createElement('a')
       a.href=r.url;a.textContent=r.short+'　'+r.clause;a.title=r.label
       tag(a,k);menu.append(a)
      }
      refs.append(menu)
    }
    if(inspection)root.querySelector('.btText').insertAdjacentHTML('beforeend','<div class="line"><a data-periodic href="道路橋の定期点検.html#bearing">3Dで場所を探し、要領の写真を開く →</a></div>')
    root.querySelector('.btControls b').textContent=t.focus
    zoom.hidden=i===0
    try{
      init()
      model=window.bridgeTaskModel=build(i);scene.add(model)
      renderer.domElement.setAttribute('aria-label','橋の3D模式図。オレンジ色は'+t.focus+'。ドラッグまたは矢印キーで回転')
      orientation();magnify(i===1||i===2||i===3||i===4)
    }catch(error){
      stage.textContent='この環境では3D模型を表示できません。解説と原本を確認できます。'
      console.warn('橋の模型',error)
    }
  }
  zoom.onclick=()=>magnify(!close)
  reset.onclick=orientation
  buttons.forEach((button,i)=>button.onclick=()=>choose(i===selected?-1:i))
  function route(){choose(-1);root.hidden=!/^#field\/(bridge|inspect)(?:\/(?:part[0-5]|stage[0-7]|work[1-5]|type[0-3]|book[0-5]|all))?$/.test(location.hash)}
  window.addEventListener('hashchange',route)
  route()
})()
