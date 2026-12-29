/* 1분선불폰 홈 대화 — 답을 누르면 다음 말풍선이 이어진다. 스크립트가 없으면 모든 말풍선이 그대로 보인다. */
(()=>{
  const log=document.getElementById('chat'); if(!log) return;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let net='';
  log.classList.add('live');
  const show=id=>{const n=document.getElementById('n-'+id); log.appendChild(n); n.classList.add('on'); return n;};
  const party=n=>{ if(calm) return;
    for(let i=0;i<22;i++){const d=document.createElement('i'); d.className='bit';
      d.style.cssText=`left:50%;top:40px;background:${['#ff9fb5','#ffd84d','#fff','#5fd3b6'][i%4]};--x:${Math.random()*420-210}px;--y:${Math.random()*-190+40}px;animation-delay:${.6+Math.random()*.25}s`;
      n.appendChild(d); setTimeout(()=>d.remove(),2200);}
  };
  log.addEventListener('click',e=>{
    if(e.target.closest('.c-again')){
      log.querySelectorAll('.c-me').forEach(x=>x.remove());
      log.querySelectorAll('.c-node').forEach(x=>x.classList.remove('on','past'));
      net=''; show('start');
      document.getElementById('start').scrollIntoView({behavior:calm?'auto':'smooth'});
      return;
    }
    const b=e.target.closest('.c-opt'); if(!b) return;
    if(b.dataset.net) net=b.dataset.net;
    const go=(net==='K'&&b.dataset.goK)||b.dataset.go, cur=b.closest('.c-node');
    cur.classList.add('past');
    const me=document.createElement('p'); me.className='c-me'; me.textContent=b.textContent.trim(); log.appendChild(me);
    let n=show(go);
    if(/^p\d$/.test(go)) party(show('done'));
    if(window.gtag) gtag('event','home_chat',{step:go});
    n.tabIndex=-1; n.focus({preventScroll:true});
    const y=me.getBoundingClientRect().top+scrollY-(document.querySelector('header')?.offsetHeight||0)-16;
    scrollTo({top:y,behavior:calm?'auto':'smooth'});
  });
})();
