/* 杜のなかまたち：小人を歩かせる・転ばせる・のぞかせる（2026-12-23）
   置き場 <div class="niwa" data-nk="tsugi gen" data-mono="zairyo:18 cedar:80"></div>
   のぞき <span class="nozoki" data-k="yuzu" data-from="left"></span>  絵は mori/nk/<名>.webp（240pxのコマを12列3段） */
(()=>{'use strict';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,R=Math.random,pick=a=>a[R()*a.length|0],clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const N={tsugi:['ツギ','hito',['ようこそ、杜へ。','こっち、こっち。','この板、運んできます。'],'first','はじめまして図鑑'],
gen:['ゲン','hito',['木は、急がせると割れる。','ほぞの具合、どうだい。','よし、組むか。'],'jobs','おしごと図鑑'],
shizuku:['シズク','hito',['また、来てくれる？','お花、どうぞ。'],'goodbye','さよなら図鑑'],
toki:['トキ','hito',['お忘れ物は、ありませんか。','まもなく、夕方です。'],'forgotten','わすれもの図鑑'],
konomi:['コノミ','hito',['お茶が入りましたよ。','木の実、拾ってきたの。'],'bando','ばんどう札所図鑑'],
uro:['ウロ','hito',['ふふ、見えているよ。','その本なら、三段目だ。'],'saikoku','さいこく札所図鑑'],
nae:['ナエ','hito',['きょうは、何の日？','芽が出たよ。'],'today','きょうは図鑑'],
fushi:['フシ','hito',['ゆっくりで、いいんじゃよ。','よっこらしょ。'],'chichibu','ちちぶ札所図鑑'],
tane:['タネ','kodomo',['ねえねえ、どこいくの。','みーつけた。'],'year','ことしは図鑑'],
mayu:['みー','kemono',['めえ。']],yuzu:['ゆー','kemono',['にゃあ。']],zakuro:['ゆず','tori',['ちちっ。']]};
/* 動き：[コマ,何拍か]。1拍=75ミリ秒。歩きだけは、進んだ距離に足を合わせる */
const A={aruku:[0,1,2,3,4,5,6,7].map(i=>[i,1]),tatsu:[[8,7],[9,7],[8,6],[10,1],[8,5]],tefuri:[11,12,13,14,13,12,11,12,13,14].map(i=>[i,1.6]),
korobu:[[15,1],[16,1],[17,1],[18,1.4],[19,3],[20,5],[21,11],[20,2],[22,2],[23,2],[24,3]],suwaru:[[25,6],[26,6],[25,6],[26,6],[25,7]],nozoku:[[27,6],[28,7],[27,5],[28,8]],
tobu:[29,30,31,32,33,29,30,31,32,33].map(i=>[i,1]),kakureru:[[8,14]]};
const HABA={zairyo:62,andon:26,cedar:34,tree:34,hedge:46,stump:26,boxes:40,hut:46,pine:42,maple:46,sakura:44,bamboo:44,signpost:20,mado:80};/* 小道具の幅（240pxで描いた絵の中での%） */
const HAKU=.075,HAYASA={tori:.86,kemono:.78,kodomo:.86,fushi:.5};/* 1秒に進む長さ（コマの大きさの何倍か） */
const AISATSU=['やあ。','おっと。','おさきに。','どうも。'];
if(document.documentElement.lang==='en'){const E={tsugi:['Tsugi','This way!','Welcome to the woods.'],gen:['Gen','Wood takes its time.','Right, let’s build.'],shizuku:['Shizuku','Come again soon?','A flower for you.'],toki:['Toki','Got everything with you?','Next stop, evening.'],konomi:['Konomi','Tea is ready.','I found some acorns.'],uro:['Uro','I can see you.','Third shelf, that book.'],nae:['Nae','It sprouted!','What day is it today?'],fushi:['Fushi','No need to hurry.','Heave-ho.'],tane:['Tane','Where are you going?','Found you!'],mayu:['Mii','Baa.'],yuzu:['Yuu','Meow.'],zakuro:['Yuzu','Tweet.']};for(const k in E){N[k][0]=E[k][0];N[k][2]=E[k].slice(1);N[k].length=3}AISATSU.splice(0,9,'Hello.','Oops.','After you.')}
const yards=[];let T=0,timer=0,paused=false,last=0,acc=0;
try{paused=localStorage.getItem('nakama')==='yasumi'}catch(e){}
class Hito{
 constructor(y,k){this.y=y;this.k=k;[this.name,this.kind,this.kotoba,this.hon,this.dai]=N[k];const e=this.el=document.createElement('div');e.className='nk nk-'+this.kind;e.innerHTML='<i></i>';this.i=e.firstChild;this.i.style.backgroundImage=`url(mori/nk/${k}.webp)`;y.el.append(e);
  this.x=R()*y.w;this.dir=R()<.5?1:-1;this.d=this.dg=R()<.5?R()*.3:.7+R()*.3;this.kyo=0;this.ma=0;this.rei=0;this.act='tatsu';this.n=0;this.left=0;this.goal=null;this.next=null;e.addEventListener('click',ev=>{if(!ev.target.closest('a'))this.osu()});e.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse'&&!this.fk)this.iu(pick(this.kotoba),2600)})}
 go(act,next){this.act=act;this.n=0;this.left=0;this.next=next||null}
 to(x,next,lane){const w=this.y.w;this.goal=clamp(x,this.y.pad,w-this.y.pad);this.hold=lane!==undefined;if(this.hold)this.dg=lane?.85:.1;const m=this.goal>this.x?1:-1;if(m!==this.dir){this.dir=m;this.ma=.1}this.go('aruku',next)}
 osu(){if(this.act==='korobu')return;this.go(this.kind==='hito'&&R()<.5?'tefuri':'tobu');this.iu(pick(this.kotoba),5200,true)}
 iu(t,ms,link){this.y.el.querySelectorAll('.fuki').forEach(f=>f.remove());const f=this.fk=document.createElement('div');f.className='fuki';const b=document.createElement('b');b.textContent=this.name;f.append(b,t);if(link&&this.hon&&!this.y.el.closest('.nolink')){const a=document.createElement('a');a.href=this.hon+'.html#read';a.textContent=this.dai+'を開く';f.append(a)}
  this.el.append(f);const r=f.getBoundingClientRect(),W=document.documentElement.clientWidth;if(r.left<8)f.style.setProperty('--zu',8-r.left+'px');if(r.right>W-8)f.style.setProperty('--zu',W-8-r.right+'px');clearTimeout(this.ft);this.ft=setTimeout(()=>{f.remove();this.fk=null},ms)}
 /* つぎに何をするか */
 omou(){const y=this.y,r=R();if(y.kakari&&!this.next){this.go(r<.45?'tatsu':r<.65?'tefuri':r<.8?'tobu':r<.9?'suwaru':'nozoku');return}const o=y.hito.filter(h=>h!==this);
  if(this.next){const f=this.next;this.next=null;f();return}
  if(y.mono.length&&r<.24){const m=pick(y.mono),s=R()<.5?-1:1;this.to(m.x+s*m.w*.1,()=>{this.dir=s;this.go('kakureru',()=>{this.to(m.x+s*(m.w*.5+y.t*.045),()=>{this.dir=s;this.go('nozoku',()=>this.to(m.x+s*m.w*.1,()=>this.go('kakureru'),0))},0)})},0);return}
  if(o.length&&r<.40){const h=pick(o);this.to(h.x+(this.x<h.x?-1:1)*y.t*.36,()=>{this.dir=h.x>this.x?1:-1;this.go(this.kind==='hito'?'tefuri':'tobu');if(h.act==='tatsu'||h.act==='suwaru'){h.dir=-this.dir;h.go('tobu')}},h.d>.5?1:0);return}
  if(r<.72){this.to(y.pad+R()*(y.w-2*y.pad));if(R()<.5)this.dg=R()<.5?R()*.3:.7+R()*.3;return}
  if(r<.80){this.go('suwaru');return}if(r<.86){this.go('tefuri');return}if(r<.90){this.go('tobu');return}this.go('tatsu')}
 step(dt){const y=this.y;this.rei-=dt;if(this.act==='aruku')this.aruku(dt);
  else{this.left-=dt/HAKU;let g=9;while(this.left<=0&&g--){const a=A[this.act];if(this.n>=a.length){this.omou();if(this.act==='aruku')break;continue}const[f,n]=a[this.n++];this.f=f;this.left+=n}
   if(this.act==='korobu'&&this.f<19)this.x+=this.dir*y.t*.4*dt}
  this.d+=clamp(this.dg-this.d,-dt*2.6,dt*2.6);this.kaku()}
 /* 歩く：向きを変える前にひと呼吸。小道具は奥か手前へ回り、人とは左右でなく奥と手前へよけ合う */
 aruku(dt){const y=this.y,t=y.t;if(this.ma>0){this.ma-=dt;this.f=8;return}
  let v=t*(this.k==='fushi'?HAYASA.fushi:HAYASA[this.kind]||.82);
  if(!this.hold)for(const m of y.mono){const e=(m.x-this.x)*this.dir;if(e>-m.w*.6&&e<m.w*.5+t*.5&&(this.goal-m.x)*this.dir>-m.w*.4)this.dg=this.d>.5?.9:.08}
  for(const o of y.hito){if(o===this||o.act==='korobu')continue;const e=(o.x-this.x)*this.dir;if(e<-t*.05||e>t*.62)continue;
   if(o.act==='aruku'&&o.dir===this.dir){if(Math.abs(o.d-this.d)<.4&&e<t*.42)v*=.55;continue}
   if(Math.abs(o.d-this.d)<.6&&!this.hold){const f=this.d===o.d?this.dir>0:this.d>o.d;this.dg=f?1:0;if(!o.hold&&o.act==='aruku')o.dg=f?0:1}
   if(e<t*.4)v*=.8;/* すれ違うときは、少しゆっくり */
   if(e<t*.3&&this.rei<=0&&o.rei<=0){this.rei=o.rei=7;if(R()<.35&&!y.kakari){if(this.kind==='hito'||this.kind==='kodomo')this.iu(pick(AISATSU),1100);else o.kind==='hito'&&o.iu(document.documentElement.lang==='en'?'Oh, '+this.name+'.':'おや、'+this.name+'。',1200)}}}
  const s=v*dt;this.x+=this.dir*s;this.kyo+=s;this.f=Math.floor(this.kyo/(t*.055))%8;
  if((this.goal-this.x)*this.dir<=0){this.x=this.goal;this.act='tatsu';this.n=99;this.left=0;this.f=8;return}
  if(R()<dt*(this.k==='tsugi'||this.k==='tane'?.055:.019)){const g=this.goal,nx=this.next,h=this.hold?+(this.dg>.5):undefined;this.go('korobu',()=>{this.iu(this.kind==='hito'||this.kind==='kodomo'?(document.documentElement.lang==='en'?'Ouch…':'……いたた。'):pick(this.kotoba),1500);this.to(g,nx,h)});y.kakeyoru(this)}}
 kaku(){const f=this.f||0,y=this.y,t=y.t,d=this.d,s=(this.kind==='kodomo'?.96:1)*(.95+.09*d);let kage=1;
  for(const m of y.mono){const e=this.x-m.x,c=Math.abs(e)<m.w*.5+t*.1;if(c&&d<.5){kage=.8;/* うしろを通ると、箱が少しゆれる */if(this.act==='aruku'&&Math.abs(e)<m.w*.22&&!m.yure){m.yure=1;const q=this.dir*1.1;m.im.animate([{transform:'translateX(-50%) rotate(0)'},{transform:`translateX(-50%) rotate(${q}deg)`},{transform:`translateX(-50%) rotate(${-q*.6}deg)`},{transform:'translateX(-50%) rotate(0)'}],{duration:420,easing:'ease-out'});setTimeout(()=>m.yure=0,1600)}}}
  this.i.style.backgroundPosition=`${f%12/11*100}% ${(f/12|0)/2*100}%`;this.i.style.transform=`scale(${this.dir*s},${s})`;if(kage!==this.kg){this.kg=kage;this.i.style.filter=kage<1?'brightness(.8)':''}
  this.el.style.transform=`translate(${(this.x-t*.393).toFixed(2)}px,${((d-.42)*t*.075).toFixed(2)}px)`;const z=d<.5?1+Math.round(d*30):60+Math.round(d*30);if(z!==this.z)this.el.style.zIndex=this.z=z}
}
class Niwa{
 constructor(el){this.el=el;el.setAttribute('aria-hidden','true');this.seen=false;this.kakari=el.classList.contains('kakari');this.hito=[];this.mono=[];this.size();
  (el.dataset.mono||'').split(' ').filter(Boolean).forEach(s=>{const[k,p]=s.split(':'),im=new Image;im.src=`mori/nk/m-${k}.webp`;im.className='mono mono-'+k;im.alt='';im.style.left=p+'%';el.append(im);this.mono.push({k,p:+p,im})});this.size();
  this.names=el.dataset.nk.split(' ').filter(Boolean);if(this.w<700&&el.dataset.sp)this.names=el.dataset.sp.split(' ')}
 size(){this.w=this.el.clientWidth;if(!this.hk){this.hk=document.createElement('b');this.hk.style.cssText='position:absolute;visibility:hidden;height:0;width:var(--t)';this.el.append(this.hk)}this.t=this.hk.getBoundingClientRect().width||150;this.pad=this.el.dataset.pad?+this.el.dataset.pad*this.w:this.t*.2;this.mono.forEach(m=>{m.x=m.p/100*this.w;m.w=this.t*HABA[m.k]/100})}
 start(){if(this.on)return;this.on=true;this.hito=this.names.map(k=>new Hito(this,k));const n=this.hito.length;this.hito.forEach((h,i)=>{h.x=this.pad+(this.w-2*this.pad)*(n===1?.5:(i+.2+R()*.6)/n);h.n=99;h.f=8;if(this.kakari){h.dir=-1;h.f=11}h.kaku()})}
 /* 端からひとり、歩いて入ってくる */
 fuyasu(k){const h=new Hito(this,k),m=R()<.5;h.x=m?-this.t*.2:this.w+this.t*.2;h.f=8;this.hito.push(h);h.to(this.pad+R()*(this.w-2*this.pad),()=>h.go('tefuri'));return h}
 kaeru(k){this.names=[k];if(!this.on)return;this.hito.forEach(h=>h.el.remove());const h=new Hito(this,k);this.hito=[h];if(still||paused){h.x=this.w/2;h.dir=-1;h.f=11;h.kaku();return}h.x=this.w*.9;h.to(this.w*.5,()=>{h.dir=-1;h.go('tefuri')},1)}
 kakeyoru(h){const o=this.hito.filter(a=>a!==h&&a.act!=='korobu').sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0];if(o&&Math.abs(o.x-h.x)<this.w*.5)o.to(h.x+(o.x<h.x?-1:1)*this.t*.36,()=>{o.dir=h.x>o.x?1:-1;o.go(o.kind==='hito'?'tefuri':'tobu')})}
 step(dt){this.hito.forEach(h=>h.step(dt));if(R()<dt*.06){const h=pick(this.hito);if(h&&!h.fk&&h.act!=='korobu'&&h.act!=='kakureru')h.iu(pick(h.kotoba),2600)}}
}
/* ふたりで長い材を運ぶ */
class Hakobi{constructor(el){this.el=el;el.setAttribute('aria-hidden','true');el.innerHTML='<i></i>';this.i=el.firstChild;this.x=-.25;this.f=0;this.wait=0}
 size(){}start(){}step(){const W=this.el.parentElement.clientWidth,t=this.i.clientHeight;if(this.wait-->0)return;this.f=(this.f+1)%8;this.x+=t*.046/W;if(this.x>1.02){this.x=-(2*t/W)-.02;this.wait=60}this.i.style.backgroundPosition=`0 ${this.f/7*100}%`;this.i.style.transform=`translateX(${this.x*W}px)`}}
/* 物かげからのぞく */
class Nozoki{constructor(el){this.el=el;const k=el.dataset.k;el.setAttribute('aria-hidden','true');el.innerHTML='<i></i>';this.i=el.firstChild;this.i.style.backgroundImage=`url(mori/nk/${k}.webp)`;this.d=el.dataset.from||'left';this.p=0;this.g=0;this.w=10+R()*40|0;this.f=27;el.addEventListener('pointerenter',()=>{if(this.p>.5){this.g=0;this.w=30+R()*40|0;this.haya=true}})}
 size(){}start(){}step(){this.w--;if(this.w<=0){if(this.g){this.g=0;this.w=24+R()*70|0}else{this.g=1;this.w=26+R()*30|0;this.haya=false}}
  this.p+=clamp(this.g-this.p,this.haya?-.5:-.16,.12);this.f=T%14<7?27:28;if(this.g&&this.w%17===3)this.f=10;this.kaku()}
 kaku(){const f=this.f,q=(1-this.p)*100,d=this.d;this.i.style.backgroundPosition=`${f%12/11*100}% ${(f/12|0)/2*100}%`;this.i.style.transform=d==='left'?`translateX(${-q}%)`:d==='right'?`translateX(${q}%) scaleX(-1)`:`translateY(${q}%)`}}
function tick(now){timer=requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000||.016);last=now;acc+=dt;let n=0;while(acc>HAKU){acc-=HAKU;T++;n++}
 for(const y of yards)if(y.seen){if(y instanceof Niwa)y.step(dt);else for(let i=0;i<n;i++)y.step()}}
function run(){const go=!paused&&!still&&!document.hidden&&yards.some(y=>y.seen);if(go&&!timer){last=performance.now();timer=requestAnimationFrame(tick)}if(!go&&timer){cancelAnimationFrame(timer);timer=0}}
const io=new IntersectionObserver(l=>{for(const e of l){const y=e.target._y;y.seen=e.isIntersecting;if(y.seen){y.start();if(still||paused)y.kaku?.()}}run()},{rootMargin:'120px 0px'});
const mk=(s,C)=>document.querySelectorAll(s).forEach(el=>{const y=new C(el);el._y=y;yards.push(y);if(y instanceof Nozoki&&(still||paused)){y.p=1;y.kaku()}io.observe(el)});
mk('.niwa',Niwa);mk('.hakobi',Hakobi);mk('.nozoki',Nozoki);
document.addEventListener('visibilitychange',run);let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>yards.forEach(y=>{const w=y.w;y.size();y.hito?.forEach(h=>{h.x*=y.w/(w||y.w);if(h.goal!==null)h.goal*=y.w/(w||y.w);h.kaku()})}),150)});
/* 動きを止めるボタン */
document.querySelectorAll('.yasumi').forEach(b=>{const f=()=>{b.textContent=document.documentElement.lang==='en'?(paused?'Let them walk':'Let them rest'):paused?'なかまを歩かせる':'なかまを休ませる';b.setAttribute('aria-pressed',paused)};if(still)b.hidden=true;f();b.onclick=()=>{paused=!paused;try{paused?localStorage.setItem('nakama','yasumi'):localStorage.removeItem('nakama')}catch(e){}f();run()}});
/* 見出しに呼ばれたら手を振る（案内役） */
window.nakamaVersion=1;
})();
