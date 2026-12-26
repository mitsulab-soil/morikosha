/* 現場を見ながら切り替える、自作の観察用模式図。寸法・手順を示さない。 */
;(() => {
  const host = document.createElement('aside')
  host.id = 'fieldDiagram'
  host.setAttribute('aria-label','現場の見方の図解')
  const shortcut=document.createElement('button')
  shortcut.id='diagramJump'
  shortcut.type='button'
  shortcut.textContent='現場と図解へ'
  shortcut.onclick=()=>{
    const canvas=document.getElementById('canvasBox')
    canvas.scrollIntoView({block:'start'})
    host.querySelector('button[aria-pressed=true]')?.focus({preventScroll:true})
  }
  document.querySelector('#field > .row').append(shortcut)
  const narrow = matchMedia('(max-width:850px)')
  function place() {
    document.getElementById(narrow.matches ? 'canvasBox' : 'lens').after(host)
  }
  place()
  narrow.addEventListener('change',place)
  const ink='#355350', steel='#c1d2ce', earth='#e2bd87', water='#76bdd1', moss='#99bc85', chalk='#fffefa', gold='#f6bf43'
  const p=(d,fill='none',stroke=ink,w=1.8)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
  const rect=(x,y,w,h,c)=>p('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',c)
  const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="2"/>'
  const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const ground=y=>rect(-3,y,348,155-y,earth)+row(13,i=>p('M'+(i*27)+' '+(y+11+i%3*5)+'l7 -3','none','#c79b63'))
  const hills=p('M0 83Q52 33 95 63T212 54Q270 25 340 72V146H0Z','#dce9d1','none')
  const ripples=p('M18 103h18m8 0h9m19 -12h31m175 26h28m-16 -21h39M29 125h31m139 -6h38','none',chalk,2)
  const worker=(x,y)=>'<g transform="translate('+x+' '+y+')">'+p('M-6 0l5 -16 8 16M0 -23l-11 8m11 -8 12 6','none',ink,4)+rect(-5,-27,11,14,gold)+circle(0,-33,6,'#ffd8aa')+p('M-8 -34Q0 -48 8 -34H-8Z',chalk)+'</g>'
  // 見出し・図形・各注目点 [表示名, 横位置, 縦位置, 解説]
  const scenes={
    mountain:['落石防護柵',hills+ground(102)+p('M-3 32L35 44L76 88L125 102H-3',moss)+p('M44 68l11 -8 14 8 4 14 -20 2Z','#9ca4a1')+row(5,i=>p('M109 '+(48+11*i)+'h172','none','#59726f',2.4))+row(3,i=>rect(95+i*84,96,36,36,steel)+rect(109+i*84,40,8,74,'#658684')),
      ['支柱の基礎',113,114,'周りの地盤を緩めず、滑らないように基礎を定着させるよ。'],
      ['ワイヤロープ',241,59,'初期張力を与えたワイヤロープに、緩みがないかを見よう。']],
    sabo:['砂防堰堤の打込み前',hills+p('M-2 77L45 90L79 83L112 91L142 86L170 111H220L248 81L305 86L342 71V145H-2Z',steel)+p('M44 90l-14 38m99 -39 4 34 18 13m99 -55 17 34 34 17M79 83l18 19 -10 34')+p('M157 99H232L220 111H170Z',water)+p('M59 87l11 -22 22 1 10 21 -23 -4Z','#9dafad')+row(6,i=>circle(271+i*6,80-i%2*4,3,earth)),
      ['岩盤の表面',80,76,'コンクリートを打ち込む前に、浮石や堆積物、油、岩片などを取り除くよ。'],
      ['くぼみ',196,103,'圧力水などで清掃して、たまった水や砂などを取り除くよ。']],
    patrol:['道路巡回・直轄国道',hills+ground(110)+rect(-3,109,348,17,'#687e7d')+p('M1 118h29m22 0h29m22 0h29m22 0h29m22 0h29m22 0h29m22 0h29','none',chalk,2)+p('M19 99V78L30 64H77L96 79H110V99Z',gold)+p('M39 69H56V78H32ZM61 69H75L86 78H61Z',chalk)+rect(46,59,21,5,'#ffa34e')+circle(39,101,8,ink)+circle(91,101,8,ink)+worker(168,108)+p('M235 108l8 -14 21 -8 16 -18 19 13 19 27Z','#98aaa1')+p('M225 49l-5 11m27 -16 -6 15m31 -19 -4 11m38 -8 -7 14m25 0 -5 12','none','#4389ad',3),
      ['通常巡回',65,82,'主にパトロールカーなどで、道路の異状や利用状況を確認するよ。'],
      ['定期巡回',169,85,'徒歩で道路施設の状態などを確認するよ。'],
      ['異常時巡回',277,91,'豪雨や地震などの際は、施設の被災状況や通行できるかを把握するよ。']],
    road:['側溝の縦断図',ground(109)+row(4,i=>'<g transform="translate('+(i*73+20)+' '+(48+i*10)+') rotate(7.8)">'+rect(0,0,74,55,steel)+rect(0,26,74,17,water)+p('M3 43H71','none',ink,3)+'</g>')+p('M38 81L279 114l-9 -6m9 6 -11 3','none','#146681',2.8),
      ['水路の底',257,124,'青い矢印が水の流れる向き。下流側または低い側から据えて、底面は滑らかな一様の勾配にするよ。'],
      ['継目',87,95,'プレキャストＵ型側溝では、継目の段差、付着、水密性に着目しよう。']],
    inspect:['道路橋の構造',hills+ground(127)+rect(8,58,324,9,steel)+rect(12,67,316,13,'#6c9591')+row(2,i=>rect(71+i*166,85,35,43,steel)+rect(61+i*166,85,55,9,steel)+rect(78+i*166,80,21,5,gold))+worker(172,126)+p('M10 58V44H330V58M80 44V58M172 44V58M258 44V58'),
      ['上部構造',157,68,'橋の上側の部分だよ。上部構造の状態を把握するための情報を集めよう。'],
      ['下部構造',88,109,'橋を支える下部構造や、上部構造との接続部の状態にも着目しよう。'],
      ['桁の下',172,106,'桁の下を通る人への影響にも目を向けよう。'],['支承部',254,82,'桁と橋脚の間に注目。上部構造と下部構造の接続部を見てみよう。']],
    bridge:['橋台の既製杭',ground(70)+p('M0 125Q108 111 175 118T340 110V145H0Z','#bd976b')+rect(41,53,120,23,steel)+rect(73,31,27,22,steel)+rect(100,34,224,15,'#718c8a')+row(3,i=>rect(56+i*38,76,13,42,steel)),
      ['杭先端',138,116,'対象は埋込み工法で、先端処理がセメントミルク噴出撹拌方式またはコンクリート打設方式の場合だよ。'],
      ['支持層',243,122,'その工法では、杭先端が設計上の支持層付近に達した時点で、支持層を確認するよ。']],
    newroad:['路床盛土の断面',ground(118)+p('M0 118L60 65H280L340 118Z',earth)+p('M29 94H311M43 80H297M13 108H327','none','#b68250')+circle(170,86,32,steel)+circle(170,86,22,chalk)+p('M100 44v25l-6 -8m6 8 6 -8M240 44v25l-6 -8m6 8 6 -8','none',ink,3),
      ['管渠',170,86,'道路を横切る管を輪切りにした図だよ。管に偏った圧力がかからないようにするんだ。'],
      ['両側の盛土',240,76,'管渠の両側から盛土をして、締め固めるよ。']],
    dam:['コンクリートダムの断面',hills+ground(125)+p('M69 82H235L316 129H69Z',steel)+p('M69 82H235M100 71V110m8 -4 8 4m51 -9 11 -5m-57 24 8 -2')+row(4,i=>p('M'+(96+33*i)+' 45V82','none',ink,4))+p('M94 55H198M94 68H198M69 82H235','none','#ac652b',3)+rect(59,41,10,64,earth)+rect(235,41,10,49,earth),
      ['打継目',147,82,'次の打込み前に、受注者は打継目の処理と清掃について監督職員の確認を受けるよ。'],
      ['鉄筋と型枠',195,58,'型枠、鉄筋、埋設物の設置も、打込み前に監督職員の確認を受けるよ。']],
    park:['遊具とその周囲',hills+ground(121)+p('M42 120L71 53H117V120M50 100H71M60 80H71M71 53V120','none',ink,5)+p('M110 53C150 53 145 109 193 109V119C138 119 143 66 110 66Z',gold)+rect(265,69,10,52,earth)+p('M261 98Q220 93 239 65Q249 28 281 45Q318 53 302 72Q312 104 261 98Z',moss)+worker(203,119)+p('M135 130H250l-9 -4m9 4 -9 4','none','#19684c',3),
      ['利用者の動線',202,113,'長く使ってきた遊具では、子どもが走る経路など、周りの条件が変わっていないかも見よう。'],
      ['植栽と見通し',264,75,'植栽によって見えにくくなった範囲がないか、周りにも目を向けよう。']],
    tunnel:['トンネルの掘削断面',rect(-2,-2,344,148,earth)+p('M63 127V101Q62 42 142 33L171 31L189 13L218 21L226 38Q276 57 277 101V127Z',gold)+p('M63 127V101C63 4 277 4 277 101V127Z',chalk)+p('M75 115H265','none',steel,2),
      ['設計断面',67,89,'白い部分が設計断面の例だよ。掘削では地山が緩まないようにするよ。'],
      ['余掘',201,27,'黄色い部分は設計断面を超えて掘ったところ。余掘を少なくし、生じたときは適切な処理が必要だよ。']],
    pond:['ため池の断面',hills+ground(123)+rect(-2,63,172,60,water)+ripples+p('M68 124L141 43H194L318 124Z',earth)+rect(49,101,270,15,steel)+p('M54 108H319','none','#438da9',4),
      ['堤体',176,70,'堤体の沈下や、せり出しがないかに着目しよう。'],
      ['樋管の周り',280,108,'樋管は水を通す管だよ。堤体と接するところで水が漏れていないかを見よう。']],
    coast:['突堤の被覆ブロック',rect(-2,86,344,60,water)+ripples+p('M20 140L96 66H234L310 140Z',earth)+row(5,i=>rect(85+i*34,45,33,29,steel))+p('M62 81l23 -23 20 20 -23 23ZM255 57l23 23 -21 21 -23 -23Z',steel)+p('M200 45l7 11 -9 5 8 13'),
      ['位置の変化',76,81,'被覆材が動いたり、沈んだり、散らばったりしていないかを見よう。'],
      ['破損',202,59,'今度はブロックそのものに注目。ひび割れや損傷は、位置の変化とは別の点検項目だよ。']]
  }
  function render(){
    const [,route,id]=location.hash.match(/^#(field)\/([^/?]+)/)||[]
    const site=route && sites.find(s=>s.id===id)
    shortcut.hidden=host.hidden=true
    host.replaceChildren()
    if(!site || !scenes[id] || !window.copies?.[site.url])return
    const [title,art,...points]=scenes[id]
    const source=id==='patrol'?{
      source:'国土交通省『国が管理する一般国道及び高速自動車国道の維持管理基準（案）』',
      updated:'令和6年6月',section:'3.1（1）1）〜4）',url:'https://www.mlit.go.jp/road/ir/ir-council/pdf/iji1_1.pdf#page=2'
    }:site
    const page=source.url.split('#page=')[1]
    shortcut.hidden=host.hidden=false
    host.innerHTML='<div class="fdHead"><strong>'+title+'</strong><span>模式図</span></div>'+
      '<div class="fdArt"><svg viewBox="0 0 340 144" role="img" stroke-linejoin="round" stroke-linecap="round">'+art+'<g class="fdSpot"></g></svg><i aria-hidden="true"></i></div>'+
      '<div class="fdBtns">'+points.map(([label])=>'<button type="button">'+label+'</button>').join('')+'</div>'+
      '<div class="fdLine" aria-live="polite" aria-atomic="true"></div><a class="fdSource" rel="noopener"></a>'
    const ref=host.querySelector('a')
    ref.href=source.url
    ref.textContent=source.source+'｜'+source.updated+'｜'+source.section+(page&&!source.section.includes('PDF')?'・PDF '+page+'頁':'')+' ↗'
    const buttons=host.querySelectorAll('button')
    function select(idx) {
      const [label,x,y,text]=points[idx]
      const flip=(x>170 && x<258) || x<82
      const side=flip?1:-1
      const sprite=host.querySelector('i')
      sprite.style.left=(x+side*55)/3.4+'%'
      sprite.style.top=Math.min(119,Math.max(33,y-15))/1.44+'%'
      sprite.style.setProperty('--facing',-side)
      sprite.className=idx%2?'gen':''
      host.querySelector('svg').setAttribute('aria-label',title+'。赤丸は'+label)
      host.querySelector('.fdSpot').innerHTML='<circle cx="'+x+'" cy="'+y+'" r="16" stroke="white" stroke-width="6" fill="#ffe99255"/><circle cx="'+x+'" cy="'+y+'" r="16" stroke="#bb3926" stroke-width="3" fill="none"/><g transform="translate('+x+' '+y+') scale('+side+' 1)">'+p('M19 0L30 -8V-4H41V4H30V8Z','#ba3728',chalk,1.5)+'</g>'
      host.querySelector('.fdLine').textContent=(idx%2?'ゲン':'ツギ')+'　'+text
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)))
    }
    const aims={inspect:[[0,1.08,.67],[-2.09,.39,.74],[0,.49,.51],[2.09,.74,.732]],bridge:[[1,-.455,.08],[1.81,-.51,.17]]}
    buttons.forEach((b,i)=>b.onclick=()=>{
      select(i)
      const aim=aims[location.hash.split('/')[1]]?.[i]
      if(aim)window.projectField?.aim(aim,points[i][0])
    })
    select(0)
  }
  window.addEventListener('hashchange',render)
  render()
})()
