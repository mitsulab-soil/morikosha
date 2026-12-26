window.costGuideDrawing=function(c,i){
 const g=c.getContext('2d')
 c.width=952;c.height=292
 const [name,parts,focus]=[
  ['工事原価',['直接工事費','共通仮設費','現場管理費'],[0,1]],
  ['材料の設計単価',['買入価格','買入れの費用','運賃'],[2]],
  ['直接工事費',['材料費','労務費','直接経費'],[0,1,2]],
  ['純工事費',['直接工事費','共通仮設費'],[1]],
  ['間接工事費',['共通仮設費','現場管理費'],[1]],
  ['工事価格',['工事原価','一般管理費等'],[1]],
  ['請負工事費',['工事価格','消費税等相当額'],[1]],
  ['国交省直轄の基準',['第1　目的','第5　特例','附則'],[1]]
 ][i]
 c.setAttribute('aria-label',name+'　'+parts.join(i===7?'、':' ＋ '))
 const b=(x,y,w,h,bg,fg,text,size)=>{
  g.fillStyle=bg;g.beginPath();g.roundRect(x,y,w,h,14);g.fill()
  g.fillStyle=fg;g.font='bold '+size+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,x+w/2,y+h/2+4,w-18)
 }
 g.lineWidth=5;g.strokeStyle='#617766';g.beginPath();g.moveTo(476,104);g.lineTo(476,142)
 const w=952/parts.length
 g.moveTo(w*.5,142);g.lineTo(952-w*.5,142)
 parts.forEach((p,k)=>{g.moveTo(w*(k+.5),142);g.lineTo(w*(k+.5),191)})
 g.stroke()
 b(172,14,608,96,'#18483c','#fff',name,48)
 parts.forEach((p,k)=>b(k*w+6,181,w-12,94,focus.includes(k)?'#f4c674':'#fffdf5','#163b32',p,44))
}
