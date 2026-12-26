(()=>{
const $=id=>document.getElementById(id),ext=(url,t)=>'<a rel="noopener" href="'+url+'">'+t+' ↗</a>',local=(id,t)=>'<a href="#field/'+id+'">'+t+'</a>'
let map,view,selected,opening,lawOn=false
const records=new Map()
const scenes={forest:['forest','石積みの背後の土と苗木'],sabo:['sabo','基礎岩盤面の溜水と砂'],drone:['drone','無人機と操縦者'],coast:['bank','被覆材の並び'],traffic:['traffic','交通規制の例'],safety:['safety','安全講習の例'],machines:['machines','建設機械の比較'], 
mountain:['rocks','落石防護の支柱と金網'],river:['bank','堤防と河岸'],dam:['dam','堤体の外観'],city:['city','街区と土地利用'],park:['park','遊具と周囲の見通し'],pond:['pond','ため池の堤体'],land:['slope','透水層の断面例'],road:['side','側溝の継目'],bridge:['pile','既製杭と支持層'],water:['aqueduct','水管橋と水面'],inspect:['bridge','橋の桁と支点付近'],newroad:['pipe','管の両側の盛土'],tunnel:['tunnel','坑口のモデル'],patrol:['road','路面の変状'],sewer:['pipe','排水施設の入口'],disaster:['bank','被災箇所の範囲'],design:['doc','図面と数量の照合'],documents:['doc','書類の区分']}
const refs={sabo:'8-1-8-4',mountain:'10-1-11-5',river:'6-1-7-2',dam:'9-1-4-8',road:'10-1-10-3',bridge:'3-2-4-4',newroad:'1-2-4-4',tunnel:'10-6-3-2',safety:'1-1-1-31',traffic:'1-1-1-37',documents:'3-1-1-9'}
const printed={patrol:'2',coast:'41',sabo:'8-5',mountain:'10-9〜10-10',forest:'200',river:'6-4',dam:'9-6',road:'10-7',bridge:'3-54',water:'3',inspect:'1〜2',newroad:'1-52',tunnel:'10-61',park:'13〜14',pond:'1',disaster:'15',documents:'3-8',traffic:'1-29',safety:'1-23'}
function cite(url,id,label=''){
 const b=window.copies?.[url],frag=url.split('#')[1]||'',n=frag.startsWith('page=')?frag.slice(5):null
 const at=label.match(/\d+-\d+-\d+-\d+/)?.[0]
 const page=n?'PDF '+n+(id==='mountain'?'〜10':id==='inspect'?'〜2':id==='park'?'〜20':'')+'頁'+(printed[id]?' ／ 冊子 '+printed[id]+'頁':''):'ページ番号なし・上記条項または見出し'
 return '<p><small>'+page+'</small></p>'
}
function sources(s){return '<b>'+s.source+'</b><p>'+s.updated+'　'+s.section+'</p>'+cite(s.url,s.id)+ext(s.url,'原本の該当ページ')+'　'+ext(s.latest,'現行版の掲載先')+'<p>'+ext(s.lawUrl,s.law)+'</p>'+(s.extra||[]).map(x=>'<p>'+ext(x.url,x.name)+cite(x.url,'',x.name)+'</p>').join('')+(refs[s.id]?'<a href="#ref/'+refs[s.id]+'">関連する共通仕様書の索引</a>':'')}
function chips(){

 for(const element of [$('places'),$('lessons')]){
 element.replaceChildren()
 sites.forEach(s=>{const b=document.createElement('button');b.textContent=s.id==='bridge'?'橋梁':s.name;b.onclick=()=>location.hash='field/'+s.id;element.append(b)})
 }
}
function laws(){const q=$('lawFind').value.trim();$('laws').innerHTML=sites.filter(s=>Object.values(s).join(' ').includes(q)).map(s=>'<article class="card"><h2>'+local(s.id,s.name)+'</h2>'+sources(s)+'</article>').join('')||'該当する資料はありません。'}
$('lawFind').oninput=laws
async function loadField(){
 const imgs=[]
 view=window.projectField=openField([null,null,...imgs]);$('canvasBox').replaceChildren(view.panel)
}
async function field(s){
 selected=s.id;$('machine').replaceChildren();$('title').textContent=s.name;$('question').textContent=s.q
 $('basis').innerHTML='<em>出典と適用範囲</em>'+sources(s)
 const verified=window.copies?.[s.url]
 $('answer').innerHTML=verified?'<p>'+s.fact+'</p><b>確認するところ</b><p>'+s.point+'</p>'+s.explain:'原典を確認中です。解説は保留しています。'
 $('options').replaceChildren();$('feedback').textContent=''
 $('question').closest('details').open=false
 $('question').closest('details').hidden=!verified
 if(verified)for(const j of (Math.random()<.5?[1,0]:[0,1])){
 let b=document.createElement('button');b.textContent=s.choices[j]
 b.onclick=()=>{$('feedback').textContent=(j===0?'原文と合っています。':'条件を見直してみよう。')+'　'+(s.id==='forest'?'第2章 8-4-5（PDF70頁）　'+s.explain:s.id==='mountain'?'10-1-11-5 第2項（PDF10頁）　'+s.point:s.section+'　'+s.fact)}
 $('options').append(b)}
 $('extra').innerHTML='<div class="chips"><a href="#law">関連法令一覧</a><a href="#map">町から探す</a></div>'
 try{if(!opening){$('canvasBox').textContent='3D現場を準備しています…';opening=loadField()}await opening;if(selected!==s.id)return
 if(!records.has(s.id))records.set(s.id,[s.id,s.name,...scenes[s.id]])
 view.show(records.get(s.id))
 if(s.id==='machines')$('title').textContent='建設機械'
 }catch(e){$('canvasBox').textContent='3Dを読み込めません。WebGLと素材フォルダを確認してください。';console.error(e)}
}
$('overview').onclick=()=>view?.overview();$('replay').onclick=()=>view?.replay();$('closeup').onclick=()=>view?.focus()
$('larger').onclick=()=>view?.scale(.84);$('smaller').onclick=()=>view?.scale(1.18)
$('overlay').onclick=()=>{lawOn=!lawOn;map?.laws(lawOn);$('overlay').setAttribute('aria-pressed',lawOn);$('overlay').textContent=lawOn?'法令表示を閉じる':'関連法令を重ねる'}
const nums={1:508,2:509,3:510,6:511,7:512,8:513,9:514,10:515}
for(const [k,v] of Object.entries(chapterNames))$('chapter').add(new Option(k+'　'+v,k))
let limit=60
function search(reset=true){
 if(reset)limit=60
 const term=$('search').value.trim().normalize('NFKC').replace(/\s+/g,''),ch=$('chapter').value
 const found=clauses.filter(([k,v])=>(!ch||k.startsWith(ch+'-'))&&(!term||k.startsWith(term)||v.normalize('NFKC').includes(term)))
 $('count').textContent=found.length+' 件 / 条番号 '+clauses.length+' 件。章内に条番号がない場合は掲載先の各編PDFをご覧ください。'
 $('results').innerHTML=found.slice(0,limit).map(([k,v,p,n])=>'<div class="line">'+ext('https://www.ktr.mlit.go.jp/ktr_content/content/000941'+nums[k.split('-')[0]]+'.pdf#page='+n,k+'　'+v)+'　<small>冊子 '+p+' 頁 ／ PDF '+n+' 頁</small></div>').join('')
 $('more').hidden=found.length<=limit
}
$('search').oninput=$('chapter').onchange=()=>search();$('more').onclick=()=>{limit+=60;search(false)}
function route(initial){
 view?.stop();selected=null
 let routeText=''
 try{routeText=decodeURIComponent(location.hash.slice(1))}catch{}
 let [page,arg]=(initial===true?'map':routeText).split('/')
 if(!['map','field','law','ref','study','books','works'].includes(page))page='map'
 for(const sec of document.querySelectorAll('main>section'))sec.hidden=sec.id!==page
 scrollTo(0,0)
 if(page==='map'){
 if(!map){try{map=window.projectTown=makeTown($('town'),sites,id=>{location.hash='field/'+id})}catch(e){$('town').textContent='3D表示を開始できませんでした。下の地名から移動できます。';console.error(e)}}
 else requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))
 groupUI()}else if(page==='law')laws()
 else if(page==='ref'){$('chapter').value=chapterNames[arg]?arg:'';$('search').value=chapterNames[arg]?'':arg||'';search()}
 else if(page==='field')field(sites.find(s=>s.id===arg)||sites[0])
}
chips();window.onhashchange=route;route(true);if(location.hash&&location.hash!=='#map')route()
})()
