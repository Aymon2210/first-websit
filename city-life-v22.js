/* Tokyo night walk: concise, evidence-labelled storefront previews.
   The scene remains a continuous, manually controlled street; this module
   listens for the existing arrival state and never writes scroll positions. */
(() => {
 'use strict';
 const stage=document.getElementById('walk-stage');
 const discovery=document.getElementById('walk-discovery');
 const header=discovery?.querySelector('.walk-arrival-header');
 if(!stage||!header||document.getElementById('city-preview-v22'))return;
 const el=document.createElement('div');
 el.id='city-preview-v22';el.className='city-preview-v22';el.hidden=true;
 el.setAttribute('role','img');
 header.after(el);
 const pairs={
  '1':{key:'restaurant',type:['Illustrative staffing fixtures','架空の人員配置シナリオ'],description:['Normal fixture: 9 of 9 positions filled. Rush fixture: 7 of 16 filled; 9 gaps are explicitly reported.','通常の架空例では9枠中9枠、繁忙時の架空例では16枠中7枠を配置し、不足9枠を明示します。'],steps:[['normal','9 / 9','Normal','通常'],['rush','7 / 16','Rush','繁忙時'],['gap','9 gaps','Flagged','不足を明示']]},
  '2':{key:'server',type:['Recorded local incident · DB lock','ローカル障害実測 · DBロック'],description:['Recorded controlled incident: HTTP returned 503 while TCP remained reachable; the correlated log identified a database lock; HTTP returned 200 after recovery.','実測した障害：TCPは到達可能でもHTTPは503、ログにDBロックを確認し、復旧後はHTTP 200を検証しました。'],steps:[['fault','503','HTTP','HTTP'],['lock','DB lock','Log evidence','ログ照合'],['resolved','200','Verified','復旧確認']]},
  '3':{key:'grocer',type:['Recorded inventory update · onion','記録済み在庫更新 · 玉ねぎ'],description:['Documented grocery workflow: 360 grams of onion, confirmed addition of 500 grams, validated inventory of 860 grams.','記録済みワークフロー：玉ねぎ360gに500gの追加を確認し、860gの在庫更新を検証しました。'],steps:[['onion','360 g','Before','更新前'],['confirm','+500 g','Confirm','追加確認'],['stock','860 g','Validated','検証済み']]},
  '4':{key:'career',type:['Illustrative CV-tailoring flow','履歴書改善のデモ例'],description:['Fictional candidate workflow: CV and requirements, Stage 3 tailoring, review of the resulting text. No hiring outcome or candidate score is predicted.','架空の応募者を用いた流れ：履歴書と要件、ステージ3で内容調整、文章の確認。採用結果や応募者スコアの予測ではありません。'],steps:[['document','CV + role','Requirements','要件'],['tailor','Stage 3','Tailor','内容調整'],['review','Review','Check text','文章確認']]},
  '5':{key:'analytics',type:['Model workflow illustration','モデル比較フローの概念図'],description:['Compare univariate ARIMA with multivariate VAR at 5-, 10-, and 15-day horizons. No numerical winner is claimed.','単変量ARIMAと多変量VARを5・10・15日先で比較。数値上の優劣は断定しません。'],steps:[['one','ARIMA','1 series','1系列'],['two','VAR','2 series','2系列'],['horizon','5 / 10 / 15','Days','日先']]},
  '6':{key:'property',type:['Reported held-out test MAE (¥M)','報告されたテストMAE（百万円）'],description:['Reported mean absolute error on 20,027 held-out transactions: median benchmark 31.272 million yen and random forest 14.125 million yen. This is not a future-price test.','20,027件のテストデータで報告された平均絶対誤差：中央値基準3,127.2万円、ランダムフォレスト1,412.5万円。将来価格の予測評価ではありません。'],steps:[['baseline','31.272','Median','中央値'],['forest','14.125','Forest','ランダムフォレスト'],['records','20,027','Held-out','テスト']]}
 };
 // All SVG geometry is illustrative iconography, not plotted or sampled measurements.
 const art={
  normal:'<path d="M3 4h18v16H3zM3 9h18M3 14h18M9 4v16M15 4v16"/><path d="m6 7 1 1m5-1 1 1m5-1 1 1m-13 4 1 1m5-1 1 1m5-1 1 1m-13 4 1 1m5-1 1 1m5-1 1 1" class="city-ink-green"/>',
  rush:'<path d="M3 4h18v16H3zM3 8h18M3 12h18M3 16h18M7.5 4v16M12 4v16M16.5 4v16"/><path d="M3 4h18v4H3zM3 8h13.5v4H3z" class="city-fill-green"/>',
  gap:'<path d="M12 3 22 20H2zM12 9v5m0 3v.5" class="city-ink-amber"/>',
  fault:'<path d="M3 12h4l3-6 4 11 3-5h4M15 3l6 6m0-6-6 6" class="city-ink-red"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" class="city-ink-amber"/>',
  resolved:'<circle cx="12" cy="12" r="9"/><path d="m7 12 3 3 7-7" class="city-ink-green"/>',
  onion:'<path d="M12 5c-2-3-3-3-3-4m3 4c2-3 3-3 3-4m-3 4C11 9 4 10 4 15a8 7 0 0 0 16 0c0-5-7-6-8-10zm0 2c-4 5-5 9-2 13m2-13c4 5 5 9 2 13"/>',
  confirm:'<path d="M2 6h11v9H2zM5 9h5m-5 3h5m5-5 3 3 5-7M17 15v6M14 18h6" class="city-ink-green"/>',
  stock:'<path d="M3 8h18v12H3zM3 13h18M3 8l4-5h10l4 5M7 16h3m4 0h3"/><path d="m8 5 2 2 5-5" class="city-ink-green"/>',
  document:'<path d="M5 3h10l4 4v14H5zm10 0v5h4M8 11h8M8 14h8M8 17h5"/>',
  tailor:'<path d="M5 3h10l4 4v4M5 3v18h12M8 8h5M8 12h4M8 16h4"/><path d="m14 16 5-6 3 3-6 6-3 1z" class="city-ink-green"/>',
  review:'<path d="M4 3h10l4 4v14H4zM7 8h6M7 11h5"/><path d="m7 15 4 3 8-9" class="city-ink-green"/>',
  one:'<path d="M3 3v18h18M5 17l4-7 4 4 5-8 3 5"/>',
  two:'<path d="M3 3v18h18M5 17l4-7 4 4 5-8 3 5"/><path d="m5 7 4 6 4-3 5 7 3-5" class="city-ink-green"/>',
  horizon:'<path d="M3 4v16h18M6 17v3m6-3v3m6-3v3M6 15v-7m6 7V5m6 10V3" stroke-dasharray="2 1"/>',
  baseline:'<path d="M3 3v18h18"/><rect x="5" y="8" width="15" height="8" class="city-fill-amber"/>',
  forest:'<path d="M3 3v18h18"/><rect x="5" y="8" width="6.8" height="8" class="city-fill-green"/>',
  records:'<path d="M5 5h14v15H5zM5 10h14M5 15h14M10 5v15M15 5v15"/>'
 };
 const local=(node,pair,tag='span')=>{
  const label=document.createElement(tag);label.textContent=pair[0];label.dataset.ja=pair[1];node.append(label);return label;
 };
 function render(){
  const d=pairs[stage.dataset.stop];
  stage.classList.toggle('city-preview-visible-v22',!!d);
  el.hidden=!d;
  if(!d){el.replaceChildren();return;}
  el.dataset.preview=d.key;el.setAttribute('aria-label',d.description[0]);el.dataset.jaAriaLabel=d.description[1];
  const label=document.createElement('div');label.className='city-preview-type';
  label.setAttribute('aria-hidden','true');
  local(label,d.type,'b');
  const board=document.createElement('div');board.className='city-preview-board';
  board.setAttribute('aria-hidden','true');
  d.steps.forEach(([icon,value,en,ja],i)=>{
   const node=document.createElement('div');node.className='city-preview-node';node.style.setProperty('--step-delay',i*155+'ms');
   const pict=document.createElementNS('http://www.w3.org/2000/svg','svg');
   pict.setAttribute('viewBox','0 0 24 24');pict.setAttribute('aria-hidden','true');pict.setAttribute('focusable','false');pict.innerHTML=art[icon];
   node.append(pict);
   const text=document.createElement('div');text.className='city-preview-text';
   // Technical tokens and exact values retain their original form.
   const translatedValue=({'9 gaps':'不足9枠','DB lock':'DBロック','Stage 3':'ステージ3','Review':'確認','CV + role':'履歴書＋要件'})[value]||value;
   local(text,[value,translatedValue],'strong');local(text,[en,ja],'small');node.append(text);board.append(node);
   if(i!==d.steps.length-1){const arrow=document.createElement('i');arrow.className='city-preview-arrow';arrow.textContent='›';board.append(arrow);}
  });
  el.replaceChildren(label,board);
 }
 // The existing native street ticker may call this modest, deterministic pace
 // multiplier; it varies walking rhythm continuously across neighborhoods.
 // No new animation loop or scroll driver is introduced.
 const walkPace=[.97,1.04,1.09,1.03,.96,1.07,.92,1.04,.9,.91,.89,.88];
 window.cityLifeWalkingPace=(actor,now,p)=>{
  if(!actor||actor.kind!=='person'||!Number.isFinite(p))return 1;
  const pos=Math.max(0,Math.min(11,p)),i=Math.floor(pos),mix=pos-i;
  const tempo=walkPace[i]+((walkPace[Math.min(11,i+1)]-walkPace[i])*mix);
  return tempo*(1+.035*Math.sin(now/2200+actor.i*1.67));
 };
 // A single attribute observation, no loop, no scroll-event listener, no timers.
 new MutationObserver(render).observe(stage,{attributes:true,attributeFilter:['data-stop']});
 render();
 // World-space equipment: little indicator lights inside the existing painted
 // windows, clipped to each window by the original .shop-event boundary.
 const windows=[...document.querySelectorAll('#window-life .shop-event')];
 const displays=[
  {index:3,stop:1,skin:'kitchen',x:28,y:38},
  {index:4,stop:2,skin:'network',x:30,y:48},
  {index:6,stop:3,skin:'market',x:31,y:48},
  {index:9,stop:4,skin:'study',x:52,y:50},
  {index:10,stop:5,skin:'finance',x:20,y:51},
  {index:12,stop:6,skin:'property',x:31,y:42}
 ];
 for(const d of displays){
  if(!windows[d.index])continue;
  const detail=document.createElement('i');detail.setAttribute('aria-hidden','true');detail.className='city-window-detail-v22 '+d.skin;
  detail.dataset.cityStop=String(d.stop);detail.style.setProperty('--city-detail-x',d.x+'%');detail.style.setProperty('--city-detail-y',d.y+'%');
  detail.append(...Array.from({length:3},()=>document.createElement('b')));
  windows[d.index].append(detail);
 }
 // Tiny origami crane on the cafe's shelf, visible only when the walk passes it.
 if(windows[9]){
  const crane=document.createElementNS('http://www.w3.org/2000/svg','svg');
  crane.setAttribute('viewBox','0 0 30 24');crane.setAttribute('class','city-origami-v22');crane.setAttribute('aria-hidden','true');
  crane.innerHTML='<path d="M2 2 12 9 17 2 18 12 26 7 24 3 29 5 25 11 16 17 8 21 12 13Z" fill="#ceb58d" stroke="#423f3a" stroke-width=".6"/><path d="m12 9 4 8 2-5M2 2l10 11" fill="none" stroke="#6f5a47" stroke-width=".7"/>';
  windows[9].append(crane);
 }
})();
