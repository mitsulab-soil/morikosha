(()=>{'use strict';
const menu=document.querySelector('.mk-toggle'),nav=document.querySelector('.mk-nav');
if(menu&&nav){const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});window.matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)close()})}
const motion=document.querySelector('.mk-motion');if(motion)motion.addEventListener('click',()=>{const stage=motion.closest('.mk-stage'),paused=stage.classList.toggle('mk-paused');motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'動きを再開':'動きを止める'});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('mk-js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');io.unobserve(e.target)}}),{threshold:.06});document.querySelectorAll('.mk-reveal').forEach(e=>{e.classList.add('pending');io.observe(e)});setTimeout(()=>document.querySelectorAll('.pending').forEach(e=>e.classList.remove('pending')),6000)}
const select=document.getElementById('design-industry');if(select){select.addEventListener('change',()=>{const code=select.value,label=select.selectedOptions[0].text;document.querySelectorAll('.mk-design').forEach((a,i)=>{a.href=`preview/${code}-${i+1}.html`;const img=a.querySelector('img');img.src=`assets/card-${code}-${i+1}.jpg`;img.alt=label+'のデザイン見本 '+a.querySelector('strong').textContent});document.getElementById('design-status').textContent=label+'の5案を表示しています。';const sheet=document.getElementById('sheet-download');sheet.href=`assets/kinyu-${code}.xlsx`})}
const form=document.getElementById('contact-builder');if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form),name=String(data.get('company')||'').trim(),service=String(data.get('service')),detail=String(data.get('detail')||'').trim();if(!name||!detail){form.reportValidity();return}const text=`杜工舎 ご担当者様\n\n${service}について相談します。\n\n会社・お店の名前：${name}\n業種：${data.get('industry')||'未記入'}\n現在のホームページ：${data.get('website')||'未記入'}\n\n相談したいこと：\n${detail}\n\nよろしくお願いいたします。`;document.getElementById('contact-text').value=text;document.getElementById('contact-result').hidden=false;document.getElementById('open-mail').href='mailto:info@morikosha.com?subject='+encodeURIComponent(service+'の相談')+'&body='+encodeURIComponent(text);document.getElementById('contact-status').textContent='文面を作成しました。まだ送信されていません。';document.getElementById('contact-text').focus()});document.getElementById('copy-contact').addEventListener('click',async()=>{const field=document.getElementById('contact-text');try{await navigator.clipboard.writeText(field.value);document.getElementById('contact-status').textContent='コピーしました。お使いのメールに貼り付けてお送りください。'}catch{field.select();document.getElementById('contact-status').textContent='文面を選択しました。コピーしてメールに貼り付けてください。'}})}
const legal=()=>{if(['#legal','#pp'].includes(location.hash)){const d=document.getElementById('legal-details');if(d)d.open=true;setTimeout(()=>document.querySelector(location.hash)?.scrollIntoView(),20)}};legal();addEventListener('hashchange',legal);
if(location.pathname.endsWith('/')||location.pathname.endsWith('index.html')){const h=location.hash;if(['#dl-sheet','#works','#works-pick','#price','#flow','#faq','#service','#erabot'].includes(h))location.replace('website.html'+h)}
})();

(()=>{const stage=document.querySelector('.mk-showcase');if(!stage)return;const orbit=document.createElement('div');orbit.className='mk-art-orbit';orbit.setAttribute('aria-hidden','true');for(let i=0;i<3;i++){const ring=document.createElement('i');ring.className='mk-art-ring';orbit.append(ring)}stage.prepend(orbit);})();

/* Glass knot */
(()=>{
 const old=document.querySelector('html[lang=ja] .mk-showcase');
 if(!old)return;
 const art=document.createElement('figure');
 art.className='fold';
 art.innerHTML='<div class="fold-space"><canvas role="img" aria-label="透明な青緑のガラスと金の糸が三つの輪を結ぶ立体作品"></canvas></div><figcaption><span>結び　<i>MUSUBI</i></span><button type="button">動きを止める</button></figcaption><nav aria-label="制作見本"><a href="website.html#works">ホームページ ↗</a><a href="menu/mihon.html#gin">メニュー ↗</a><a href="annai.html">会社案内 ↗</a></nav>';
 const canvas=art.querySelector('canvas'),ctx=canvas.getContext('2d'),button=art.querySelector('button');
 if(!ctx)return;
 old.replaceWith(art);
 const {sin,cos,PI}=Math,TAU=2*PI,media=matchMedia('(prefers-reduced-motion: reduce)');
 let phase=0,last=0,frame=0,active=true,paused=media.matches,x=0,y=0,tx=0,ty=0;
 function draw(){
 const w=canvas.width;ctx.setTransform(w/1000,0,0,w/1000,0,0);ctx.clearRect(0,0,1000,1000);
 const a=.32*sin(phase*.61)+y,b=.52*sin(phase*.46)+x,c=.24+phase*.095;
 const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
 function point(t){
 const r=250+93*cos(3*t),X=r*cos(2*t),Y=r*sin(2*t),Z=154*sin(3*t);
 const u=X*cb-Z*sb,v=X*sb+Z*cb,h=Y*ca-v*sa,z=Y*sa+v*ca,k=1800/(1900-z);
 return [500+(u*cc-h*sc)*k,465+(h*cc+u*sc)*k,z,k*(77+19*sin(3*t+.5*phase))];
 }
 ctx.save();ctx.translate(510,898);ctx.scale(1,.095);
 let shadow=ctx.createRadialGradient(0,0,0,0,0,370);shadow.addColorStop(0,'#24575543');shadow.addColorStop(1,'#24575500');ctx.fillStyle=shadow;ctx.fillRect(-370,-370,740,740);ctx.restore();
 const N=360,P=Array.from({length:N},(_,i)=>point(TAU*i/N));
 const sections=P.map(([u,v,z,r],i)=>{
 const l=P[(i+N-1)%N],h=P[(i+1)%N],angle=Math.atan2(h[1]-l[1],h[0]-l[0]),dx=-sin(angle)*r,dy=cos(angle)*r;
 return {u,v,z,dx,dy,angle};
 });
 const list=sections.map((p,i)=>({p,q:sections[(i+1)%N],i})).sort((a,b)=>a.p.z-b.p.z);
 for(const {p,q,i} of list){
 const {u,v,z,dx,dy,angle}=p;
 const light=.5+.5*cos(angle*2-phase*.32),shine=.5+.5*sin(angle*3+phase*.63);
 const gradient=ctx.createLinearGradient(u-dx,v-dy,u+dx,v+dy);
 const stops=[[0,'#173d41ed'],[.022,'#507b7e'],[.047,'#eeffff'],[.066,'#98c6c9cb'],[.11,'#31565cde'],[.19,'#91c7c9a8'],[.34,'#edfffcb0'],[.51,'#d5eae87a'],[.67,'#77aaad80'],[.81,'#416e76ad'],[.89,'#16383de0'],[.92,'#d3ae72'],[.94,'#fffce7'],[.967,'#72979b'],[1,'#203b41']];
 for(const [t,color] of stops)gradient.addColorStop(t,color);
 const sx=cos(angle)*.8,sy=sin(angle)*.8;
 ctx.beginPath();ctx.moveTo(u-dx-sx,v-dy-sy);ctx.lineTo(q.u-q.dx+sx,q.v-q.dy+sy);ctx.lineTo(q.u+q.dx+sx,q.v+q.dy+sy);ctx.lineTo(u+dx-sx,v+dy-sy);ctx.closePath();
 ctx.fillStyle=gradient;ctx.fill();ctx.fillStyle='rgba(8,45,55,'+Math.max(0,.19-light*.19-z*.00046)+')';ctx.fill();
 const line=(k,k2,width,color)=>{ctx.beginPath();ctx.moveTo(u+dx*k,v+dy*k);ctx.lineTo(q.u+q.dx*k2,q.v+q.dy*k2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()};
 const fil=j=>.64*sin(TAU*j/N*5+phase*.68);
 line(fil(i),fil(i+1),2.2,'rgba(255,255,255,.87)');
 line(fil(i)-.055,fil(i+1)-.055,1.3,'#99733d99');
 line(-.68,-.68,1+shine*7,'rgba(255,255,255,'+(.16+shine*.76)+')');
 line(.61,.61,1.2,'#ffffffce');
 }
 }
 function tick(now){frame=0;if(paused||!active||document.hidden)return;if(now-last>32){phase+=Math.min(.07,(now-last)/1000)*.55;last=now;x+=(tx-x)*.08;y+=(ty-y)*.08;draw()}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);button.textContent=paused?'動かす':'動きを止める';button.setAttribute('aria-pressed',String(paused));if(!paused&&active&&!document.hidden)frame=requestAnimationFrame(tick)}
 function size(){canvas.width=canvas.height=Math.min(1400,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio||1)));draw()}
 size();new ResizeObserver(size).observe(canvas);
 new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}).observe(canvas);
 canvas.onpointermove=e=>{if(e.pointerType==='mouse'){const r=canvas.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.75;ty=((e.clientY-r.top)/r.height-.5)*.65}};
 canvas.onpointerleave=()=>{tx=ty=0};button.onclick=()=>{paused=!paused;sync()};media.addEventListener('change',()=>{paused=media.matches;sync()});document.addEventListener('visibilitychange',sync);sync();
})();
