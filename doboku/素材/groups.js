window.townGroups=[
 ['全体','#235449','', 'M3 13 L12 5 L21 13 M5 12 V21 H19 V12 M10 21 V15 H14 V21'],
 ['山・防災','#995525','mountain land disaster sabo forest','M1 20 L10 4 L16 14 L19 9 L23 20 Z M7 10 L10 12 L12 9 M3 16 H21'],
 ['川・ダム・海','#15609a','dam river pond coast','M3 4 H21 L18 16 H6 Z M10 6 V14 M14 6 V14 M1 20 Q4 17 7 20 T13 20 T19 20 T24 20'],
 ['道路・橋','#ba4233','road bridge newroad tunnel','M1 14 H23 M6 5 V21 M18 5 V21 M1 13 L6 5 Q12 17 18 5 L23 13'],
 ['まち・上下水道','#287153','city water sewer park','M2 21 H22 M4 20 V7 H11 V20 M11 12 H20 V20 M7 11 H8 M7 15 H8 M15 16 H17'],
 ['点検・測量','#704591','inspect patrol drone','M17 10 A7 7 0 1 1 3 10 A7 7 0 1 1 17 10 M15 15 L22 22 M7 10 L9 12 L13 8'],
 ['安全・建機','#955200','traffic safety machines','M3 16 A9 10 0 0 1 21 16 M2 17 H22 V20 H2 Z M10 4 V11 M14 4 V11'],
 ['設計・書類','#365575','design documents','M5 2 H15 L20 7 V22 H5 Z M15 2 V7 H20 M9 11 H16 M9 15 H16 M9 19 H14']
]
window.groupUI=function(){
 const el=document.getElementById('groups')
 const svg=(d)=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9"><path d="'+d+'"/></svg>'
 const town=document.getElementById('town'),places=document.getElementById('places')
 const zones=[
 ['山道・落石','mountain land',1],
 ['ダム','dam pond',2],['河川','river disaster',2],
 ['橋梁','bridge inspect',3],
 ['上水施設','water',4],
 ['河口・海岸','coast',2],
 ['トンネル','tunnel',0],
 ['道路','road patrol newroad traffic',3],
 ['公園','park city',4],
 ['庁舎｜設計・積算','design documents',4],
 ['建設機械','machines',6],['砂防','sabo',1],['下水施設','sewer',4],['治山','forest',1]]
 const symbols={治山:'M12 2L5 12H8L3 19H21L16 12H19ZM12 19V23',砂防:'M3 5H9V9H15V5H21V14H3ZM2 18H22M5 22H19',トンネル:'M2 21V12A10 10 0 0 1 22 12V21H17V12A5 5 0 0 0 7 12V21Z',道路:'M3 21L8 3H16L21 21M12 4V8M12 12V19',下水施設:'M3 4H21V8H3ZM5 11V19H19V11M5 14Q8 12 12 14T19 14',上水施設:'M12 2Q5 10 5 15A7 7 0 0 0 19 15Q19 10 12 2Z','庁舎｜設計・積算':'M2 9L12 3L22 9ZM5 11V18M12 11V18M19 11V18M2 21H22','建設機械':'M3 20H17V16H3ZM6 15V8H12V15M12 9L17 4L22 13H18'}
 if(el.children.length){el.firstChild.click();return}
 const guide=document.createElement('div');guide.id='riverGuide'
 const chapters=[
 [10,515,'山道・落石','落石防止網工:9 落石防護柵工:9 ワイヤロープ・金網:10 道路修繕:132'],
 [8,513,'砂防','砂防堰堤:1 流路:11 斜面対策:14'],
 [6,511,'河川','築堤・護岸:1 浚渫:12 樋門・樋管:16 水門:24 堰:37 排水機場:49 床止め・床固め:56 河川維持:62 河川修繕:69'],
 [9,514,'ダム','コンクリートダム:1 フィルダム:18 基礎グラウチング:24'],
 [10,515,'橋梁','橋梁下部:27 鋼橋上部:37 コンクリート橋上部:44'],
 [10,515,'道路','道路改良:1 舗装:12 コンクリートシェッド:71 鋼製シェッド:76 地下横断歩道:81 地下駐車場:84 共同溝:87 電線共同溝:91 情報ボックス工:94 道路維持:95 雪寒:118 道路修繕:123'],
 [10,515,'トンネル','トンネル（NATM）:59']]
 function indexFor(label){
 return chapters.filter(c=>c[2]===label).map(([vol,id,_,items])=>'<b>関東地方整備局『土木工事共通仕様書』第'+vol+'編</b>　'+items.split(' ').map(t=>{
 let [n,p]=t.split(':');return '<a rel="noopener" href="https://www.ktr.mlit.go.jp/ktr_content/content/000941'+id+'.pdf#page='+p+'">'+n+' '+vol+'-'+p+' ↗</a>'
 }).join('')).join('<br>')
 }
 el.after(guide)
 function use(ids,btn,river=false){
  const set=new Set(ids.split(' '))
  town.dataset.filtered=ids?'1':'0'
  town.dataset.home=ids||document.getElementById('overlay').getAttribute('aria-pressed')==='true'?'0':'1'
  guide.innerHTML=indexFor(btn.textContent);guide.hidden=!guide.innerHTML
  el.dataset.job=btn.className==='zoneTab'?'zone':'job'
  for(const b of el.querySelectorAll('button'))b.setAttribute('aria-pressed',b===btn)
  for(const b of town.querySelectorAll('[data-site]'))b.classList.toggle('offZone',!!ids&&!set.has(b.dataset.site))
  Array.from(places.children).forEach((b,k)=>b.hidden=!!ids&&!set.has(sites[k].id))
  window.projectTown?.reset()
 }
 function add(label,ids,icon,river=false){
  const b=document.createElement('button');b.innerHTML=svg(symbols[label]||townGroups[icon][3])+label
  b.dataset.ids=ids;b.onclick=()=>use(ids,b,river);el.append(b);return b
 }
 add('全景','',0)
 zones.forEach(([label,ids,icon],i)=>{
  const tab=add(label,ids,icon,i===1)
  tab.className='zoneTab';const b=tab.cloneNode(true);b.className='district';b.onclick=()=>{tab.click();tab.scrollIntoView({block:'nearest',inline:'nearest'})};town.append(b)
 })
 add('巡視・点検・測量','patrol inspect drone',5)
 add('安全・建機','traffic safety machines',6)
 add('災害復旧','disaster',1)
 el.firstChild.click()
}
