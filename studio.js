(()=>{
 const link=document.querySelector('#feature'), image=link.querySelector('img'), title=link.querySelector('span');
 const options=document.querySelectorAll('.choices button');
 options.forEach(button=>button.addEventListener('click',()=>{
  const section=document.getElementById(button.dataset.case);
  const source=section.querySelector('img');
  link.hash=section.id;
  image.src=source.src;
  image.alt=source.alt;
  title.textContent=section.querySelector('h2').textContent+'　↘';
  options.forEach(o=>o.setAttribute('aria-pressed',String(o===button)));
 }));
 const brief=document.querySelector('#brief'),send=document.querySelector('#sendBrief');
 function update(){
  const names=[...brief.querySelectorAll('input:checked')].map(i=>i.parentElement.textContent.trim());
  const topic=names.join('・')||'制作内容は相談して決めたい';
  brief.querySelector('output').textContent=topic;
  send.href='mailto:info@morikosha.com?subject='+encodeURIComponent('制作の相談｜'+topic)+'&body='+encodeURIComponent('相談内容：'+topic+'\r\n届けたい相手：\r\n希望時期：\r\nご予算（任意）：\r\n');
 }
 brief.addEventListener('change',update);window.addEventListener('pageshow',update);update();
})();

(()=>{
 const books=[...document.querySelectorAll('.editions .jacket')];
 const colors={jobs:'#f3e6ca',today:'#e0e8ee',first:'#dceae2',year:'#dfe8eb',forgotten:'#f0e5c8',goodbye:'#f4ddd1',chichibu:'#dfe7db',bando:'#dae7ef',saikoku:'#f1dfcf'};
 const tint=b=>colors[b.getAttribute('href').split('.')[0]];
 books.forEach(b=>b.parentElement.style.setProperty('--paper-color',tint(b)));
 const stage=document.querySelector('.library'),nav=stage.querySelector('.booknav'),shelf=stage.querySelector('.shelf');
 let i=0;
 function showBook(step){
  i=(i+step+books.length)%books.length;
  const current=books[i],name=current.querySelector('b').textContent;
  stage.style.setProperty('--tint',tint(current));
  [...shelf.children].forEach((el,j)=>{
   const book=books[(i+j-1+books.length)%books.length];
   el.querySelector('img').src=book.querySelector('img').src;
   if(j!==1)el.setAttribute('aria-label',book.querySelector('b').textContent+'を選ぶ');
  });
  shelf.querySelector('a img').alt=name+'を試し読み';
  for(const a of stage.querySelectorAll('.bookstage a'))a.href=current.href+'#read';
  nav.querySelector('small').textContent=String(i+1).padStart(2,'0')+' / 09';
  nav.querySelector('b').textContent=name;
 }
 for(const row of [shelf,nav])row.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>showBook(j?1:-1));
 showBook(0);
})();

if('IntersectionObserver' in window && Element.prototype.animate){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   observer.unobserve(entry.target);
   if(!preference.matches)entry.target.animate([
    {opacity:.4,transform:'translateY(22px)'},
    {opacity:1,transform:'translateY(0)'}
   ],{duration:720,easing:'cubic-bezier(.2,.7,.2,1)'});
  }
 },{threshold:.08});
 document.querySelectorAll('.case>img,.studio>img,.editions>div,.appset>div').forEach(el=>observer.observe(el));
}

(()=>{
 const menu=document.querySelector('#business');
 if(!menu)return;
 const moods=[...document.querySelectorAll('.moods button')];
 const proof=document.querySelector('.proof'),picture=proof.querySelector('img');
 let selected=0;
 function showChoice(i){
  selected=i;
  const id=menu.value+'-'+(i+1);
  const sector=menu.selectedOptions[0].textContent;
  moods.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
  picture.src='assets/card-'+id+'.jpg';
  picture.alt=sector+'のホームページ見本・'+moods[i].textContent;
  proof.href='preview/'+id+'.html';
  document.querySelector('#journey').href='website.html?gyoshu='+menu.value+'&style='+(i+1)+'#flow';
  document.querySelector('#mood').textContent=sector+'　／　'+moods[i].getAttribute('aria-label');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   proof.querySelector('div').animate?.([{transform:'rotateY(-24deg) translateZ(-60px)',opacity:.5},{transform:'rotateY(0deg)',opacity:1}],{duration:570,easing:'cubic-bezier(.16,.75,.28,1)'});
  }
 }
 menu.onchange=()=>showChoice(selected);
 moods.forEach((el,i)=>el.onclick=()=>showChoice(i));
 if(menu.value!=='kenchiku')showChoice(0);
})();

(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!window.IntersectionObserver||!Element.prototype.animate)return;
 const enter=new IntersectionObserver(entries=>{
  for(const item of entries){
   if(!item.isIntersecting)continue;
   const el=item.target;
   enter.unobserve(el);
   if(reduced.matches)continue;
   const right=el.parentElement.matches(':nth-child(even)');
   el.animate([{transform:'perspective(1100px) translateY(36px) rotateX(12deg) rotateY('+(right?-7:7)+'deg)',opacity:.6},
    {transform:'perspective(1100px) translateY(0) rotateX(0) rotateY(0)',opacity:1}],
    {duration:760,easing:'cubic-bezier(.15,.68,.2,1)'});
  }
 },{threshold:.1});
 document.querySelectorAll('.work-grid a>div,.bookstage,.invitation h2').forEach(el=>enter.observe(el));
})();
