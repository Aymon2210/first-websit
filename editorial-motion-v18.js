/* Progressive, document-native scroll animation for the portfolio archive.
   The walk and project room scroll controllers are deliberately independent. */
(() => {
  'use strict';
  const archive=document.querySelector('#directory');
  const story=archive?.querySelector('.bio-long');
  const scrollport=document.querySelector('#walk-scroller');
  if(!archive || !story || !scrollport || !('IntersectionObserver' in window)) return;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets=()=>[...archive.querySelectorAll('.directory-heading, .list-title, .index-card, .qual-grid article, .identity-section > .eyebrow, .identity-section > h2, .identity-section > .case-lead, .bio-facts article, .bio-chapter, .identity-links, .v17-contact, .portfolio-end')];
  let observer, railObserver, frame=0, railActive=false;
  const clear=()=>{
    observer?.disconnect(); railObserver?.disconnect();
    archive.classList.remove('editorial-motion-v18');
    targets().forEach(el=>{el.classList.remove('editorial-enter','editorial-seen');el.style.removeProperty('--enter-delay')});
    story.style.removeProperty('--story-progress');
    railActive=false; if(frame) cancelAnimationFrame(frame);frame=0;
  };
  const updateRail=()=>{
    frame=0;
    if(!railActive||media.matches)return;
    const rect=story.getBoundingClientRect(), view=scrollport.getBoundingClientRect(), viewport=view.top+view.height*.65;
    const progress=Math.max(0,Math.min(1,(viewport-rect.top)/Math.max(1,rect.height)));
    story.style.setProperty('--story-progress',progress.toFixed(4));
    for(const chapter of story.querySelectorAll('.bio-chapter')){
      chapter.classList.toggle('chapter-reached',chapter.getBoundingClientRect().top<viewport);
    }
  };
  const requestRail=()=>{if(railActive&&!frame)frame=requestAnimationFrame(updateRail)};
  function init(){
    clear();
    if(media.matches)return;
    archive.classList.add('editorial-motion-v18');
    observer=new IntersectionObserver(entries=>{
      const entered=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);
      entered.forEach((e,i)=>{
        e.target.style.setProperty('--enter-delay',Math.min(i,3)*65+'ms');
        e.target.classList.add('editorial-seen');
        observer.unobserve(e.target);
      });
    },{root:scrollport,threshold:.08,rootMargin:'0px 0px -2% 0px'});
    for(const el of targets()){
      // The destination is already readable when using a hash link or restoring a scroll position.
      const box=el.getBoundingClientRect(), view=scrollport.getBoundingClientRect();
      if(box.top<view.bottom && box.bottom>view.top && box.height>0){el.classList.add('editorial-seen');continue;}
      el.classList.add('editorial-enter');observer.observe(el);
    }
    railObserver=new IntersectionObserver(([entry])=>{
      railActive=entry.isIntersecting;
      if(railActive)requestRail();
      else if(story.getBoundingClientRect().bottom<0){
        story.style.setProperty('--story-progress','1');
        story.querySelectorAll('.bio-chapter').forEach(el=>el.classList.add('chapter-reached'));
      }
    },{root:scrollport,rootMargin:'100px 0px'});
    railObserver.observe(story);
    requestRail();
  }
  // Content is never wholly hidden, and focusing a link resolves an unrevealed card immediately.
  archive.addEventListener('focusin',e=>{
    const pending=e.target.closest('.editorial-enter'); if(pending){pending.classList.add('editorial-seen');observer?.unobserve(pending)}
  });
  scrollport.addEventListener('scroll',requestRail,{passive:true});
  window.addEventListener('resize',requestRail,{passive:true});
  if(media.addEventListener)media.addEventListener('change',init);else media.addListener(init);
  // Deferred scripts have moved the six cards from the legacy directory by now.
  init();
})();
