(()=>{
const $=id=>document.getElementById(id)
if(!$('town'))return
const S=k=>sites.find(t=>t.id===k),ext=(u,t)=>'<a rel="noopener noreferrer" href="'+u+'">'+t+' ↗</a>'
const colors=['#86491e','#275c88','#096273','#a03d2d','#166482','#106369','#594879','#714232','#28613d','#454868','#85420c','#904a1f']
const tabs=[...document.querySelectorAll('#town .district')],color={}
const shelf=document.createElement('div')
shelf.className='tana';shelf.innerHTML='<div id="friends"><div class="iu"><span aria-live="polite">ぼくたちを押すと、土木の豆知識が聞けるよ。</span></div><button aria-label="ツギの豆知識"><i></i></button><button aria-label="ゲンの豆知識"><i></i></button></div><i class="ita"></i>'
$('groups').before(shelf)
let step=0
function tip(k){
 const list=['sabo','road','bridge','mountain','inspect','park','dam','tunnel']
 const id=list[step++%list.length],s=S(id),el=shelf.querySelector('span')
 el.innerHTML='<b>'+(k?'ゲン':'ツギ')+'　'+s.name+'</b>'+s.fact+'　'+ext(s.url,'根拠')+' <button class="shut" aria-label="吹き出しを閉じる">×</button>'
 el.querySelector('button').onclick=()=>el.textContent='こびとを押して、次の豆知識へ。'
}
shelf.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>tip(i))
const grid=document.createElement('ul');grid.className='tsuri'
document.querySelector('.routes').before(grid)
for(const [i,b] of tabs.entries()){
 const c=colors[i],ids=b.dataset.ids.split(' ');b.style.setProperty('--zone',c)
 ids.forEach(k=>color[k]=c)
 let li=document.createElement('li');li.style.setProperty('--zone',c)
 li.innerHTML='<a href="#field/'+ids[0]+'">'+b.innerHTML+'</a>';grid.append(li)
}
$('groups').addEventListener('click',e=>{
 let key=e.target.closest('button')?.dataset.ids?.split(' ')[0]
 $('zoneMenu').style.setProperty('--zone',color[key]||'#1f5c47')
 if(key==='water')$('zoneMenu').insertAdjacentHTML('beforeend','<a href="ライフライン.html#water">水道と下水道の立体図</a>')
})
const tools=document.createElement('div');tools.id='groupTools';tools.innerHTML='<input type="search" placeholder="工種・部材・条番号を探す" aria-label="現場を探す"><a href="ライフライン.html#power">電気</a><a href="ライフライン.html#gas">ガス</a><a href="ライフライン.html#water">上水道</a><a href="ライフライン.html#sewer">下水道</a>'
$('groups').append(tools)
let finder=document.createElement('div');finder.id='finder';finder.hidden=true;$('groups').after(finder)
const input=tools.firstElementChild
input.oninput=()=>{
 finder.replaceChildren();let q=input.value.normalize('NFKC').trim();finder.hidden=!q
 if(!q)return
 const add=(n,k)=>{let a=document.createElement('a');a.textContent=n;a.href=k;finder.append(a)}
 for(const s of sites)if((Object.values(s).join(' ')+(s.id==='inspect'?'床版支承橋台主桁基礎トラス鋼橋':s.id==='bridge'?'橋の種類橋の設計橋梁設計':'')).normalize('NFKC').includes(q))add(s.name,'#field/'+s.id)
 for(const a of tools.querySelectorAll('a'))if(a.textContent.includes(q))add(a.textContent,a.href)
 if(clauses.some(([n,t])=>n.startsWith(q)||t.includes(q)))add('工事基準を検索する','#ref/'+encodeURIComponent(q))
 if(!finder.children.length)finder.textContent='現場が見つかりません。短い言葉で探してください。'
}
input.onkeydown=e=>{if(e.key==='Enter')finder.querySelector('a')?.click()}
const base='https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_'
const desk=document.createElement('article');desk.id='workbook';$('field').querySelector('.cols').before(desk)
const charts={
 10:[12,45.6,77,43,'Ⅰ編 1.7.1　冊子7頁','地形や地質と、災害時にも必要な道路の機能。どちらも形式選定に関わるよ。'],
 11:[11,7.1,78,16,'Ⅰ編 1.7.2　冊子8頁','橋脚の位置や橋の下の空間を決めるときは、交差する施設の管理者との協議も確認しよう。'],
 370:[11.9,34.25,71.6,15.35,'参2-2　腐食・上から2段目','支承部や支点部の腐食例。部材の表面と、支える機能への影響についての説明を見比べよう。'],
 390:[11.9,34.25,71.6,15.35,'参2-22　床版ひびわれ・上から2段目','格子状のひびわれと漏水に注目。写真の横で、どんな場合にかぶりコンクリートが落ちる可能性に触れているか読もう。'],
 400:[11.9,34.25,71.6,15.35,'参2-32　支承の機能障害・上から2段目','支点の近くで主桁の下フランジとウェブが接するところを見よう。赤い矢印は原資料にあるよ。'],
 101:[29,61,42,23.7,'参-8　写真-1　ブロック化したひび割れ','原本の赤い線を目で追おう。ひび割れで囲まれた部分と図-1の説明を見比べてね。'],
 106:[32,62.9,36,23,'参-13　写真-2　鋼材腐食','写真の鋼材と上の図-2を比べよう。直轄の参考例をそのまま自治体の判定基準にはできないよ。']
}
function sheet(host,ns){
 const ds=ns[0]<20,tun=ns[0]===101
 const u=ds?'https://www.mlit.go.jp/road/sign/kijyun/pdf/hashikouka.pdf':base+(tun?20:16)+'.pdf'
 const name=ds?'道路橋示方書（令和7年8月通知）':tun?'道路トンネル定期点検要領（直轄・令和6年9月）':'橋梁定期点検要領（直轄・令和6年7月）'
 host.innerHTML='<div class="refTools"></div><figure></figure>'
 for(const n of ns){
 const b=document.createElement('button');b.textContent=({10:'形式選定',11:'橋下空間',370:'支点の腐食',390:'床版',400:'支承',101:'ひび割れ',106:'鋼材腐食'})[n]
 host.firstChild.append(b)
 b.onclick=()=>{
 host.querySelectorAll('.refTools button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 const [x,y,w,h,label,info]=charts[n],f=host.lastChild
 f.innerHTML='<div class="sheet"><div><img src="点検図版/p'+n+'.png" alt="'+label+'　原本掲載ページ"><mark></mark></div></div><div class="mini"><button>全ページを見る</button><button>赤枠を外す</button></div><figcaption>出典　国土交通省 道路局 '+ext(u+'#page='+n,name+' PDF '+n+'頁')+'　'+label+'。杜工舎が原本のページを画像化し、赤枠を重ねて部分表示。'+ext("https://www.mlit.go.jp/link.html","利用条件")+'</figcaption><div class="speak"><i></i><div><b>ゲンのポイント</b><br>'+info+'</div></div>'
 const frame=f.querySelector('.sheet'),image=frame.firstChild,mark=image.querySelector('mark')
 const pic=image.querySelector('img')
 const loading=document.createElement('small');loading.setAttribute('role','status');loading.textContent='原本のページを読み込んでいます…';frame.before(loading);mark.hidden=true
 pic.onload=()=>{loading.remove();mark.hidden=false}
 pic.onerror=()=>{loading.textContent='読み込めません。下の出典リンクから原本を開いてください。';frame.hidden=true;f.querySelector('.mini').hidden=true}
 const zoom=100/(w+4),z=1.4142*zoom
 frame.style.aspectRatio=(w+4)+' / '+((h+5)*1.4142)
 image.style.cssText='width:'+zoom*100+'%;margin-left:'+(-(x-2)*zoom)+'%;margin-top:'+(-(y-2.5)*z)+'%'
 mark.style.cssText='top:'+y+'%;left:'+x+'%;width:'+w+'%;height:'+h+'%'
 const [all,red]=f.querySelectorAll('button')
 all.onclick=frame.onclick=()=>{const on=frame.classList.toggle('zoom');frame.style.aspectRatio=on?'auto':(w+4)+' / '+((h+5)*1.4142);all.textContent=on?'該当箇所に寄る':'全ページを見る'}
 red.onclick=()=>{mark.hidden=!mark.hidden;red.textContent=mark.hidden?'赤枠を付ける':'赤枠を外す'}
 }
 }
 host.firstChild.firstChild.click()
}
function update(){
 let [pg,id]=location.hash.slice(1).split('/')
 if(pg==='law')document.querySelectorAll('#laws article').forEach(a=>a.style.setProperty('--zone',color[a.querySelector('a').hash.split('/')[1]]||'#1f5c47'))
 if(pg!=='field')return
 const bridge=id==='bridge'||id==='inspect',tunnel=id==='tunnel'
 desk.hidden=!(bridge||tunnel)
 if(desk.hidden)return
 const names=bridge?['構造','種類','設計','施工','点検方法','点検写真']:['施工','点検方法','点検写真']
 desk.innerHTML='<div class="lessonNav"></div><div class="lessonPage"><div></div><div></div></div>'
 const [left,right]=desk.lastChild.children
 for(const name of names){
 const b=document.createElement('button');b.textContent=name;desk.firstChild.append(b)
 b.onclick=()=>{
 desk.querySelectorAll('.lessonNav button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 const photo=name==='点検写真',method=name==='点検方法',design=name==='設計',types=name==='種類',build=name==='施工'
 const native=S(bridge?'bridge':'tunnel')
 const source=build?native.url:design?'https://www.mlit.go.jp/road/sign/kijyun/pdf/hashikouka.pdf#page=10':photo||method?base+(bridge?1:2)+'.pdf#page=1':base+'23.pdf#page='+(types?19:24)
 const caption=build?native.section+' PDF '+source.split('page=')[1]+'頁':design?'道路橋示方書 Ⅰ編 1.5～1.7／PDF 10〜11頁':photo||method?(bridge?'道路橋':'道路トンネル')+'定期点検要領（技術的助言）令和6年3月 第4〜6項 PDF 1〜2頁':'道路橋定期点検要領 運用の手引き（令和7年4月）'+(types?'表4.4 PDF 19頁':'表4.7 PDF 24頁')
 left.innerHTML='<h2>'+(
 build?(bridge?'橋台の既製杭を例に':'地山を掘るとき'):design?'どこで川を渡るか':photo?'国の要領に載っている写真':method?'何を、どんな方法で把握するか':types?'同じ川を渡る、異なる橋':'橋の上から地盤まで')+'</h2><p>'+(
 build?native.fact:design?'橋の位置と形式は、路線の線形、地形、地質、交差物件、維持管理、防災計画、経済性などを考慮して選びます。適切な維持管理を前提とする設計供用期間の標準と、実際に使える期間は区別してください。':photo?'写真は国の直轄管理向け要領の参考例です。写真だけで健全性を判定したり、直轄の評価区分をそのまま自治体へ適用したりしないでください。':method?'近接目視または同等の評価ができる方法で、'+(bridge?'耐荷性能や耐久性能、使用目的への適合性':'構造の安全・安定、予防保全の必要性、道路利用者への被害の可能性')+'の評価に必要な情報を集めます。次の定期点検までを想定して診断し、結果を記録します。':types?'上部構造の記録には、鋼橋の場合、Ⅰ桁、箱桁、トラス橋、アーチ橋などの区分があります。模型では桁の断面や、橋を横から見た形に注目してください。':'車が載る床版から主桁、支承部、橋台の躯体、基礎へ。荷重を伝える部材の一例です。模型の部材名を選ぶと、対応する部分が橙色になります。')+'</p><div>国土交通省　'+ext(source,caption)+'</div>'
 if(photo||method)left.insertAdjacentHTML('beforeend','<p><small>'+ (bridge?'道路法上の道路にある橋長2.0m以上の道路橋':'道路法上の道路にあるトンネル')+'が技術的助言の対象です。'+ext('https://www.mlit.go.jp/road/sisaku/yobohozen/yobohozen.html','国の掲載版を確認')+'</small></p>')
 if(design)left.insertAdjacentHTML('beforeend','<p><small>令和8年4月1日以降に新たに着手する設計が対象。経過措置も確認してください。'+ext(source.replace('page=10','page=1'),'適用通知 1頁')+'　'+ext('https://www.mlit.go.jp/road/sign/kijyun/bunya04.html','掲載版')+'</small></p>')
 right.replaceChildren()
 if(photo||design)sheet(right,design?[10,11]:bridge?[370,390,400]:[101,106])
 else if(bridge&&!build){window.drawParts(right,types?{id:'types'}:S('inspect'))}
 else{right.innerHTML='<div class="speak"><i></i><div><b>ツギと見る場所</b><br>'+(build?native.point:'覆工の状態は「点検写真」で原本と照らしてみよう。')+'</div></div>'+(bridge&&id==='inspect'?'<a href="#field/bridge">既製杭の3D現場へ →</a>':'<button>下の3D現場に寄る</button>');const go=right.querySelector('button');if(go)go.onclick=()=>{$('closeup').click();$('canvasBox').scrollIntoView({block:'center'})}}
 }
 }
 desk.firstChild.children[id==='inspect'?4:0].click()
}
const moved=()=>{if(!document.body.classList.contains('guiding'))scrollTo(0,0)}
window.addEventListener('hashchange',update);update()

})()
