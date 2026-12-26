// 施設ページの目次。解説は既存の現場・図解・原本ビューアに任せる。
// 分野と関連教材の組合せは画面上の索引。仕様や材料の採用条件ではない。
;(()=>{
 'use strict'
 const q=s=>document.querySelector(s),field=q('#field'),place=q('#siteProof')
 if(!field||!place||q('#facilityMenu'))return
 const el=(tag,cls='',text='')=>{
  const node=document.createElement(tag)
  if(cls)node.className=cls
  if(text)node.textContent=text
  return node
 }
 const menu=el('nav')
 menu.id='facilityMenu';menu.hidden=true;place.before(menu)
 const types={
  mountain:'rock slope',forest:'forest',sabo:'sabo',river:'river rivercare',dam:'dam',coast:'sea',
  road:'road',newroad:'road slope',tunnel:'tunnel',inspect:'bridge',patrol:'road',
  land:'estate slope',pond:'estate',park:'park',city:'design park',water:'water',sewer:'sewer',
  disaster:'recovery',design:'design survey',documents:'common',machines:'common',drone:'survey',
  safety:'common',traffic:'common road'
 }
 // 同じ現場の上流・下流、点検、施工を行き来する。同一の教材は一箇所にだけ掲載。
 const neighbours={
  mountain:['cliff slide','forest sabo','patrol disaster'],
  forest:['slide cliff','sabo mountain','disaster'],
  sabo:['sabodam stream debris','forest mountain','disaster'],
  river:['bank levee bed sluice pipeGate pump weir fish','dam sabo','disaster'],
  coast:['bank levee','river','disaster'],
  dam:['weir fish','river','disaster'],
  pond:['pipeGate pump','land river','disaster'],
  road:['','newroad','patrol'],
  newroad:['','road tunnel','patrol'],
  land:['slide cliff','newroad','disaster'],
  inspect:['','bridge','patrol'],
  tunnel:['','mountain newroad','patrol'],
  patrol:['','road','inspect disaster'],
  park:['','city',''],
  city:['park water sewer','road land','patrol'],
  water:['','road','sewer'],
  sewer:['pump','road','water'],
  disaster:['slide cliff debris','river mountain','patrol'],
  design:['','drone newroad','documents'],
  documents:['','design','disaster'],
  traffic:['','road','safety patrol'],
  safety:['','traffic','documents'],
  machines:['','road newroad','traffic safety'],
  drone:['','design','safety disaster']
 }
 const materialKeys={
  mountain:'5-9 5-11',forest:'2-1',sabo:'2-1 3-2 6-2',river:'2-1 7-2',coast:'7-2 2-1',
  dam:'3-2 6-2 6-3',road:'7-2 3-3',newroad:'3-3 3-4',patrol:'12-1 12-2',
  inspect:'5-2 5-6',tunnel:'5-13 5-11',traffic:'12-1 12-2',water:'5-4',sewer:'7-2',
  park:'9-1',land:'2-7',pond:'2-1 5-4'
 }
 // ピンポイントの再生位置。リンク先のページ内で、その工程の解説と出典を表示。
 const deep={
  mountain:[['work','切土と盛土の断面','法面対策の手引き.html#select'],['work','法面保護工の選定','法面対策の手引き.html#flow'],['work','吹付工の施工手順','法面対策の手引き.html#construction'],['check','大雨後の道路巡回','道路巡回.html#rain']],
  forest:[['work','切土と盛土の断面','法面対策の手引き.html#select']],
  land:[['work','掘削の範囲','道路の掘削土量.html#cut'],['check','地盤と図面の照合','地盤の照査.html']],
  road:[['part','集水ます','側溝と集水ます.html#basin'],['part','ふた','側溝と集水ます.html#lid'],['work','側溝の勾配','側溝と集水ます.html#grade'],['work','電線共同溝の管路','管路の施工.html']],
  newroad:[['work','管路の施工','管路の施工.html'],['work','法面対策・勾配','法面対策の手引き.html']],
  patrol:[['part','集水ます','側溝と集水ます.html#basin'],['part','ふた','側溝と集水ます.html#lid']],
  dam:[['part','浦山ダムの天端','浦山ダム.html#arch'],['part','非常用洪水吐','浦山ダム.html#spill'],['part','浦山ダムの貯水池','浦山ダム.html#lake']],
  river:[['part','流域の地形と断面','流域を歩く.html'],['check','被災箇所の照合','被災箇所の照合.html']],
  inspect:[['part','橋の形式を比べる','#field/bridge/book1'],['work','支承の取替え','#field/bridge/work1'],['work','鋼桁の塗り替え','#field/bridge/work3'],['check','点検記録','道路橋の定期点検.html#record'],['tools','鋼材・高力ボルト','鋼橋の工程.html#splice'],['tools','クレーン架設','鋼橋の工程.html#step-3']],
  water:[['part','水道管と共同溝','ライフライン.html#water']],
  sewer:[['part','下水道管と共同溝','ライフライン.html#sewer']],
  city:[['part','電気','ライフライン.html#power'],['part','ガス','ライフライン.html#gas']],
  documents:[['tools','材料の証明','工事書類と現場.html#proof'],['work','施工計画書の変更','工事書類と現場.html#change'],['check','完成検査','完成検査と引継ぎ.html#inspection']],
  design:[['part','地形と標高','流域を歩く.html'],['work','測点間距離','道路の掘削土量.html#distance']],
  drone:[['part','地形と標高','流域を歩く.html'],['work','地盤の立会調査','地盤の照査.html#survey']],
  traffic:[['work','安全施設の費目','請負工事費の構成.html#facility']],
  disaster:[['check','被災箇所の照合','被災箇所の照合.html'],['check','災害報告','災害報告と査定準備.html#report'],['work','原形復旧','災害報告と査定準備.html#restore']],
  safety:[['work','安全訓練の費目','請負工事費の構成.html#training']],
  machines:[['work','舗装範囲と数量','舗装の数量.html']]
 }
 const captions={
  '工事の流れ.html':'工事全体の流れ',
  '浦山ダム.html':'浦山ダムの全景','浦山ダム.html#regular':'常用洪水吐',
  '道路巡回.html':'通常巡回','道路橋の定期点検.html':'道路橋の定期点検',
  '側溝と集水ます.html':'側溝と集水ますの施工','請負工事費の構成.html':'請負工事費の構成',
  '護岸の応急復旧.html':'護岸の応急復旧','工事書類と現場.html':'施工計画書と現場',
  '地盤の照査.html':'地盤と設計図の照合','完成検査と引継ぎ.html':'完成検査と引継ぎ',
  '舗装の数量.html':'舗装範囲と数量','段階確認と工事写真.html':'段階確認と工事写真'
 }
 const icons={
  part:'M3 7l9-5 9 5-9 5zM3 7v10l9 5 9-5V7m-9 5v10',
  work:'M3 6h12v5H3zM9 14h12v5H9zM5 11v5h4m10-7V4m-2 2h4',
  check:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zM16 16l6 6M7 10l2.6 2.5 4.5-5',
  tools:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5'
 }
 function icon(k){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  const path=document.createElementNS(svg.namespaceURI,'path')
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
  path.setAttribute('d',icons[k]);svg.append(path)
  return svg
 }
 function show(target){
  if(!target)return
  const fold=target.closest('details')
  if(fold)fold.open=true
  if(!target.matches('button,a,summary,[tabindex]'))target.tabIndex=-1
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'center',behavior:'instant'})
 }
 const stage=q('#siteScene'),mark=el('button','fmMark')
 mark.type='button';mark.hidden=true;stage.append(mark)
 mark.onclick=()=>{window.projectField?.focus();stage.scrollIntoView({block:'center',behavior:'instant'})}
 // 図解と3Dの選択状態をそろえる。技術解説と引用先は図解のものをそのまま使う。
 // 坑口のみ現場の位置に追従。断面の二つの入口は施工中の別場面。
 let entranceTag
 const yardTabs=el('nav','coastTabs')
 yardTabs.hidden=true;yardTabs.setAttribute('aria-label','建設機械の展示を選択')
 for(const [key,href,label] of [['sizeDemo','#field/machines','バックホウの比較'],['paveDemo','#field/machines/pave','舗装の機械']]){
  const a=el('a','',label);a.id=key;a.href=href;yardTabs.append(a)
 }

 const shores=el('nav','coastTabs')
 shores.hidden=true;shores.setAttribute('aria-label','海辺の現場を切り替える')
 for(const [href,name] of [['#field/coast','海岸保全施設'],['#field/coast/port','港湾施設']]){
  const a=el('a','',name);a.href=href;shores.append(a)
 }
 const safetyTabs=el('nav','coastTabs')
 safetyTabs.hidden=true;safetyTabs.id='safetyTabs';safetyTabs.setAttribute('aria-label','安全管理の場所を選択')
 for(const [href,title] of [['#field/safety','安全講習'],['#field/safety/entry','現場の出入口']]){
  const a=el('a','',title);a.href=href;safetyTabs.append(a)
 }
 stage.before(shores,yardTabs,safetyTabs)
 const stations={
  inspect:[[.677,.19],[.213,.792],[.551,.822],[.794,.782],[.113,.232],[.483,.211]],
  design:[[.211,.291],[.172,.684],[.783,.254],[.823,.675]],
  documents:[[.211,.259],[.172,.683],[.783,.257],[.823,.674]],
  drone:[[.235,.213],[.195,.694],[.752,.207],[.823,.648]],
  traffic:[[.293,.246],[.219,.708],[.616,.278],[.814,.502]],
  safety:[[.161,.534],[.503,.148],[.819,.524],[.617,.198],[.53,.729],[.803,.584]],
  machines:[[.311,.262],[.746,.19],[.164,.246],[.501,.254],[.831,.263]],
  coast:[[.64,.673],[.392,.469],[.664,.291],[.553,.298],[.56,.579],[.729,.686]],
  land:[[.654,.304],[.739,.703],[.323,.428]],
  city:[[.527,.684],[.213,.392],[.795,.362]],
  park:[[.625,.806],[.838,.476],[.399,.322]],
  tunnel:[[.577,.843],[.708,.843]],
  road:[[.699,.684],[.415,.339]],newroad:[[.354,.442],[.692,.712]],patrol:[[.414,.278],[.746,.454],[.712,.835]],
  pond:[[.68,.39],[.672,.758],[.319,.287]],dam:[[.65,.87],[.8,.87],[.209,.251],[.698,.214],[.614,.655],[.836,.527]],
  water:[[.423,.34],[.663,.764],[.797,.235]],
  sewer:[[.667,.733],[.432,.362],[.73,.206]],
  river:[[.467,.693],[.687,.735],[.196,.33],[.802,.315],[.71,.9],[.88,.9]],
  disaster:[[.737,.56],[.712,.217],[.238,.588],[.211,.321],[.74,.9],[.87,.9]],
  mountain:[[.167,.796],[.395,.348],[.625,.147],[.86,.537],[.154,.311],[.663,.811]],
  sabo:[[.79,.90],[.90,.90],[.23,.32],[.788,.375],[.343,.607],[.74,.708]],
  forest:[[.769,.266],[.192,.488],[.725,.724],[.17,.262],[.74,.9],[.87,.9]]
 }
 const labels=el('div','hillPins'),brief=el('div','hillBrief')
 stage.append(labels);stage.after(brief)
 brief.hidden=labels.hidden=true
 const targets=()=>[...field.querySelectorAll('#fieldDiagram .fdBtns button')]
 let hillId='',pins=[],pending=-1
 function hillSetup(id){
  entranceTag=null;labels.replaceChildren();brief.replaceChildren()
  hillId='';pins=[];pending=-1;labels.hidden=brief.hidden=true
  if(!stations[id]||targets().length!==stations[id].length)return
  hillId=id
  labels.classList.toggle('castChoices',id==='tunnel')
  labels.classList.toggle('drillChoices',id==='tunnel')
  const m=/^mark([1-6])$/.exec(location.hash.split('/')[2]||'')
  if(m&&Number(m[1])<=stations[id].length)pending=Number(m[1])-1
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('aria-hidden','true');labels.append(svg)
  for(const [i,control] of targets().entries()){
   const b=el('button','',control.textContent)
   b.type='button';b.setAttribute('aria-label',control.textContent+'を拡大')
   b.onclick=()=>{
    control.click()
    stage.scrollIntoView({block:innerWidth<660&&['dam','river','disaster','forest','sabo','mountain','inspect','newroad','road','patrol','tunnel','park','city','land','coast','machines','safety','traffic','drone','design','documents'].includes(id)?'start':'center',behavior:'instant'})
   }
   const l=document.createElementNS(svg.namespaceURI,'line'),c=document.createElementNS(svg.namespaceURI,'circle')
   c.setAttribute('r','4.3');svg.append(l,c);labels.append(b)
   pins.push({b,l,c})
  }
 }
 function locate(d){
  if(!hillId||hillId!==d.id)return false
  if(hillId==='safety'){
   Array.from(safetyTabs.children).forEach((a,i)=>a.setAttribute('aria-current',i===Number(d.entry)?'page':'false'))
   field.classList.toggle('atEntry',!!d.entry)
  }
  if(hillId==='machines'){
   field.classList.toggle('atPave',!!d.pave)
   Array.from(yardTabs.children).forEach((a,i)=>a.setAttribute('aria-current',i===Number(d.pave)?'page':'false'))
  }
  labels.hidden=(d.mode!=='wide'&&!d.aerial)||!d.picks?.length
  if(labels.hidden)return true
  const w=stage.clientWidth,h=stage.clientHeight,phone=w<630
  if(hillId==='coast')field.classList.toggle('atPort',!!d.port)
  if(hillId==='coast')Array.from(shores.children).forEach((a,i)=>a.setAttribute('aria-current',i===Number(d.port)?'page':'false'))
  pins.forEach(({b,l,c},i)=>{
   if(hillId==='safety'&&(i>=3)!==d.entry){b.hidden=true;l.style.display=c.style.display='none';return}
   if(hillId==='machines'&&(i>=2)!==d.pave){b.hidden=true;l.style.display=c.style.display='none';return}
   if(hillId==='coast'&&(i>=3)!==d.port){b.hidden=true;l.style.display=c.style.display='none';return}
   const pos=d.picks[i],layout=stations[hillId][i]
   const px=pos.x*w,py=pos.y*h
   if(hillId==='dam'&&i<2){
    b.hidden=false;l.style.display=c.style.display='none'
    b.classList.add('pourOption');b.setAttribute('aria-label','打込み前の'+b.textContent+'を見る')
    return
   }
   if((hillId==='river'||hillId==='forest'||hillId==='disaster')&&i>=4){
    b.hidden=false;l.style.display=c.style.display='none'
    b.classList.add(hillId==='river'?'revetOption':hillId==='disaster'?'floodOption':'frsOption')
    b.setAttribute('aria-label',b.textContent+'の模型に切り替える')
    return
   }
   if(hillId==='sabo'&&i<2){
    b.hidden=false;l.style.display=c.style.display='none'
    b.classList.add('preCast');b.textContent=i?'清掃前 ›':'掘削時 ›'
    b.setAttribute('aria-label',b.textContent.slice(0,-1)+'の'+targets()[i].textContent+'を拡大')
    return
   }
   const separate=hillId==='patrol'&&i===2
   if(separate){b.classList.add('otherScene');b.setAttribute('aria-label','異常時巡回の別場面を開く')}
   const valid=hillId==='tunnel'||separate||pos.front&&px>=0&&py>=0&&px<=w&&py<=h
   b.hidden=!valid;c.style.display=l.style.display=valid&&!separate?'':'none'
   if(!valid)return
   let u=layout[0],v=layout[1]
   if(phone){
    if(hillId==='inspect'){u=[.826,.166,.504,.83,.149,.486][i];v=[.27,.839,.849,.84,.27,.253][i]}
    if(hillId==='design'||hillId==='documents'){u=[.17,.182,.816,.825][i];v=[.254,.741,.248,.739][i]}
    if(hillId==='drone'){u=[.206,.179,.802,.807][i];v=[.27,.731,.273,.733][i]}
    if(hillId==='traffic'){u=[.191,.16,.707,.83][i];v=[.284,.773,.288,.725][i]}
    if(hillId==='safety'){u=[.16,.773,.84,.728,.179,.833][i];v=[.715,.286,.715,.279,.627,.676][i]}
    if(hillId==='machines'){u=[.228,.749,.19,.482,.817][i];v=[.328,.239,.291,.79,.288][i]}
    if(hillId==='coast'){u=[.799,.243,.793,.594,.718,.852][i];v=[.667,.41,.301,.313,.524,.769][i]}
    if(hillId==='land'){u=[.798,.805,.211][i];v=[.484,.771,.432][i]}
    if(hillId==='park'){u=[.728,.819,.253][i];v=[.827,.49,.382][i]}
    if(hillId==='city'){u=[.695,.183,.818][i];v=[.731,.409,.415][i]}
    if(hillId==='road'){u=i?.31:.823;v=i?.355:.716}
    if(hillId==='newroad'){u=i?.821:.277;v=i?.725:.41}
    if(hillId==='patrol'){u=[.244,.839,.789][i];v=[.346,.455,.851][i]}
    if(hillId==='pond'){u=[.836,.785,.225][i];v=[.415,.834,.373][i]}
    if(hillId==='tunnel'){u=i?.864:.62;v=.824}
    if(hillId==='dam'){u=[0,0,.139,.797,.602,.858][i];v=[0,0,.266,.263,.673,.572][i]}
    if(hillId==='disaster'){u=[.816,.822,.168,.165][i];v=[.51,.217,.604,.333][i]}
    if(hillId==='river'){u=[.14,.773,.169,.834][i];v=[.649,.693,.332,.333][i]}
    if(hillId==='water'){u=[.31,.751,.807][i];v=[.388,.751,.313][i]}
    if(hillId==='sewer'){u=[.826,.293,.765][i];v=[.754,.378,.306][i]}
    if(hillId==='mountain'){u=[.165,.454,.797,.871,.143,.715][i];v=[.81,.294,.226,.71,.25,.854][i]}
    if(hillId==='sabo'){u=[.585,.852,.159,.837,.15,.853][i];v=[.902,.902,.277,.323,.533,.619][i]}
    if(hillId==='forest'){u=[.827,.176,.834,.151,.71,.86][i];v=[.229,.481,.685,.222,.91,.91][i]}
   }
   if(d.aerial&&hillId==='dam'){
    u=[0,0,.153,.782,.57,.86][i];v=[0,0,.29,.29,.73,.601][i]
   }
   if(d.aerial&&hillId==='pond'){
    u=[.83,.784,.225][i];v=[.471,.83,.182][i]
   }
   const x=Math.min(w-b.offsetWidth/2-8,Math.max(8+b.offsetWidth/2,w*u)),y=v*h
   b.style.left=x+'px';b.style.top=y+'px'
   for(const [k,n] of Object.entries({x1:x,y1:y,x2:px,y2:py}))l.setAttribute(k,n)
   c.setAttribute('cx',px);c.setAttribute('cy',py)
  })
  if(entranceTag&&hillId==='tunnel'){
   const point=d.picks[2]
   entranceTag.hidden=!point?.front||point.x<.08||point.x>.93||point.y<.14||point.y>.64
   if(!entranceTag.hidden){
    const speech=q('#siteTalk')
    if(speech&&!speech.hidden&&point.y*h<speech.offsetTop+speech.offsetHeight+26&&point.x*w<speech.offsetLeft+speech.offsetWidth+36){entranceTag.hidden=true;return true}
    entranceTag.style.left=point.x*w+'px';entranceTag.style.top=point.y*h+'px'
   }
  }
  return true
 }
 function hillText(i){
  const source=q('#fieldDiagram .fdSource'),text=q('#fieldDiagram .fdLine'),controls=targets()
  if(!hillId||!source||!text||!controls[i])return
  history.replaceState(null,'','#field/'+hillId+'/mark'+(i+1))
  brief.replaceChildren()
  const toolbar=el('div','hillSelect');toolbar.classList.toggle('trafficPick',['traffic','drone','design','documents'].includes(hillId))
  controls.forEach((control,j)=>{
   if(hillId==='safety'&&(i>=3)!==(j>=3))return
   if(hillId==='machines'&&(i>=2)!==(j>=2))return
   if(hillId==='coast'&&(i>=3)!==(j>=3))return
   const b=el('button','',control.textContent)
   b.type='button';b.setAttribute('aria-pressed',String(i===j))
   b.onclick=()=>control.click();toolbar.append(b)
  })
  const all=el('button','hillBack','全景へ');all.type='button'
  all.onclick=()=>{
   if(location.hash.includes('/mark'))history.replaceState(null,'','#field/'+hillId+(hillId==='safety'&&i>=3?'/entry':hillId==='machines'&&i>=2?'/pave':hillId==='coast'&&i>=3?'/port':''))
   window.projectField?.overview()
  };toolbar.append(all)
  const ref=source.cloneNode(true)
  ref.className='hillSource';ref.dataset.site=hillId;ref.removeAttribute('target')
  ref.textContent=ref.textContent.replace(/\s*↗$/,'')
  brief.append(toolbar,el('p','',text.textContent))
  if(hillId==='sewer'||hillId==='water')brief.append(el('small','cutawayNote',i===2?'施設を見分けるための架空の模型です。処理の順序や実際の配管経路は示していません。':'位置関係を示す模型です。点検の適用条件は法令の原文と所属自治体の規程で確認してください。'))
  if(['road','newroad','patrol'].includes(hillId)){
   const labels={
    road:'底が見えるように手前の壁を一部取り除いた模型です。実際の勾配や製品寸法は設計図書で確認してください。',
    newroad:'道路を横断する管の断面模型です。土の色分けや機械の配置は、施工手順や層の厚さを指定するものではありません。',
    patrol:'国が管理する直轄国道の例です。自治体の巡回方法や頻度は所属先の規程を確認してください。'
   }
   brief.append(ref,el('small','cutawayNote',labels[hillId]))
   const links={road:['側溝と集水ます.html',['grade','joint'],['据付けの方向','継目の詳細']],newroad:['道路の掘削土量.html',['cut','a'],['掘削の範囲','断面の読み方']],patrol:['道路巡回.html',['overview','types','rain'],['通常巡回の例','巡回の区分','落石の例']]}
   const [path,keys,titles]=links[hillId],a=el('a','roadSceneLink',titles[i]+'を動画で見る　›')
   a.href=path+'#'+keys[i];brief.append(a)
  }
  if(hillId==='drone'&&i===2){
   const toggle=el('button','landPeek','同じ地形を点群で見る')
   const scale=el('span','cloudScale')
   scale.append(el('span','','低い'),el('i'),el('span','','高い'))
   scale.hidden=true
   toggle.type='button'
   toggle.onclick=()=>{
    const open=window.projectField.compareSurvey()
    scale.hidden=!open;toggle.textContent=open?'地形の表示に戻る':'同じ地形を点群で見る'
   }
   toolbar.after(toggle,scale)
   brief.append(el('small','cutawayNote','青から橙へ、高い所ほど暖色で示した模式図です。実測データではありません。'))
  }
  if(hillId==='drone')brief.append(el('small','cutawayNote','機体は拡大模型です。標識の配置・飛行条件・測量精度は示していません。飛行の手続は航空局の原文を確認してください。'))
  if(hillId==='traffic'||hillId==='safety')brief.append(el('small','cutawayNote',hillId==='traffic'?'配置・間隔・誘導動作を指定する図ではありません。規制計画は関係機関との協議内容や適用基準を確認してください。':'関東地方整備局の共通仕様書の例です。会場・設備・書類は説明用で、実際の運用は契約図書と所属先の規程を確認してください。'))
  if(hillId==='machines')brief.append(el('small','cutawayNote',i<2?'架空の模型です。指定表にある実機の形状・縮尺とは異なります。':'転圧コンクリート舗装の例。模型の機械配置や動きは施工方法を指定するものではありません。'))
  if(hillId==='coast')brief.append(el('small','cutawayNote',i<3?'変状を示す架空の3D模型です。点検写真ではありません。損傷の程度や対策の要否は判断できません。':'この場面では港湾法の施設区分を確認します。海岸保全施設の点検表は港湾の点検手順を示すものではありません。'))
  if(hillId==='land')brief.append(el('small','cutawayNote','宅地造成の断面例です。縮尺・層数・勾配・透水層の配置を示す設計図ではありません。区域と対象工事、適用除外、自治体の規則を確認してください。'))
  if(hillId==='park')brief.append(el('small','cutawayNote',i===0?'点線は人が通る経路の一例です。遊具との距離や安全領域を示すものではありません。':'遊具と園路の位置を比べる架空の模型です。構造や遊具の使用可否を判断する図ではありません。'))
  if(hillId==='city'){
   brief.append(el('small','cutawayNote','この街区は架空の例です。法令の分類と実際の都市計画決定は分けて確認してください。'))
   const more=el('a','roadSceneLink',['道路工事','公園・遊具','上水施設'][i]+'の現場を見る　›')
   more.href='#field/'+['road','park','water'][i];brief.append(more)
  }
  if(hillId==='tunnel')brief.append(el('small','cutawayNote','掘削中の別の場面です。形と色は説明用です。余掘の許容値や処理方法を示すものではありません。'))
  if(hillId==='land'&&i===2){
   const button=el('button','landPeek','盛土を隠して段切りを見る')
   button.type='button'
   button.onclick=()=>{
    const hide=window.projectField.model().fill.visible
    window.projectField.compareBench(hide)
    button.textContent=hide?'盛土を重ねて断面に戻る':'盛土を隠して段切りを見る'
   }
   brief.insertBefore(button,brief.querySelector('p'))
  }
  if(hillId==='drone'&&window.uavPages){
   const key=['uavlens','uavplan','uavcalc','uavdata'][i],row=window.uavPages[key]
   const next=el('a','surveyNext',row.short+'　'+row.label.split(' ').pop()+' ›')
   next.dataset.guardKey=key;next.dataset.site=hillId;next.href=row.url
   brief.append(ref,next)
  }
  if(['design','documents'].includes(hillId)&&window.officePages){
   const design=hillId==='design',key='office'+(design?['contract','plan','scope','cad']:['submit','archive','deliver','meeting'])[i],r=window.officePages[key]
   const next=el('a','surveyNext',r.short+'　›')
   next.href=r.url;next.dataset.guardKey=key;next.dataset.site=hillId
   const main=window.officePages[ref.dataset.guardKey]
   ref.textContent=main.publisher+'　'+main.clause+' ・ PDF '+main.page+'頁'
   const [lesson,href]=(design?[
    ['橋梁の全景へ','#field/bridge'],['調査地と点群へ','#field/drone/mark3'],['工事費の構成を図解で見る','請負工事費の構成.html'],['舗装の数量を試す','舗装の数量.html']
   ]:[
    ['完成検査と引継ぎへ','完成検査と引継ぎ.html'],['施工の記録と書類へ','工事書類と現場.html'],['納品と引継ぎへ','完成検査と引継ぎ.html'],['施工計画書へ','工事書類と現場.html#method']
   ])[i]
   const go=el('a','surveyNext',lesson+'　›');go.href=href
   brief.append(el('small','cutawayNote',design?(i===2?'国土交通省直轄工事の積算要領です。自治体の適用基準は別途確認してください。':'関東地方整備局の共通仕様書の例です。図面・模型・表は説明用です。'):'関東地方整備局の共通仕様書の例です。書式・手続は契約図書と所属先の規程を確認してください。'),ref,next)
   brief.append(go)
  }
  if(hillId==='disaster'&&window.floodDesk)window.floodDesk.detail(brief,i,ref)
  if(hillId==='river'&&window.revetDesk)window.revetDesk.detail(brief,i,ref)
  if(hillId==='dam'&&window.pourDesk)window.pourDesk.detail(brief,i,ref)
  if(hillId==='forest'&&window.forestDesk)window.forestDesk.detail(brief,i,ref)
  if(hillId==='sabo'&&window.saboDesk)window.saboDesk.detail(brief,i,ref)
  if(hillId==='mountain'&&window.mountainDesk)window.mountainDesk.detail(brief,i,ref)
  if(hillId==='inspect')window.inspectionDesk.closeup(brief,i,ref)
  if(!ref.parentNode)brief.append(ref)
  brief.hidden=false
 }
 field.addEventListener('click',e=>{
  const t=e.target.closest('#fieldDiagram .fdBtns button')
  if(t&&hillId)hillText(targets().indexOf(t))
 })

 let lastView
 // 引出線の先端もタップできる。回転ドラッグ、こびとの会話、別場面の非表示点は拾わない。
 stage.addEventListener('sitepick',eventPick=>{
  const d=eventPick.detail
  if(!hillId||d.id!==hillId||labels.hidden||labels.classList.contains('castChoices')||!lastView||lastView.id!==hillId)return
  const w=stage.clientWidth,h=stage.clientHeight
  const choices=pins.map(({b,c})=>({b,c,d:Math.hypot(Number(c.getAttribute('cx'))-d.x*w,Number(c.getAttribute('cy'))-d.y*h)}))
   .filter(o=>!o.b.hidden&&o.c.getClientRects().length&&o.d<=(d.precise?12:Math.min(35,Math.max(22,w*.053)))).sort((a,b)=>a.d-b.d)
  if(d.precise&&choices.length)eventPick.preventDefault()
  choices[0]?.b.click()
 })
 stage.addEventListener('siteview',({detail:d})=>{lastView=d;placeMark(d)})
 function placeMark(d){
  if(locate(d)){
   mark.hidden=true
   if(d.mode==='wide'||d.aerial){
    brief.hidden=true
    if(pending>=0){
     const i=pending;pending=-1
     requestAnimationFrame(()=>{if(hillId===d.id)pins[i]?.b.click()})
    }
   }
   return
  }
  const a=d.anchor
  mark.hidden=d.mode!=='wide'||!a?.front||a.x<.04||a.x>.96||a.y<.14||a.y>.87||!field.classList.contains('fmActive')||!window.copies?.[window.sites.find(s=>s.id===d.id)?.url]
  if(mark.hidden)return
  mark.textContent=window.projectField?.label||'拡大'
  mark.setAttribute('aria-label',mark.textContent+'に寄る')
  mark.style.setProperty('--posX',(a.x*100)+'%')
  mark.style.setProperty('--posY',(a.y*100)+'%')
 }
 function rebuild(){
  q('#siteButtons .saboStart')?.remove()
  q('#siteButtons .frsStart')?.remove()
  q('#siteButtons .floodStart')?.remove()
  q('#siteButtons .revetStart')?.remove()
  q('#siteButtons .pourStart')?.remove()
  mark.hidden=true
  const id=location.hash.match(/^#field\/([^/?]+)/)?.[1]
  const site=window.sites?.find(s=>s.id===id)
  field.classList.toggle('mountainVisit',['mountain','sabo','forest','disaster','river','dam'].includes(id))
  field.classList.toggle('floodVisit',id==='disaster')
  field.classList.toggle('revetVisit',id==='river')
  field.classList.toggle('pourVisit',id==='dam')
  field.classList.toggle('forestVisit',id==='forest')
  if(id==='disaster')q('#title').textContent='災害復旧・護岸の欠損'
  if(id==='river')q('#title').textContent='河川・護岸'
  if(id==='dam')q('#title').textContent='ダム・コンクリート堤体'
  if(id==='forest')q('#title').textContent='治山・山腹の緑化'
  field.classList.toggle('saboVisit',id==='sabo')
  if(id==='sabo')q('#title').textContent='砂防・コンクリート堰堤'
  if(id==='mountain')q('#title').textContent='山道の落石・法面対策'
  field.classList.toggle('inspectionVisit',id==='inspect')
  if(id==='coast')q('#title').textContent='海岸・港湾'
  if(id==='safety')q('#title').textContent='安全管理'
  safetyTabs.hidden=id!=='safety'
  field.classList.toggle('atEntry',id==='safety'&&/\/(entry|mark[456])$/.test(location.hash))
  yardTabs.hidden=id!=='machines';field.classList.toggle('atPave',id==='machines'&&/\/(pave|mark[345])$/.test(location.hash))
    shores.hidden=id!=='coast';hillSetup(id);menu.hidden=true;menu.replaceChildren()
  stage.classList.toggle('roadScene',['dam','river','disaster','forest','sabo','mountain','inspect','design','documents','drone','traffic','safety','machines','coast','land','park','city','tunnel','road','newroad','patrol'].includes(id))
  field.classList.remove('fmActive','fmListed','fmExternal')
  if(!site||!Object.hasOwn(types,id))return
  const verified=!!window.copies?.[site.url]
  let materialCount=0
  const used=new Set(),groups={head:[],part:[],work:[],check:[],tools:[]}
  function add(kind,label,to,meta='',identity=to){
   if(!label||!to||used.has(identity))return
   used.add(identity)
   const link=typeof to==='string',item=el(link?'a':'button','fmLink')
   if(link)item.href=to
   else{item.type='button';item.onclick=to}
   item.append(el('span','',label))
   if(meta)item.append(el('small','',meta))
   groups[kind].push(item)
   return item
  }
  for(const key of types[id].split(' ')){
   const zone=window.zonePlan?.find(row=>row[1]===key)
   if(zone)add('head',zone[2],'工種とゾーン.html#'+key)
  }
  const office=id==='design'||id==='documents'
  if(office&&verified&&window.officePages)add('head',id==='design'?'設計・積算の流れ':'書類と検査の流れ',()=>show(q('.officeFlow')))
  if(id==='drone'&&verified&&window.uavPages)add('head','地形図と点群の工程',()=>show(q('.uavFlow')))
  if(id==='inspect'&&verified){
   add('head','橋の工種・部材','#field/bridge')

  }
  add('head','工事全体の流れ','工事の流れ.html')
  if(verified)add('head','この現場の解説',()=>show(q('#answer').closest('article')))
  else add('head','出典の確認状況',()=>{place.open=true;show(place)})
  const labels=new Set()
  // 既存のボタンを動かす。元の図解に紐づく原文・カメラの注目位置も同時に切り替わる。
  function controls(selector,kind,target,meta){
   for(const b of field.querySelectorAll(selector)){
    if(!verified||b.closest('[hidden]'))continue
    const label=b.textContent.trim()
    if(labels.has(kind+label))continue
    labels.add(kind+label)
    add(kind,label,()=>{
     const fold=b.closest('details')
     if(fold)fold.open=true
     b.click()
     const follows=target==='#fieldDiagram'&&(stations[id]||id==='inspect')&&window.projectField
     show(q(follows?'#siteScene':target))
    },meta)
   }
  }
  if(id==='park'&&verified&&window.parkChapters&&site.url.endsWith('/001751662.pdf#page=19')){
   for(const [kind,n,label] of [['part',28,'遊びの形態と遊具の種類'],['part',33,'遊具の構造'],['work',30,'配置と設置面'],['work',46,'据付けと引渡しまで'],['check',49,'安全点検の種類'],['tools',41,'遊具の材料・製造']]){
    const row=window.parkChapters[n]
    if(row)add(kind,label,site.url.split('#')[0]+'#page='+n,'遊具指針 ・ 冊子'+(n-6)+'頁（PDF '+n+'頁）')
   }
  }
  if(id==='coast'&&verified&&window.coastDocs){
   for(const [k,title] of [['scope','突堤・人工岬の工種'],['base','突堤基礎工'],['body','突堤本体工'],['material','突堤基礎工の材料'],['start','被覆ブロックの施工'],['carry','被覆ブロックの運搬'],['place','被覆ブロックの据付け']]){
    const row=window.groyneSheets?.[k]
    if(!row)continue
    const a=add(k==='material'?'tools':'work',title,'https://www.ktr.mlit.go.jp/ktr_content/content/000941512.pdf#page='+row.page,'河川海岸編 ・ PDF '+row.page+'頁','groyne-'+k)
    if(a)a.dataset.groyne=k
   }
   for(const [key,label] of [['shore','海岸保全施設の定義'],['outer','外郭施設 ・ 防波堤'],['moor','係留施設 ・ 桟橋と船揚場']]){
    const row=window.coastDocs.laws[key],a=add('part',label,row.url,row.label,'marine-'+key)
    if(a)a.dataset.marineLaw=key
   }
   for(const [n,label] of [[13,'マニュアルの適用範囲'],[21,'点検の種類'],[49,'離岸堤の一次点検'],[50,'突堤の一次点検'],[56,'離岸堤の二次点検'],[57,'突堤の二次点検'],[34,'点検結果の記録']]){
    add('check',label,site.url.split('#')[0]+'#page='+n,'冊子'+(n-9)+'頁 ・ PDF '+n+'頁','coast-page-'+n)
   }
  }
  if(id==='land'&&verified&&window.landDocs){
   for(const [kind,key,name,tag] of [
    ['work','law12','宅地造成等の許可','法 第12条'],['work','law13','技術的基準の適用','法 第13条'],
    ['work','order18','特定盛土等への準用','施行令 第18条'],['work','order7','地盤について講ずる措置','施行令 第7条'],
    ['part','order15','崖面・地表面の措置','施行令 第15条'],['part','order16','排水施設','施行令 第16条'],
    ['check','law18','中間検査','法 第18条'],['check','order23','中間検査の対象規模','施行令 第23条'],['check','order24','特定工程とその後の工程','施行令 第24条']
   ]){
    const row=window.landDocs[key]
    if(!row)continue
    const link=add(kind,name,row.url,tag+' ・ e-Gov','land-'+key)
    if(link)link.dataset.landKey=key
   }
  }
  if(id==='tunnel'&&verified&&window.tunnelSheets&&site.url.endsWith('/000941515.pdf#page=61')){
   for(const [kind,tag,label] of [
    ['work','works','適用工種の全体像（NATM）'],
    ['part','entrance','坑門工'],['part','support','支保工'],['part','lining','覆工'],['part','invert','インバート工'],
    ['work','aux','坑内付帯工・排水'],['work','assist','掘削補助工'],
    ['tools','supportMat','支保工の材料'],['tools','liningMat','覆工の材料'],['tools','carry','覆工コンクリートの運搬機械']
   ]){
    const row=window.tunnelSheets[tag]
    if(!row)continue
    const link=add(kind,label,site.url.split('#')[0]+'#page='+row.page,row.label+' ・ PDF '+row.page+'頁','tunnel-'+tag)
    if(!link)continue
    link.dataset.tunnelWork=tag
    if(tag==='entrance'&&hillId===id){
     entranceTag=el('a','entranceTag','坑門工')
     entranceTag.href=link.href;entranceTag.dataset.tunnelWork=tag
     entranceTag.setAttribute('aria-label','坑門工の工種区分を原本で開く')
     entranceTag.hidden=true
     stage.querySelector('.hillPins')?.append(entranceTag)
    }
   }
  }
  if(id==='dam'){
   const saved=Object.entries(window.copies||{}).find(([,doc])=>doc.file==='sekkei_all_2026.pdf')
   if(saved){
    const route=add('part','ダムの型式と選定',saved[0].split('#')[0]+'#page=358','設計編 第2章 2.3 ・ PDF 358頁')
    if(route)route.dataset.damBook='design'
   }
   const edition=window.bookList?.find(b=>b.title==='河川砂防技術基準　維持管理編（ダム編）')?.versions.find(v=>v.current)
   if(edition?.url?.endsWith('/ijikanri_dam_all_2025.pdf#page=2')&&window.editionFiles?.[edition.url.split('#')[0]]){
    const route=add('check','巡視・日常点検、臨時点検、ダム総合点検',edition.url,'維持管理編の目次 ・ PDF 2頁')
    if(route)route.dataset.damBook='index'
   }
  }
  controls('#fieldDiagram .fdBtns button',['patrol','park'].includes(id)?'check':'part','#fieldDiagram',office||id==='drone'?'立体模型':'図解')
  controls('#parts .switches button','part','#parts','立体図')
  const tunnelRead=el('div','tunnelRead')
  for(const b of field.querySelectorAll('#workbook .lessonNav button')){
   if(!verified||b.closest('[hidden]'))continue
   const label=b.textContent.trim()
   const kind=label.startsWith('点検')?'check':['施工','設計'].includes(label)?'work':'part'
   const open=()=>{q('#siteBook').open=true;b.click();show(q('#workbook'))}
   add(kind,label,open)
   if(id==='tunnel'&&kind==='check'){
    const go=el('button','',label==='点検写真'?'直轄の点検写真':'定期点検の方法')
    go.type='button';go.onclick=open;tunnelRead.append(go)
   }
  }
  if(verified&&(id==='pond'||id==='dam')){
   if(id==='dam'){
    const step=add('work','打込みブロックの工程計画',site.url,'施工計画書 ・ 9-1-4-8 第1項')
    if(step)step.dataset.site=id
   }
   const links=id==='pond'?['堤体の沈下・せり出し','樋管周りの漏水','流入口付近の流木など']:['打継目の処理と清掃','型枠・鉄筋・埋設物の設置']
   const target=targets()
   for(const [i,title] of links.entries())if(target[i])add(id==='pond'?'check':'work',title,()=>{target[i].click();show(stage)},id==='pond'?'状態チェック '+['⑥','⑦','③'][i]:'打込み前の確認')
  }
  if(id==='water'||id==='sewer'){
   const potable=id==='water'
   // 同じ画面で対象施設の定義、維持管理の根拠、工事時の留意点を混同しない。
   if(verified){
    const target=targets()
    for(const [i,title] of ['点検の時期と方法','頻度を定める対象'].entries()){
     if(target[i])add('check',title,()=>{target[i].click();show(stage)},(potable?'水道法施行規則 第17条の2':'下水道法施行令 第5条の12')+' 第'+(i+2)+'号')
    }
   }
   const extra=site.extra?.[potable?0:1]
   if(extra&&window.sourceNotes?.[extra.url]){
    const note=add('check',potable?'水道事業者の維持・修繕':'改正法の施行期日と例外',extra.url,potable?'水道法 第22条の2':'国土交通省の発表')
    if(note)note.dataset.site=id
   }
   add('work','埋設物の事前調査','ライフライン.html#survey','設計図書への明示')
   add('work','台帳・図面と現場の照合','ライフライン.html#compare','施工前の確認')
  }
  for(const args of deep[id]||[])add(...args)
  for(const a of field.querySelectorAll('#lens > .mini a[href]')){
   if(a.parentElement.querySelector('button'))continue
   const path=a.getAttribute('href')
   const kind=path.startsWith('浦山ダム')?'part':/巡回|土砂|点検|引継ぎ|報告|被災|査定|#disaster|#record|写真/.test(path)?'check':path.endsWith('#material')?'tools':'work'
   add(kind,captions[path]||a.textContent.trim(),path)
  }
  const facilityShelf=el('div','waterwayShelf')
  facilityShelf.setAttribute('role','group');facilityShelf.setAttribute('aria-label','川の施設を模型から選ぶ')
  const extra=neighbours[id]
  for(const [i,keys] of extra.entries()){
   for(const key of keys.split(' ').filter(Boolean)){
    const dest=window.sites?.find(s=>s.id===key),river=window.riverGuideItems?.find(s=>s.id===key)
    if(dest)add(['part','work','check'][i],dest.name,'#field/'+key)
    else if(river&&window.copies?.[river.url]){
     if(id==='river'&&i===0){
      const a=el('a',''),model=el('img','')
      model.alt='';model.src='素材/流域模型_'+key+'.webp'
      model.width=108;model.height=70;model.onerror=()=>{model.hidden=true}
      a.href='#works/'+key;a.append(model,el('span','',river.name));facilityShelf.append(a)
     }else add(['part','work','check'][i],river.name,'#works/'+key)
    }
   }
  }
  if(id!=='machines')add('tools','建設機械の比較','#field/machines')
  else add('tools','施工計画書の施工方法','工事書類と現場.html#method')
  if(!['machines','safety','traffic'].includes(id))add('tools','安全講習','#field/safety')
  if(typeof clauses!=='undefined'&&Array.isArray(clauses)){
   for(const key of (materialKeys[id]||'').split(' ').filter(Boolean)){
    const row=clauses.find(r=>r[0]==='2-2-'+key)
    if(!row)continue
    const [num,name,,page]=row
    const a=add('tools',name,'根拠資料/509.pdf#page='+page,num+' · PDF '+page+'頁',num)
    if(a){a.dataset.clause=num;materialCount++}
   }
  }
  const top=el('header','fmTop')
  top.append(el('h2','','工種区分'),...groups.head)
  if(tunnelRead.childElementCount)top.append(tunnelRead)
  menu.append(top)
  if(id==='disaster'&&verified&&window.floodDesk)window.floodDesk.entry(menu)
  if(id==='river'&&verified&&window.revetDesk)window.revetDesk.entry(menu)
  if(id==='dam'&&verified&&window.pourDesk)window.pourDesk.entry(menu)
  if(id==='forest'&&verified&&window.forestDesk)window.forestDesk.entry(menu)
  if(id==='sabo'&&verified&&window.saboDesk)window.saboDesk.entry(menu)
  if(id==='mountain'&&verified&&window.mountainDesk)window.mountainDesk.entry(menu)
  if(id==='inspect'&&verified&&window.inspectionDesk)window.inspectionDesk.entry(menu)
  if(office&&verified&&window.officePages){
   const design=id==='design',panel=el('section','guardFlow officeFlow')
   const pages=window.officePages
   const path=design?[
    ['調査から設計・積算へ',[['#field/drone','現地を調べる','写真測量'],['plan','図面を見る','契約時と変更時'],['cad','数量を出す','計算結果の確認'],['cost','費用を分ける','直接工事費']]],
    ['原文を開く・図解で試す',[['contract','設計図書','構成と仕様書'],['道路の掘削土量.html','土量の計算','断面と距離'],['舗装の数量.html','舗装の数量','面積と単位'],['請負工事費の構成.html','請負工事費','費目の内訳']]]
   ]:[
    ['施工前から完成まで',[['工事書類と現場.html','施工計画書','現場と書類'],['meeting','打合せ','指示・承諾・協議'],['attend','現場の確認','立会・段階確認'],['完成検査と引継ぎ.html','工事の完成','検査と引継ぎ']]],
    ['迷いやすい用語を比べる',[['submit','提出と提示','相手と動作'],['notice','報告と通知','連絡との違い'],['archive','書類の区分','含まれる資料'],['deliver','納品','電子納品']]]
   ]
   for(const [heading,links] of path){
    panel.append(el('h3','',heading))
    const sequence=el('div','guardSteps')
    for(const [key,title,hint] of links){
     const k='office'+key,r=pages[k],a=el('a','')
     if(r){a.href=r.url;a.dataset.guardKey=k;a.dataset.site=id}
     else a.href=key
     a.append(el('b','',title),el('span','',hint),el('small','',r?'原文 '+r.page+'頁 ›':'3D図解 ›'))
     sequence.append(a)
    }
    panel.append(sequence)
   }
   panel.append(el('p','',design?'資料を探す順番の例です。予定価格は全景下の品確法第7条から確認できます。積算要領は国土交通省直轄工事の例です。':'関東地方整備局の共通仕様書を使った学習例です。実際の提出先、書式、時期は契約図書と自治体の規程で確認してください。'))
   menu.append(panel)
   for(const [k,r] of Object.entries(pages)){
    if(r.id!==id)continue
    const a=add(r.group,r.short,r.url,r.clause+' ・ PDF '+r.page+'頁',k)
    a.dataset.guardKey=k;a.dataset.site=id
   }
   if(design)add('check','提出書類と立会','#field/documents','監督と検査')
  }
  if(id==='drone'&&verified&&window.uavPages){
   const panel=el('section','guardFlow uavFlow'),pages=window.uavPages
   panel.append(el('h3','','写真から何を作る？'))
   for(const links of [
    [['map','数値地形図','写真測量'],['flow','全11工程','作業計画'],['check','撮影の点検','再撮影'],['finish','成果の整理','品質評価']],
    [['cloud','三次元点群','写真点群測量'],['plan','全8工程','作業計画'],['calc','形状の復元','計算と点検'],['data','成果の整理','要求仕様']]
   ]){
    const sequence=el('div','guardSteps')
    for(const [key,title,hint] of links){
     const k='uav'+key,r=pages[k],a=el('a','')
     a.href=r.url;a.dataset.guardKey=k;a.dataset.site=id
     a.append(el('b','',title),el('span','',hint),el('small','',r.label.split(' ').pop()+' ›'))
     sequence.append(a)
    }
    panel.append(sequence)
   }
   panel.append(el('p','','国土地理院「作業規程の準則」第3編・第4編から抜粋。令和8年12月3日改正。機体と標識の縮尺・配置は模式的です。飛行の許可・承認は航空局の資料で別に確認してください。'))
   menu.append(panel)
   for(const [k,r] of Object.entries(pages)){
    const kind=['uavbody','uavlens','uavphoto','uavtarget'].includes(k)?'part':['uavcalc','uavdata','uavfinish','uavcheck'].includes(k)?'check':'work'
    const a=add(kind,r.short,r.url,r.label+' ・ PDF '+r.page+'頁',k)
    a.dataset.guardKey=k;a.dataset.site=id
   }
  }
  if((id==='safety'||id==='traffic')&&verified&&window.protectionPages){
   const road=id==='traffic',panel=el('section','guardFlow'),sequence=el('div','guardSteps')
   const pages=window.protectionPages
   panel.append(el('h3','',road?'工事の場面から、確認する原文へ':'講習の計画から実施記録まで'))
   const links=road?[
    ['consult','供用中の道路','打合せ先'],['use','工事用道路','使用前の計画'],['guide','輸送するとき','誘導と標識'],['clear','終了・中断時','通行の確保']
   ]:[['plan','計画する','施工計画書'],['training','研修を行う','参加者と内容'],['record','記録を残す','保管と提示']]
   const atGate=el('div','guardSteps gateOnly')
   function steps(section,links){
    for(const [k,label,hint] of links){
     const a=el('a',''),r=pages[k];a.href=r.url;a.dataset.guardKey=k
     a.append(el('b','',label),el('span','',hint),el('small','','第'+r.label.split('第')[1].split('　')[0]+'　›'));section.append(a)
    }
   }
   steps(sequence,links)
   if(!road){
    sequence.classList.add('meetingOnly')
    steps(atGate,[['wire','上空を調査','支障の有無'],['gate','区域の境界','柵と標示'],['patrol','安全巡視','工事区域と周辺']])
    panel.append(el('h3','gateOnly','出入口で見上げる・見渡す'))
    panel.firstChild.classList.add('meetingOnly')
   }
   panel.append(sequence)
   if(!road)panel.append(atGate)
   panel.append(el('p','','関東地方整備局の共通仕様書（令和8年3月改定）を抜粋。受注者の役割と対象になる条件を原文で確認してください。'))
   menu.append(panel)
   for(const [k,r] of Object.entries(pages)){
    if(r.id!==id)continue
    const kind=['clear','record','patrol','contact','repair','meeting','committee'].includes(k)?'check':'work'
    const link=add(kind,r.short,r.url,r.label.split('　')[0]+' ・ PDF '+r.page+'頁','guard-'+k)
    if(link)link.dataset.guardKey=k
   }
  }
  if(id==='machines'&&verified&&window.machineDocs)window.installMachineGuide(menu,el,add)
  if(facilityShelf.childElementCount)menu.append(facilityShelf)
  const grid=el('div','fmGrid'),titles={
   part:id==='design'?'図面・仕様書':id==='documents'?'書類の区分':id==='drone'?'機体・機器と標識':['traffic','safety'].includes(id)?'現場の見方':id==='machines'?'機種と容量':['design','drone'].includes(id)?'調査・地形':id==='disaster'?'現場と災害の種類':'部位・施設の形式',
   work:id==='design'?'数量・積算':id==='documents'?'提出・協議':id==='drone'?'測量の種類・工程':id==='traffic'?'交通の計画':id==='safety'?'安全の計画':'設計・施工',check:id==='design'?'照査・監督':id==='documents'?'検査・納品':id==='drone'?'点検と成果':['traffic','safety'].includes(id)?'確認と記録':'点検・記録',tools:id==='machines'?'計画・安全':materialKeys[id]?'材料・建設機械':'関連する業務'
  }
  for(const key of Object.keys(titles)){
   const entries=groups[key]
   if(!entries.length)continue
   const block=el('section','fmGroup'),label=el('h3','',titles[key])
   block.dataset.topic=key;label.prepend(icon(key));block.append(label)
   if(['traffic','safety'].includes(id)&&key==='check'){
    const order=['record','clear','patrol','repair','contact','meeting','committee']
    const priority=a=>order.indexOf(a.dataset.guardKey)<0?9:order.indexOf(a.dataset.guardKey)
    entries.sort((a,b)=>priority(a)-priority(b))
   }
   if(id==='machines'&&key==='check'){
    const order=['170','171','167','168','169']
    const priority=a=>order.indexOf(a.dataset.machineKey)<0?6:order.indexOf(a.dataset.machineKey)
    entries.sort((a,b)=>priority(a)-priority(b))
   }
   const limit=office?9:id==='drone'?8:id==='safety'?6:id==='machines'?5:4
   block.append(...entries.slice(0,limit))
   if(entries.length>limit){
    const more=el('details','fmMore')
    more.append(el('summary','','ほか'+(entries.length-limit)+'件'),...entries.slice(limit));block.append(more)
   }
   grid.append(block)
  }
  // 全景の直下で、ひとつの目次だけを開く。出典ボタンは複製せず、元のイベントを保つ。
  const bar=el('div','fmBar'),home=el('button','fmHome','工種・流れ')
  const choices=el('div','fmChoices'),sections=[...grid.children]
  bar.setAttribute('role','group');bar.setAttribute('aria-label',site.name+'で調べる項目')
  home.type='button';home.setAttribute('aria-pressed','true')
  top.id='fmHead';home.setAttribute('aria-controls',top.id)
  bar.append(home,choices)
  function pick(panel){
   home.setAttribute('aria-pressed',String(!panel))
   grid.hidden=!panel
   sections.forEach((b,i)=>{
    b.classList.toggle('fmSelected',panel===b)
    b.hidden=panel!==b
    choices.children[i].setAttribute('aria-pressed',String(panel===b))
   })
   const rect=bar.getBoundingClientRect()
   if(rect.bottom>innerHeight*.60||rect.top<0){
    const y=scrollY+rect.top-Math.max(16,Math.min(220,innerHeight*.22))
    window.scrollTo({top:y,behavior:'instant'})
   }
  }
  home.onclick=()=>pick(null)
  grid.hidden=true
  for(const [i,b] of sections.entries()){
   const name=b.querySelector('h3').textContent
   const choice=el('button','',name.replace('部位・施設の形式','部位・形式').replace('材料・建設機械','材料・機械'))
   choice.type='button';choice.title=name
   choice.setAttribute('aria-label',name)
   b.id='fmSection'+i;b.hidden=true
   choice.setAttribute('aria-controls',b.id)
   choice.setAttribute('aria-pressed','false')
   choice.onclick=()=>pick(b)
   choices.append(choice)
  }
  const guide=({sabo:window.saboDesk,forest:window.forestDesk,disaster:window.floodDesk,river:window.revetDesk,dam:window.pourDesk})[id]
  const courseNames=guide?.sceneTitles
  if(verified&&courseNames){
   const timeline=el('div','fmTimeline')
   timeline.setAttribute('role','group');timeline.setAttribute('aria-label','この模型の場面を選ぶ')
   const entry=(label,i)=>{
    const a=el('a','')
    a.href='#field/'+id+'/step'+(i+1)
    a.append(el('small','',String(i+1).padStart(2,'0')),el('span','',label))
    return a
   }
   courseNames.forEach((title,i)=>timeline.append(entry(title,i)))
   const target=grid.querySelector('[data-topic=work] h3')
   if(target)target.after(timeline,el('small','fmCaution','模型の場面順です。実際の手順は設計図書と適用基準を確認してください。'))
   const end=courseNames.length-1
   if(/点検|保育/.test(courseNames[end])){
    const a=el('a','fmLink')
    a.href='#field/'+id+'/step'+(end+1)
    a.append(el('span','',courseNames[end]),el('small','','3Dの場面と原文'))
    grid.querySelector('[data-topic=check] h3')?.after(a)
   }
  }
  menu.prepend(bar,grid)

  if(id==='coast'&&verified&&window.coastDocs){
   const walk=el('section','coastBook'),grid=el('div','coastCards')
   const atPort=/\/(port|mark[456])$/.test(location.hash)
   field.classList.toggle('atPort',atPort)
   const choose=(n,label)=>{
    const source=el('a','seaPage')
    source.href=site.url.split('#')[0]+'#page='+n
    source.append(el('span','',label),el('small','','PDF '+n+'頁'))
    return source
   }
   const first=el('div','seaCheck')
   first.append(choose(13,'適用範囲'),choose(21,'点検の種類'),choose(34,'結果の記録'))
   walk.append(el('h3','onShore','海岸の点検表を選ぶ'),el('h3','onPort','港湾法で施設の区分を調べる'),first)
   for(const [i,name,a,b] of [[1,'突堤',50,57],[3,'離岸堤',49,56],[4,'防波堤','outer','外郭施設'],[5,'桟橋','moor','係留施設'],[6,'船揚場','moor','係留施設']]){
    const card=el('div',i<4?'onShore':'onPort')
    const shot=el('button',''),img=el('img','')
    shot.type='button';img.src='素材/海辺の施設_'+i+'.webp';img.alt='';img.width=420;img.height=249
    shot.setAttribute('aria-label',name+'の3Dを拡大')
    shot.append(img,el('b','',name+'　›'))
    shot.onclick=()=>pins[i-1]?.b.click()
    card.append(shot)
    if(i<4){
     card.append(choose(a,'一次点検'),choose(b,'二次点検'))
     card.append(el('small','',i===1?'被覆ブロック型の例':'新型離岸堤を除く'))
    }else{
     const row=window.coastDocs.laws[a]
     const link=el('a','seaPage')
     link.href=row.url;link.dataset.marineLaw=a
     link.append(el('span','',b),el('small','',row.label.replace('港湾法 ','')))
     card.append(link)
    }
    grid.append(card)
   }
   walk.append(grid,el('small','onShore','令和8年3月一部変更のマニュアルから抜粋。点検の種類や実施条件は原文を確認してください。'),el('small','onPort','港湾法第2条第5項の柱書から確認してください。下の海岸工事や点検の資料は、海岸保全施設が対象です。'))
   const work=el('div','onShore groyneWork')
   work.append(el('b','','突堤の被覆ブロック工　7-2-5-4'))
   const row=el('div','seaCheck')
   for(const [k,label] of [['start','施工上の注意'],['carry','運搬'],['place','据付け']]){
    const sheet=window.groyneSheets?.[k]
    if(!sheet)continue
    const a=el('a','seaPage')
    a.href='https://www.ktr.mlit.go.jp/ktr_content/content/000941512.pdf#page='+sheet.page
    a.dataset.groyne=k
    a.append(el('span','',label),el('small','','PDF '+sheet.page+'頁'))
    row.append(a)
   }
   work.append(row,el('small','','関東地方整備局の共通仕様書を契約で採用した場合の例です。'))
   walk.append(work)
   menu.append(walk)
  }else field.classList.remove('atPort')
  if(id==='land'){
   const section=el('section','sprayLinks roadSteps landSteps')
   const bar=el('div','')
   for(const [slug,title] of [['plan','当初図'],['difference','相違の発見'],['compare','対比図'],['survey','立会調査'],['scope','照査の範囲'],['change','設計変更']]){
    const link=el('a',''),mini=el('img','')
    mini.src='素材/地盤照査_'+slug+'.webp';mini.alt='';mini.width=420;mini.height=249
    mini.onerror=()=>{mini.hidden=true}
    link.href='地盤の照査.html#'+slug
    link.append(mini,el('span','',title));bar.append(link)
   }
   section.append(el('h3','','地盤が図面と違ったら？'),el('small','','関連演習　設計図と現地の岩盤線を比べる例です。盛土の施工手順や許可の手続とは別に扱います。'),bar)
   menu.append(section)
  }
  if(id==='park'&&verified&&window.parkChapters&&site.url.endsWith('/001751662.pdf#page=19')){
   const section=el('section','sprayLinks roadSteps parkSteps')
   const bar=el('div','')
   for(const [n,title] of [[30,'計画・設計'],[41,'製造'],[46,'施工'],[49,'維持管理']]){
    const link=el('a',''),mini=el('img','')
    mini.src='素材/遊具の段階_'+n+'.webp';mini.alt='';mini.width=420;mini.height=249
    mini.onerror=()=>{mini.hidden=true}
    link.href=site.url.split('#')[0]+'#page='+n
    link.setAttribute('aria-label',title+'　遊具指針 PDF '+n+'頁を開く')
    link.append(mini,el('span','',title));bar.append(link)
   }
   section.append(el('h3','','遊具の計画から点検まで'),el('small','','完成模型の各部から、段階ごとの指針を開きます。'),bar)
   menu.append(section)
  }
  if(['road','newroad','patrol'].includes(id)){
   const route=el('section','sprayLinks roadSteps')
   const [title,sub,path,items]={
    road:['側溝と集水ます','設置から維持管理まで、見たい場面を選択','側溝と集水ます.html',[['grade','水路勾配'],['joint','継目'],['basin','集水ます'],['lid','ふた'],['patrol','巡回'],['soil','堆積土砂'],['order','清掃前'],['report','復旧と報告']]],
    newroad:['道路の掘削土量','路床盛土とは別の、掘削の数量を扱う教材','道路の掘削土量.html',[['cut','掘削の範囲'],['soil','地山土量'],['a','断面Ａ'],['b','断面Ｂ'],['distance','測点間距離'],['average','平均断面法'],['round','計算と表示'],['design','設計表示']]],
    patrol:['山道の道路巡回','直轄国道の維持管理基準（案）に沿った例','道路巡回.html',[['overview','見渡す'],['hole','路面の穴'],['report','利用者の情報'],['rain','落石の例'],['water','水の濁り'],['types','巡回の区分']]]
   }[id]
   const bar=el('div','')
   for(const [key,name] of items){
    const a=el('a',''),mini=el('img','')
    mini.width=280;mini.height=166;mini.alt=''
    mini.src='素材/道路の場面_'+id+'_'+bar.childElementCount+'.webp'
    mini.onerror=()=>{mini.hidden=true}
    a.href=path+'#'+key;a.append(mini,el('span','',name));bar.append(a)
   }
   route.append(el('h3','',title),el('small','',sub),bar)
   menu.append(route)
  }
  let riverFlow
  if(id==='river'||id==='disaster'){
   const flow=el('section','sprayLinks bankSteps')
   flow.append(el('h3','','護岸の応急復旧'),el('small','',id==='disaster'?'別の模型で8場面を再生する':'中小河川の応急仮工事を8場面で見る'))
   const bar=el('div','')
   for(const [key,title] of [['before','被災前'],['loss','欠損の両端'],['land','背後地'],['record','被災記録'],['decision','実施の判断'],['method','工法の検討'],['treated','応急仮工事'],['monitor','点検・監視']]){
    const a=el('a','',title);a.href='護岸の応急復旧.html#'+key;bar.append(a)
   }
   flow.append(bar);if(id==='disaster')menu.append(flow);else riverFlow=flow
  }
  let utilityArea
  if(id==='water'||id==='sewer'){
   const sites=window.projectTown?.facilityDetails||[]
   const group=el('section','utilityLocator')
   const heading=el('div','')
   heading.append(el('h3','','町の中で見る'))
   const law=window.conduitSources?.laws?.[id]
   if(law){
    const cite=el('a','',id==='water'?'水道施設の定義　水道法 第3条':'下水道の定義　下水道法 第2条')
    cite.href=law.url;cite.dataset.definition=id;heading.append(cite)
   }
   const gallery=el('div','utilityCards')
   const names=id==='water'?['川の取水口','水管橋','浄水施設','配水池']:['下水道のマンホール','下水処理施設','汚泥脱水棟','下水処理施設の放流口']
   for(const [i,name] of names.entries()){
    const idx=sites.findIndex(p=>p.id===id&&p.name===name)
    if(idx<0)continue
    const title=name.replace('下水道のマンホール','マンホール').replace('下水処理施設の放流口','放流口').replace('下水処理施設','処理施設')
    const a=el('a',''),pic=el('img','')
    a.href='#map/f'+idx;a.setAttribute('aria-label',name+'を町の地図で見る')
    pic.alt='';pic.width=324;pic.height=210;pic.src='素材/水の施設_'+id+'_'+i+'.webp'
    pic.onerror=()=>{pic.hidden=true}
    a.append(pic,el('span','',title));gallery.append(a)
   }
   group.append(heading,gallery)
   if(gallery.childElementCount)menu.append(group)
   const utilities=el('section','sprayLinks utilitySteps')
   utilities.append(el('h3','','埋設物の調査と確認'),el('small','','道路の地下を4つの場面で見る'))
   const bar=el('div','')
   for(const [key,title] of [['survey','設計図書'],['compare','台帳と試掘'],['report','確認後の報告'],['unknown','管理者が不明']]){
    const a=el('a','',title);a.href='ライフライン.html#'+key;bar.append(a)
   }
   utilities.append(bar);utilityArea=utilities
  }
  if(id==='dam'){
   const example=el('section','utilityLocator damLocator')
   const heading=el('div','')
   const link=el('a','','浦山ダムの全景へ')
   link.href='浦山ダム.html#overview'
   heading.append(el('h3','','実例で見る　浦山ダム'),link)
   const bar=el('div','utilityCards')
   for(const [key,title] of [['arch','天端'],['spill','非常用洪水吐'],['lake','貯水池'],['regular','常用洪水吐']]){
    const a=el('a',''),pic=el('img','')
    pic.width=324;pic.height=210;pic.alt=''
    pic.src='素材/浦山の施設_'+key+'.webp';pic.onerror=()=>{pic.hidden=true}
    a.href='浦山ダム.html#'+key;a.append(pic,el('span','',title));bar.append(a)
   }
   example.append(heading,bar,el('small','cutawayNote','上の架空のダムから、浦山ダムの模型に切り替わります。'))
   menu.append(example)
  }
  if(riverFlow)menu.append(riverFlow)
  if(utilityArea)menu.append(utilityArea)
  if(id==='coast')menu.append(el('p','fmOrigin','点検の出典は農林水産省・水産庁・国土交通省「海岸保全施設維持管理マニュアル」令和8年3月一部変更。突堤は被覆ブロック型の例です。施設の区域・目的と適用基準を確認してください。'))
  if(id==='land')menu.append(el('p','fmOrigin','法は宅地造成及び特定盛土等規制法、施行令は同法施行令。道路の路床や土量の教材とは適用範囲が異なります。中間検査の要否はこの模型から判断できません。'))
  if(id==='park')menu.append(el('p','fmOrigin','国土交通省「都市公園における遊具の安全確保に関する指針」改訂第3版（令和6年6月）の該当箇所。模型の寸法や配置は設計・点検の基準を示していません。'))
  if(id==='tunnel')menu.append(el('p','fmOrigin','トンネル（NATM）の工種区分は関東地方整備局「土木工事共通仕様書」令和8年3月改定 第10編 第6章によります。掲載順は施工順序を表しません。契約で採用した仕様書を確認してください。'))
  if(materialCount)menu.append(el('p','fmOrigin','材料の出典　関東地方整備局「土木工事共通仕様書」令和8年3月改定　第2編 材料編。採用する材料は設計図書と適用基準で確認してください。'))
  menu.setAttribute('aria-label',site.name+'の工種と関連教材')
  field.classList.add('fmActive',q('#lens > details')?'fmExternal':'fmListed')
  menu.hidden=false
  const worksPage=/^#field\/coast\/work(scope|base|body|material|start|carry|place)$/.exec(location.hash)
  if(worksPage&&window.groyneSheets?.[worksPage[1]]){
   const trigger=menu.querySelector('.fmGrid a[data-groyne="'+worksPage[1]+'"]')
   if(trigger)requestAnimationFrame(()=>{
    if(location.hash!==worksPage[0]||!trigger.isConnected)return
    history.replaceState(null,'','#field/coast');trigger.click()
   })
  }
  const guardPage=/^#field\/(traffic|safety|drone|design|documents)\/spec([a-z]+)$/.exec(location.hash)
  if(guardPage&&(office?window.officePages:id==='drone'?window.uavPages:window.protectionPages)?.[guardPage[2]]?.id===id){
   const k=guardPage[2],target=menu.querySelector('.fmGrid [data-guard-key="'+k+'"]')
   if(target)requestAnimationFrame(()=>{
    if(!target.isConnected||location.hash!==guardPage[0])return
    history.replaceState(null,'','#field/'+id+(['wire','gate','patrol','weather'].includes(k)?'/entry':''))
    window.projectField?.overview();target.click()
   })
  }
  const plantPage=/^#field\/machines\/read(\d+|select|mix|haul|spread|roll|cure|small|large)$/.exec(location.hash)
  if(plantPage&&window.machineDocs){
   const k=plantPage[1],trigger=menu.querySelector('.fmGrid a[data-machine-key="'+k+'"]')
   if(trigger)requestAnimationFrame(()=>{
    if(location.hash!==plantPage[0]||!trigger.isConnected)return
    history.replaceState(null,'','#field/machines'+(/^(select|mix|haul|spread|roll|cure)$/.test(k)?'/pave':''))
    window.projectField?.overview();trigger.click()
   })
  }
  const beachPage=/^#field\/coast\/read(13|21|34|49|50|56|57|outer|moor|shore)$/.exec(location.hash)
  if(beachPage&&window.coastDocs){
   const k=beachPage[1],law=window.coastDocs.laws[k]
   const trigger=menu.querySelector(law?'.fmGrid a[data-marine-law="'+k+'"]':'.fmGrid a[href$="001991595.pdf#page='+k+'"]')
   if(trigger)requestAnimationFrame(()=>{
    if(location.hash!==beachPage[0]||!trigger.isConnected)return
    history.replaceState(null,'',k==='moor'||k==='outer'?'#field/coast/port':'#field/coast')
    window.projectField?.overview()
    trigger.click()
   })
  }
  const landPage=/^#field\/land\/((?:law|order)\d+)$/.exec(location.hash)
  if(landPage&&window.landDocs?.[landPage[1]]){
   const trigger=menu.querySelector('.fmGrid a[data-land-key="'+landPage[1]+'"]')
   if(trigger)requestAnimationFrame(()=>{
    if(location.hash!==landPage[0]||!trigger.isConnected)return
    history.replaceState(null,'','#field/land')
    trigger.click()
   })
  }
  const parkPage=/^#field\/park\/guide(28|30|33|41|46|49)$/.exec(location.hash)
  if(parkPage&&window.parkChapters?.[parkPage[1]]){
   const trigger=menu.querySelector('.fmGrid a[href$="001751662.pdf#page='+parkPage[1]+'"]')
   if(trigger)requestAnimationFrame(()=>{
    if(location.hash!==parkPage[0]||!trigger.isConnected)return
    history.replaceState(null,'','#field/park')
    trigger.click()
   })
  }
  if(lastView?.id===id)placeMark(lastView)
 }
 window.addEventListener('hashchange',rebuild)
 rebuild()
 // 直接リンクでは描画の初回通知がメニューの準備より早い場合がある。
 if(hillId&&window.projectField&&!lastView){
  const initial=location.hash
  requestAnimationFrame(()=>{
   if(location.hash===initial&&!lastView&&window.projectField?.mode==='wide')window.projectField.overview()
  })
 }
})()
