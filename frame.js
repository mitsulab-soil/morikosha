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
 const tabs=[...document.querySelectorAll('.mk-service-tabs a')];
 if(tabs.length){
  const mark=()=>{
   const active=tabs.filter(a=>document.querySelector(a.hash)?.getBoundingClientRect().top<innerHeight*.38).pop()||tabs[0];
   for(const a of tabs)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  };
  addEventListener('scroll',mark,{passive:true});mark();
 }
})();
