window.stageDrawing=(canvas,i,row)=>{
 canvas.width=960;canvas.height=294
 const g=canvas.getContext('2d')
 g.scale(2,2)
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,6);g.fill()}
 const txt=(s,x,y,w,c='#173c36',sz=20)=>{g.font='bold '+sz+'px sans-serif';g.fillStyle=c;g.textAlign='center';g.fillText(s,x,y,w)}
 const gold='#ffdc83',mint='#e4f1e5',dark='#163f3a'
 box(0,0,480,147,dark)
 if(i===2){
  box(59,13,404,121,'#b9c9c2')
  box(58,11,5,125,'#41d7ff')
  txt('表面',30,81,49,mint)
  g.fillStyle='#57606a';g.beginPath();g.arc(269,74,39,0,Math.PI*2);g.fill()
  box(61,71,169,6,gold);box(264,69,10,10,gold)
  txt('かぶり',145,56,150)
  txt('◀',72,81,22,dark,15);txt('▶',220,81,22,dark,15)
  txt('鉄筋の断面',381,65,131);txt('点は中心',381,92,141,dark,17)
  return
 }
 const compare={3:[['平均間隔','打設ごとに１回'],['かぶり','打設ごとに１回']],4:[['臨場して段階確認','その箇所の出来形管理写真を省略'],['机上で確認','施工管理記録や写真等を提示']],7:[['確認を受けた書面','工事完成時までに'],['記録・関係書類','工事完成時に']]}[i]
 if(compare){
  if(i===3){
   txt('重要構造物かつ主鉄筋　／　省略条件は2-4',240,27,448,gold,18)
   g.translate(0,29);g.scale(1,.8)
  }
  compare.forEach(([a,b],j)=>{
   const y=13+j*65;box(12,y,456,55,j?mint:gold)
   txt(a,107,y+35,166);txt('｜',198,y+34,22,'#718275');txt(b,333,y+35,245)
  })
  return
 }
 txt(['段階確認の前に','土（岩）質が変化した時も確認','','','','Ｉ型・Ｔ型　型枠取外し後','撮影箇所が分かりにくいとき'][i],240,35,435,mint,19)
 for(let j=0;j<3;j++){
  const x=12+157*j
  box(x,56,141,69,j===1?gold:mint)
  txt(row[8+j],x+70,98,131)
  if(j<2)txt(i===5||i===6?'＋':'›',x+149,99,15,'white',22)
 }
}
