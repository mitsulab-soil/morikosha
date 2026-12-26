window.assessmentDrawing=function(canvas,i,clear=false){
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
 function card(x,y,w,h,s,on=false){
  rect(x,y,w,h,on?ink:'#e4e9dc')
  c.textAlign='center';text(s,x+w/2,y+h/2+6,on?'#fff9e9':ink,w-8,17);c.textAlign='left'
 }
 function path(pts,col){c.fillStyle=col;c.beginPath();for(const p of pts)c.lineTo(...p);c.closePath();c.fill()}
 if(i===1||i===7){
  text(i===1?'災害報告　町が維持管理する場合':'町長からの書類と、町の事業の決定通知',14,25,ink,450,18)
  card(12,58,92,44,'町長',true);card(163,58,154,44,'都道府県知事');card(376,58,92,44,'主務大臣',true)
  for(const x of [110,323]){arrow(x,x+47,69,red);if(i===7)arrow(x+47,x,93,blue)}
  text(i===1?'知事が取りまとめて報告':'書類を提出 →',18,132,red,280)
  if(i===7)text('← 決定を通知',318,132,blue)
 }else if(i===2||i===4){
  text('施行規則　書類と別記様式の対応',14,25,ink,446,18)
  ;['災害状況報告','目論見書','設計書'].forEach((s,j)=>{
   const x=12+j*156,on=i===2?j===0:j!==0
   card(x,39,142,44,s,on);card(x,86,142,44,'様式第'+'一二三'[j],on)
  })
 }else if(i===6){
  text('申請前　設計単価・歩掛',15,24,ink,448,18)
  card(14,37,80,38,'原則',true);text('主務大臣に事前協議し、同意を得る',107,63,ink,356)
  card(14,83,80,48,'町の例外');text('知事が主務大臣の同意を得たもの',107,100,ink,356)
  text('かつ、町を含む地域の最新のものを使用',107,125,red,358)
 }else{
  const pre=clear||i===3
  text('平面の模式図',18,24);text('横断の模式図',258,24)
  rect(22,34,196,91,'#b3c691')
  path([[46,34],[188,34],[188,125],[46,125],...(pre?[]:[[47,108],[75,96],[90,77],[68,56],[46,49]])],'#667773')
  line(116,34,116,125,'#f4cc67',3)
  line(25,77,212,77,'#ffd44f',4)
  const x=pre?305:351
  path([[x,71],[439,71],[471,45],[471,126],[242,126],[x-12,94]],'#ac8964')
  line(x,69,439,69,ink,7);line(x-12,94,x,70,red,3)
  ring(pre?46:90,77,10);ring(x,68,10)
  arrow(218,242,77,ink)
  text(pre?'被災前':'被災後',370,114,'#fff',88)
 }
}
