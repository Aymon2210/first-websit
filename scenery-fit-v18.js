/* Measure the real room chrome so neither it nor a device safe area covers
   the artwork. Existing project-world-v17's ResizeObserver recalibrates
   its SVG once the illustration rectangle changes. */
(() => {
  const root=document.getElementById('world'), dock=document.getElementById('scene-dock');
  if(!root||!dock)return;
  let raf=0,ribbonObserved=null;
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  function measure(){
    raf=0;
    const ribbon=root.querySelector('.pw-live-ribbon');
    if(ro&&ribbon&&ribbon!==ribbonObserved){if(ribbonObserved)ro.unobserve(ribbonObserved);ro.observe(ribbon);ribbonObserved=ribbon;}
    if(!root.classList.contains('scene-peek')||!root.dataset.pwProjectRoom)return;
    const r=root.getBoundingClientRect();
    if(!r.height)return;
    const top=ribbon&&!ribbon.hidden?Math.ceil(ribbon.getBoundingClientRect().bottom-r.top+5):8;
    const bottom=!dock.hidden?Math.ceil(r.bottom-dock.getBoundingClientRect().top+5):8;
    const t=clamp(top,0,r.height-1),b=clamp(bottom,0,Math.max(0,r.height-t-1));
    if(root.style.getPropertyValue('--pw-fit-top')!==t+'px')root.style.setProperty('--pw-fit-top',t+'px');
    if(root.style.getPropertyValue('--pw-fit-bottom')!==b+'px')root.style.setProperty('--pw-fit-bottom',b+'px');
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(measure)}
  if(ro){ro.observe(root);ro.observe(dock);}
  new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['class','data-pw-project-room','data-scene','hidden']});
  new MutationObserver(schedule).observe(dock,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden']});
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('orientationchange',schedule,{passive:true});
  schedule();
})();
