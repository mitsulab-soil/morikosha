(()=>{
 const toggle=document.querySelector('.studio-head button'),nav=document.querySelector('.studio-head nav');
 if(toggle&&nav){
  function open(state){toggle.setAttribute('aria-expanded',state);toggle.textContent=document.documentElement.lang==='en'?(state?'Close':'Menu'):(state?'閉じる':'メニュー');nav.classList.toggle('open',state)}
  matchMedia('(max-width:960px)').addEventListener('change',()=>open(false));
  toggle.onclick=()=>open(!nav.classList.contains('open'));
  document.addEventListener('click',e=>{if(!toggle.contains(e.target))open(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){open(false);toggle.focus()}});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.studio-head'))open(false)});
 }
 // スマホの下の帯。相談ページには出さない。トップでは島の操作と重ならないよう、島を過ぎてから出す
 const talk=document.querySelector('.studio-head .talk');
 if(talk&&!talk.hasAttribute('aria-current')&&!document.querySelector('#contact-builder')){
  const bar=document.createElement('div'),link=document.createElement('a'),isle=document.querySelector('.island'),end=document.querySelector('#top #contact .ways');
  bar.className='talk-bar';link.href=talk.getAttribute('href');link.textContent=document.documentElement.lang==='en'?'Contact us　→':'制作の相談をする　→';bar.append(link);document.body.append(bar);
  if(isle&&'IntersectionObserver' in window){
   const seen=new Set();
   const watch=new IntersectionObserver(list=>{for(const e of list)e.isIntersecting?seen.add(e.target):seen.delete(e.target);bar.classList.toggle('away',seen.size>0)},{threshold:.12});
   bar.classList.add('away');watch.observe(isle);if(end)watch.observe(end);
  }
 }
 const tabs=[...document.querySelectorAll('.mk-service-tabs a')];
 if(tabs.length){
  const mark=()=>{
   const active=tabs.filter(a=>document.querySelector(a.hash)?.getBoundingClientRect().top<innerHeight*.38).pop()||tabs[0];
   for(const a of tabs)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  };
  addEventListener('scroll',mark,{passive:true});mark();
 }
})();
