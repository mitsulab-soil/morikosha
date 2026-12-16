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

/* Glass studies, December 2026 */
(()=>{
 const main=document.querySelector('#main'),hero=main?.querySelector('.mk-hero,.mk-subhero');
 if(!hero||!window.IntersectionObserver||!window.ResizeObserver)return;
 const en=document.documentElement.lang==='en',home=hero.querySelector('.mk-showcase'),old=home||hero.querySelector('figure'),page=location.pathname.split('/').pop().replace(/^en-/,'').split('.')[0];
 const mode=({website:1,kaishu:2,menu:3,annai:4,profile:5,price:6,contact:7,hikaku:8,omoi:9})[page]||0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
 let stopped=reduced.matches,clock=0,last=0,frame=0,scroll=0,mx=0,my=0,px=0,py=0;
 const scenes=[],TAU=Math.PI*2,{sin,cos}=Math;
 const switcher=document.createElement('button');switcher.type='button';switcher.className='ms-switch';
 function scene(parent,kind,variant){
 const c=document.createElement('canvas'),g=c.getContext('2d');if(!g)return;
 c.className=kind==='wave'?'ms-lines':'ms-glass';c.setAttribute('aria-hidden','true');parent.append(c);
 const o={c,g,kind,variant,visible:false};scenes.push(o);
 new ResizeObserver(()=>{let w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const d=Math.min(2,devicePixelRatio||1,1550/w);c.width=Math.round(w*d);c.height=Math.round(h*d);paint(o)}).observe(c);
 new IntersectionObserver(([e])=>{o.visible=e.isIntersecting;if(o.visible)paint(o);schedule()}).observe(c);
 }
 function glass(g,t,v){
 const twist=.82+.48*sin(t*.53+v),angle=t*.18+.43+px*.47+v*.72+scroll*.29,tilt=.43+.075*sin(t*.39)+py*.14;
 const sh=g.createRadialGradient(0,0,0,0,0,363);sh.addColorStop(0,'#183d394c');sh.addColorStop(.5,'#36575324');sh.addColorStop(1,'#55756a00');
 g.save();g.translate(505,904);g.scale(1,.113);g.fillStyle=sh;g.fillRect(-380,-380,760,760);g.restore();
 g.save();g.translate(500,462+10*sin(t*.65));g.rotate(-.16+.055*sin(t*.4+v));
 const count=31;
 for(let i=0;i<count;i++){
 const f=i/(count-1),h=f-.5,r=238+55*cos(h*5.2+v*.7)+22*sin(f*TAU+t*.51+v),a=angle+h*twist*1.8;
 const wave=sin(f*4.5+t*.32+v),dx=wave*39,dy=-h*528;
 const shape=new Path2D(),n=64,power=v%3===1?.39:v%3===2?.72:.49;
 for(let j=0;j<n;j++){
 const k=TAU*j/n,X=Math.sign(cos(k))*Math.abs(cos(k))**power*r,Y=Math.sign(sin(k))*Math.abs(sin(k))**power*r;
 const x=dx+X*cos(a)-Y*sin(a),y=dy+(X*sin(a)+Y*cos(a))*tilt;
 if(j)shape.lineTo(x,y);else shape.moveTo(x,y)
 }
 shape.closePath();
 const color=g.createLinearGradient(dx-r,dy-r*.35,dx+r,dy+r*.32);
 color.addColorStop(0,'#bddbd983');color.addColorStop(.18,'#f7ffff63');color.addColorStop(.44,'#659f9c43');color.addColorStop(.7,'#1a626657');color.addColorStop(1,'#aacdcb8a');
 g.fillStyle=color;g.fill(shape);
 const edge=g.createLinearGradient(dx-r,dy,dx+r,dy);
 edge.addColorStop(0,'#144c50');edge.addColorStop(.22,'#d9f5ef');edge.addColorStop(.45+.13*sin(a*2),'#ffffff');edge.addColorStop(.74,'#256064');edge.addColorStop(1,'#87aaa6');
 g.save();g.translate(0,3);g.lineWidth=3;g.strokeStyle='#16484775';g.stroke(shape);g.restore();
 g.strokeStyle=i===7||i===23?'#bc914c':edge;g.lineWidth=i===7||i===23?3.2:1.85;g.stroke(shape);
 if(i===15){
 const ball=g.createRadialGradient(-39,-43,4,-4,0,110);
 ['#fffde8','#eac57a','#ac763c','#553a20'].forEach((val,index)=>ball.addColorStop([0,.32,.72,1][index],val));
 g.beginPath();g.arc(0,0,100,0,TAU);g.fillStyle=ball;g.fill()
 }
 }
 g.restore()
 }
 function paint({c,g,kind,variant:v}){
 const w=c.width,h=c.height;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);
 if(kind==='glass'){g.scale(w/1000,h/1000);glass(g,clock,v);return}
 const t=clock*.45+v+scroll*.85;
 for(let i=0;i<32;i++){
 const f=i/31;g.beginPath();
 for(let j=0;j<=112;j++){
 const u=j/112,amp=sin(Math.PI*u),y=.5+amp*(.19*sin(6.28*u+t+f*3.5)+.2*(f-.5)*cos(10*u-t)+.09*sin(12*u-t*.3+f));
 if(j)g.lineTo(u*w,y*h);else g.moveTo(0,y*h)
 }
 g.strokeStyle=i===15?'#b08340a6':'rgba(42,103,103,'+(.09+.22*sin(f*Math.PI))+')';g.lineWidth=Math.max(.7,w/1650);g.stroke()
 }
 }
 function schedule(){if(!frame&&!stopped&&!document.hidden&&scenes.some(o=>o.visible))frame=requestAnimationFrame(loop)}
 function loop(now){frame=0;if(stopped||document.hidden)return;if(now-last>=33){clock+=Math.min(65,now-last)*.001;last=now;scroll=window.scrollY/Math.max(innerHeight,500);px+=(mx-px)*.09;py+=(my-py)*.09;scenes.forEach(o=>{if(o.visible)paint(o)})}schedule()}
 function state(){root.classList.toggle('ms-still',stopped);switcher.textContent=stopped?(en?'Play motion':'動かす'):(en?'Pause motion':'動きを止める');schedule()}
 switcher.onclick=()=>{stopped=!stopped;state()};reduced.addEventListener('change',()=>{stopped=reduced.matches;state()});document.addEventListener('visibilitychange',schedule);
 const studio=document.createElement('figure');studio.className='ms-studio';studio.setAttribute('aria-label',en?'Rotating layers of glass':'透明な板が光を受け、ゆっくりと開いていく立体作品');
 scene(studio,'glass',mode);
 const caption=document.createElement('figcaption');caption.innerHTML='<span>光の層　<i>STRATA &nbsp; / &nbsp; '+String(mode+1).padStart(2,'0')+'</i></span>';caption.append(switcher);studio.append(caption);
 if(home){studio.insertAdjacentHTML('beforeend','<nav aria-label="制作見本"><a href="website.html#works">ホームページ ↗</a><a href="menu/mihon.html#gin">メニュー ↗</a><a href="annai.html">会社案内 ↗</a></nav>');home.replaceWith(studio)}
 else if(old){
 const product=['website','kaishu','menu','annai','hikaku'].includes(page)&&!en;
 if(product){old.classList.add('ms-product');const inset=document.createElement('div');inset.className='ms-inset';scene(inset,'glass',mode);old.prepend(inset);old.append(switcher)}
 else old.replaceWith(studio)
 }
 hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const b=hero.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5}});
 hero.addEventListener('pointerleave',()=>{mx=my=0});
 const wave=(target,v)=>{if(!target)return;const div=document.createElement('div');div.className='ms-wave';target.before(div);scene(div,'wave',v)};
 wave(main.querySelector('.mk-cta')||main.querySelector('.legacy-content')||main.querySelector('.mk-wrap'),mode);
 if(home)wave(main.querySelector('#about'),3);
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ms-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px 3% 0px'});
 main.querySelectorAll('.mk-service,.mk-heading,.mk-design,.mk-steps article,.mk-two>div,.mk-comparison figure,.legacy-content .lede,.legacy-content .mn5 li,.legacy-content .mn-h,.legacy-content .pr-row,.legacy-content .qa,.mk-faq details,.mk-story-text,.mk-cta>div').forEach(el=>{el.classList.add('ms-enter');io.observe(el)});
 state();
})();
