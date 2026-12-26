(()=>{
 const nav=document.querySelector('header nav');if(!nav)return
 const a=document.createElement('a');a.textContent='感想を送る ↗';a.rel='noopener noreferrer';a.target='_self';a.className='report talk'
 a.title='GitHubで公開の投稿画面を開きます。個人情報や未公開の工事情報は記入しないでください。'
 function update(){
 const hash=location.hash.slice(1),name=window.sites?.find(s=>hash==='field/'+s.id)?.name||document.querySelector('section:not([hidden]) h1,main h1')?.textContent||document.title
 const safe=/^(field\/[a-z]+|ref(\/[\d-]+)?|map|study|law|power|gas|water|sewer|patrol|documents|disaster|design)$/.test(hash)?'#'+hash:''
 const page=document.getElementById('utilityStage')?'ライフライン.html':document.querySelector('#citations')?'実務ノート.html':document.getElementById('valleyIntro')?'流域を歩く.html':''
 const zone=document.querySelector('#groups [aria-pressed=true]')?.textContent
 const body='※ ここへの投稿は一般公開されます。実名、内部資料、実際の現場名・位置情報は書かないでください。\n\n画面　https://morikosha.com/doboku/'+page+safe+(zone&&(!hash||hash==='map')?'\n地区　'+zone:'')+'\n\n気になったところ\n\nどう変わると使いやすいか\n'
 a.href='https://github.com/mitsulab-soil/doboku-guide/issues/new?'+new URLSearchParams({title:'【土木実務ガイド】'+name,body})
 }
 a.onclick=()=>{update();return confirm('GitHubの投稿画面を開きます。投稿にはログインが必要で、投稿内容は一般公開されます。個人情報や未公開情報は記入しないでください。')}
 nav.append(a);update();window.addEventListener('hashchange',update)
 if(document.getElementById('citations')){
 const d=document.createElement('div');d.className='buddy';d.innerHTML='<i></i><span></span><i></i>'
 const note=()=>{d.querySelector('span').textContent='ゲン　要約すると、'+({patrol:'巡回の練習。ここから通報はできないよ。',design:'図面の数量と単位を比べてみよう。',disaster:'被害の記録と査定資料の違いを見よう。',documents:'様式と提出先を所属先の手順で確かめよう。'}[location.hash.slice(1)]||'架空の例で記録を練習しよう。')}
 document.getElementById('citations').after(d);new MutationObserver(note).observe(document.getElementById('citations'),{childList:true});note()
 }
})()
