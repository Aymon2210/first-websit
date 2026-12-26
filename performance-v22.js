/* Progressive street loading: the same approved art, crisp when encountered. */
(() => {
  'use strict';
  const sc=document.getElementById('walk-scroller'),view=document.getElementById('street-view'),stage=document.getElementById('walk-stage');
  if(!sc||!view||!stage)return;
  const plates=Array.from(view.querySelectorAll('.street-plate[data-full-src]'));
  const root=document.documentElement;
  // If the v14 enhancement did not mount, preserve original archive imagery.
  sc.querySelectorAll('#directory .demo-visual:not(.v14-visual)').forEach(el=>el.classList.add('perf-original'));
  const pending=new WeakSet(),ready=new WeakSet();
  let nearWalk=false;
  const enabled=()=>!document.hidden&&!sc.hidden;
  // Keep the matching preview in place until the decoded original is available.
  // High-resolution candidates are requested only for active/adjacent panoramas.
  function promote(img){
    if(!img||pending.has(img)||ready.has(img)||!enabled())return;
    const full=img.dataset.fullSrc;if(!full)return;
    pending.add(img);
    const loader=new Image();
    loader.decoding='async';
    if('fetchPriority' in loader)loader.fetchPriority=img.fetchPriority==='high'?'high':'low';
    const loaded=()=>{
      if(!pending.has(img))return;
      pending.delete(img);ready.add(img);
      img.src=full;img.dataset.fullLoaded='true';
    };
    loader.onload=()=>{if(typeof loader.decode==='function')loader.decode().then(loaded,loaded);else loaded()};
    loader.onerror=()=>{pending.delete(img)}; // Preview remains valid offline or on an occasional failed request.
    loader.src=full;
  }
  function warmRequested(){
    if(!enabled()||!nearWalk)return;
    for(const img of plates)if(img.loading==='eager')promote(img);
  }
  // The navigation controller already marks the current and next panoramas eager
  // according to camera position. This observer simply fulfils those requests.
  const loadingObserver=new MutationObserver(warmRequested);
  for(const img of plates)loadingObserver.observe(img,{attributes:true,attributeFilter:['loading','fetchpriority']});
  if('IntersectionObserver' in window){
    const approach=new IntersectionObserver(([entry])=>{
      nearWalk=entry.isIntersecting&&entry.intersectionRatio>.12;
      warmRequested();
    },{root:sc,threshold:[0,.12,.18,.4]});
    approach.observe(view);
    // Only the windows the camera can actually see animate, even while standing.
    const windows=new IntersectionObserver(entries=>{
      for(const item of entries)item.target.classList.toggle('perf-window-idle',!item.isIntersecting);
    },{root:view,rootMargin:'0px 80px',threshold:0});
    view.querySelectorAll('.shop-event').forEach(el=>{el.classList.add('perf-window-idle');windows.observe(el)});
    // Archive animations are decorative and remain paused until their cards arrive.
    const cards=new IntersectionObserver(entries=>{
      for(const item of entries)item.target.classList.toggle('perf-card-idle',!item.isIntersecting);
    },{root:sc,rootMargin:'120px 0px',threshold:0});
    sc.querySelectorAll('#directory .index-card').forEach(el=>{el.classList.add('perf-card-idle');cards.observe(el)});
  }else{
    nearWalk=true;warmRequested();
  }
  const enter=document.getElementById('enter-walk');
  // Starting intentionally can preload the first/neighbor image before scrolling starts.
  if(enter){
    const start=()=>{nearWalk=true;warmRequested()};
    enter.addEventListener('pointerdown',start,{passive:true});
    enter.addEventListener('click',start);
  }
  document.addEventListener('visibilitychange',()=>{root.classList.toggle('perf-page-paused',document.hidden);warmRequested()});
  root.classList.toggle('perf-page-paused',document.hidden);
})();
