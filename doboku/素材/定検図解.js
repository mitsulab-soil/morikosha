// 図中の色は位置の目印。損傷の描写・区分の判定には使わない。
window.periodicDrawing=function(canvas,i){
 canvas.width=960;canvas.height=294
 const c=canvas.getContext('2d');c.scale(2,2)
 const ink='#123e36',teal='#286377',red='#ad3e24',slate='#7e8c86'
 function rect(x,y,w,h,m){c.fillStyle=m;c.fillRect(x,y,w,h)}
 function line(x,y,u,v,m,w=2){c.strokeStyle=m;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function text(s,x,y,m=ink,w=181,sz=17){c.fillStyle=m;c.font='bold '+sz+'px sans-serif';c.fillText(s,x,y,w)}
 function ring(x,y,r){c.strokeStyle=red;c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.stroke()}
 rect(0,0,480,147,'#fff9e9')
 if(i===5||i>5){
  const plan=[
   ['橋の下に道路がない例','道路がある例','指定状況「×」','緊急輸送道路の指定状況','跨道橋以外','指定の有無にかかわらず管理者名も記入'],
   ['次回点検までを想定','望ましい措置を検討','橋の状態を推定','施設ごとの診断区分','道路機能への支障','第三者被害のおそれ'],
   ['施設の情報','点検の情報','橋梁名・施設ID','実施年月日・診断の区分','路下条件など','措置に関する技術的見解も記録が望ましい']
  ][i-5]
  for(let n=0;n<2;n++){
   const x=9+234*n;rect(x,11,228,125,n?'#e4ece5':'#f6ebcf')
   text(plan[n],x+12,39,ink,206)
   line(x+12,54,x+214,54,slate,1)
   text(plan[n+2],x+12,86,red,206,19);text(plan[n+4],x+12,114,ink,204,14)
  }
 }else{
  const x=143
  rect(8,20,266,17,slate)
  for(let j=-1;j<=1;j++){
   const t=x+92*j
   rect(t-25,37,50,7,teal);rect(t-4,44,8,39,teal);rect(t-25,83,50,7,teal)
   rect(t-15,90,30,14,ink)
  }
  rect(11,104,264,12,'#b7b5a8');rect(28,116,230,16,'#d0cab8')
  const [u,v,r,title,body,last]=[
   [143,66,38,'模式断面','道路法上の道路','橋長2.0 m以上'],
   [143,97,15,'主桁 → 支承部','荷重を伝える機能の例','支承部 → 下部構造'],
   [143,97,18,'支承部','主桁の下','支点付近を拡大'],
   [147,83,11,'主桁の端部','縦の板と下の板','境界を拡大'],
   [189,37,16,'床版下面','主桁の間から','上を見た位置']
  ][i]
  if(i>0){ring(u,v,r);line(u+r,v,286,64,'#fff9e9',4);line(u+r,v,286,64,red)}
  text(title,298,47,red,175,20);text(body,298,83,ink,174,16);text(last,298,111,ink,174,16)
 }
}
