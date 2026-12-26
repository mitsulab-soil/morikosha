(()=>{
 const host=document.querySelector('#town'),panel=document.createElement('div')
 panel.className='basin'
 panel.innerHTML='<b>水の道</b><button data-way="river">川から海へ</button><button data-way="supply">上水道</button><button data-way="sewer">下水道</button><span aria-live="polite"></span>'
 host.before(panel)
 const text={
 river:'ツギ　谷を下る水が、貯水池、ダム、橋の下、河口を経て海へ。架空の川の流れを追ってみよう。',
 supply:'ツギ　取水 → 浄水場 → 配水池 → 家庭　　<a href="https://www.mlit.go.jp/common/830002844.pdf#page=4" rel="noopener">原本 PDF 4頁 ↗</a>',
 sewer:'ゲン　家庭の汚水 → 下水道管 → 処理場 → 処理後に放流　　<a href="https://www.mlit.go.jp/mizukokudo/sewerage/content/001470350.pdf#page=18" rel="noopener">原本 PDF 18頁 ↗</a>'}
 function show(k){
  for(const btn of panel.querySelectorAll('button'))btn.setAttribute('aria-pressed',btn.dataset.way===k)
  panel.querySelector('span').innerHTML=text[k]||'国土地理院の秩父周辺の標高タイルを加工した架空の流域。経路は模式図です。'
  host.classList.toggle('tracing',!!k)
  window.projectTown?.waterView(k)
 }
 panel.onclick=e=>{let b=e.target.closest('button');if(!b)return
 const key=b.getAttribute('aria-pressed')==='true'?'':b.dataset.way
 if(document.querySelector('#overlay').getAttribute('aria-pressed')==='true')document.querySelector('#overlay').click()
 document.querySelector('#groups button').click();show(key)}
 for(let e of document.querySelectorAll('#groups,#overlay'))e.addEventListener('click',()=>show(''))
 window.addEventListener('hashchange',()=>show(''));show('')
})()
