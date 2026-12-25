/* 舞台：なかまが、それぞれの台本で動く（2026-12-24）。
   ・冒頭の「工房」 .tobira .ba … 棚に立つ「想像を、かたちに。」のまわりで十二人が働く。「に」は、本当に塗り終わる
   ・ホームページ制作の .mochi … みんなで画面を持ち上げる
   背景と型紙は 09_Auto/scripts/mori3d/nakama/koubou.py。体の動きは nakama.js の Ko
   場所の数え方：1＝こびとの1升。x＝右、y＝奥、z＝上。棚は z=F1（上の段）・F2（下の段）、床は z=0 */
(()=>{'use strict';
if(!window.NAKAMA)return;
const EN=document.documentElement.lang==='en',tate=matchMedia('(max-aspect-ratio:1/1)');
NAKAMA.then(M=>{if(!M)return;
const{RT,Ko,N,kake,gyo,oki,yards,pick,clamp,still,yasumi,run}=M,{sin,cos,abs,min,max,PI,hypot,atan2,sign,exp,sqrt}=Math,R=Math.random,ST=.32,CT=sqrt(1-ST*ST);
const iro=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),hk=(x,y,z,w,h,d)=>[w,0,0,x,0,h,0,y,0,0,d,z];
const KI=iro('#d9a968'),KU=iro('#8a5a34'),MIDORI=iro('#2c7358'),SHIRO=iro('#fffaf0'),AKA=iro('#e8503a'),KAMI=['#e8503a','#ffffff','#f28aa5','#2f7fb0','#3d9150','#fff1c4','#6d50a8'].map(iro);
const ATAMA={tsugi:28,gen:26,shizuku:28,toki:28,konomi:28,uro:32,nae:22,fushi:25,tane:20,mayu:20,yuzu:18,zakuro:13};
/* ── 動きの部品（function* は、1こまごとに進む台本） */
const matsu=function*(s){let t=0;while(t<s)t+=yield};
const suru=function*(a,act,s,muki){a.act=act;a.tm=0;if(muki!==undefined)a.muki=muki;yield*matsu(s)};
/* 向き：0＝こちら、±π/2＝横、π＝奥。横を向くときは、少しこちらへ開いて顔を見せる */
const kao=(dx,dy)=>{const t=atan2(dx,-dy),q=abs(t);return sign(t)*(q<1.05?q:q<2?1.05+(q-1.05)*.3:q)};
const iku=function*(a,x,y,{v=15,act='aruku',z=a.z}={}){const x0=a.x,y0=a.y,z0=a.z,L=hypot(x-x0,y-y0);if(L<.1)return;a.muki=kao(x-x0,y-y0);a.act=act;const l=(a.ko.leg||2.6)*(act==='hashiru'?4.4:2.5)*a.s*a.ko.s;let d=0;while(d<L){const e=v*(yield);d=min(L,d+e);const u=d/L;a.x=x0+(x-x0)*u;a.y=y0+(y-y0)*u;a.z=z0+(z-z0)*u;a.ph+=e/l}};
const tobu=function*(a,x,y,z,{h=9,s=.5,act='haneru'}={}){const x0=a.x,y0=a.y,z0=a.z;if(hypot(x-x0,y-y0)>1)a.muki=kao(x-x0,y-y0);a.tobi=1;a.qv+=3;a.act=act;a.tm=0;let t=0;while(t<s){t+=yield;const u=min(1,t/s);a.x=x0+(x-x0)*u;a.y=y0+(y-y0)*u;a.z=z0+(z-z0)*u+4*h*u*(1-u);if(u>.55)a.g=z}a.z=a.g=z;a.qv-=5.5;a.tobi=0;a.act='tatsu'};
const noboru=function*(a,x,y0,z0,y1,z1,v=27){a.tobi=1;a.x=x;a.act='noboru';a.muki=PI;const L=z1-z0;let d=0;while(d<L){const e=v*(yield);d=min(L,d+e);a.y=y0+(y1-y0)*d/L;a.z=z0+d;a.ph+=e/13}a.tobi=0};
/* ── 役 */
class Yaku{
 constructor(b,k,x,y,z,f,o={}){Object.assign(this,{b,k,x,y,z,s:b.s,yaw:0,muki:0,act:'tatsu',tm:R()*3,ph:R(),m:0,g:z,o:0,look:0,miru:0,q:1,qv:0,tobi:0},o);this.yaw=this.muki;this.ko=new Ko(k);[this.na,,this.kotoba]=N[k];if(o.mochi)this.ko.mochi=o.mochi;if(o.ude)this.ko.ude=o.ude;b.A.push(this);b.Y[k]=this;if(f){this.naka=f(this);this.naka.next()}}
 step(dt){this.tm+=dt;const g=this.wari||this.naka;if(g&&g.next(dt).done){if(this.wari)this.wari=null;else this.naka=null}
  const d=this.muki-this.yaw;this.yaw+=atan2(sin(d),cos(d))*(1-exp(-dt*10));this.qv+=((1-this.q)*250-this.qv*15)*dt;this.q+=this.qv*dt;this.look+=(this.miru-this.look)*(1-exp(-dt*5));this.ko.pose(dt,this.act,this.tm,this.ph,this.look)}
 /* 台本の途中に、ひと動きはさむ。終わったら、もとの続きへ */
 waru(f){if(this.wari||this.tobi)return false;const a=this.act,m=this.muki,z=this.z,g=f(this),t=this;this.wari=(function*(){yield*g;t.act=a;t.muki=m;t.z=z;t.tm=0})();this.wari.next();return true}
 iu(t,ms=2100,na){this.b.iu(this,t,ms,na)}
 osu(){const t=pick(this.kotoba);if(this.nemuri){this.iu(EN?'Zzz… five more minutes…':'むにゃ……あと五分……。',2600,1);return}this.waru(function*(a){yield*suru(a,a.ko.mochi||a.naosu?a.act:'tobu',a.ko.mochi?.5:1.05,0)});if(!this.tobi)this.qv+=4;this.iu(t,3200,1)}
 kumi(){const b=this.b,X=this.x+b.WU/2,Z=-this.y,l=this.ko.katati(X,Z,this.yaw,this.s,this.z);if(abs(this.q-1)>.008){const q=clamp(this.q,.62,1.32),p=1/sqrt(q),S=[p,0,0,X*(1-p),0,q,0,this.z*(1-q),0,0,p,Z*(1-p)];for(const e of l)e[1]=kake(S,e[1])}l.g=this.g;l.m=this.m;l.o=this.o;l.nashi=this.nashi||this.z-this.g>15;return l}}
/* ── 舞台 */
class Butai{
 constructor(el,o){this.el=el;this.o=o;el._y=this;const c=this.cv=document.createElement('canvas');c.className='yakusha';c.setAttribute('aria-hidden','true');el.append(c);this.cx=c.getContext('2d');this.kf=document.createElement('div');this.kf.className='kotonoha';this.kf.setAttribute('aria-hidden','true');el.append(this.kf);this.F=[];yards.push(this);
  new IntersectionObserver(([e])=>{this.seen=e.isIntersecting;if(this.seen){this.start();if(still||yasumi())this.kaku()}run()},{rootMargin:'60px 0px'}).observe(el);
  el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const a=this.dare(e);c.style.cursor=a?'pointer':'';if(a&&a!==this.mae&&!this.F.some(f=>f.a===a))a.iu(pick(a.kotoba),2200,1);this.mae=a});
  el.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const a=this.dare(e);if(a){if(still||yasumi())a.iu(pick(a.kotoba),3000,1);else a.osu()}})}
 /* 指した所に、だれがいるか */
 dare(e){const r=this.cv.getBoundingClientRect(),x=(e.clientX-r.left)/this.u-this.WU/2,h=(r.bottom-e.clientY)/this.u+this.V0;let b=null,m=e.pointerType==='touch'?15:11;for(const a of this.A){if(a.m===1)continue;const d=hypot(x-a.x,(h-(a.z+ATAMA[a.k]*.5*a.s)*CT-a.y*ST)*.8);if(d<m){m=d;b=a}}return b}
 kumu(){const k=tate.matches;if(this.A&&this.k===k)return;this.k=k;this.haba=null;this.A=[];this.Y={};this.E=[];this.kami=[];this.t=0;this.F.forEach(f=>f.e.remove());this.F=[];this.o.kumu(this,k)}
 size(){this.kumu();this.w=this.cv.clientWidth;this.h=this.cv.clientHeight;if(this.haba)this.WU=this.haba(this.w);this.u=this.w/this.WU;this.ji=null}
 /* 舞台のとなりの文と釦の場所（舞台の左下から）。ふきだしがその上を通るあいだは消す */
 moji(){const E=this.el.getBoundingClientRect(),L=[],g=document.createRange(),w=document.createTreeWalker(this.el.closest('section,header,main'),NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();){const e=n.parentElement;if(!n.data.trim()||e.closest('.kotonoha,script,style')||e.getBoundingClientRect().width<5)continue;g.selectNodeContents(n);for(const q of g.getClientRects())if(q.right>E.left&&q.left<E.right&&q.bottom>E.top-40&&q.top<E.bottom)L.push([q.left-E.left,E.bottom-q.bottom,q.right-E.left,E.bottom-q.top])}return L}
 start(){if(!this.on){this.on=true;this.size();for(let i=0;i<20;i++)this.step(.05)}}
 step(dt){this.t+=dt;for(const a of this.A)a.step(dt);if(this.nichi)this.nichi(dt);
  for(const p of this.kami){p.t+=dt;p.vz=max(-26,p.vz-60*dt);p.x+=(p.vx+9*sin(p.t*3+p.r))*dt;p.z+=p.vz*dt;p.r+=dt*p.w}if(this.kami.length&&this.kami[0].t>5)this.kami=[];
  this.F=this.F.filter(f=>{if((f.ms-=dt*1000)<0){f.e.remove();return false}this.oku(f);return true})}
 kaku(){if(!this.on)this.start();this.egaku()}
 egaku(){if(!this.A||this.w<2)return;const l=[];for(const a of this.A)if(!a.kakure)l.push(a.kumi());for(const f of this.E){const g=f();if(g)l.push(g)}
  if(this.kami.length){const g=this.kami.map(p=>['hako',kake(gyo(p.x+this.WU/2,p.z,-p.y,p.r,p.r*.7,0),hk(-.9,-.6,-.08,1.8,1.2,.16)),p.c]);g.nashi=1;l.push(g)}
  RT.kaku(this.cx,this.w,this.h,l,-this.V0,this.u,this.kt||null)}
 /* ふきだし */
 /* 縦長の画面では、絵にかぶらないよう、絵の下の1行（.seri）に出す。1行が無い舞台では、押されたときだけ話す */
 iu(a,t,ms,na){if(this.k){const q=this.seri=this.seri||this.el.parentElement.querySelector('.seri');if(q){if(!na&&this.t<(this.sm||0))return;this.sm=this.t+max(ms/1000,2.4)+1.2;const b=document.createElement('b');b.textContent=a.na;q.replaceChildren(b,t);delete q.dataset.kara;clearTimeout(this.st);this.st=setTimeout(()=>{q.dataset.kara=''},max(ms,2400));return}if(!na)return}const o=this.F.find(f=>f.a===a);if(o){if(!na)return;o.ms=0;o.e.remove();this.F=this.F.filter(f=>f!==o)}if(this.F.length>(this.k?1:2)){if(!na)return;const f=this.F.shift();f.e.remove()}const e=document.createElement('span'),s=document.createElement('span');e.className='iu';if(na){const b=document.createElement('b');b.textContent=a.na;s.append(b)}s.append(t);e.append(s);this.kf.append(e);const f={a,e,ms,na,w:s.offsetWidth,h:s.offsetHeight};if(!this.F.length)this.ji=null;this.F.push(f);this.oku(f);if(f.k){e.remove();this.F.pop()}}
 oku(f){const a=f.a,u=this.u,x=(a.x+this.WU/2)*u,y=((a.z+ATAMA[a.k]*a.s*(a.act==='suwaru'||a.act==='yomu'||a.act==='neru'?.82:1)+2)*CT+a.y*ST-this.V0)*u,h=f.w/2+8,X=clamp(x,h,max(h,this.w-h));f.e.style.transform=`translate(${X.toFixed(1)}px,${(-y).toFixed(1)}px)`;f.e.style.setProperty('--o',(x-X).toFixed(1)+'px');if(f.na)return;const l=X-f.w/2-20,r=X+f.w/2+20,k=(this.ji=this.ji||this.moji()).some(q=>q[2]>l&&q[0]<r&&q[3]>y&&q[1]<y+f.h+4);if(k!==!!f.k){f.k=k;f.e.style.opacity=k?0:''}}
 fubuki(n,x,w,z){for(let i=0;i<n;i++)this.kami.push({x:x+(R()-.5)*w,y:-14-R()*12,z:z+R()*22,vx:(R()-.5)*22,vz:10+R()*30,r:R()*6,w:4+R()*6,t:0,c:pick(KAMI)})}
}
/* ── 「に」を塗る：色ちがいの2枚を、塗り終えた所まで重ねる */
class Nuri{
 constructor(b,k,waku){this.b=b;this.p=.5;this.iro=1;const c=this.cv=document.createElement('canvas');c.className='nuri';c.setAttribute('aria-hidden','true');const[x0,x1,y0,y1]=waku;c.style.cssText=`left:${x0*100}%;width:${(x1-x0)*100}%;bottom:${y0*100}%;height:${(y1-y0)*100}%`;b.cv.before(c);this.y0=y0*b.HU+b.V0;this.y1=y1*b.HU+b.V0;this.xw=(x1-x0)*b.WU;
  this.D=[...Array(9)].map((_,i)=>({x:(i+.25+R()*.5)/9,w:.018+R()*.014,l:2+R()*6}));this.im=[0,1].map(i=>{const m=new Image;m.src=`mori/koubou/ni-${k}-${i}.webp`;return m});Promise.all(this.im.map(m=>m.decode())).then(()=>{c.width=this.im[0].width;c.height=this.im[0].height;this.cx=c.getContext('2d');this.kaku()}).catch(()=>{})}
 /* いま塗っている高さ（z） */
 get z(){return this.b.F2+(1-this.p)*(this.b.SZ+3)}
 kaku(){const c=this.cx;if(!c)return;const W=this.cv.width,H=this.cv.height,e=8,[a,b]=[this.im[1-this.iro],this.im[this.iro]];c.clearRect(0,0,W,H);c.drawImage(a,0,0);if(this.p>0){const y=(1-(this.z*CT+.6-this.y0)/(this.y1-this.y0))*H,k=H/(this.y1-this.y0);c.save();c.beginPath();c.moveTo(0,-2);for(let i=0;i<=W;i+=2){const x=i/W;let q=1.1*sin(x*19+this.iro*2)+.6*sin(x*47);for(const d of this.D){const r=(x-d.x)/d.w;if(abs(r)<1)q+=d.l*min(1,this.p*3)*sqrt(1-r*r)}c.lineTo(i,y+q*k*.55)}c.lineTo(W,-2);c.closePath();c.clip();c.drawImage(b,0,0);c.restore()}
  /* ふちを、背景になじませる */
  c.globalCompositeOperation='destination-in';for(const[x0,y0,x1,y1]of[[0,0,e,0],[W,0,W-e,0],[0,0,0,e],[0,H,0,H-e]]){const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#0000');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,W,H)}c.globalCompositeOperation='source-over'}
}
/* ── 持ち物 */
const fude=c=>[['armR','hako',hk(-.45,-14.5,-.45,.9,9,.9),KI],['armR','hako',hk(-1.6,-17.6,-1,3.2,3.4,2),c]],
 hata=[['armR','hako',hk(-.4,-20,-.4,.8,15,.8),KI],['armR','hako',hk(.4,-20,-.2,9,6.4,.4),AKA]],
 kuwae=c=>[['head','hako',hk(-9,-2.2,6.4,16,1.2,1.2),KI],['head','hako',hk(6.6,-2.9,5.8,3.6,2.6,2.4),c]],
 obon=[['up','hako',hk(-5.5,8.6,4.6,11,.7,7.4),KU],['up','d_cup',kake(gyo(-2.2,9.3,8.2,0,0,0,.30),[1,0,0,-.5,0,1,0,0,0,0,1,-.5])],['up','d_cup',kake(gyo(2.8,9.3,8.2,0,0,0,.30),[1,0,0,-.5,0,1,0,0,0,0,1,-.5])]];
const J=EN?{ori:['This way, this way.','Easy… easy.'],pi:'Tweet!',wa:['Heave!','Ho!'],mata:'Turn around!',mou:'Almost there!',dekita:'Done!',shiro:'…White would be nice, too.',midori:'…No, green after all.',ee:'What?!',fumu:['Hmm, I see.','Next page…'],kaeshi:'Give me back my brush!',nya:'Meow.',ita:'Ouch…',hi:['…One sheep…','…Two sheep…','…Three sheep…'],cha:['Tea is ready.','Shall we take a break?'],chi:'Tweet.',hana:'Baa! ♪',ii:'…Smells nice…',nemu:'Baa… zzz…',hatto:'Baa!?'}:
 {ori:['オーライ、オーライ。','もうちょい、右。'],pi:'ピッ。',wa:['わっしょい。','よいしょ。'],mata:'まわります。',mou:'もうすこし！',dekita:'できた！',shiro:'……白も、いいな。',midori:'……やっぱり、緑。',ee:'ええっ。',fumu:['ふむ、ふむ。','つぎのページ……。'],kaeshi:'ふで、かえして！',nya:'にゃあ。',ita:'……いたた。',hi:['……ひつじが、いっぴき。','……ひつじが、にひき。','……ひつじが、さんびき。'],cha:['お茶が入りましたよ。','ひと休み、しましょ。'],chi:'ちちっ。',hana:'めえっ♪',ii:'……いいにおい……。',nemu:'めえ……むにゃ。',hatto:'めっ！？'};
/* ── 配役 */
const KOUBOU={
 kumu(b,sp){Object.assign(b,sp?{WU:172,HU:264,V0:-58,F1:69,F2:17,SZ:37,s:.92}:{WU:408,HU:222,V0:-33,F1:86,F2:17,SZ:54,s:1});const{F1,F2}=b,kk=sp?'sp':'pc';
  b.kt=null;RT.kata(`mori/koubou/kata-${kk}.webp`).then(t=>{if(b.k===sp){b.kt=t;b.on&&b.egaku()}}).catch(()=>{});
  b.el.querySelectorAll('.nuri').forEach(e=>e.remove());const nu=b.nuri=new Nuri(b,kk,sp?[728/1118,1040/1118,476/1716,744/1716]:[1788/2448,2148/2448,286/1332,658/1332]);
  /* 塗る二人。塗り終えると全員でよろこび、しばらくして、別の色にしたくなる */
  const lx=sp?66:148,ly=-17,lh=sp?31:46,ld=13;
  const gen=new Yaku(b,'gen',lx,ly+ld*.4,F2+lh*.4,function*(a){for(;;){const z=clamp(nu.z-(sp?12:14)*a.s,F2,F2+lh*.78),d=z-a.z;if(nu.owari){yield;continue}if(abs(d)>1.4){a.act='noboru';a.muki=PI;const s=sign(d);while((z-a.z)*s>0&&!nu.owari){const e=15*(yield);a.z+=s*e;a.ph+=e/11;a.y=ly+ld*(a.z-F2)/lh}}a.act='nuru';a.muki=-2.05;yield*matsu(.35)}},{muki:-2.05,mochi:fude(MIDORI),naosu:1,ude:[-150,-16]});gen.g=F2;
  const nae=new Yaku(b,'nae',sp?22:90,-9.5,F2,function*(a){for(;;){if(nu.owari){yield;continue}const h=nu.z-F2;a.act=h>22*a.s?'tobu':'nuru';a.muki=2.0;yield*matsu(.5);if(R()<.05)a.iu(J.mou,1700)}},{muki:2,mochi:fude(MIDORI),naosu:1,ude:[-150,-16]});
  const irokae=c=>{gen.ko.mochi=fude(c);nae.ko.mochi=fude(c);if(b.Y.yuzu)b.Y.yuzu.ko.mochi=kuwae(c)};
  b.nichi=dt=>{if(nu.owari)return;const p=nu.p;nu.p=min(1,p+dt/(nu.ni?34:30));nu.kaku();if(nu.p>=1){nu.owari=1;b.owari=(function*(){
    for(const a of b.A)if(!a.nemuri&&a!==b.Y.yuzu&&a!==b.Y.tane)a.waru(function*(a){yield*matsu(R()*.25);yield*suru(a,a.ita?'mochiage':a.suwari?'tefuri':a===gen?'aizu':'banzai',2.6,a.ita?a.muki:0)});b.fubuki(sp?46:80,nu.b.WU*(sp?.12:.18),sp?150:260,sp?120:138);gen.iu(J.dekita,2400,1);
    yield*matsu(6.5);gen.muki=nae.muki=0;gen.act='tatsu';nae.act='tatsu';gen.iu(nu.iro?J.shiro:J.midori,2300,1);yield*matsu(1.8);nae.iu(J.ee,1500,1);nae.qv+=5;yield*matsu(1.6);nu.iro=1-nu.iro;nu.ni=1;irokae(nu.iro?MIDORI:SHIRO);nu.p=0;nu.owari=0})();b.owari.next()}};
  const n0=b.nichi;b.nichi=dt=>{n0(dt);if(b.owari&&b.owari.next(dt).done)b.owari=null};
  /* 旗ふり */
  new Yaku(b,'toki',sp?64:-2,sp?-88:-8.5,sp?0:F1,function*(a){for(;;){a.iu(pick(J.ori),2000);yield*suru(a,'aizu',2.7,sp?-.7:.75);yield*suru(a,'tatsu',1.2+R()*2,.2);if(R()<.4){a.iu(J.pi,1100);yield*suru(a,'aizu',1.5,-.5)}yield*suru(a,'tatsu',1+R()*2)}},{muki:.7,mochi:hata,g:sp?0:F1,ude:[-160,-14]});
  /* 長い板を、二人で運ぶ */
  {const y=sp?-64:-9.5,z=sp?0:F1,xa=sp?-58:44,xb=sp?58:184,h=sp?13:16,L=sp?36:45,ts=new Yaku(b,'tsugi',0,y,z,null,{ita:1,naosu:1}),sh=new Yaku(b,'shizuku',0,y,z,null,{ita:1,naosu:1});let x=sp?0:xa+h+18,d=1,ph=0,hz=0;const narabu=()=>{ts.x=x+h;sh.x=x-h};
   const g=(function*(){for(;;){for(const a of[ts,sh]){a.act='hakobu';a.muki=d*1.08}let n=1.5+R()*2;while(d>0?x+h<xb:x-h>xa){const dt=yield;if(ts.wari||sh.wari)continue;x+=d*11.5*dt;ph+=d*0+11.5*dt/12.5;ts.ph=ph;sh.ph=ph+.5;hz=.5*abs(cos(ph*2*PI));if((n-=dt)<0){n=4+R()*4;(d>0?ts:sh).iu(pick(J.wa),1500)}}
     for(const a of[ts,sh]){a.act='mochiage';a.muki=0}if(R()<.6)(d>0?ts:sh).iu(J.mata,1400);yield*matsu(1.1);d=-d}})();g.next();const m=b.nichi;b.nichi=dt=>{m(dt);g.next(dt);narabu()};narabu();
   b.E.push(()=>{const q=ts.wari?.6*abs(sin(b.t*7)):hz,l=[['hako',kake(gyo(x+b.WU/2,z+24.5*b.s+q,-y,0,.02,.012*sin(b.t*2.4)),hk(-L/2,0,-3,L,1.7,6)),KI]];l.g=z;return l})}
  /* 「想」の上で本を読む */
  new Yaku(b,'uro',sp?-54:-155,6.5,sp?111.6:135.2,function*(a){for(;;){yield*suru(a,'yomu',4+R()*3,.35);if(R()<.5)a.iu(pick(J.fumu),1900);yield*suru(a,'yomu',3,-.3);if(R()<.35)yield*suru(a,'nozoku',2.4,.6)}},{o:1,suwari:1});
  /* ことりは、文字から文字へ */
  {const P=sp?[[-71,115],[-11,115],[32,115],[52,103],[-39,113]]:[[-111,140],[-60,140.2],[-19,101],[72,117.4],[117,103.6],[141,106.6]];let i=1,d=1;new Yaku(b,'zakuro',P[1][0],6.5,P[1][1],function*(a){for(;;){yield*suru(a,'tatsu',.7+R()*1.6,(R()-.5)*1.4);if(R()<.25)a.iu(J.chi,1000);if(i+d<0||i+d>=P.length)d=-d;i+=d;const[x,z]=P[i],L=abs(x-a.x);yield*tobu(a,x,6.5,z,{h:7+L*.07,s:.42+L*.0062,act:'hashiru'})}},{o:1})}
  /* 筆をくわえて逃げるゆーと、追いかけるタネ */
  {let kai=0,taneOK=1;const neko=()=>b.Y.yuzu,ti=()=>b.Y.tane,W=b.WU/2+18;
   const michi=sp?function*(a,v,n){a.kakure=0;a.m=0;a.z=a.g=0;a.x=W;a.y=n?-38:-42;yield*iku(a,10,a.y,{v,act:'hashiru'});if(!n&&R()<.45)yield*koro(a);yield*iku(a,-W,a.y,{v,act:'hashiru'});a.kakure=1;yield*matsu(.5);a.kakure=0;a.m=1;a.z=a.g=F2;a.y=12.4;a.x=-W;yield*iku(a,W,12.4,{v,act:'hashiru'});a.kakure=1}
    :function*(a,v,n){a.kakure=0;a.m=0;a.z=a.g=0;a.x=W;a.y=n?-44:-49;yield*iku(a,36,a.y,{v,act:'hashiru'});if(!n&&R()<.45)yield*koro(a);yield*iku(a,-56,-36,{v,act:'hashiru'});yield*tobu(a,-80,-12.5,F2,{h:11,s:.48});yield*iku(a,-88,-15.4,{v:26,act:'hashiru'});yield*noboru(a,-88,-15.4,F2,-18.4,F1+1);yield*tobu(a,-79.5,-9,F1,{h:6,s:.34});yield*iku(a,-79.5,-1.5,{v:v*.7,act:'hashiru'});a.m=1;yield*iku(a,-79.5,12.4,{v:v*.7,act:'hashiru'});yield*iku(a,W,12.4,{v,act:'hashiru'});a.kakure=1};
   const koro=function*(a){a.act='korobu';a.tm=0;a.tobi=1;neko().waru(function*(q){q.iu(J.nya,1700);yield*suru(q,'suwaru',2.9,kao(1,-.2))});yield*matsu(1.5);a.iu(J.ita,1200);yield*matsu(1.1);a.tobi=0};
   const v=sp?44:60;
   new Yaku(b,'yuzu',W,-44,0,function*(a){a.kakure=1;yield*matsu(.6);for(;;){kai++;taneOK=0;yield*michi(a,v,1);while(!taneOK)yield;yield*matsu(1.5+R()*3)}},{mochi:kuwae(MIDORI)});
   new Yaku(b,'tane',W,-49,0,function*(a){a.kakure=1;let n=0;for(;;){while(kai===n)yield;n=kai;yield*matsu(1.05);const m=michi(a,v*.98,0);let t=1.2;for(let r=m.next();!r.done;){const dt=yield;t-=dt;if(t<0){t=5+R()*3;if(!a.m&&!a.tobi)a.iu(J.kaeshi,1700)}r=m.next(dt)}taneOK=1}},{})
   /* 足あとは、しばらくして消える */
   const as=[];let ma=0;const m=b.nichi;b.nichi=dt=>{m(dt);const a=neko();ma-=dt;if(!a.kakure&&a.act==='hashiru'&&a.z===0&&ma<0){ma=.105;as.push([a.x+(as.length%2?1.5:-1.5),a.y+(as.length%2?1.4:-1.4),0])}for(const p of as)p[2]+=dt;while(as.length&&as[0][2]>7)as.shift()};
   b.E.push(()=>{if(!as.length)return null;const c=nu.iro?MIDORI:SHIRO,l=as.map(([x,y,t])=>{const s=1.9*clamp((7-t)/2.5,0,1);return['hako',hk(x+b.WU/2-s/2,.02,-y-s/2,s,.14,s),c]});l.nashi=1;return l})}
  /* ひつじを数えて、ねむってしまった */
  {const fx=sp?-52:-176,fy=sp?-120:-50,sy=sp?-134:-64,sx=sp?6:-112;const fu=new Yaku(b,'fushi',fx,fy,0,function*(a){let n=0;for(;;){yield*suru(a,'neru',3.6+R()*2,.35);a.iu(J.hi[n%3],2300);n++}},{muki:.35,nemuri:1,suwari:1});
   b.E.push(()=>{const l=oki('d_fence',sx+b.WU/2,-sy,sp?.95:1.15,.25);l.g=0;return l});
   const hana=[['head','hako',hk(-5.4,-1.3,6.6,10.8,.8,.8),MIDORI],['head','hako',hk(4.6,-2.2,5.8,2.6,2.6,2.6),AKA],['head','hako',hk(5.3,-1.5,8.2,1.2,1.2,.5),KU]],yx=fx+(sp?17:21),yy=fy-(sp?5:6);let oita=0;
   /* フシの頭にのった花。目をさますまで、そのまま */
   b.E.push(()=>{if(!oita)return null;const X=fu.x+b.WU/2,Z=-fu.y,y=fu.z+23*b.s+.25*sin(b.t*1.7),l=[['hako',hk(X-.5,y-3,Z+1.4,1,3.6,1),MIDORI],['hako',hk(X-2,y,Z,4,4,3),AKA],['hako',hk(X-.9,y+1.1,Z+3,1.8,1.8,.6),KU],['hako',hk(X+.4,y-1.6,Z+1.4,2.8,1,1.2),MIDORI]];l.g=0;l.nashi=1;return l});
   new Yaku(b,'mayu',sx-34,sy,0,function*(a){let d=1,n=0;const w=sp?28:34,j=sp?13:15,koe=t=>a.iu(t,1700);
    for(;;){yield*iku(a,sx-d*j,sy,{v:15});yield*tobu(a,sx+d*j,sy,0,{h:12,s:.72});yield*iku(a,sx+d*w,sy,{v:15});yield*suru(a,'tatsu',.5+R()*1.4,0);d=-d;if(++n%4!==2)continue;
     /* 花をくわえて、そっと近づく */
     a.ko.mochi=hana;koe(J.hana);yield*suru(a,'tobu',1.05,0);yield*iku(a,yx+(sp?10:12),sy,{v:13});yield*iku(a,yx,yy,{v:9});yield*suru(a,'nozoku',1.5,kao(fx-yx,0));a.ko.mochi=null;oita=1;a.qv+=3;yield*suru(a,'tefuri',1.2,kao(fx-yx,-.3));
     /* となりで、うとうと。はっと起きて、とびに戻る */
     fu.iu(J.ii,2300);yield*suru(a,'suwaru',2.2,.1);a.iu(J.nemu,2300);yield*suru(a,'neru',6.5,.1);a.qv+=6;koe(J.hatto);yield*suru(a,'tobu',1.05,0);oita=0;yield*iku(a,sx-d*w,sy,{v:21,act:'hashiru'})}},{});
   b.zz&&b.zz.remove();const z=b.zz=document.createElement('span');z.className='zz';z.innerHTML='<i>z</i><i>z</i><i>z</i>';b.kf.append(z);z.style.cssText=`left:${((fx+7)/b.WU+.5)*100}%;bottom:${((21*b.s)*CT+fy*ST-b.V0)/b.HU*100}%`}
  /* お茶を運ぶ */
  {const xa=sp?28:-168,xb=sp?74:-104,y=sp?-140:-9.5,z=sp?0:F2;new Yaku(b,'konomi',xa,y,z,function*(a){for(;;){yield*iku(a,xb,y,{v:10,act:'bon'});a.act='tatsu';a.iu(pick(J.cha),2200);yield*suru(a,'tatsu',2.4,.2);yield*iku(a,xa,y,{v:10,act:'bon'});yield*suru(a,'tatsu',1.6+R()*2,0)}},{mochi:obon,naosu:1})}
  if(nu.p>=1)nu.p=.5}};
/* ── ホームページ制作：みんなで画面を持ち上げる。画面（.gaku）は HTML のまま、額縁といっしょに動く */
const K=EN?{yo:['Heave…','…ho!'],otto:'Whoa, whoa.',todo:'I can’t reach!',orosu:'Coming down!',sei:'One, two—'}:{yo:['よいしょ。','ふんっ。'],otto:'おっとっと。',todo:'……とどかない！',orosu:'おろしまーす。',sei:'せーのっ。'};
const MOCHI={
 kumu(b,sp){const el=b.el,gk=el.querySelector('.gaku'),sm=el.querySelector('.sumaho');b.el.classList.add('ikiru');
  if(sp){Object.assign(b,{WU:132,V0:-13,s:.92,haba:w=>w*79.2/min(w*.6,280)});b.HU=0;const Z=25.4*b.s,put=(k,x,o={})=>new Yaku(b,k,x,o.y||-3,0,o.f||function*(a){for(;;){yield*suru(a,'mochiage',3+R()*3,o.yaw||0);if(R()<.4)a.iu(pick(K.yo),1300)}},{naosu:1,act:'mochiage',muki:o.yaw||0,...o});
   put('gen',-20,{yaw:.18});put('konomi',2,{yaw:0,y:-1});put('tsugi',23,{yaw:-.18});
   new Yaku(b,'tane',44,-7,0,function*(a){for(;;){yield*suru(a,'tobu',1.05,-.9);if(R()<.3)a.iu(K.todo,1500);yield*suru(a,'tatsu',.4+R(),-.9)}},{muki:-.9});
   new Yaku(b,'yuzu',-47,-8,0,function*(a){for(;;){yield*suru(a,'suwaru',4+R()*3,.9);yield*suru(a,'tefuri',1.4,.5)}},{muki:.9,suwari:1});
   let h=0,v=0,t=0;b.hazumu=()=>{v=-34;for(const a of b.A)if(a.act==='mochiage')a.qv-=3.2};
   b.nichi=dt=>{t+=dt;v+=(-h*190-v*11)*dt;h+=v*dt;const q=(.45*sin(t*2.1)+.3*sin(t*3.7)+h)*b.u;sm.style.translate=`0 ${(-q).toFixed(2)}px`;sm.style.setProperty('--oki',((Z*CT-b.V0)*b.u).toFixed(1)+'px')};return}
  Object.assign(b,{WU:240,HU:196,V0:-13,s:1});const W=206,H=W*1156/1760/CT,TE=24.6,F=3.4,ko=[];sm.style.translate='';
  const motsu=(k,x,yaw)=>{const a=new Yaku(b,k,x,-1.5,0,function*(a){for(;;)yield*suru(a,'mochiage',9,yaw)},{naosu:1,act:'mochiage',muki:yaw});ko.push(a);return a};
  motsu('gen',-88,.22);motsu('shizuku',-46,.12);motsu('konomi',-4,0);motsu('toki',40,-.12);const nae=motsu('nae',82,-.2);nae.z=nae.g=10.6;b.E.push(()=>{const l=oki('d_crate',82+b.WU/2,1.5,1.75,.12);l.g=0;return l});
  new Yaku(b,'tane',19,-13,0,function*(a){for(;;){a.muki=.15;yield*tobu(a,19,-13,0,{h:8,s:.55,act:'mochiage'});if(R()<.25)a.iu(K.todo,1700);yield*suru(a,R()<.3?'tefuri':'tatsu',.5+R()*1.4,.1)}},{muki:.1});
  new Yaku(b,'mayu',-68,-15,0,function*(a){for(;;){yield*iku(a,-20-R()*20,-16,{v:9});yield*suru(a,'suwaru',2+R()*2,0);yield*iku(a,-104,-16,{v:9});yield*suru(a,'tatsu',1+R()*2,0)}},{});
  /* th＝傾き、za＝額縁の下の高さ */
  let za=TE,vz=0,th=0,vt=0,mt=0,t=0,otto=5,seq=null;const ue=()=>za+F*2+H,tori=new Yaku(b,'zakuro',60,0,ue(),function*(a){let d=-1;for(;;){yield*suru(a,'tatsu',.8+R()*2,(R()-.5));if(R()<.25)a.iu(J.chi,1000);const n=2+(R()*4|0);for(let i=0;i<n;i++){const x0=a.x;if(abs(a.x+d*13)>94)d=-d;a.muki=kao(d,-.2);a.act='tobu';a.tm=0;let q=0;a.tonde=1;while(q<.3){q+=yield;const u=min(1,q/.3);a.x=x0+d*13*u;a.hh=6*4*u*(1-u)}a.hh=0}d=R()<.4?-d:d}},{});tori.hh=0;
  b.kaeru=fn=>{if(still||yasumi())return fn();seq=(function*(){pick(ko).iu(K.orosu,900,1);for(const a of ko)a.waru(function*(a){yield*suru(a,'tatsu',.95,a.muki);});vz=-10;while(za>.4)yield;fn();yield*matsu(.42);pick(ko).iu(K.sei,900,1);yield*matsu(.2);while(za<TE-.5)yield})();seq.next()};
  b.nichi=dt=>{t+=dt;otto-=dt;if(otto<0&&!seq){otto=6+R()*6;const a=pick(ko);mt=(a.x<0?1:-1)*(.018+R()*.012);a.iu(K.otto,1500);setTimeout(()=>mt=0,700)}
   if(seq&&seq.next(dt).done)seq=null;const oru=seq&&ko[0].act==='tatsu',m=oru?0:TE+.35*sin(t*2.3);if(oru){vz-=150*dt;za+=vz*dt;if(za<0){za=0;if(vz<-40)for(const a of b.A)a.qv+=1.2;vz*=-.22}}else{vz+=((m-za)*120-vz*15)*dt;za+=vz*dt}
   const g=mt+.004*sin(t*1.1)+.003*sin(t*2.7);vt+=((oru?0:g-th)*70-(oru?th*90:0)-vt*9)*dt;th+=vt*dt;
   tori.g=0;tori.z=(za+F+(H+F)*cos(th))+tori.x*sin(th)+tori.hh;
   gk.style.transform=`translate(-50%,${(-((za+F*cos(th))*CT-b.V0)*b.u).toFixed(2)}px) rotate(${(-th).toFixed(5)}rad)`};
  const waku=n=>()=>{const M=gyo(b.WU/2,za,0,0,0,th),p=(x,y,w,h)=>['hako',kake(M,hk(x,y,-1.6,w,h,3.2)),KI],l=n?[p(-W/2-F,F+H,W+F*2,F),p(-W/2-F,F,F,H),p(W/2,F,F,H)]:[p(-W/2-F,0,W+F*2,F)];l.g=0;if(n)l.nashi=1;return l};b.E.push(waku(0),waku(1))}};
document.querySelectorAll('.tobira .ba').forEach(e=>new Butai(e,KOUBOU));document.querySelectorAll('.mochi').forEach(e=>new Butai(e,MOCHI));
tate.addEventListener('change',()=>yards.forEach(y=>{if(y instanceof Butai&&y.on){y.size();y.kaku()}}));
window.KOUBOU={Butai,Yaku,matsu,suru,iku,tobu,hk,iro,oki,gyo,kake,yards};
})})();
