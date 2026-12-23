/* 木組みの杜：スクロールで組み上がり、組み終わると左右になぞって回せる（2026-12-23） */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sec=$('.kigumi'),stage=$('.stage'),cv=$('canvas',stage),cx=cv.getContext('2d'),says=$$('.say'),bar=$('.susumu');
let tate=innerWidth<=innerHeight,NA,A,Z,p=0,goal=0,spin=0,dv=0,down=null,raf=0,last=0,shown='',seen=true,gen=0,gz=0;
const NS=30,url=(k,i)=>`mori/${tate?'sp':'pc'}/${k}${String(i).padStart(3,'0')}.webp`;
function load(){const g=++gen;NA=tate?40:60;A=[];Z=[];shown='';
 // まず粗く、あとから間を埋める
 const q=[];for(const st of[8,4,2,1])for(let i=0;i<NA;i+=st)if(!q.some(a=>a[1]===i))q.push([A,i,'a']);q.splice(1,0,[A,NA-1,'a']);run(q,g)}
// 回して見る絵は、半分まで読み進めてから取りに行く
function loadZ(){if(gz===gen)return;gz=gen;const g=gen,q=[];for(const st of[3,1])for(let i=0;i<NS;i+=st)q.push([Z,i,'s']);run(q,g)}
function run(q,g){let at=0;const next=()=>{if(g!==gen||at>=q.length)return;const[t,i,k]=q[at++];if(t[i]){next();return}const m=new Image;m.decoding='async';m.onload=()=>{(m.decode?m.decode().catch(()=>{}):Promise.resolve()).then(()=>{if(g===gen){t[i]=m;shown='';wake()}next()})};m.onerror=next;m.src=url(k,i)};
 for(let i=0;i<5;i++)next()}
function near(t,i,n){for(let d=0;d<n;d++){if(t[i-d])return t[i-d];if(t[i+d])return t[i+d]}}
function paint(im,al){const W=cv.width,H=cv.height,s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s;cx.globalAlpha=al;cx.drawImage(im,(W-w)*(tate?.5:.62),(H-h)*(tate?.5:.9),w,h)}
// 絵の中の場所（0〜1）に、小人の置き場を合わせる。data-pc / data-sp＝左,右,足もとの高さ,コマの大きさ
const US=$$('.utsu').map(e=>({e,p:e.dataset.p.split(',').map(Number),pc:e.dataset.pc&&e.dataset.pc.split(',').map(Number),sp:e.dataset.sp&&e.dataset.sp.split(',').map(Number)}));
function utsu(){const w=stage.clientWidth,h=stage.clientHeight,I=tate?[720,1280]:[1440,810],s=Math.max(w/I[0],h/I[1]),X=(w-I[0]*s)*(tate?.5:.62),Y=(h-I[1]*s)*(tate?.5:.9);/* 横長の画面では絵を下に寄せて、足もとを見せる */
 for(const u of US){const q=tate?u.sp:u.pc;u.on=!!q;u.e.hidden=!q;if(!q)continue;const l=Math.max(0,X+q[0]*I[0]*s),r=Math.min(w,X+q[1]*I[0]*s);let y=Y+q[2]*I[1]*s;/* 縦の画面では、題字より下へ行かない（字の上に立つ） */if(tate){const H=$(u.p[0]<0?'.s1 h1':'.s4 h2',stage);if(H){const t=H.closest('.say').offsetTop+(H.offsetParent===stage?0:H.offsetTop)+(parseFloat(getComputedStyle(H).lineHeight)-parseFloat(getComputedStyle(H).fontSize))*.5-q[3]*I[1]*s*.05;if(y>t){if(u.e.querySelector('.nozoki')&&y>t+14){u.e.hidden=true;continue}y=t}}}if(!tate)y=Math.min(y,h-q[3]*I[1]*s*.1);u.e.style.cssText=`left:${l}px;width:${Math.max(0,r-l)}px;top:${y}px;--t:${q[3]*I[1]*s}px`;if(r-l<30)u.e.hidden=true}}
function size(){const t=innerWidth<=innerHeight,d=Math.min(devicePixelRatio||1,2),w=stage.clientWidth,h=stage.clientHeight,k=Math.min(d,(tate?900:1920)/Math.min(w,1920));cv.width=w*k;cv.height=h*k;if(t!==tate){tate=t;load()}shown='';screen();utsu();wake()}
document.fonts&&document.fonts.ready.then(()=>utsu());
function read(){const r=sec.getBoundingClientRect(),h=sec.offsetHeight-innerHeight;goal=still?1:clamp(-r.top/h);if(goal>.45&&!still)loadZ();document.body.classList.toggle('oritta',r.bottom<90);wake()}
const T=[[-1,.17],[.23,.45],[.50,.72],[.80,2]];
function loop(now){raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;p+=still?goal-p:(goal-p)*Math.min(1,dt*17);if(Math.abs(goal-p)<.0004)p=goal;
 const f=clamp(p/.80)*(NA-1),done=p>=.80&&f>=NA-1.01;
 if(done){if(down===null){spin+=dv;dv*=.94;if(!still)spin+=dt*3.2}}else if(spin){spin=0;dv=0}
 const key=done?'s'+spin.toFixed(2):'a'+Math.round(f);
 if(key!==shown){let ok=false;cx.globalAlpha=1;
  if(done){const u=((spin%NS)+NS)%NS,i=Math.floor(u),a=Z[i],b=Z[(i+1)%NS];if(a&&b){paint(a,1);if(u-i>.01)paint(b,u-i);ok=true}}
  if(!ok){const m=near(A,Math.round(f),NA);if(m){paint(m,1);ok=true}}
  if(ok)shown=key}
 says.forEach((e,i)=>{const[a,b]=T[i],o=still?+(i===0):clamp(Math.min((p-a)/.045,(b-p)/.045));e.style.opacity=o;e.style.visibility=o>.02?'visible':'hidden'});
 bar.style.setProperty('--p',p);
 for(const u of US)if(u.on){const o=still?+(u.p[1]>1):+(p>=u.p[0]&&p<=u.p[1]);if(o!==u.o){u.o=o;u.e.classList.toggle('iru',!!o)}}
 if(seen&&!document.hidden&&(p!==goal||(done&&!still)||Math.abs(dv)>.001))wake()}
function wake(){if(!raf&&seen)raf=requestAnimationFrame(loop)}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;last=performance.now();wake()}).observe(sec);document.addEventListener('visibilitychange',wake);
stage.addEventListener('pointerdown',e=>{if(e.target.closest('a')||p<.79)return;down=e.clientX;dv=0});
addEventListener('pointermove',e=>{if(down===null)return;dv=(e.clientX-down)*NS/420;spin+=dv;down=e.clientX;wake()});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{down=null;wake()});
addEventListener('scroll',read,{passive:true});addEventListener('resize',()=>{size();read()});

// 机の画面に見本を映す（四隅に合わせて傾ける）
const sc=$('.screen'),desk=$('.desk .scene'),QUAD=/*QUAD*/{pc:[[0.4251,0.19327],[0.88532,0.19076],[0.88321,0.73814],[0.42205,0.72508]],sp:[[0.21574,0.31025],[0.79062,0.30976],[0.7898,0.65261],[0.21309,0.64858]]}/*END*/;
function screen(){const q=QUAD[innerWidth<=innerHeight?'sp':'pc'];if(!q)return;const w=desk.clientWidth,h=desk.clientHeight,[a,b,c,d]=q.map(v=>[v[0]*w,v[1]*h]),W=1760,H=1156;
 const x1=b[0]-c[0],x2=d[0]-c[0],x3=a[0]-b[0]+c[0]-d[0],y1=b[1]-c[1],y2=d[1]-c[1],y3=a[1]-b[1]+c[1]-d[1],D=x1*y2-x2*y1,g=(x3*y2-x2*y3)/D,k=(x1*y3-x3*y1)/D;
 const m=[(b[0]-a[0]+g*b[0])/W,(b[1]-a[1]+g*b[1])/W,0,g/W,(d[0]-a[0]+k*d[0])/H,(d[1]-a[1]+k*d[1])/H,0,k/H,0,0,1,0,a[0],a[1],0,1];sc.style.transform=`matrix3d(${m.join()})`;sc.style.visibility='visible'}
new ResizeObserver(screen).observe(desk);
const sel=$('#business'),bt=$$('.moods button'),mood=$('#mood'),proof=$('.proof'),jo=$('#journey');let st=1;
function pick(){const g=sel.value,n=sel.selectedOptions[0].textContent,l=bt[st-1].getAttribute('aria-label'),im=$('img',sc),src=`assets/card-${g}-${st}.jpg`;
 bt.forEach((b,i)=>b.setAttribute('aria-pressed',i===st-1));mood.textContent=`${n}　／　${l}`;proof.href=sc.href=`preview/${g}-${st}.html`;jo.href=`website.html?gyoshu=${g}&style=${st}#flow`;
 const pre=new Image;pre.onload=()=>{if(src!==`assets/card-${sel.value}-${st}.jpg`)return;const old=im.cloneNode();old.className='mae';old.alt='';old.onanimationend=()=>old.remove();if(!still)sc.append(old);im.src=src;im.alt=`${n}のホームページ見本・${l[0]}`};pre.src=src}
sel.onchange=pick;bt.forEach((b,i)=>b.onclick=()=>{st=i+1;pick()});

// 図鑑：表紙を選ぶと、その本の案内係が出てくる
const HON=/*HON*/{"jobs":["おしごと図鑑","gen","ゲン","三十の仕事の、朝と音とにおい","道具と働く人の姿から、仕事の手順をたどります。","大工の朝は、何から始まると思う？",70,9459182],"today":["きょうは図鑑","nae","ナエ","今日の島には、今日しか行けない。","日付からページを開く、一日ごとの図鑑。","今日の日付と、誕生日。ふたつのページを見くらべてみて。",404,9459199],"year":["ことしは図鑑","tane","タネ","その歳の自分に会えるのは、一生に一年だけ。","年齢を手がかりに、人生のさまざまな出来事を集めた一冊。","ねえねえ。じぶんの歳のページ、どこかな。",228,9459192],"first":["はじめまして図鑑","tsugi","ツギ","ふとした瞬間の、ささいなやりとり","暮らしの中の小さな「初めて」を、箱庭の場面に。","はじめまして。最初の一冊に、どうぞ。",42,9459201],"goodbye":["さよなら図鑑","shizuku","シズク","次に会うまでの、40の時間","別れの日の記憶を、風景やしぐさからたどります。","残されたものや場所にも、目を向けてみてね。",50,9459205],"forgotten":["わすれもの図鑑","toki","トキ","保管庫の棚から、ひとこと","日々の暮らしに置き忘れたものを探します。","傘が一本、お迎えを待っています。",42,9459206],"chichibu":["ちちぶ札所図鑑","fushi","フシ","三十四の寺と、言い伝え","境内を上から眺めながら、秩父の札所を巡ります。","参道から本堂まで、目で歩いてごらん。",42,9459211],"bando":["ばんどう札所図鑑","konomi","コノミ","三十三の寺と、言い伝え","坂東の札所を巡る、境内の絵の図鑑。","アジサイの咲くお堂、見つけられるかしら。",42,9459213],"saikoku":["さいこく札所図鑑","uro","ウロ","三十三の寺と、言い伝え","西国の札所を、一寺ずつ箱庭に描きました。","階段の長さと、屋根の重なりを見くらべるのだよ。",42,9459218]}/*NOH*/,an=$('.annai');
function hon(k,ugoku){const d=HON[k];if(!d)return;const[n,h,kn,sub,lead,sf,pg,it]=d,im=$('.omote img',an);$$('.satsu button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===k));
 im.src=`cover-${k}.jpg?v=moji`;im.alt=n+'の表紙';$('.omote',an).href=$('.go .solid',an).href=k+'.html#read';$('.hito b',an).textContent=kn;$('.serifu',an).textContent=sf;$('h3',an).textContent=n;$('.fuku',an).textContent=sub;$('.naka',an).textContent=lead;$('.go .solid',an).textContent=(k==='year'?11:12)+'ページ目まで試し読み';const a=$('.kau',an);a.href='https://mitsulab.booth.pm/items/'+it;a.textContent=`購入　500円（PDF ${pg}ページ）　↗`;
 an.classList.remove('deru');void an.offsetWidth;an.classList.add('deru');$('.kakari',an)._y?.kaeru(h);
 if(ugoku&&innerWidth<=innerHeight)an.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})}
$$('.satsu button').forEach(b=>b.onclick=()=>hon(b.dataset.b,true));

const v=$('#shop video'),pb=$('#shop .play');pb.onclick=()=>{v.paused?v.play():v.pause()};v.onplay=()=>{pb.textContent='止める　Ⅱ';pb.setAttribute('aria-pressed','true')};v.onpause=()=>{pb.textContent='動かして見る　▶';pb.setAttribute('aria-pressed','false')};
if(['#legal','#pp'].includes(location.hash)){$('#legal-details').open=true;$(location.hash).scrollIntoView()}
/* 働く町：見えているあいだだけ動かす */
const mv=$('.mado video'),mb=$('.tomeru');if(mv){let miru=false,tm=still;const f=()=>{if(miru&&!tm&&!document.hidden){if(!mv.src)mv.src=tate?mv.dataset.sp:mv.dataset.pc;mv.play().then(()=>mv.classList.add('ugoku')).catch(()=>{})}else mv.pause();mb.textContent=tm?'動画を動かす':'動画を止める';mb.setAttribute('aria-pressed',tm)};new IntersectionObserver(([e])=>{miru=e.isIntersecting;f()},{rootMargin:'200px'}).observe(mv.parentNode);mb.onclick=()=>{tm=!tm;f()};document.addEventListener('visibilitychange',f);f()}
load();size();read();
})();
