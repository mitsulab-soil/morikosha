// 機械の比較・工程から同じ画面の原本へ。値と出典は machine-proof.py で照合する。
window.machineTips={
 select:'施工機械を選ぶのは誰かな。転圧コンクリートに求める品質と、機械の選定条件をつなげて読もう。',
 mix:'練混ぜ量は何をもとに決める？　試験練りと監督職員の承諾まで読もう。',
 haul:'練混ぜから転圧開始までの時間と、運搬中の乾燥防止を分けて読もう。',
 spread:'ここで敷き均すのはコンクリート。機械の名前と、求められる品質の条件を一緒に見よう。',
 roll:'平坦性と所定の密度の両方に注目。ここに示された機械の並びは使用順を指定していないよ。',
 cure:'締固めが終わったら、養生マットと散水の記述を探そう。',
 154:'事業者が何を調査し、何を記録するのかを読もう。',
 155:'作業計画の事項と、関係労働者に知らせる事項の範囲を見比べよう。',
 157:'運行経路と誘導者の記述はどんな条件で出てくるかな。',
 158:'立入禁止の範囲と、ただし書の条件を合わせて読もう。',
 159:'一定の合図を定める場面と、合図に従う人を確認しよう。',
 163:'機械の構造と使用上の条件に注目しよう。',
 167:'検査の間隔と、長く使わなかった場合の扱いも読もう。',
 168:'点検する装置の名前と検査の間隔を見よう。',
 169:'記録する事項と保存期間を読もう。',
 170:'作業を始める前に何を点検するのかな。定期自主検査とは別の条文だよ。',
 171:'異常を認めたときに事業者が行うことを読もう。'
}
window.installMachineGuide=(menu,el,add)=>{
 const {pages,laws}=window.machineDocs
 const panel=el('section','plantGuide'),table=el('div','bucketTable'),steps=el('div','paveSteps')
 const link=(r,k,l)=>{
  const a=el('a','',l);a.href=r.url;a.dataset.machineKey=k;return a
 }
 panel.append(el('h3','digOnly','バケット容量を読み比べる'),el('h3','paveOnly','転圧コンクリート舗装の流れ'))
 for(const name of ['型式','山積','平積','指定表'])table.append(el('strong','',name))
 for(const k of ['small','large']){
  const r=pages[k]
  table.append(el('b','',r.model),el('span','',r.heap+' m³'),el('span','',r.level+' m³'),link(r,k,'原文 ›'))
  const a=add('part',r.model+' の容量',r.url,'低騒音型の指定表 ・ PDF 1頁','plant'+k)
  if(a)a.dataset.machineKey=k
 }
 for(const [i,[k,label,caption]] of [['select','機械選定','所要の品質'],['mix','練混ぜ','ミキサー'],['haul','運搬','時間と乾燥防止'],['spread','敷均し','フィニッシャ'],['roll','締固め','ローラ'],['cure','養生','マットと散水']].entries()){
  const r=pages[k],a=link(r,k,'')
  a.append(el('small','',String(i+1).padStart(2,'0')),el('b','',label),el('span','',caption));steps.append(a)
  const b=add('work',label+' ・ '+caption,r.url,r.label+' ・ PDF 106頁','plant'+k)
  if(b)b.dataset.machineKey=k
 }
 for(const [k,r] of Object.entries(laws)){
  const a=add(+k>=167?'check':'tools',r.label,r.url,'労働安全衛生規則 ・ e-Gov','law'+k)
  if(a)a.dataset.machineKey=k
 }
 panel.append(table,el('p','digOnly','国交省の低騒音型指定表から2例を抜粋。展示模型は架空で、掲載型式の再現ではありません。機種選定や作業能力の判断には使えません。'),steps,el('p','paveOnly','工程を押すと関東地方整備局の共通仕様書（令和8年3月改定）3-106頁を開きます。第13項の抜粋です。配合や型枠などは省略しています。契約で適用する仕様書を確認してください。'))
 panel.append(el('p','','労働安全衛生規則の車両系建設機械に関する規定では、事業者と運転者など、条文ごとの主体を確認してください。'))
 menu.append(panel)
}
