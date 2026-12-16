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

/* Folded paper sculpture */
(()=>{
 const old=document.querySelector('html[lang=ja] .mk-showcase');
 if(!old)return;
 const art=document.createElement('figure');
 art.className='fold';
 art.innerHTML='<div class="fold-space"><canvas role="img" aria-label="白と深緑の紙が螺旋状に重なり、金の縁が光を受けて回る立体作品"></canvas></div><figcaption><span>紙のかたち　<i>ORI</i></span><button type="button">動きを止める</button></figcaption><nav aria-label="制作見本"><a href="website.html#works">ホームページ ↗</a><a href="menu/mihon.html#gin">メニュー ↗</a><a href="annai.html">会社案内 ↗</a></nav>';
 const canvas=art.querySelector('canvas'),ctx=canvas.getContext('2d'),button=art.querySelector('button');
 if(!ctx)return;
 old.replaceWith(art);
 const {sin,cos,PI}=Math,TAU=2*PI,media=matchMedia('(prefers-reduced-motion: reduce)');
 let phase=0,last=0,frame=0,active=true,paused=media.matches,x=0,y=0,tx=0,ty=0;
 function draw(){
 const w=canvas.width;ctx.setTransform(w/1000,0,0,w/1000,0,0);ctx.clearRect(0,0,1000,1000);
 ctx.save();ctx.translate(505,896);ctx.scale(1,.14);
 const shadow=ctx.createRadialGradient(0,0,0,0,0,365);shadow.addColorStop(0,'#34291542');shadow.addColorStop(.55,'#4434211c');shadow.addColorStop(1,'#44342100');ctx.fillStyle=shadow;ctx.fillRect(-370,-370,740,740);ctx.restore();
 const a=.63+.17*sin(phase*.53)+y,b=-.31+.16*cos(phase*.41)+x;
 function project(X,Y,Z){
 let u=X*cos(b)-Z*sin(b),v=Z*cos(b)+X*sin(b),h=Y*cos(a)-v*sin(a),z=v*cos(a)+Y*sin(a),k=1650/(1850-z);
 return [500+(u*.94+h*.342)*k,474+(h*.94-u*.342)*k,z]
 }
 const sheets=[],N=130;
 for(let i=0;i<N;i++){
 const t=TAU*i/N+phase*.115,twist=t*2+phase*.29+.3*sin(t*2+phase*.3),ct=cos(t),st=sin(t);
 function point(u,v){
 const r=277+u*cos(twist)-v*sin(twist),z=u*sin(twist)+v*cos(twist)+46*sin(2*t+phase*.31);
 const sweep=.34*u+.1*v+18*sin(u/83);
 return project(r*ct-sweep*st,r*st+sweep*ct,z)
 }
 const q=[point(-151,-68),point(151,-68),point(151,68),point(-151,68)];
 const l=.5+.5*cos(t*2+phase*.37-.8),gold=i%17===0;
 const green=Math.min(1,Math.max(0,(sin(t*1+phase*.21+.8)+.32)*1.6));
 const tone=(shade)=>'rgb('+[0,1,2].map(j=>Math.round(((1-green)*[249,243,223][j]+green*[41,90,80][j])*(.69+.31*l)*shade)).join(',')+')';
 sheets.push({q,z:point(0,0)[2],tone,gold,green});
 }
 sheets.sort((a,b)=>a.z-b.z);
 for(const {q,tone,gold,green} of sheets){
 const [A,B,C,D]=q;
 ctx.beginPath();ctx.moveTo(A[0],A[1]);for(const p of [B,C,D])ctx.lineTo(p[0],p[1]);ctx.closePath();
 const g=ctx.createLinearGradient(A[0],A[1],C[0],C[1]);
 g.addColorStop(0,tone(.66));g.addColorStop(.43,tone(.93));g.addColorStop(.76,tone(1.04));g.addColorStop(1,tone(.84));
 ctx.fillStyle=g;ctx.fill();ctx.lineWidth=gold?2.6:1.05;ctx.strokeStyle=gold?'#cda357':green>.65?'#b8cbb58c':'#72644878';ctx.stroke();
 ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(C[0],C[1]);ctx.lineTo(D[0],D[1]);ctx.fillStyle='#1a1e1914';ctx.fill();
 ctx.beginPath();ctx.moveTo(B[0],B[1]);ctx.lineTo(C[0],C[1]);ctx.lineWidth=gold?3:1.65;ctx.strokeStyle=gold?'#f5d491':'#fffbe0b0';ctx.stroke();
 }
 }
 function tick(now){frame=0;if(paused||!active||document.hidden)return;if(now-last>32){phase+=Math.min(.07,(now-last)/1000)*.55;last=now;x+=(tx-x)*.08;y+=(ty-y)*.08;draw()}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);button.textContent=paused?'動かす':'動きを止める';button.setAttribute('aria-pressed',String(paused));if(!paused&&active&&!document.hidden)frame=requestAnimationFrame(tick)}
 function size(){canvas.width=canvas.height=Math.min(1650,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio||1)));draw()}
 size();new ResizeObserver(size).observe(canvas);
 new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}).observe(canvas);
 canvas.onpointermove=e=>{if(e.pointerType==='mouse'){const r=canvas.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.75;ty=((e.clientY-r.top)/r.height-.5)*.65}};
 canvas.onpointerleave=()=>{tx=ty=0};button.onclick=()=>{paused=!paused;sync()};media.addEventListener('change',()=>{paused=media.matches;sync()});document.addEventListener('visibilitychange',sync);sync();
})();
