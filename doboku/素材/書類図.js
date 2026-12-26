window.papersDrawing=(canvas,i,row)=>{
 canvas.width=960;canvas.height=294
 const g=canvas.getContext('2d')
 g.scale(2,2)
 g.fillStyle='#163f3a';g.fillRect(0,0,480,147)
 const txt=(s,x,y,w,c,sz=17)=>{g.font='bold '+sz+'px sans-serif';g.fillStyle=c;g.textAlign='center';g.fillText(s,x,y,w)}
 if(i===4||i===5){
  const lines=i===4?[['提出','説明して差し出す'],['提示','示して説明する']]:[['提出指定あり','監督職員に提出'],['請求時の提示','速やかに示す']]
  lines.forEach(([a,b],j)=>{
   const y=13+j*65
   g.fillStyle=j?'#bee4e2':'#ffe3a2';g.beginPath();g.roundRect(12,y,456,55,9);g.fill()
   txt(a,108,y+35,169,'#223e3c',20);txt('｜',204,y+34,24,'#718275');txt(b,330,y+35,228,'#17382f',21)
  })
 }else{
  txt(i===2?'作業フローの一部':i>5?'工事打合せ簿 ・ 指示の記載例':i===1?'施工方法に含めるものの例':'書類の流れ',240,35,421,'#e4efdb',18)
  for(let j=0;j<3;j++){
   const x=12+157*j,accent=j===1
   g.fillStyle=accent?'#ffdc83':'#e8f1e9';g.beginPath();g.roundRect(x,56,141,69,9);g.fill()
   txt(row[8+j],x+70,98,131,'#143e37',19)
   if(j<2&&i!==1)txt('›',x+149,99,15,'white',23)
  }
 }
}
