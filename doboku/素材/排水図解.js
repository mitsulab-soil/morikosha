window.drainageDrawing=function(canvas,i,clear=false){
 canvas.width=960;canvas.height=294
 const c=canvas.getContext('2d');c.scale(2,2)
 const ink='#123e36',blue='#317da2',red='#a84429',stone='#92a29a'
 function rect(x,y,w,h,m){c.fillStyle=m;c.fillRect(x,y,w,h)}
 function line(x,y,u,v,m,w=2){c.strokeStyle=m;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
 function text(s,x,y,m=ink,w=190,sz=16){c.fillStyle=m;c.font='bold '+sz+'px sans-serif';c.fillText(s,x,y,w)}
 function ring(x,y,r){c.strokeStyle=red;c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.stroke()}
 function arrow(a,b,y,col){
  line(a,y,b,y,col,3);for(let s of [-1,1])line(b,y,b+Math.sign(a-b)*10,y+s*6,col,3)
 }
 rect(0,0,480,147,'#fff9e9')
 if(i<2){
  c.save();c.translate(17,58);c.rotate(.035)
  for(let j=0;j<4;j++){rect(j*69,-2,67,32,stone);rect(j*69,2,67,18,'#e2ebe5')}
  c.restore()
  if(i===1)ring(154,76,19)
  arrow(282,22,37,red);arrow(20,282,115,blue)
  text('据える向き',305,42,red);text(i?'継目の位置':'下流側から',305,82);text('水の流れ',305,122,blue)
 }else if(i<4||i===7){
  rect(64,115,158,14,'#af987b');rect(79,92,128,23,stone);rect(79,37,16,13,stone);rect(191,37,16,56,stone)
  rect(9,78,87,14,stone);rect(209,37,70,15,'#525955')
  rect(96,37,96,7,ink)
  if(i===2){ring(80,84,15);line(95,84,279,60,red);line(190,123,279,111,red);text('水路との接続部',289,63);text('基礎',289,115)}
  else{ring(196,38,22);line(215,46,282,58,red);text('蓋・本体・路面',290,62);text(i===7?'がたつきの防止':'段差の防止',290,94,red)}
 }else if(i===5){
  rect(17,107,248,15,stone);rect(17,62,248,45,'#afd3e2')
  if(!clear){c.beginPath();c.moveTo(58,107);c.quadraticCurveTo(134,33,206,107);c.fillStyle='#ad784a';c.fill()}
  arrow(21,249,42,blue);if(!clear)ring(132,84,26);text(clear?'堆積なし':'土砂の堆積',293,75,clear?ink:red);text(clear?'比較用の図':'通水阻害の例',293,105)
 }else{
  const p=i===4?['定期巡回','徒歩で施設の状況等を確認','異常時巡回','被災状況や通行の可否等を把握']:['出来高の確認方法','施工前に指示を受ける','清掃の時期と箇所','監督職員から指示を受ける']
  for(let k=0;k<2;k++){const x=14+230*k;rect(x,16,220,115,k?'#e4ece5':'#f7e7c4');text(p[2*k],x+12,57,ink,197,19);text(p[2*k+1],x+12,94,red,198)}
 }
}
