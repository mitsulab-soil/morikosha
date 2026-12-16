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

/* 2026-12-16 / 制作見本 */
(()=>{
 const stage=document.querySelector('html[lang=ja] .mk-showcase');
 if(!stage)return;
 const links=[...stage.querySelectorAll('a')].filter(a=>a.querySelector('img'));
 if(links.length!==3)return;
 const names=['会社ホームページ','多言語メニュー','会社案内'];
 const gallery=document.createElement('figure');
 gallery.className='atelier';
 gallery.innerHTML='<div class="atelier-scene"><div class="atelier-light"></div><div class="atelier-prints"></div></div><div class="atelier-controls"><span class="atelier-count"></span><a class="atelier-title"></a><button aria-label="前の制作見本">←</button><button aria-label="次の制作見本">→</button><button aria-label="自動切り替えを停止">Ⅱ</button></div><figcaption>掲載している制作物は架空の会社・店舗の見本です。</figcaption>';
 const prints=gallery.querySelector('.atelier-prints');
 links.forEach((a,i)=>{const img=a.querySelector('img');img.loading='eager';a.replaceChildren(img);a.className='atelier-print';a.setAttribute('aria-label',names[i]+'の見本を見る');prints.append(a)});
 const [prev,next,pause]=gallery.querySelectorAll('button'),title=gallery.querySelector('.atelier-title');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,playing=!reduced.matches,timer;
 function show(n){index=(n+3)%3;links.forEach((a,i)=>{a.classList.toggle('shown',i===index);a.inert=i!==index;a.setAttribute('aria-hidden',String(i!==index))});title.textContent=names[index]+' ↗';title.href=links[index].href;gallery.querySelector('.atelier-count').textContent='0'+(index+1)+'  /  03'}
 function play(on){clearInterval(timer);playing=on;gallery.classList.toggle('still',!on);pause.textContent=on?'Ⅱ':'▷';pause.setAttribute('aria-label',on?'自動切り替えを停止':'自動切り替えを開始');if(on)timer=setInterval(()=>{if(!document.hidden&&!prints.matches(':hover')&&!prints.contains(document.activeElement)&&document.activeElement!==title)show(index+1)},7500)}
 prev.onclick=()=>{play(false);show(index-1)};next.onclick=()=>{play(false);show(index+1)};pause.onclick=()=>play(!playing);
 reduced.addEventListener('change',()=>play(!reduced.matches));show(0);play(playing);stage.replaceWith(gallery);
})();
