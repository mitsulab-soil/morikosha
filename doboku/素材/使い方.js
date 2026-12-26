// Walk the real learning screens. Never answer a question, change completion or open a remote document on behalf of the learner.
(()=>{
 const $=q=>document.querySelector(q)
 const steps=[
 ['現場を決める','庁内の事前調査','map','#town .district','ツギ','今回は橋を担当します。町の「橋梁」を選ぶと、まず橋全体が見えます。部材の名前か、見たい工種を選びましょう。','橋梁'],
 ['設計・積算','設計書を作る机で','field/design','#basis','ゲン','設計・積算の出典欄を開きました。品確法第7条で発注者の責務を読み、積算には所属先の適用基準と単価を使いましょう。'],
 ['工法と基準を照合','設計図書を確認するとき','ref/3-2-4-4','#results .line','ツギ','橋台に既製杭を使う想定です。条番号で検索しました。53頁が条の始まりです。次に工法に応じた項を原本で確かめます。'],
 ['受注者が決まる','契約後の準備','ref/1-1-1-6','#results .line','ゲン','受注者が決まった場面です。この契約で使う仕様書の版を確かめ、施工計画書の提出時期と記載事項を一緒に読みましょう。'],
 ['打合せ','発注者と受注者で画面共有','ref/3-1-1-4','#results .line','ツギ','「どの工程で立会いが必要ですか？」と打合せで確認します。設計図書で立会いが必要な場合の依頼書と準備について、第1〜3項を開いてみましょう。'],
 ['現場立会い','立会い前の予習・現場での照合','field/bridge/pile','#canvasBox','ゲン','「寄って見る」を押して杭先端に寄ります。模型で見る場所を共有し、実際の工法と支持層の資料を確認しましょう。'],
 ['原本に戻る','立会い後の記録整理','field/bridge/pile','#basis','ツギ','既製杭なら何でも同じでしょうか。3-2-4-4 第14項は対象工法が限定されています。54頁の原本で条件と記録の扱いを確かめましょう。'],
 ['工事完成・検査','完成検査の準備','ref/1-1-1-24','#results .line','ゲン','完成通知書と完成検査の要件を確認する場面です。該当条文を読み、実際の検査は契約図書と所属先の手続に従います。'],
 ['維持管理へ引継ぎ','施設管理者への引渡し','ref/3-1-1-7','#results .line','ツギ','供用後も使う工事完成図や工事管理台帳はどこにありますか。工事完成図書の納品に関する第1項と、引き継ぐ資料を照らしましょう。'],
 ['定期点検','点検計画・職員研修','field/inspect','#canvasBox','ゲン','同じ橋を今度は管理者の目で見ます。3Dで観察箇所を確認したら、出典欄の道路橋定期点検要領で対象・頻度・体制を確認しましょう。'],
 ['点検の根拠を確認','次の点検と研修の準備','field/inspect','#basis','ツギ','点検要領の原本と最新の掲載先を開けます。演習を続けるなら「この画面で試す」を押して、問いに答えてみましょう。']
 ]
 const launch=document.createElement('button')
 launch.id='startWalk';launch.textContent='▶ こびとと使い方を体験'
 $('#overlay').before(launch)
 const dialog=document.createElement('aside')
 dialog.id='walk';dialog.hidden=true;dialog.setAttribute('aria-label','橋の工事で使い方を体験')
 dialog.innerHTML='<div class="walktop"><b>橋の工事で体験</b><select aria-label="場面を選ぶ"></select><button data-act="exit" aria-label="使い方を閉じる">閉じる ×</button></div><div class="speech" aria-live="polite"><strong></strong><p></p></div><div class="actions"><button data-act="prev">← 前へ</button><button data-act="play"></button><button data-act="next"></button></div><small>関東地方整備局の仕様書を採用した架空の演習例です。正式な手続・判定には使えません。</small>'
 const guide=document.createElement('div');guide.id='walkAvatar';guide.hidden=true;guide.setAttribute('aria-hidden','true');guide.innerHTML='<i></i><b>▼</b>'
 document.body.append(dialog,guide)
 const pick=dialog.querySelector('select')
 steps.forEach(([name],i)=>pick.add(new Option((i+1)+' / '+steps.length+'　'+name,i)))
 let idx=0,auto=false,timer,waiting,target,oldHash,oldY,serial=0
 const ctrl=k=>dialog.querySelector('[data-act='+k+']')
 const motion=matchMedia('(prefers-reduced-motion: reduce)').matches
 function position(){
  if(!target||dialog.hidden)return
  const r=target.getBoundingClientRect()
  let x=r.x+Math.min(76,r.width*.5),y=r.y
  if(target.id==='canvasBox'){x=r.x+r.width*.3;y+=r.height*.46}
  guide.style.left=Math.min(innerWidth-66,Math.max(2,x-32))+'px';guide.style.top=Math.max(0,y-69)+'px'
  guide.hidden=y<5||y>dialog.getBoundingClientRect().top+2
 }
 function pause(){clearTimeout(timer);auto=false;ctrl('play').textContent='▶ 自動再生'}
 function schedule(){clearTimeout(timer);if(auto&&idx<steps.length-1){ctrl('play').textContent='Ⅱ 一時停止';timer=setTimeout(()=>go(idx+1),10500)}else pause()}
 function clear(){clearTimeout(waiting);clearTimeout(timer);target?.classList.remove('guideTarget');target=null;guide.hidden=true}
 function close(restore){
  serial++;clear();pause();dialog.hidden=true;document.body.classList.remove('guiding');document.body.style.removeProperty('--walk')
  if(restore){location.hash=oldHash||'map';setTimeout(()=>{scrollTo(0,oldY);launch.focus({preventScroll:true})},125)}
 }
 function go(i){
  clear();idx=i;const key=++serial
  const [title,place,route,selector,who,line,zone]=steps[i]
  dialog.hidden=false;document.body.classList.add('guiding')
  pick.value=i;ctrl('prev').disabled=i===0
  ctrl('next').textContent=i===steps.length-1?'この画面で試す':'次へ →'
  ctrl('play').hidden=i===steps.length-1
  ctrl('play').textContent=auto?'Ⅱ 一時停止':'▶ 自動再生'
  dialog.querySelector('strong').textContent=who+'　｜　'+place
  dialog.querySelector('p').textContent=line
  guide.className=who==='ツギ'?'tsugi':'gen'
  document.body.style.setProperty('--walk',dialog.offsetHeight+36+'px')
  if(location.hash!=='#'+route)location.hash=route
  function ready(count=0){
   if(key!==serial)return
   let el=zone?[...document.querySelectorAll(selector)].find(b=>b.textContent===zone):$(selector)
   if(el?.id==="basis"&&el.closest("details"))el.closest("details").open=true
   if((!el||!el.getClientRects().length||(el.id==='canvasBox'&&!el.querySelector('canvas')))&&count<60){waiting=setTimeout(()=>ready(count+1),100);return}
   if(!el){pause();dialog.querySelector('p').textContent='表示を読み込めませんでした。場面を選び直してください。';return}
   target=el
   if(zone){
    if($('#overlay').getAttribute('aria-pressed')==='true')$('#overlay').click()
    $('#groups button').click()
   }
   if(el.id==='canvasBox')$('#closeup').click()
   el.classList.add('guideTarget')
   let r=el.getBoundingClientRect(),room=dialog.getBoundingClientRect().top
   scrollTo({top:Math.max(0,scrollY+r.top-Math.max(80,(room-r.height)/2)),behavior:motion?'instant':'smooth'})
   waiting=setTimeout(()=>{
    if(key!==serial)return
    position()
    if(zone){el.click();el.classList.remove('guideTarget');target=$('#town .kbt-lab[data-site="bridge"]')||el;target.classList.add('guideTarget');position()}
    schedule()
   },motion?50:930)
  }
  waiting=setTimeout(()=>ready(),120)
 }
 function start(i,play=false){
  oldHash=location.hash;oldY=scrollY;auto=play&&!motion;go(i);pick.focus({preventScroll:true})
 }
 launch.onclick=()=>start(0,true)
 const uses=document.createElement('details');uses.id='uses'
 uses.innerHTML='<summary>どんな場面で使える？</summary><div></div>'
 const entries=[[1,'庁内で設計・積算','設計書を作る前に、根拠と適用する版を調べる'],[3,'受注者との打合せ','施工計画書や立会いの条件を一緒に確認する'],[5,'現場立会いの前後','3Dで確認箇所を予習し、記録時に原本を読み直す'],[7,'完成から定期点検','完成図書を引き継ぎ、点検要領の対象を確認する']]
 for(const [i,name,detail] of entries){
  const b=document.createElement('button');b.innerHTML='<b>'+name+' ›</b><small>'+detail+'</small>'
  b.onclick=()=>{uses.open=false;start(i)};uses.querySelector('div').append(b)
 }
 $('#map .row').after(uses)

 ctrl('exit').onclick=()=>close(true);ctrl('prev').onclick=()=>{pause();go(idx-1)}
 ctrl('play').onclick=()=>{if(auto)pause();else{auto=true;schedule()}}
 ctrl('next').onclick=()=>{pause();if(idx===steps.length-1)close(false);else go(idx+1)}
 pick.onchange=()=>{pause();go(+pick.value)}
 window.addEventListener('scroll',position,{passive:true})
 window.addEventListener('resize',()=>{if(!dialog.hidden){document.body.style.setProperty('--walk',dialog.offsetHeight+36+'px');position()}})
 window.addEventListener('hashchange',()=>{if(!dialog.hidden&&location.hash!=='#'+steps[idx][2])close(false)})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.hidden)close(true)})
 document.addEventListener('pointerdown',e=>{if(!dialog.hidden&&!dialog.contains(e.target))pause()},true)
})()
