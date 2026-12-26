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
    if(!host.closest('#diagramPanel'))document.getElementById(narrow.matches ? 'canvasBox' : 'lens').after(host)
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
    forest:['治山・石筋工の断面',hills+p('M-3 21L40 40H107L150 77H216L259 114H326L350 137V148H-3Z',earth)+row(3,i=>'<g transform="translate('+(i*109)+' '+(i*37)+')">'+rect(39,39,58,12,'#b78b55')+circle(102,49,8,steel)+circle(103,36,7,steel)+p('M66 39V14M66 31L54 22M66 27L77 15')+circle(54,22,6,moss)+circle(77,15,7,moss)+circle(65,10,6,moss)+'</g>'),
      ['水平な段',65,39,'frssteps'],['石と埋め土',204,80,'frsback'],['苗木',283,99,'frsplant'],
      ['周辺の植生',34,23,'frssurvey'],['そだ筋工',204,80,'frsbrush'],['積苗工',204,80,'frsturf']],
    water:['水管橋と川・右奥は別の浄水施設の模型',hills+p('M0 70H65L95 126H233L270 71H340V150H0Z',earth)+rect(0,108,340,36,water)+ripples+row(2,i=>rect(83+i*154,66,23,48,steel)+rect(79+i*154,64,31,9,ink))+rect(-2,43,348,22,'#5995a9')+row(4,i=>rect(57+i*76,39,9,30,steel))+rect(242,12,77,22,steel)+row(3,i=>rect(247+i*23,15,17,16,water)),
      ['水管橋',150,55,'川の上を渡る水道の管だよ。点検方法を読むときは、水道施設の状況と、いつ点検するかにも注目しよう。'],
      ['横断する川',186,119,'管に異状が生じたとき、水の供給か横断先に大きな支障を及ぼすおそれがあるかな。第3号の括弧の中まで読もう。'],
      ['浄水施設',279,23,'浄水施設は水道法の第3条第8項に登場するよ。誰の管理に属するかと、除外されるものも確認しよう。']],
    sewer:['道路の下の管と縦の断面・奥は別の処理施設の模型',hills+rect(-1,45,343,105,earth)+rect(-1,37,343,12,ink)+rect(-1,89,343,39,steel)+rect(-1,94,343,29,'#516565')+rect(118,43,53,83,steel)+rect(125,46,39,75,'#516565')+rect(112,34,65,9,ink)+row(4,i=>rect(135,52+i*13,22,3,gold))+rect(-1,115,343,7,water)+rect(195,13,104,22,steel)+row(3,i=>circle(212+i*35,24,10,water)),
      ['排水管',228,102,'道路の下に続く管を見よう。点検の時期や方法を考えるときは、公共下水道等の構造などを踏まえるよ。'],
      ['管の接続部',118,106,'模型だけで対象は決まらないよ。第3号にある「腐食するおそれが大きいもの」として省令で定める排水施設かを原文で確かめよう。'],
      ['処理施設',242,25,'排水施設と、それに接続する処理施設はどこに書かれているかな。下水道法第2条第2号の定義と除外条件を見よう。']],
    river:['護岸の表面と遮水シートAの切り開き',rect(9,14,322,114,earth)+rect(12,16,316,99,steel)+p('M12 49H328M12 82H328M39 16V49M58 49V82M39 82V115M298 16V115','none','#405451')+rect(75,25,97,81,'#718b98')+rect(167,25,107,81,'#536f80')+rect(158,25,14,81,gold)+rect(258,25,16,81,gold)+p('M75 25H147L110 106H75Z','#dcdad1')+p('M12 123L29 105L54 121L77 110L107 121L140 106L164 124L201 108L233 120L263 110L300 122L328 110V133H12Z','#777d75'),
      ['一般部',165,65,'rivoverlap'],['端部の取付部',266,65,'rivedge'],['ブロック',31,64,'rivblock'],['目地',298,61,'rivjoint'],['根固め',144,121,'rivtoe'],['被覆材',100,47,'rivmaterial']],
    disaster:['護岸の欠損と背後地（架空の被災例）',hills+rect(-2,42,346,22,moss)+rect(-2,46,346,10,'#74837d')+rect(-2,64,346,54,earth)+p('M0 64H112L135 82L108 87L93 116H0ZM340 64H211L227 82L204 93L213 116H340Z',steel)+p('M0 83H121M0 98H100M236 83H340M219 98H340')+p('M0 114H104L121 110L161 120L219 113H342V146H0Z',water),
      ['護岸の欠損',163,93,'fldloss'],['背後の民家',236,25,'fldland'],['被災記録',121,106,'fldrecord'],['進入路',83,51,'fldaccess'],['大型土のう',156,98,'fldbag'],['監視カメラ',98,36,'fldwatch']],
    mountain:['山道の落石防護柵・法枠工・縦排水',hills+ground(114)+p('M1 39L162 27L328 21V116H1Z',moss)+p('M124 42l15 -8 17 10 -5 13 -22 1Z','#83756b')+row(5,i=>p('M17 '+(69+9*i)+'h126','none','#3e5252',1.8))+row(3,i=>rect(9+i*63,103,17,12,steel)+rect(15+i*63,63,6,44,'#658684'))+row(5,i=>p('M'+(179+i*29)+' 34L'+(166+i*29)+' 111','none',steel,5)+p('M'+(179-i*3.25)+' '+(34+19*i)+'h116','none',steel,5))+p('M315 35L301 110H339','none',steel,12)+p('M315 35L301 110H339','none',water,6),
      ['支柱の基礎',78,109,'mtnbase'],
      ['ワイヤロープ',107,87,'mtnwire'],
      ['法枠工',235,53,'mtngrid'],
      ['縦排水',306,78,'mtndrain'],
      ['斜面の石',139,46,'mtnground'],
      ['枠の中',245,83,'mtninfill']],
    sabo:['砂防・完成例と打込み前',hills+p('M15 50H62V64H112V79H172V64H222V50H275V97H15Z',steel)+p('M87 93L48 137H239L201 93Z',steel)+p('M116 79H168L190 132H91Z',water)+p('M75 85H90L60 128H41ZM197 85H212L248 128H229Z',steel)+rect(41,121,206,14,steel)+rect(251,63,87,75,earth)+p('M252 84L276 100L289 92L301 115H321L337 88V137H252Z','#8b877e')+p('M296 107H326L321 115H301Z',water),
      ['岩盤の表面',276,100,'sabdig'],['くぼみ',311,112,'sabclean'],
      ['本体',86,74,'sabscope'],['側壁',219,109,'sabwall'],['水叩き',105,105,'sabfloor'],['副堰堤',145,127,'sabsub']],
    patrol:['道路巡回・直轄国道',hills+ground(110)+rect(-3,109,348,17,'#687e7d')+p('M1 118h29m22 0h29m22 0h29m22 0h29m22 0h29m22 0h29m22 0h29','none',chalk,2)+p('M19 99V78L30 64H77L96 79H110V99Z',gold)+p('M39 69H56V78H32ZM61 69H75L86 78H61Z',chalk)+rect(46,59,21,5,'#ffa34e')+circle(39,101,8,ink)+circle(91,101,8,ink)+worker(168,108)+p('M235 108l8 -14 21 -8 16 -18 19 13 19 27Z','#98aaa1')+p('M225 49l-5 11m27 -16 -6 15m31 -19 -4 11m38 -8 -7 14m25 0 -5 12','none','#4389ad',3),
      ['通常巡回',65,82,'主にパトロールカーなどで、道路の異状や利用状況を確認するよ。'],
      ['定期巡回',169,85,'徒歩で道路施設の状態などを確認するよ。'],
      ['異常時巡回',277,91,'豪雨や地震などの際は、施設の被災状況や通行できるかを把握するよ。']],
    road:['側溝の縦断図',ground(109)+row(4,i=>'<g transform="translate('+(i*73+20)+' '+(48+i*10)+') rotate(7.8)">'+rect(0,0,74,55,steel)+rect(0,26,74,17,water)+p('M3 43H71','none',ink,3)+'</g>')+p('M38 81L279 114l-9 -6m9 6 -11 3','none','#146681',2.8),
      ['水路の底',257,124,'青い矢印の先が下流だよ。下流側または低い側から据えて、底面は滑らかな一様の勾配にするよ。'],
      ['継目',87,95,'プレキャストＵ型側溝では、継目の段差、付着、水密性に着目しよう。']],
    inspect:['鋼桁橋の側面と桁の間',hills+ground(127)+rect(5,78,19,52,steel)+rect(316,78,19,52,steel)+rect(8,54,324,10,steel)+rect(12,64,316,16,'#527887')+rect(22,123,295,10,water)+row(2,i=>rect(71+i*166,85,35,43,steel)+rect(61+i*166,85,55,9,steel)+rect(78+i*166,80,21,5,gold))+worker(298,125)+p('M10 54V41H330V54M80 41V54M172 41V54M258 41V54'),
      ['上部構造',203,69,'主桁と床版はどこにあるかな。手引きの表4.7で、上部構造の役割と部材の例を見比べよう。'],
      ['下部構造',88,106,'この模型では橋脚に寄ったよ。手引きの表4.7で下部構造の欄を確認しよう。'],
      ['桁の下',170,103,'この橋の下は川だね。道路をまたぐ場合と、様式1の路下条件の欄を比べよう。'],
      ['支承部',254,82,'桁と橋脚の間が見えるかな。直轄要領の支承部・支点部の例で、腐食と機能の関係を読もう。'],
      ['桁端',24,77,'支承の上で、主桁の縦の板と下の板が交わる部分を見よう。直轄要領の主桁の例と照らし合わせてね。'],
      ['床版下面',136,63,'桁の間を見上げよう。直轄要領の写真と説明で、ひびわれの広がりと湿り方を一緒に読もう。']],
    bridge:['橋台の既製杭',ground(70)+p('M0 125Q108 111 175 118T340 110V145H0Z','#bd976b')+rect(41,53,120,23,steel)+rect(73,31,27,22,steel)+rect(100,34,224,15,'#718c8a')+row(3,i=>rect(56+i*38,76,13,42,steel)),
      ['杭先端',138,116,'対象は埋込み工法で、先端処理がセメントミルク噴出撹拌方式またはコンクリート打設方式の場合だよ。'],
      ['支持層',243,122,'その工法では、杭先端が設計上の支持層付近に達した時点で、支持層を確認するよ。']],
    newroad:['路床盛土の断面',ground(118)+p('M0 118L60 65H280L340 118Z',earth)+p('M29 94H311M43 80H297M13 108H327','none','#b68250')+circle(170,86,32,steel)+circle(170,86,22,chalk)+p('M100 44v25l-6 -8m6 8 6 -8M240 44v25l-6 -8m6 8 6 -8','none',ink,3),
      ['管渠',170,86,'道路を横切る管を断面で見ているよ。管に偏った圧力がかからないようにするんだ。'],
      ['両側の盛土',240,76,'管渠の両側から盛土をして、締め固めるよ。']],
    dam:['ダムの下流面と打込み前の区画（右）',hills+ground(125)+p('M14 38H206L224 121H7Z',steel)+rect(10,34,201,7,ink)+rect(73,25,72,16,steel)+rect(78,40,61,26,'#35566d')+p('M78 66H139L161 121H60Z','#dadbd0')+p('M90 40V66L77 121M102 40V66L99 121M115 40V66L120 121M127 40V66L143 121M74 67L56 121M143 67L165 121','none',ink,3)+rect(234,37,98,78,'#e8e4d4')+p('M240 80H312L327 104H241Z',steel)+rect(240,56,72,23,'#557177')+row(3,i=>p('M'+(283+11*i)+' 59V97','none','#7f4433',3)),
      ['打継目',262,92,'dmxjoint'],['鉄筋と型枠',302,73,'dmxsteel'],['天端',42,36,'dmxcrest'],['ゲート',109,54,'dmxgate'],['導流部',117,89,'dmxchute'],['堤体',179,82,'dmxface']],
    land:['傾斜地での盛土の断面例',hills+ground(123)+p('M0 39H51V48H80V69H110V90H139V123H0Z','#896240')+p('M51 39H256L320 123H139V90H110V69H80V48H51Z','#ce9f6b')+p('M80 48H263M80 69H279M110 90H295','none','#734e27',1.4)+p('M139 101H303L310 111H139Z','#9bafb2')+row(16,i=>circle(146+i*10,106,2.3,chalk))+rect(129,15,61,14,gold)+rect(137,2,20,18,ink)+circle(140,31,8,steel)+circle(179,31,8,steel),
      ['層と締固め',193,58,'土を一層ずつ盛る場面だよ。施行令第7条のイで、層の厚さと締め固める時点を読もう。'],
      ['透水層',235,106,'灰色の粒が透水層の例だよ。ロで、盛土の中に浸透した水をどうするための層か確認しよう。'],
      ['段切り',109,83,'黄色い線は元の地盤と盛土の境目だよ。第2号の「著しく傾斜している土地」と「段切りその他の措置」に注目しよう。']],
    city:['都市施設の例',hills+ground(121)+rect(135,14,61,132,'#5c6b73')+row(7,i=>rect(164,19+i*19,3,11,chalk))+row(5,i=>rect(139+i*11,93,7,17,chalk))+rect(20,95,105,24,moss)+rect(49,61,8,44,earth)+circle(53,53,23,moss)+rect(95,69,5,34,earth)+circle(97,57,18,'#609558')+rect(214,63,105,53,steel)+p('M214 63a52 13 0 1 1 105 0a52 13 0 1 1 -105 0Z',chalk)+p('M214 110Q261 130 319 110V118H214Z',water),
      ['道路',161,81,'道路は交通施設の一例だよ。この道が都市計画に定められているかは、別に確認しよう。'],
      ['公園',73,80,'公園と緑地は公共空地の例だよ。第2号にあるほかの施設と比べてみよう。'],
      ['水道',266,69,'水道や下水道は第3号に出てくるよ。供給施設と処理施設をまとめて読もう。']],
    park:['遊具とその周囲',hills+ground(121)+p('M42 120L71 53H117V120M50 100H71M60 80H71M71 53V120','none',ink,5)+p('M110 53C150 53 145 109 193 109V119C138 119 143 66 110 66Z',gold)+rect(265,69,10,52,earth)+p('M261 98Q220 93 239 65Q249 28 281 45Q318 53 302 72Q312 104 261 98Z',moss)+worker(203,119)+p('M135 130H250l-9 -4m9 4 -9 4','none','#19684c',3),
      ['利用者の動線',202,113,'長く使ってきた遊具では、子どもが走る経路など、周りの条件が変わっていないかも見よう。'],
      ['植栽と見通し',264,75,'植栽によって見えにくくなった範囲がないか、周りにも目を向けよう。'],
      ['遊具の部材',116,55,'この部材だけでなく、どんな点検があるかも見よう。初期・日常・定期・精密の違いは指針の本文にあるよ。']],
    tunnel:['トンネルの掘削断面',rect(-2,-2,344,148,earth)+p('M63 127V101Q62 42 142 33L171 31L189 13L218 21L226 38Q276 57 277 101V127Z',gold)+p('M63 127V101C63 4 277 4 277 101V127Z',chalk)+p('M75 115H265','none',steel,2),
      ['設計断面',67,89,'白い部分が設計断面の例だよ。輪郭をたどって、地山をゆるめないという原文を確認しよう。'],
      ['余掘',201,27,'黄色い部分は設計断面を超えて掘ったところ。余掘を少なくし、生じたときは適切な処理が必要だよ。']],
    pond:['ため池の断面と洪水吐流入部の拡大図',hills+ground(123)+rect(-2,63,172,60,water)+ripples+p('M68 124L141 43H194L318 124Z',earth)+rect(49,101,270,15,steel)+p('M54 108H319','none','#438da9',4)+rect(225,5,107,49,water)+p('M231 49H257V27H301V49H327','none',steel,8)+p('M262 17l29 8m-19 -5l12 -4','none','#84542b',3),
      ['堤体',176,70,'堤体の沈下や、せり出しがないかに着目しよう。'],
      ['樋管の周り',280,108,'樋管は水を通す管だよ。堤体と接するところで水が漏れていないかを見よう。'],
      ['洪水吐の流入部',277,23,'池側から流入口の周りを見よう。流木や枯れ枝、竹、ごみはないかな？']],
    design:['図面・模型と積算資料',rect(0,108,340,36,earth)+rect(9,6,137,68,steel)+rect(12,10,131,60,chalk)+rect(24,23,100,6,ink)+row(4,i=>rect(25+i*31,30,4,18,ink))+rect(24,107,102,8,ink)+row(4,i=>rect(27+i*31,115,5,16,ink))+rect(201,8,110,73,ink)+rect(206,13,100,63,chalk)+row(3,i=>rect(212,20+i*18,75,6,steel))+rect(214,102,88,37,chalk)+row(4,i=>rect(221,106+i*8,76,2,ink)),
     ['設計図面',56,30,'officeplan'],['橋の模型',65,113,'officereview'],['直接工事費',263,39,'officecost'],['数量総括表',254,119,'officebill']],
    documents:['工事に関する書類と記録',rect(0,106,340,38,earth)+rect(11,6,127,76,steel)+row(9,i=>rect(15+i*13,15,10,58,i%2?chalk:ink))+rect(47,92,61,37,ink)+circle(71,110,16,steel)+circle(71,110,8,ink)+rect(196,8,110,73,ink)+rect(201,13,100,63,chalk)+row(4,i=>rect(208,20+i*14,75,5,steel))+rect(204,99,95,39,chalk)+row(4,i=>rect(211,104+i*8,77,2,ink)),
     ['書類棚',75,46,'officearchive'],['工事写真',71,111,'officepicture'],['情報共有',248,41,'officeshare'],['提出様式',252,118,'officeformat']],
    drone:['写真測量の機体と対象地',rect(0,95,340,49,earth)+rect(174,74,166,26,earth)+rect(203,51,137,24,earth)+rect(53,34,52,19,chalk)+rect(30,38,96,5,steel)+rect(17,29,35,4,ink)+rect(107,29,35,4,ink)+circle(78,57,8,ink)+rect(64,103,30,30,chalk)+rect(64,103,15,15,ink)+rect(79,118,15,15,ink)+rect(240,86,69,46,ink)+row(5,i=>row(9,j=>circle(246+j*7,97+i*6+4*Math.sin(j*.6),1.5,chalk))),
      ['機体とカメラ',77,42,'uavbody'],['対空標識',78,117,'uavtarget'],['撮影対象',231,58,'uavcloud'],['三次元点群',272,109,'uavcalc']],
    traffic:['輸送する車両と通行空間',rect(0,0,340,144,earth)+rect(225,0,115,144,steel)+row(4,i=>rect(278,i*44,4,22,chalk))+rect(10,29,103,41,'#216476')+rect(112,33,37,50,chalk)+rect(120,41,24,18,ink)+rect(14,70,132,12,steel)+row(3,i=>circle([30,55,124][i],81,10,ink))+rect(13,105,117,22,chalk)+row(5,i=>rect(19+i*21,106,9,20,'#cf573c'))+circle(191,46,10,ink)+rect(182,59,20,27,'#dd9e21')+rect(183,86,6,26,ink)+rect(195,86,6,26,ink),
      ['運搬車両',81,46,'haul'],['工事の標示',75,115,'consult'],['交通誘導',191,64,'guide'],['通行空間',271,79,'clear']],
    safety:['研修会場と工事現場の境界',rect(0,105,340,39,earth)+rect(26,12,112,57,'#175348')+rect(50,21,5,27,chalk)+rect(39,33,27,5,chalk)+row(3,i=>rect(77,25+i*10,46,3,chalk))+rect(12,83,53,34,chalk)+rect(98,81,51,33,chalk)+rect(181,19,6,116,steel)+p('M170 19L335 37','none',ink,2)+row(9,i=>rect(193+12*i,66,3,62,steel))+rect(213,77,53,23,'#a4482a')+circle(312,77,9,ink)+rect(304,90,16,27,'#dd9e21'),
      ['施工計画書',36,96,'plan'],['研修ボード',84,36,'training'],['実施の記録',123,96,'record'],['架空線',195,22,'wire'],['立入禁止',236,89,'gate'],['安全巡視',312,101,'patrol']],
    machines:['掘削と舗装の機械',rect(0,110,340,34,earth)+row(2,i=>rect(13+73*i,92-7*i,45+16*i,17+7*i,ink)+rect(20+69*i,68-14*i,29+16*i,23+6*i,'#e6af47')+p('M'+(40+77*i)+' '+(76-i*14)+'l19 -32 l18 40','none','#d18f32',7))+rect(162,68,53,29,steel)+rect(165,96,49,12,ink)+row(2,i=>rect(231+57*i,60,36,25,'#e6af47')+circle(249+i*57,92,17,i?ink:steel)),
      ['バックホウ・小',36,75,'表の指定番号8、307Bは山積0.28 m³、平積0.21 m³だよ。上下の行を対で読もう。'],
      ['バックホウ・大',108,66,'指定番号14の320Bは山積0.8 m³、平積0.6 m³。比べるときは山積同士、平積同士だよ。'],
      ['フィニッシャ',190,82,'転圧コンクリートの敷均しだよ。アスファルトフィニッシャの前に「所要の品質を確保できる」とあるね。'],
      ['鉄輪ローラ',249,91,'模型の鉄輪を見てみよう。原文は振動ローラなどを挙げ、表面の平坦性と所定の密度の両方を求めているよ。'],
      ['タイヤローラ',306,91,'タイヤローラも締固めに挙がるよ。原文にはこの展示順に使うという指定はないよ。']],
    coast:['岸と沖の施設を見分ける',rect(-2,0,344,144,water)+ripples+rect(-2,118,344,26,earth)+rect(61,51,32,69,steel)+row(6,i=>rect(62,52+i*11,30,10,'#dad7c8'))+rect(87,94,12,12,steel)+p('M71 74L73 79L70 81L76 84','none',ink,2)+row(9,i=>circle(50+i*9,25,6,steel))+rect(161,0,3,144,chalk)+p('M185 119V30H266','none',steel,11)+rect(217,62,12,58,steel)+rect(200,53,46,10,steel)+rect(280,75,37,44,'#aaaba0')+row(7,i=>rect(282,78+i*6,32,2,chalk)),
      ['突堤の被覆材',93,98,'右の法面にあるブロックを隣と見比べよう。表4.6の「移動・沈下・散乱」に注目するよ。'],
      ['ブロックの破損',73,79,'天端の細い線はひび割れを表す模型だよ。表4.6でブロック破損の欄を読もう。'],
      ['離岸堤',85,25,'沖の堤体を見よう。表4.3ではブロックの移動・沈下・散乱と破損を分けているよ。注1も確認しよう。'],
      ['防波堤',238,30,'奥にある長い堤が防波堤。港湾法では外郭施設の欄に載っているよ。突堤も同じ号にあるね。'],
      ['桟橋',223,72,'杭の上に床が見えるのがこの模型の桟橋だよ。港湾法第2条第5項第3号の係留施設を見よう。'],
      ['船揚場',299,89,'水面へ下がる斜路があるのがこの模型の船揚場だよ。港湾法では桟橋と同じ係留施設の欄にあるね。']]
  }
  const aims=window.fieldParts3D={design:[[-2.62,1.84,-.897],[-2.421,1.375,1.851],[2.538,2.015,-.968],[2.482,1.185,1.829]],documents:[[-2.55,1.71,-.607],[-2.495,1.23,2.45],[2.538,2.015,-.968],[2.482,1.185,1.829]],drone:[[-1.44,2.84,-.72],[-2.62,.03,1.4],[1.145,1.913,-6.909],[2.716,1.304,1.898]],traffic:[[-2.952,1.693,-1.07],[-2.83,.792,1.726],[1.155,1.277,.738],[4.492,.078,.573]],safety:[[-3.394,1.319,1.544],[-.592,1.916,-1.192],[3.397,1.046,1.109],[.724,4.518,-.61],[.679,1.267,-.119],[2.187,1.168,.926]],machines:[[-1.388,.271,.45],[3.823,.384,.675],[-3.2,.944,.31],[.991,.391,.731],[4.23,.411,.834]],coast:[[1.109,.079,.14],[-.231,.438,-1.188],[2.894,.038,-7.663],[1.386,.642,-7.03],[-.859,.125,-.21],[2.41,-.187,2.664]],land:[[.222,1.054,1.457],[1.383,.295,1.477],[-1.278,.618,1.489]],park:[[.51,.07,2.766],[2.557,.876,.031],[-.882,1.562,.018]],city:[[0,.059,-3.196],[-2.981,.745,-1.25],[2.525,1.205,.164]],tunnel:[[0,1.31,.016],[.472,2.81,.049]],road:[[1.07,.111,.86],[0,.355,.591]],newroad:[[-.372,.667,1.726],[.936,.55,1.576]],patrol:[[-1.248,.89,-2.042],[1.156,.675,2.559],[.24,.482,-1.345]],dam:[[-.54,.567,.18],[.638,1.12,.924],[-2.09,2.431,-.928],[0,2.024,-.761],[.02,.754,-.012],[2.62,1.05,-.378]],pond:[[.43,.839,.137],[.843,.227,1.75],[-1.55,1.17,-2.759]],water:[[.15,1.38,.32],[1.112,-.157,1.541],[4.26,1.891,-9.3]],sewer:[[1.38,.442,.188],[-.586,.493,.129],[1.17,2.176,-6.47]],river:[[.018,.916,-.263],[1.623,.916,-.263],[-2.6,1.043,-.41],[2.197,.899,-.271],[-1.28,-.041,1.02],[-.48,.943,-.242]],disaster:[[.07,.9,-.61],[2.15,2.935,-6.66],[-1.29,.474,.268],[-2.88,2,-3.18],[.09,.911,.694],[-1.964,3.539,-1.467]],forest:[[1.72,1.609,-1.093],[.015,.913,.621],[1.002,.857,1.114],[-1.752,2.961,-2.674],[.015,.913,.621],[.015,.913,.621]],mountain:[[-2.27,.152,.579],[-1.286,1.026,.463],[1.968,2.183,-2.398],[4.274,1.338,-1.532],[-3.395,1.885,-2.424],[2.429,1.069,-1.257]],sabo:[[-.98,-.04,.12],[0,-.079,.32],[-1.72,1.396,-.411],[1.424,.825,1.254],[-1.105,.155,1.29],[1.067,.605,2.578]],inspect:[[1.296,1.084,.677],[-2.09,.295,.791],[.854,.416,.53],[2.09,.738,.732],[-4.426,.858,.635],[-.248,1.368,.305]],bridge:[[1,-.455,.08],[1.81,-.51,.17]]}
  // 町の検索は図解と同じ名称から該当する立体の注目箇所へ移る。
  window.hillPartIndex=Object.entries({inspect:'橋梁点検 道路橋 定期点検',design:'庁舎 設計 積算 図面 数量',documents:'庁舎 書類 記録 提出',drone:'ドローン 測量 UAV 写真 点群',traffic:'交通規制 交通安全管理 ダンプトラック 運搬路',safety:'安全管理 安全講習 訓練 教育 門扉 現場',machines:'建設機械 掘削 舗装 バケット容量',coast:'海岸 河口 港 港湾 係留施設 外郭施設',land:'造成 盛土 宅地造成 ローラー 傾斜地 砂利 地盤',park:'都市公園 遊具 すべり台 安全点検',city:'都市計画法 都市施設 交通施設 公共空地 供給施設 処理施設',tunnel:'道路トンネル 掘削断面 坑口',road:'道路工事 側溝 排水',newroad:'新設道路 路床 締固め 盛土',patrol:'道路巡回 直轄国道 巡回',dam:'ダム コンクリート 打込み前 洪水吐き',pond:'ため池 状態チェック 点検',water:'上水 水道 給水 点検 上水施設',sewer:'下水 下水道 管路 点検 下水施設',river:'河川 護岸 遮水シートA 止水材',disaster:'災害復旧 被害調査 中小河川 応急仮工事 護岸欠損',mountain:'山道 落石防護柵 法面保護 排水工',sabo:'砂防 コンクリート堰堤 基礎岩盤',forest:'治山 山腹工 石筋工'}).flatMap(([key,group])=>
    scenes[key].slice(2).map(([name],index)=>({key,group,name,index})))
  function render(){
    const [,route,id]=location.hash.match(/^#(field)\/([^/?]+)/)||[]
    const site=route && sites.find(s=>s.id===id)
    shortcut.hidden=host.hidden=true
    host.replaceChildren()
    if((id==='water'||id==='sewer')&&!window.conduitSources?.laws?.[id])return
    if(id==='dam'&&!window.damPages)return
    if(id==='river'&&!window.riverPages)return
    if(id==='disaster'&&!window.floodPages)return
    if(id==='forest'&&!window.forestPages)return
    if(id==='sabo'&&!window.saboPages)return
    if(id==='mountain'&&!window.mountainPages)return
    if(id==='inspect'&&!window.periodicSources)return
    const office=id==='design'||id==='documents'
    if(office&&!window.officePages)return
    if(id==='drone'&&!window.uavPages)return
    if((id==='traffic'||id==='safety')&&!window.protectionPages)return
    if(id==='machines'&&!window.machineDocs)return
    if(!site || !scenes[id] || !window.copies?.[site.url])return
    const [title,art,...points]=scenes[id]
    const source=id==='patrol'?{
      source:'国土交通省『国が管理する一般国道及び高速自動車国道の維持管理基準（案）』',
      updated:'令和8年12月',section:'3.1（1）1）〜4）',url:'https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page=2'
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
      if(id==='water'||id==='sewer'){
        const law=window.conduitSources?.laws?.[id]
        ref.href=idx===2?law.url:source.url
        if(idx===2){
          ref.textContent=law.law+' '+(id==='water'?'第3条第8項':'第2条第2号')+' ｜ 施設の定義・e-Gov'
          ref.dataset.definition=id;delete ref.dataset.inspectionClause
        }else{
          delete ref.dataset.definition
          ref.dataset.inspectionClause='第1項第'+(idx+2)+'号'
          ref.textContent=(id==='water'?'水道法施行規則 第17条の2':'下水道法施行令 第5条の12')+' '+ref.dataset.inspectionClause+' ｜ '+(idx?'点検頻度の対象':'点検の時期と方法')
        }
      }
      if(['road','newroad','patrol'].includes(id)){
       ref.dataset.roadPart=String(idx+1)
       ref.textContent=id==='road'?'関東地方整備局　共通仕様書 10-1-10-3 第'+(idx+1)+'項 ・ PDF 7頁':
        id==='newroad'?'関東地方整備局　共通仕様書 1-2-4-4 第2項 ・ PDF 52頁':
        '国土交通省　直轄国道の維持管理 3.1（1）'+(idx+1)+'） ・ PDF 2頁'
      }
      if(id==='tunnel')ref.textContent='関東地方整備局　共通仕様書 10-6-3-2 第1項 ・ PDF 61頁'
      if(id==='inspect'){
       const k=window.inspectionDesk.index[idx],r=window.periodicSources[k]
       ref.href=r.url;ref.dataset.periodicIndex=k;ref.textContent=window.inspectionDesk.caption(k)
      }
      if(office||id==='traffic'||id==='safety'||id==='drone'){
       const r=(office?window.officePages:id==='drone'?window.uavPages:window.protectionPages)[text]
       ref.dataset.guardKey=text;ref.href=r.url;ref.textContent=(office?r.publisher+'　':id==='drone'?'国土地理院　':'関東地方整備局　')+r.label+' ・ PDF '+r.page+'頁'
      }
      if(id==='machines'){
       const k=['small','large','spread','roll','roll'][idx],r=window.machineDocs.pages[k]
       ref.dataset.machineKey=k;ref.href=r.url
       ref.textContent=idx<2?'国交省　低騒音型の指定表　'+r.model+' ・ PDF 1頁':'関東地方整備局　'+r.label+' ・ PDF 106頁'
      }
      if(id==='coast'){
       const k=['','','','outer','moor','moor'][idx],row=window.coastDocs?.laws[k]
       delete ref.dataset.marineLaw
       if(row){
        ref.href=row.url;ref.dataset.marineLaw=k;ref.textContent=row.label+' ・ e-Gov'
       }else{
        const detached=idx===2
        ref.href=source.url.split('#')[0]+'#page='+(detached?49:50)
        ref.textContent='海岸保全施設維持管理マニュアル　'+(detached?'表4.3 ・ PDF 49頁':'表4.6 ・ PDF 50頁')
       }
      }
      if(id==='land'){
       const part=['第1項第1号イ','第1項第1号ロ','第1項第2号'][idx]
       ref.dataset.landKey='order7';ref.dataset.landPart=part
       ref.textContent='盛土規制法施行令 第7条'+part+' ・ e-Gov'
      }
      if(id==='city'){
       ref.href=site.lawUrl+'#Mp-At_11'
       ref.dataset.cityClause='第1項第'+(idx+1)+'号'
       ref.textContent='都市計画法 第11条'+ref.dataset.cityClause+' ・ e-Gov'
      }
      if(id==='park'){
       ref.textContent=idx===2?'国交省　遊具指針 4-3（1）・ 冊子43頁（PDF 49頁）':'国交省　遊具指針 ③安全点検の重要性 ・ PDF 19〜20頁'
       ref.href=idx===2?source.url.split('#')[0]+'#page=49':source.url
      }
      if(id==='pond')ref.textContent='農林水産省　ため池管理マニュアル 1.1 '+['⑥','⑦','③'][idx]+' ・ 冊子1頁（PDF 3頁）'
      if(['mountain','sabo','forest','disaster','river','dam'].includes(id)){
       const entry=(id==='dam'?window.damPages:id==='river'?window.riverPages:id==='disaster'?window.floodPages:id==='forest'?window.forestPages:id==='sabo'?window.saboPages:window.mountainPages)[text]
       ref.href=entry.url;ref.dataset.guardKey=text;ref.dataset.site=id
       ref.textContent=entry.clause+'　'+entry.short+' ・ PDF '+entry.page+'頁'
      }
      if(id==='disaster'){
       const diagram=host.querySelector('.fdArt svg')
       diagram.querySelector('.floodFace')?.remove()
       const house=rect(210,22,53,20,'#ecd9b7')+p('M204 22L236 7L269 22Z',steel)+rect(218,27,11,10,steel)+rect(242,27,12,15,steel)
       const overlay=idx>=4?row(3,i=>row(4,j=>rect(122+i*5+j*18,102-i*14,17,13,'#495759'))):''
       const lens=idx===5?rect(92,31,3,34,steel)+rect(88,29,19,10,'#326458'):''
       diagram.querySelector('.fdSpot').insertAdjacentHTML('beforebegin','<g class="floodFace">'+house+overlay+lens+'</g>')
      }
      if(id==='forest'){
       const alt=idx>=4,info=host.querySelector('.fdHead strong')
       info.textContent=alt?'治山・'+label+'の背後にある埋め土':'治山・石筋工の断面'
       const face=host.querySelector('.fdArt svg')
       face.querySelectorAll('circle:not(.fdSpot *)').forEach(o=>o.style.opacity=alt?'0':'1')
       face.querySelector('.rowFront')?.remove()
       if(alt)face.querySelector('.fdSpot').insertAdjacentHTML('beforebegin','<g class="rowFront">'+row(3,i=>'<g transform="translate('+(101+i*109)+' '+(45+i*37)+')">'+(idx===4?row(9,q=>circle(4*Math.cos(q*2.4),q-4,2,'#80532d')):rect(-6,-6,12,12,earth)+rect(-6,-8,12,4,'#698935'))+'</g>')+'</g>')
      }
      const flip=(x>170 && x<258) || x<82
      const side=flip?1:-1
      const sprite=host.querySelector('i')
      sprite.style.left=(x+side*55)/3.4+'%'
      sprite.style.top=Math.min(119,Math.max(33,y-15))/1.44+'%'
      sprite.style.setProperty('--facing',-side)
      sprite.className=idx%2?'gen':''
      host.querySelector('svg').setAttribute('aria-label',title+'。赤丸は'+label)
      host.querySelector('.fdSpot').innerHTML='<circle cx="'+x+'" cy="'+y+'" r="16" stroke="white" stroke-width="6" fill="#ffe99255"/><circle cx="'+x+'" cy="'+y+'" r="16" stroke="#bb3926" stroke-width="3" fill="none"/><g transform="translate('+x+' '+y+') scale('+side+' 1)">'+p('M19 0L30 -8V-4H41V4H30V8Z','#ba3728',chalk,1.5)+'</g>'
      host.querySelector('.fdLine').textContent=(idx%2?'ゲン':'ツギ')+'　'+(id==='dam'?window.damPages[text].tip:id==='river'?window.riverPages[text].tip:id==='disaster'?window.floodPages[text].tip:id==='forest'?window.forestPages[text].tip:id==='sabo'?window.saboPages[text].tip:id==='mountain'?window.mountainPages[text].tip:office?window.officePages[text].tip:id==='drone'?window.uavPages[text].tip:(id==='traffic'||id==='safety')?window.protectionPages[text].tip:text)
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)))
    }

    buttons.forEach((b,i)=>b.onclick=()=>{
      select(i)
      const aim=aims[location.hash.split('/')[1]]?.[i]
      if(aim)window.projectField?.aim(aim,points[i][0],['inspect','mountain','sabo','forest','river','disaster','water','sewer','dam','pond','road','newroad','patrol','tunnel','park','city','land','coast','machines','traffic','safety','drone','design','documents'].includes(id))
    })
    select(0)
  }
  window.addEventListener('hashchange',render)
  render()
})()
