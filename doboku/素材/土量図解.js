// この演習では幅と高さを固定。距離は0.5m刻み。整数で四捨五入して二進小数の誤差を避ける。
window.earthValues=()=>{
 const length=Number(document.getElementById('lengthM').value)
 const areaA=(11+8)*1/2,areaB=(14+8)*2/2,avg=(areaA+areaB)/2
 const thousandths=avg*100*(length*10)
 const tenths=Math.floor((thousandths+50)/100)
 return {length,areaA,areaB,avg,qty:(tenths/10).toFixed(1),design:Math.floor((tenths+50)/100)*10}
}
window.earthworkDrawing=function(canvas,i,clear=false){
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
 rect(0,0,480,147,'#f9f5e8')
 const {length:L,qty,design}=earthValues(),gold='#d6a036',sea='#14776e'
 const mid=(s,x,y,m=ink,w=206,sz=18)=>{c.textAlign='center';text(s,x,y,m,w,sz);c.textAlign='left'}
 const triangle=(x,y,side)=>{line(x,y,x+7*side,y-4,ink);line(x,y,x+7*side,y+4,ink)}
 if(i<4){
  const B=i===3,h=B?2:1,top=(8+h*3)*10,b=80,y=96-h*28
  c.fillStyle='#ce9257';c.beginPath();c.moveTo(151-top,y);c.lineTo(151+top,y);c.lineTo(231,96);c.lineTo(71,96);c.fill()
  line(151-top,y,151+top,y,sea,3);line(71,96,231,96,ink,3)
  mid(i<2?'現地盤線':(B?'14.0':'11.0')+' m',151,y-10,sea)
  mid(i<2?'施工基面':'8.0 m',151,121,ink)
  line(151,y,151,96,ink);mid(h+'.0 m',188,90,ink,66,16)
  mid('断面 '+(B?'B':'A'),383,42,red)
  mid(i===1?'地山土量':i===0?'掘削範囲':B?'22.0 m²':'9.5 m²',383,82,ink,158,26)
  mid('演習用の寸法',383,116,ink,144,15)
 }else if(i===4||i===5){
  const a=142-L*4,b=142+L*4
  c.fillStyle='#dca876';c.beginPath();c.moveTo(a,47);c.lineTo(b,35);c.lineTo(b,111);c.lineTo(a,99);c.fill()
  line(a,47,a,99,red,4);line(b,35,b,111,sea,4)
  c.setLineDash([7,4]);line(a,73,b,73,ink,3);c.setLineDash([])
  mid('A',a,32,red);mid('B',b,26,sea)
  line(a,123,b,123,ink);triangle(a,123,1);triangle(b,123,-1)
  rect(93,111,98,31,'#f9f5e8');mid(L.toFixed(1)+' m',142,130,ink,95)
  mid(i===4?'平面の模式図':'平均 15.75 m²',373,38,sea,174)
  mid(i===4?'道路中心線':qty+' m³',374,84,ink,178,25)
  mid(i===4?'破線の長さ':'平均断面法',374,117,red,162)
 }else{
  rect(9,17,204,111,'#e6e9db');rect(265,17,206,111,ink)
  mid('計算土量',110,49);mid(qty+' m³',110,92,ink,179,28)
  arrow(221,257,73,red);mid('設計表示',367,49,'#ffe9ac')
  mid(design+' m³',367,92,'white',179,28)
  mid('演習の検収区分全体',366,117,'#f2ecd3',167,14)
 }
}
