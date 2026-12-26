// 練習断面 G-01。同じ横位置で両方の線を読み、3Dと横断図で共用する。
window.profileG=(()=>{
 const {sin,cos,exp}=Math
 const plan=x=>1.42+.09*x+.15*sin(x*.8-.3)
 const field=x=>plan(x)+.27+1.09*exp(-((x-.8)**2)/8)+.085*sin(2*x)+.046*cos(4.6*x)+.024*sin(11*x)
 const crest=x=>4.67+.56*sin(x*.68-.34)+.38*cos(x*.26)+.12*sin(2*x)+.05*sin(7*x)
 const defaults=[10,17,17,17,12,17]
 const at=(i,probe)=>probe==null?[-1.87,.92,.92,.92,-1.07,.92][i]:-5.87+.4*probe
 return {field,plan,crest,defaults,at}
})()
window.groundDrawing=(c,i,mode,probe)=>{
 c.width=960;c.height=294
 const g=c.getContext('2d'),{plan,field,crest}=profileG
 g.scale(2,2);g.fillStyle='#112e33';g.fillRect(0,0,480,147)
 g.strokeStyle='#ffffff17';g.lineWidth=1
 for(let x=0;x<480;x+=24)g.strokeRect(x,0,24,147)
 const pos=x=>240+34*x,h=y=>134-17*y
 const trace=f=>{for(let j=-240;j<=240;j++)g.lineTo(pos(j/40),h(f(j/40)))}
 function layer(fn,color){g.fillStyle=color;g.beginPath();g.moveTo(pos(-6),134);trace(fn);g.lineTo(pos(6),134);g.fill()}
 layer(crest,'#937354');layer(mode===0?plan:field,'#46565b')
 const x=profileG.at(i,probe),a=h(plan(x)),b=h(field(x))
 const line=(f,y,desc,col,dash)=>{
  g.strokeStyle=col;g.lineWidth=3.2;g.setLineDash(dash);g.beginPath();trace(f);g.stroke()
  g.beginPath();g.moveTo(y,20);g.lineTo(y+32,20);g.stroke();g.setLineDash([])
  g.fillStyle=col;g.font='bold 17px sans-serif';g.fillText(desc,y+40,26)
 }
 if(mode!==1)line(plan,18,'当初の推定岩盤線','#ffdb55',[8,4])
 if(mode!==0)line(field,247,'現地の線（仮定）','#6df8ff',[])
 if(mode===2){
  g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(pos(x),a);g.lineTo(pos(x),b);g.stroke()
  for(const y of [a,b]){g.fillStyle='#a23116';g.beginPath();g.arc(pos(x),y,4,0,2*Math.PI);g.fill();g.stroke()}
 }
}
