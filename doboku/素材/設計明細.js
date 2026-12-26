// 仮定を明示して数量と金額の関係を試す。実案件の数量計算・丸め・積算はしない。
window.practicePrice=(vals,fields,add)=>{
 const [l,w,t,,ded,price]=vals.map(Number),byVolume=vals[6]==='円/m³'
 const info=document.getElementById('liveTakeoff'),graphic=document.getElementById('measurePlan')
 const fail=(text,errors=[])=>{
  errors.forEach(e=>e.setAttribute('aria-invalid','true'))
  info.textContent=text;graphic.hidden=true
  return {valid:false,feedback:text}
 }
 fields.forEach(e=>e.removeAttribute('aria-invalid'))
 const bad=fields.filter(e=>e.type==='number'&&(!e.checkValidity()||!Number.isFinite(e.valueAsNumber)))
 if(bad.length)return fail('正の寸法、0以上の差引面積、0以上の整数単価を確認してください。寸法と面積は小数第3位までです。',bad)
 // 寸法は入力単位の1/1000で整数化。長さmは10³、厚さmは10⁶、面積は10⁶、体積は10¹²。
 const milli=v=>BigInt(Math.round(1000*v)),factor={m:1000n,cm:10n,mm:1n}[vals[3]]
 function dec(v,n){
  const s=v.toString().padStart(n+1,'0'),part=s.slice(-n).replace(/0+$/,'')
  return s.slice(0,-n)+(part?'.'+part:'')
 }
 const H=milli(t)*factor,gross=milli(l)*milli(w),area=gross-milli(ded)*1000n
 if(area<=0n)return fail('差引面積は長方形の面積より小さくしてください。',[fields[4]])
 const volume=area*H,qty=byVolume?volume:area,places=byVolume?12:6,total=qty*BigInt(price)
 if(total>9007199254740991n*10n**BigInt(places))return fail('試算できる金額を超えています。寸法や単価を確認してください。')
 const zone=w<1.4?'① 1.4 m 未満':w<=3?'② 1.4 m 以上 3.0 m 以下':'③ 3.0 m 超'
 const unit=byVolume?'m³':'m²',amount=dec(total,places),Q=dec(qty,places)
 const lesson=l===20&&w===3&&H===50000n&&!ded&&!byVolume
 const mode=lesson?'A-01　車道の表層':byVolume?'別演習　直方体の体積':'別演習　長方形の面積'
 add('比較する図',mode)
 add('幅員区分の参考',zone+'（第3編 1.3 の場合）')
 add('厚さの換算',t+' '+vals[3]+' → '+dec(H,3)+' mm → '+dec(H,6)+' m')
 add('面積',l+' × '+w+' − '+ded+' ＝ '+dec(area,6)+' m²')
 add('体積の参考値',dec(area,6)+' × '+dec(H,6)+' ＝ '+dec(volume,12)+' m³')
 add('仮の金額',Q+' '+unit+' × '+price+' '+vals[6]+' ＝ '+amount+' 円')
 const feedback=(lesson?'建造物 0.60 m² の1か所は原則に従い控除しない設定です。':byVolume?'体積による別の算数例です。数量算出要領の表層の計上単位は m² です。':'寸法または条件を変えた例です。')+(ded?'手入力の面積を差し引いています。基準上の控除可否は判定しません。':'')+'仮単価は架空です。設計表示の丸め・諸経費・税は反映しません。'
 info.textContent=mode+'　｜　'+Q+' '+unit+' × '+price.toLocaleString('ja-JP')+' '+vals[6]+' ＝ '+amount+' 円'
 graphic.hidden=false
 const bg='#f1f3e7',ink='#154137',c=graphic.getContext('2d')
 graphic.width=1020;graphic.height=378;c.scale(3,3)
 c.fillStyle=bg;c.fillRect(0,0,340,126)
 const text=(s,x,y,width,size=13,color=ink)=>{c.fillStyle=color;c.font='bold '+size+'px sans-serif';c.fillText(s,x,y,width)}
 text('寸法例　縮尺なし',12,18,130,11);text('平均幅員 '+zone,143,18,185,11)
 const side=byVolume?14:0
 c.fillStyle='#5a726c';c.fillRect(18,49,221,42)
 if(byVolume){c.fillStyle='#2e403d';c.fillRect(18,91,221,side)}
 if(lesson){c.fillStyle='#f4bb50';c.fillRect(142,79,9,9)}
 if(ded){c.fillStyle='#e4ae63';c.fillRect(239-221*ded/(l*w),49,221*ded/(l*w),42)}
 text(l+' m',96,42,126);text(w+' m',245,75,90)
 text(dec(area,6)+' m²',32,74,183,15,'white')
 text(ded?'黄は差引面積の割合（位置は仮）':lesson?'黄は建造物 0.60 m²（控除しない例）':'差引面積なし',12,119,230,11)
 text('厚 '+dec(H,3)+' mm',245,102,89,11)
 graphic.setAttribute('aria-label',info.textContent+'。平均幅員区分の参考 '+zone)
 return {valid:true,feedback}
}
