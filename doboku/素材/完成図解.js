window.handoverDrawing=(canvas,i)=>{
 canvas.width=960;canvas.height=294
 const g=canvas.getContext('2d');g.scale(2,2)
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,7);g.fill()}
 const dark='#103e3c',mint='#e7f2e8',gold='#ffdc86'
 const txt=(s,x,y,w,c=dark,sz=20)=>{g.font='bold '+sz+'px sans-serif';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y,w)}
 rect(0,0,480,147,dark)
 if(i===0){
  txt('監督職員に提出する時点の要件',240,27,440,mint,19)
  ;['追加・変更を含め完成','請求された改造が完了','指定資料の整備が完了','必要な最終変更契約を締結'].forEach((s,k)=>{
   const x=10+k%2*233,y=k<2?38:91;rect(x,y,226,45,k===3?gold:mint);txt(s,x+113,y+30,209)
  })
 }else if(i===6){
  txt('表3-1-2　道路新築・改築　橋梁上部工',240,28,448,mint,18)
  ;['平面図','縦断図','構造図','工事施設帳票'].forEach((s,k)=>{
   const x=11+115*k;rect(x,42,110,90,k===3?gold:mint)
   txt(s,x+55,72,101);txt(['〇','－','〇','●'][k],x+55,114,94,dark,29)
  })
 }else{
  const a=[null,['完成通知書の作成主体','受注者','工事の完成を通知','発注者','検査結果を通知'],['検査職員が契約図書と対比','現物と記録','出来形・管理状況','履行状況','週休二日'],['修補の扱い','必要と認めた場合','期限を定め指示できる','不合格の場合','直ちに修補し再検査'],['完成図の記載内容','寸法','設計寸法・承諾変更後の寸法','材料規格等','実際に使用したもの'],['工事管理台帳','施設管理台帳','工事目的物の諸元','品質記録台帳','工事目的物の品質記録'],null,['現物と図書','引渡し','工事目的物','図書の納品','工事完成図・工事管理台帳']][i]
  txt(a[0],240,28,432,mint,19)
  for(let j=0;j<2;j++){
   const y=39+51*j;rect(10,y,460,46,j?mint:gold)
   txt(a[1+2*j],102,y+30,170);txt('｜',192,y+30,20,'#58807a');txt(a[2+2*j],333,y+30,254)
  }
 }
}
