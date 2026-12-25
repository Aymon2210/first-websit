/* v19: unobstructed scenery, one-time invitation, dedicated automatic controls below the walk. Loaded AFTER portfolio-navigation-v17.js.
   The native scene scrollport and outer portfolio remain independently scrollable. */
(function () {
'use strict';
const view=document.getElementById('street-view'),art=document.getElementById('street-artwork'),stage=document.getElementById('walk-stage');
if(!view||!art||!stage||typeof stopTour!=='function'||typeof localWalkPx!=='function')return;
const outer=document.getElementById('walk-scroller'),footerAuto=document.getElementById('walk-tour'),legacyAuto=document.getElementById('walk-auto-start'),begin=document.getElementById('walk-begin'),next=document.getElementById('walk-next');
const footer=stage.querySelector('.walk-footer');if(!footer)return;
const panel=document.createElement('section');panel.id='walk-autoplay-v19';panel.className='walk-autoplay-v19';panel.setAttribute('aria-label','Automatic walking controls');panel.dataset.jaAriaLabel='自動散策の操作';
panel.innerHTML='<div class="walk-auto-info-v19"><b data-ja="自動散策">Automatic walk</b><small class="walk-auto-status-v19" role="status" aria-live="polite"></small></div><div class="walk-auto-actions-v19"><button id="walk-start-auto-v19" type="button"></button><button id="walk-stop-auto-v19" type="button" hidden></button></div>';
footer.append(panel);
const start=panel.querySelector('#walk-start-auto-v19'),pause=panel.querySelector('#walk-stop-auto-v19'),hint=panel.querySelector('.walk-auto-status-v19');
const once=document.createElement('button');once.id='walk-first-hint-v19';once.type='button';once.dataset.ja='▶ タップして散策開始';once.textContent='▶ Tap to start walking';once.setAttribute('aria-label','Tap to start walking');once.dataset.jaAriaLabel='タップして自動散策を開始';art.append(once);
let hintDismissed=false;
function dismissHint(){if(hintDismissed)return;hintDismissed=true;once.hidden=true;}
let autoOn=false,everStarted=false,frame=0,stepTimer=0,lastFrameTime=0,index=0,uiState='';
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const sourceStop=stopTour;
function bilingual(el,en,ja){
 if(!el)return;
 // The portfolio language script restores the original text on switching languages.
 // Author the English node and its Japanese override together, not literal JA-only text.
 el.dataset.ja=ja;el.textContent=en;
}
function atEnd(){return journeyEnabled&&localWalkPx()/Math.max(1,walkUnit)>=LAST_STOP-.004}
function setUI(force=false){
 const ended=atEnd(),state=ended?'complete':autoOn?'walking':everStarted?'paused':'ready';
 if(!force&&uiState===state)return;uiState=state;panel.dataset.state=state;
 panel.hidden=false;
 start.hidden=autoOn||ended;pause.hidden=!autoOn||ended;
 if(state==='ready'){
  bilingual(hint,'Optional · at your own pace','任意 · 自分のペースで');
  bilingual(start,'▶ Start','▶ 開始');
 }else if(state==='paused'){
  bilingual(hint,'Paused · swipe to walk','停止中 · スワイプで散策');
  bilingual(start,'▶ Resume','▶ 再開');
 }else if(state==='walking'){
  bilingual(hint,'Walking automatically','自動で散策中');
 }else{
  bilingual(hint,'Walk complete.','散策終了。');
 }
 bilingual(pause,'Ⅱ Stop','Ⅱ 停止');
 pause.dataset.jaAriaLabel='自動散策を停止';pause.setAttribute('aria-label','Stop automatic walking');
 start.dataset.jaAriaLabel=everStarted?'自動散策を再開':'自動散策を開始';start.setAttribute('aria-label',everStarted?'Resume automatic walking':'Start automatic walking');
 
 if(footerAuto){
  bilingual(footerAuto,autoOn?'Ⅱ Pause':everStarted?'▶ Resume':'▶ Auto',autoOn?'Ⅱ 停止':everStarted?'▶ 再開':'▶ 自動');
  footerAuto.setAttribute('aria-pressed',String(autoOn));
 }
}
function clearAuto(){
 if(frame)cancelAnimationFrame(frame);if(stepTimer)clearTimeout(stepTimer);
 frame=stepTimer=0;lastFrameTime=0;autoOn=false;
}
// Existing scroll, navigation, visibility, escape, project-entry and manual controls
// all call stopTour. Preserve their original behavior, adding immediate cancellation.
stopTour=function v19StopTour(cancel=true){
 clearAuto();
 const result=sourceStop(cancel);
 setUI(true);
 return result;
};
function endAuto(){
 if(!autoOn)return;
 const wasFocused=pause===document.activeElement;
 view.scrollTop=LAST_STOP*walkUnit;
 stopTour(false);
 // No replay, route reset, page scroll, or automatic archive jump.
 if(wasFocused){
  const button=document.getElementById('walk-next');
  if(button)button.focus({preventScroll:true});
 }
 setUI(true);
}
function canContinue(){
 return autoOn&&!outer.hidden&&!outer.inert&&!document.hidden&&inWalkViewport();
}
function nextReduced(){
 if(!canContinue()){stopTour();return}
 const place=Math.min(LAST_STOP,Math.floor(index+.0001)+1);index=place;
 warmWalkArt(index);view.scrollTop=index*walkUnit;
 if(index>=LAST_STOP){endAuto();return}
 stepTimer=setTimeout(nextReduced,6500);
}
function tick(now){
 frame=0;if(!canContinue()){stopTour();return}
 const dt=lastFrameTime?Math.min(80,now-lastFrameTime)/1000:0;lastFrameTime=now;
 // A steady distance-based pace derived from the same walking scale as the
 // manual Next control. Bounds keep the rate sensible across desktop/phones.
 const strideSpeed=Math.max(54,avatarHeight(sceneH)*.63);
 const perSecond=walkClamp(strideSpeed/Math.max(1,segmentWidth),.105,.185);
 index=Math.min(LAST_STOP,index+dt*perSecond);
 view.scrollTop=index*walkUnit;
 if(index>=LAST_STOP-.000001){endAuto();return}
 frame=requestAnimationFrame(tick);
}
function startAuto(){
 if(autoOn)return;
 const wasFocused=start===document.activeElement||once===document.activeElement;
 // At the end only the explicit existing Replay control resets the route.
 if(atEnd()){setUI(true);return}
 // Clear any old one-stop or timed tour, but don't reset the manual position.
 stopTour();
 if(!journeyEnabled)setJourney(true,true);
 if(!inWalkViewport())return;
 dismissHint(); // Once away, the small invitation never reappears in this session.
 index=localWalkPx()/Math.max(1,walkUnit);
 autoOn=true;everStarted=true;tourOn=true;lastFrameTime=0;
 warmWalkArt(index);setUI(true);
 if(reduced.matches)nextReduced();else frame=requestAnimationFrame(tick);
 if(wasFocused&&!pause.hidden)pause.focus({preventScroll:true});
}
function pauseAuto(){
 if(!autoOn)return;const wasFocused=pause===document.activeElement;stopTour();
 if(wasFocused&&!start.hidden)start.focus({preventScroll:true});
}
function toggle(){if(autoOn)pauseAuto();else startAuto()}
start.addEventListener('click',startAuto);once.addEventListener('click',startAuto);
pause.addEventListener('click',pauseAuto);
function intercept(button,action){if(!button)return;button.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();action()},true)}
// Both previously visible start/tour controls point to the same real autoplay.
// The notes-panel start used to advance just one stop; it now actually walks.
intercept(begin,startAuto);
intercept(footerAuto,toggle);
intercept(legacyAuto,toggle);
// The notes already contain Start; keep only that and the in-scene controls.
legacyAuto?.style.setProperty('display','none','important');footerAuto?.style.setProperty('display','none','important');
 document.getElementById('replay-walk')?.addEventListener('click',()=>{everStarted=false;stopTour(false);},true);
if(next)next.addEventListener('click',event=>{
 if(!autoOn&&localWalkPx()/Math.max(1,walkUnit)<.004&&!atEnd()){
  event.preventDefault();event.stopImmediatePropagation();startAuto()
 }
},true);
// The visible scene hint and the dedicated strip are the only auto-walk entry points.
begin?.style.setProperty('display','none','important');
// Manual inputs pause automatically. Avoid touch interception, scroll locks or
// artificial wheel movement. The older input handlers remain intact.
view.addEventListener('wheel',()=>{if(autoOn)pauseAuto()},{passive:true});
view.addEventListener('touchmove',()=>{if(autoOn)pauseAuto()},{passive:true});
outer.addEventListener('wheel',()=>{if(autoOn)pauseAuto()},{passive:true});
outer.addEventListener('touchmove',()=>{if(autoOn)pauseAuto()},{passive:true});
view.addEventListener('scroll',()=>{if(localWalkPx()>1)dismissHint();if(!autoOn)setUI()},{passive:true});
outer.addEventListener('scroll',()=>{if(autoOn&&!inWalkViewport())stopTour()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&autoOn)stopTour()});
document.addEventListener('keydown',event=>{if(autoOn&&['Escape','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown',' '].includes(event.key)&&!event.target.closest('button,a,input,textarea,select,[contenteditable]'))stopTour()});
if('MutationObserver' in window){
 const observer=new MutationObserver(()=>{if(localWalkPx()>1)dismissHint();if(!autoOn&&document.getElementById('walk-scroller').dataset.journey==='preview'){everStarted=false;setUI()}else if(!autoOn)setUI()});
 observer.observe(outer,{attributes:true,attributeFilter:['data-journey','data-stop','hidden']});
}
if(localWalkPx()>1)dismissHint();
setUI(true);
})();
