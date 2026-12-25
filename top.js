/* トップの動き（2026-12-24）：頭の帯、見本の画面、図鑑の棚、動画。小人は nakama.js と koubou.js */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches,tate=matchMedia('(max-aspect-ratio:1/1)');
/* 頭の帯：扉を出たら、地をつける */
const tb=$('.tobira'),oriru=()=>document.body.classList.toggle('oritta',scrollY>Math.min(120,tb.offsetHeight*.2));addEventListener('scroll',oriru,{passive:true});oriru();

/* 動画：見えているあいだだけ動かす。「動画を止める」で全部止まる */
const V=new Map,B=$$('.tomeru');let tm=still;
const f=()=>{for(const[v,on]of V){if(on&&!tm&&!document.hidden){if(v.dataset.pc&&!v.src)v.src=tate.matches?v.dataset.sp:v.dataset.pc;v.play().then(()=>{const d=()=>v.classList.add('ugoku');v.requestVideoFrameCallback?v.requestVideoFrameCallback(d):d()}).catch(()=>{})}else v.pause()}
 document.dispatchEvent(new CustomEvent('tome',{detail:tm}));B.forEach(b=>{b.textContent=tm?'動画を動かす':'動画を止める';b.setAttribute('aria-pressed',tm)})};
const io=new IntersectionObserver(l=>{l.forEach(e=>V.set(e.target,e.isIntersecting));f()},{rootMargin:'120px'});
$$('.e>video,.gaku video,.shita-e video').forEach(v=>{V.set(v,false);io.observe(v)});B.forEach(b=>b.onclick=()=>{tm=!tm;f()});document.addEventListener('visibilitychange',f);f();

/* 見本の画面：文字を選ぶと、みんなで画面を下ろして、替えて、また持ち上げる */
const MO=[['ayumu','shokudo-6','もしも、お店まで一緒に歩けたら。'],['tsumu','jinja-7','もしも、読むほどに、お社が建っていったら。'],['machi','fudosan-8','もしも、町ごと案内できたら。'],['doboku','doboku-3d','もしも、進むほど、道がのびていったら。'],['kenchiku','kenchiku-3d','もしも、五十年先の暮らしまで見えたら。'],['kosho','kosho-3d','もしも、本をひらくと、町がとびだしたら。']];
const mc=$('.mochi'),gk=$('.gaku'),bt=$$('.moods button'),mood=$('#mood'),proof=$('.proof'),sm=$('.sumaho');let st=2;
function erabu(){const[k,p,m]=MO[st],l=bt[st].getAttribute('aria-label').replace('　','　／　'),n=st;
 bt.forEach((b,i)=>b.setAttribute('aria-pressed',i===st));mood.innerHTML=tate.matches?`<b>${m.replace(/、/g,'、<wbr>')}</b>${l}`:`${m}<br>${l}`;proof.href=gk.href=`preview/${p}.html`;if(tate.matches)return;
 const pre=new Image;pre.onload=()=>{if(n!==st)return;const kae=()=>{if(n!==st)return;const im=$('img',gk),o=$('video',gk),v=o.cloneNode();v.className='';v.removeAttribute('src');v.dataset.pc=v.dataset.sp=`assets/moshi-${k}.mp4`;V.delete(o);io.unobserve(o);o.pause();o.replaceWith(v);im.src=pre.src;im.alt=l;V.set(v,false);io.observe(v)};mc._y&&mc._y.kaeru?mc._y.kaeru(kae):kae()};pre.src=`assets/moshi-${k}.webp`}
bt.forEach((b,i)=>b.onclick=()=>{if(tate.matches)return sm.iku(i);if(i===st)return;st=i;erabu()});
sm.addEventListener('ima',e=>{if(!tate.matches)return;st=e.detail;erabu();mc._y&&mc._y.hazumu&&mc._y.hazumu()});
tate.addEventListener('change',erabu);if(tate.matches)erabu();

/* 図鑑：表紙を選ぶと、その本の案内係が出てくる */
const HON=/*HON*/{"jobs":["おしごと図鑑","gen","ゲン","三十の仕事の、朝と音とにおい","大工の朝は、何から始まると思う？",70,9459182],"today":["きょうは図鑑","nae","ナエ","今日の島には、今日しか行けない。","今日の日付と、誕生日。ふたつのページを見くらべてみて。",404,9459199],"year":["ことしは図鑑","tane","タネ","その歳の自分に会えるのは、一生に一年だけ。","ねえねえ。じぶんの歳のページ、どこかな。",228,9459192],"first":["はじめまして図鑑","tsugi","ツギ","ふとした瞬間の、ささいなやりとり","はじめまして。最初の一冊に、どうぞ。",42,9459201],"goodbye":["さよなら図鑑","shizuku","シズク","次に会うまでの、40の時間","残されたものや場所にも、目を向けてみてね。",50,9459205],"forgotten":["わすれもの図鑑","toki","トキ","保管庫の棚から、ひとこと","傘が一本、お迎えを待っています。",42,9459206],"chichibu":["ちちぶ札所図鑑","fushi","フシ","三十四の寺と、言い伝え","参道から本堂まで、目で歩いてごらん。",42,9459211],"bando":["ばんどう札所図鑑","konomi","コノミ","三十三の寺と、言い伝え","アジサイの咲くお堂、見つけられるかしら。",42,9459213],"saikoku":["さいこく札所図鑑","uro","ウロ","三十三の寺と、言い伝え","階段の長さと、屋根の重なりを見くらべるのだよ。",42,9459218]}/*NOH*/,an=$('.annai');
const hon=k=>{const[n,h,kn,sub,sf,pg,it]=HON[k];$$('.satsu button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===k));
 $('.serifu b',an).textContent=kn;$('.serifu span',an).textContent=sf;$('h3',an).textContent=n;$('.fuku',an).textContent=sub;const s=$('.solid',an),a=$('.kau',an);s.href=k+'.html#read';s.textContent=(k==='year'?11:12)+'ページ目まで試し読み';a.href='https://mitsulab.booth.pm/items/'+it;a.textContent=`購入　500円（PDF ${pg}ページ）　↗`;
 an.classList.remove('deru');void an.offsetWidth;an.classList.add('deru');$('.kakari',an)._y?.kaeru(h)};
$$('.satsu button').forEach(b=>b.onclick=()=>hon(b.dataset.b));

if(['#legal','#pp'].includes(location.hash)){$('#legal-details').open=true;$(location.hash).scrollIntoView()}
})();
