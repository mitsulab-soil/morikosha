// 画面と動画で共通の仮想図面。縮尺なし。
window.pavementDrawing=(canvas,step)=>{
 const c=canvas.getContext('2d')
 canvas.width=960;canvas.height=294;c.scale(3,3)
 c.fillStyle='#f7f9ed';c.fillRect(0,0,320,98)
 const text=(s,x,y,color='#1a473d',size=13)=>{c.fillStyle=color;c.font='bold '+size+'px sans-serif';c.fillText(s,x,y)}
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const label=['本線の対象区間','長方形の面積','平均幅員','表層の分解図','建造物  1か所','表層の明細例'][step]
 canvas.setAttribute('aria-label','架空の図面 A-01　'+label)
 text('A-01　'+label,11,17);text('模式図',269,17,'#637266',11)
 if(step<=2){
  box(21,42,234,34,'#4b5050')
  box(154.5,63,9,9,'#a4a698')
  c.lineWidth=1.8;c.strokeStyle='#eb9528';c.strokeRect(21,42,234,34)
  box(21,32,234,1,'#465c53');box(21,28,1,9,'#465c53');box(254,28,1,9,'#465c53')
  box(111,21,54,17,'#f7f9ed');text('20 m',120,36)
  box(263,42,1,34,'#465c53');box(259,42,9,1,'#465c53');box(259,75,9,1,'#465c53')
  text('3.0 m',273,63,'#9f3816',12)
  text('車道・路肩部  ／  表層',21,92,'#345349',11)
 }else if(step===3){
  box(21,32,178,15,'#343f43');box(21,65,178,23,'#b9ae9e')
  text('表層',90,44,'#fff',11);text('下の層は省略',68,81,'#3f4942',11)
  box(209,32,2,15,'#78401f');box(203,32,15,1,'#78401f');box(203,46,15,1,'#78401f')
  text('50 mm',227,45,'#96391d',15);text('厚さは強調表示',214,80,'#526257',12)
 }else if(step===4){
  box(14,27,140,63,'#4b5050');box(60,37,48,45,'#fabd5a')
  text('0.80 m × 0.75 m',168,47);text('＝ 0.60 m²',168,73,'#9e3d17',16)
 }else{
  for(const [i,s] of ['細別例','数量','仮単価','仮の金額'].entries())text(s,[10,75,137,224][i],43,'#426559',12)
  box(10,51,300,1,'#a7b69d')
  for(const [i,s] of ['表層','60 m²','2,000 円/m²','120,000 円'].entries())text(s,[10,75,137,224][i],75,'#18382e',12)
 }
}
