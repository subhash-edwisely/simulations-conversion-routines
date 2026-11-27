(function(){ /* results cards on phones and small tablets (under 860px): any card whose content runs past about 5 entries scrolls inside that content (the card's title and switches stay put); a swipe that reaches the top or bottom carries on to the page. Desktop and tablet (860px and up) are untouched. */
  const mq=matchMedia('(max-width: 859px)'), MAX=5, FALLBACK=320;
  const results=document.querySelector('.lab-results'); if(!results) return;
  function regions(){ const out=[]; results.querySelectorAll('.lab-panel').forEach(p=>{ [...p.children].forEach(c=>{ if(c.matches('.lab-panel__head, .lab-seg, [role="group"], [role="tablist"], .lab-btn, button')) return; out.push(c); }); }); return out; }
  function entries(r){ if(r.matches('ol, ul')) return [...r.children]; const body=r.querySelector('tbody'); if(body) return [...body.rows]; const list=r.querySelector(':scope > ol, :scope > ul'); if(list) return [...list.children]; return [...r.children]; }
  function clear(r){ r.classList.remove('is-capped','is-more'); r.style.removeProperty('--cap-h'); }
  function more(r){ r.classList.toggle('is-more', r.scrollTop+r.clientHeight < r.scrollHeight-2); }
  function cap(){ regions().forEach(r=>{
    if(!mq.matches){ clear(r); return; }
    if(r.offsetParent===null) return;                       // hidden tab: measured when it is shown
    const e=entries(r).filter(x=>x.offsetParent!==null||x.tagName==='TR');
    let h=0;
    if(e.length>MAX){ const top=r.getBoundingClientRect().top-r.scrollTop; h=Math.ceil(e[MAX-1].getBoundingClientRect().bottom-top)+2; }
    else if(r.scrollHeight>FALLBACK*1.4) h=FALLBACK;      // long text without separate entries
    if(h){ r.style.setProperty('--cap-h',h+'px'); r.classList.add('is-capped'); more(r); if(!r.__more){ r.__more=1; r.addEventListener('scroll',()=>more(r),{passive:true}); } }
    else clear(r); }); }
  let raf=0; const run=()=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(cap); };
  new MutationObserver(run).observe(results,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});
  mq.addEventListener('change',run); addEventListener('resize',run); setTimeout(run,60);
})();
