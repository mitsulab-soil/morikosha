// 杜工舎の練習用。各記録はこのページを表示している間だけ保持する。
const binder=(()=>{
 const $=id=>document.getElementById(id)
 const input=i=>$('disaster-'+i)
 const nums=['01','02','03']
 const samples=[
  [0,0,0,0,0,0,3,0,0,3,3,0],
  [1,1,0,1,0,1,2,0,0,3,3,0],
  [2,2,3,2,3,3,3,3,0,3,3,0]
 ]
 const memo=samples.map(x=>x.slice())
 let active=0
 function load(i){
  active=i
  memo[i].forEach((value,k)=>input(k).selectedIndex=value)
  update()
 }
 function changed(k){
  if(k===0)load(input(0).selectedIndex)
  else memo[active][k]=input(k).selectedIndex
 }
 function update(){
  const n=nums[active],unknown=active===2
  recordMap($('casePlan'),active+1)
  $('mapForPrint').hidden=unknown
  if(!unknown)recordMap($('mapForPrint'),active+1)
  document.querySelectorAll('#caseNav button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
  $('openCase').hidden=unknown
  $('openCase').href='被災箇所の照合.html#'+n
  $('openCase').textContent='災-'+n+' の被災前後を3Dで比べる →'
  $('caseKey').textContent=unknown?'災-03　公園の通報例。位置・記録は未確認です。':'災-'+n+'　位置図 '+n+'　／　記録 '+n+'-A'
  $('caseSpec').textContent=unknown?'位置図には表示していません。通報だけで被災の範囲や対応を判断しない練習です。':'この組を下の入力欄と照合します。記録は3D模型で、実際の写真ではありません。'
 }
 function check(){
  const f=memo[active],n=nums[active],warn=[]
  if(f[1]!==active)warn.push('災-'+n+' の対象施設が違います。')
  if(f[5]!==samples[active][5])warn.push(active===2?'災-03 の位置は未整理です。':'災-'+n+' の位置図は '+n+' です。')
  if(f[12]!==samples[active][12])warn.push(active===2?'災-03 の記録は未確認です。':'対応する記録は '+n+'-A です。')
  if(active===2&&f[3]!==2)warn.push('災-03 は現地未確認の通報の例です。情報の出所を確認してください。')
  if(f[3]===2&&[4,6,7,8,10].some(k=>f[k]!==samples[2][k]))warn.push('現地未確認の設定です。被災状況・撮影方向・起終点・範囲・応急対応を未確認の設定に戻してください。')
  return warn
 }
 function init(refresh){
  samples.forEach((row,i)=>{row.push(i);memo[i].push(i)})
  document.querySelectorAll('#caseNav button').forEach((b,i)=>b.onclick=()=>{load(i);$('notice').textContent='';refresh()})
  load(Math.max(0,nums.indexOf(new URLSearchParams(location.search).get('case'))))
 }
 function reset(){memo[active]=samples[active].slice();load(active)}
 function reference(k){
  const [page,a,b,title,left,width]=recordSources[k],item=document.createElement('details')
  item.className='memoRef'
  const summary=document.createElement('summary');summary.textContent=title+'　冊子'+(page-1)+'・PDF '+page+'頁'
  const info=document.createElement('p');info.textContent='国土交通省「市町村における災害復旧事業の円滑な実施のためのガイドライン」第2稿・令和5年4月。2026年12月26日照合。mitsulabが本文を抜粋し赤枠を追加。'
  const pane=document.createElement('div'),sheet=document.createElement('div'),img=new Image(),mark=document.createElement('i')
  img.alt=title+'の原本抜粋';img.src='根拠資料/ページ/記録原文'+page+'.png'
  mark.style.cssText='position:absolute;outline:2px solid #c5271e;top:'+a+'%;height:'+(b-a)+'%;left:'+left+'%;width:'+width+'%'
  sheet.append(img,mark);pane.append(sheet)
  const btn=document.createElement('button');btn.textContent='拡大';btn.onclick=()=>{btn.textContent=sheet.classList.toggle('large')?'縮小':'拡大'}
  const address=document.createElement('code');address.textContent='https://www.mlit.go.jp/river/bousai/hukkyu/pdf/saigaihukkyu_guideline.pdf#page='+page
  const copy=document.createElement('button');copy.textContent='公式URLをコピー';copy.onclick=async()=>{try{await navigator.clipboard.writeText(address.textContent);copy.textContent='コピーしました'}catch{copy.textContent='上のURLを選択してください'}}
  item.append(summary,info,pane,btn,address,copy);return item
 }
 return {init,reset,check,changed,reference}
})()
