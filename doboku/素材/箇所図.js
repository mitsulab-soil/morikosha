// 架空の町の位置関係を共有。現実の地図、縮尺、被災範囲、法定の番号ではない。
window.recordMap=function(canvas,selected){
 const g=canvas.getContext('2d')
 canvas.width=960;canvas.height=294
 canvas.setAttribute('role','img')
 canvas.setAttribute('aria-label','練習用の位置図。山側の町道が災-01、川沿いの護岸が災-02。'+(selected===3?'災-03の位置は未確認。':'選択は災-0'+selected))
 g.scale(3,3)
 g.fillStyle='#eef0dc';g.fillRect(0,0,320,98)
 g.lineCap='round'
 function path(d,c,w){g.beginPath();g.lineWidth=w;g.strokeStyle=c;g.stroke(new Path2D(d))}
 for(let i=0;i<5;i++)path('M -12 '+(53+i*7)+' Q 35 '+(18+i*7)+' 43 '+(43+i*7)+' T 125 '+(24+i*7)+' T 185 '+(-5+i*7),'#b6c79b',1.1)
 const river='M 117 -4 C 131 45 206 12 211 53 S 290 71 298 110'
 path(river,'#73b2c0',19);path(river,'#aedbdf',14)
 const road='M -5 84 C 35 76 29 21 78 37 S 140 75 194 60 S 246 25 330 28'
 path(road,'#86897e',8);path(road,'#fffef6',5)
 for(const [x,y] of [[133,77],[157,80],[166,74],[241,53],[258,50],[286,59],[302,50],[304,68]]){
  g.fillStyle='#c5b49c';g.fillRect(x,y,10,7)
 }
 g.font='bold 12px sans-serif';g.textAlign='center'
 for(const [i,x,y,label] of [[1,63,34,'災-01  町道'],[2,201,60,'災-02  護岸']]){
  const above=i===1,s=i===selected
  const dx=x+(above?0:52),dy=y+(above?-19:19)
  path('M '+x+' '+y+' L '+dx+' '+dy,'#18493f',1.5)
  g.beginPath();g.arc(x,y,s?7:4,0,6.29);g.fillStyle=s?'#b34119':'#42655b';g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()
  g.beginPath();g.roundRect(dx-40,dy-10,80,20,6);g.fillStyle=s?'#943716':'#3a5d53';g.fill()
  g.fillStyle='#fff';g.fillText(label,dx,dy+4)
 }
 g.fillStyle='#36574e';g.textAlign='right';g.font='11px sans-serif';g.fillText('練習用・縮尺なし',313,15)
}
