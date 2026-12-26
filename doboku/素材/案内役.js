(()=>{
 const make=(node,t)=>{if(!node)return;let b=document.createElement('div');b.className='buddy';b.innerHTML='<i></i><span></span><i></i>';b.querySelector('span').textContent=t;node.append(b)}
 make(document.querySelector('#groups'),'ツギ　山の水はどこへ行くのかな？')
 make(document.querySelector('#field .row'),'ゲン　注目箇所に寄ってみよう。')
 make(document.querySelector('#law'),'ツギ　この場所に関係する法律は？')
 make(document.querySelector('#ref'),'ゲン　条番号からも探せるよ。')
 make(document.querySelector('.tabs'),'ツギ　どの仕事から始める？')
 make(document.querySelector('#valleyIntro'),'ゲン　山のひだと川を見比べよう。')
})()
