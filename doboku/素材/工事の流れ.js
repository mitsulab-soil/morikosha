;(()=>{
 const k='関東地方整備局　土木工事共通仕様書（令和8年3月改定）を採用した場合'
 const rows=[
 ['現地調査','設計に必要な現地の状況を把握する','設計業務等の受注者が現地踏査を行う規定を確認します。','000943260.pdf#page=27','第1202条','関東地方整備局　設計業務等共通仕様書（令和8年4月版）冊子1-23・PDF27頁','工種とゾーン.html#survey','調査・測量'],
 ['設計・積算','予定価格をどう作成するか','発注者の責務として、仕様書・設計書と労務や資材の取引価格、施工の実態などの扱いを確認します。','417AC1000000018.xml#Mp-At_7','予定価格の作成','品確法 第7条第1項第1号','index.html#field/design','設計・積算の現場'],
 ['発注・契約','受注者決定後の施工計画へ','工事着手前または施工方法が確定した時期に、受注者が監督職員に施工計画書を提出する規定です。入札手続は所属先で確認します。','508.pdf#page=7','1-1-1-6',k+'　冊子1-7・PDF7頁','index.html#ref/1-1-1-6','施工計画書'],
 ['打合せ・立会い','どの時点で立会いが必要か','設計図書に従って監督職員の立会いが必要な場合、受注者はあらかじめ立会依頼書を提出します。','510.pdf#page=2','3-1-1-4',k+'　冊子3-2・PDF2頁','index.html#field/documents','提出書類'],
 ['現場施工','法面吹付工の例を6工程で見る','岩盤の処理、補強用金網、吹付け、打継ぎと仕上がりを順に照合します。','510.pdf#page=163','3-2-14-3',k+'　冊子3-163〜164・PDF163〜164頁','法面対策の手引き.html#construction','3Dで通して再生'],
 ['完成検査','通知書と検査要件を照合する','工事完成通知書の提出方法と、提出に当たって満たすべき要件を読みます。','508.pdf#page=17','1-1-1-24',k+'　冊子1-17・PDF17頁','index.html#ref/1-1-1-24','完成検査の条項'],
 ['完成図書','供用後に必要な情報を引き継ぐ','施設管理者が保有すべき資料について、工事完成図や工事管理台帳などの納品に関する規定を確認します。','510.pdf#page=5','3-1-1-7',k+'　冊子3-5・PDF5頁','index.html#ref/3-1-1-7','工事完成図書'],
 ['維持管理','巡回・点検へ','国管理の国道での通常・定期・異常時の巡回区分を確認します。自治体の路線は所属先の規程を確認してください。','iji_kijun202612.pdf#page=2','3.1 道路巡回','国交省　国が管理する一般国道及び高速自動車国道の維持管理基準（案）令和8年12月・冊子／PDF2頁','index.html#field/patrol','道路巡回']]
 const page='<path d="M39 11h54v56H39z" fill="#fffefa"/><path d="M49 22h34m-34 9h28m-28 9h34m-34 9h20"/>'
 const icon=[
 '<path d="M6 63L46 14L96 63Z" fill="#88ad78"/><path d="M88 31L69 70M88 31L104 70M88 31V70"/><rect x="76" y="21" width="24" height="14" fill="#ffb640"/>',
 page+'<path d="M17 65L58 18V65Z" fill="#ffdb6e"/><path d="M36 57L50 41V57Z" fill="white"/>',
 page+'<path d="M66 60L69 48L99 18L108 27L78 57Z" fill="#e7ae4a"/>',
 '<path d="M24 47H96V67H24Z" fill="#dfaa68"/><circle cx="35" cy="30" r="13" fill="#ffcb78"/><circle cx="84" cy="30" r="13" fill="#ffcb78"/><path d="M18 28H52M68 28H101M52 55H71"/>',
 '<path d="M6 13H46L90 67H6Z" fill="#ae8f6c"/><path d="M25 13L69 67M42 13L87 67M35 27H52M46 41H64M58 55H75M84 13L104 66" stroke="#e4e4cf" stroke-width="4"/>',
 page+'<path d="M52 45L67 57L106 17" stroke="#368050" stroke-width="9"/>',
 '<path d="M15 20H55L65 29H105V67H15Z" fill="#e2a839"/>'+page+'<path d="M15 67L24 35H112L104 67Z" fill="#ffd876"/>',
 '<path d="M5 61H112M20 48H88L71 36H44Z" fill="#ffce5a"/><rect x="16" y="46" width="81" height="14" fill="#ffbf36"/><circle cx="33" cy="61" r="7" fill="#364c4c"/><circle cx="78" cy="61" r="7" fill="#364c4c"/><path d="M47 33H65" stroke="#db5a25" stroke-width="6"/>']
 const art=i=>'<svg viewBox="0 0 120 80" aria-hidden="true" stroke="#284d47" stroke-width="2.3" stroke-linejoin="round" fill="none"><rect width="120" height="80" rx="13" stroke="none" fill="#e1efe4"/>'+icon[i]+'</svg>'
 const $=id=>document.getElementById(id)
 function go(i,jump){
  const [name,title,brief,file,key,source,url,label]=rows[i]
  Array.from($('route').children,(b,n)=>b.setAttribute('aria-pressed',String(n===i)))
  $('desk').innerHTML=art(i)+'<div><h2>'+(i+1)+'　'+title+'</h2><p>'+brief+'</p><small>'+source+'</small><div class="mini"><a class="ref" data-keyword="'+key+'" href="根拠資料/'+file+'">原文　'+key+'</a><a href="'+url+'">'+label+' →</a><button>'+(i===7?'最初に戻る':'次の段階へ')+'</button></div></div>'
  if(i===1)$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a data-earthwork href="道路の掘削土量.html#average">道路の掘削土量と設計表示</a><a data-costGuide href="請負工事費の構成.html#price">請負工事費の構成と内訳</a>')
  if(i===1)$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a data-paving href="舗装の数量.html">舗装の数量を3Dで見る</a><a href="実務ノート.html#design">数量と仮単価の練習</a>')
  if([1,3,4].includes(i))$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a data-ground href="地盤の照査.html'+(i===3?'#survey':'')+'">地盤と設計図の相違を3Dで見る</a>')
  if([4,7].includes(i))$('desk').querySelector('button').insertAdjacentHTML('beforebegin',i===4?'<a data-drainage href="側溝と集水ます.html">側溝の施工と集水桝</a>':'<a data-drainage href="側溝と集水ます.html#soil">排水の通水阻害と清掃</a>')
  if(i===7)$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a data-assessment href="災害報告と査定準備.html#report">町道の災害報告と申請書類</a>')
  if(i===7)$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a data-periodic href="道路橋の定期点検.html">道路橋の定期点検・要領の写真</a>')
  if([5,6].includes(i))$('desk').querySelector('button').insertAdjacentHTML('beforebegin',i===5?'<a data-handover href="完成検査と引継ぎ.html">完成通知・検査・修補</a>':'<a data-handover href="完成検査と引継ぎ.html#drawing">完成図と台帳・引渡し</a>')
  if([3,4].includes(i))$('desk').querySelector('button').insertAdjacentHTML('beforebegin',i===3?'<a data-stage href="段階確認と工事写真.html">段階確認の事前報告</a>':'<a data-stage href="段階確認と工事写真.html#when">橋脚の段階確認と工事写真</a>')
  if([2,3].includes(i))$('desk').querySelector('button').insertAdjacentHTML('beforebegin',i===2?'<a data-papers href="工事書類と現場.html">施工計画書と現場を3Dで見る</a>':'<a data-papers href="工事書類と現場.html#issue">打合せ簿の発議と回答</a>')
  if(i===7)$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a href="道路巡回.html">通常巡回の3D</a><a href="道路巡回.html#rain">大雨後の3D</a>')
  if(i===7)$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a href="護岸の応急復旧.html#monitor">応急工事後の監視</a>')
  if(i===4)$('desk').querySelector('button').insertAdjacentHTML('beforebegin','<a href="鋼橋の工程.html">鋼橋の8工程 →</a>')
  $('desk').querySelector('button').onclick=()=>go((i+1)%8,true)
  if(jump)$('desk').scrollIntoView({block:'nearest'})
 }
 rows.forEach(([name],i)=>{const b=document.createElement('button');b.innerHTML=art(i)+'<span><i>0'+(i+1)+'</i>'+name+'</span>';b.onclick=()=>go(i,true);$('route').append(b)})
 go(0)
})()
