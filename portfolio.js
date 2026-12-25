
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));const world=$('#world'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;const mobile=matchMedia('(max-width: 800px) and (orientation: portrait)').matches;const images={street:mobile?'cel-street-mobile.webp':'cel-street.webp',entrance:'cel-entrance.webp','entrance-server':'cel-entrance-server.webp','entrance-grocer':'cel-entrance-grocer.webp','entrance-career':'cel-entrance-career.webp',restaurant:'cel-restaurant.webp',server:'cel-server.webp',about:'cel-riverside.webp',district:mobile?'cel-district-mobile.webp':'cel-district.webp',grocer:'cel-grocer.webp',career:'cel-career.webp',research:mobile?'research-city-mobile.webp':'research-city.webp',analytics:'telecom-lab.webp',property:'property-lab.webp',skills:'skills-lab.webp',library:'study-library.webp'};if(mobile)document.querySelector('#bg1').style.backgroundImage="url('cel-street-mobile.webp')";const warmImages=new Set();function warmImage(key){const path=images[key];if(!path||warmImages.has(path))return;warmImages.add(path);const img=new Image();img.decoding='async';img.src=path}
function warmProject(key){warmImage(key);const entrance={restaurant:'entrance',server:'entrance-server',grocer:'entrance-grocer',career:'entrance-career'}[key];if(entrance)warmImage(entrance)}
let scene='street',prevScene='street',cap=0,front=1,step=0,playing=false,timer=0,tick=0,started=0,left=4200,travelTimers=[],token=0,pausedForProfile=false;const D=4200;const films=['restaurant','server','grocer','career'];const hashes={street:'home',restaurant:'shiftflow',server:'infrawatch',about:'about',district:'district',grocer:'haule',career:'interview',profile:'projects',research:'research',analytics:'telecom-forecasting',property:'tokyo-property',skills:'skills',library:'education'};const routes={home:'street',shiftflow:'restaurant',infrawatch:'server',haule:'grocer',interview:'career',about:'about',story:'about',learning:'skills',skills:'skills',research:'research','telecom-forecasting':'analytics','tokyo-property':'property',education:'library',contact:'profile',projects:'profile',district:'district',restaurant:'restaurant',server:'server',grocer:'grocer',career:'career'};function hashFor(k){let h=hashes[k]||'home';if(location.hash!=='#'+h)history.pushState({scene:k},'',location.pathname+location.search+'#'+h)};
function swap(key){let a=$('#bg'+front),b=$('#bg'+(3-front));b.style.backgroundImage="url('"+images[key]+"')";b.style.zIndex='-3';a.style.zIndex='-4';b.classList.add('on');a.classList.remove('on');front=3-front;world.dataset.scene=key}
function stop(){clearTimeout(timer);clearInterval(tick);timer=tick=0;playing=false}
function clearTravel(){travelTimers.forEach(clearTimeout);travelTimers=[];token++}
let caseMode=null,casePaused=false;function hideViews(){hideWalk();caseMode=null;casePaused=false;$('#case-detail').hidden=true;['restaurant','server','about','grocer','career','district','research','analytics','property','skills','library'].forEach(k=>$('#'+k).hidden=true);$('#intro').hidden=true;$('#paths').hidden=true}
function street(doHash=true){if(doHash)hashFor('street');clearTravel();stop();hideViews();$('#profile').hidden=true;$('#journey').hidden=true;world.classList.remove('travelling','go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');scene='street';swap('street');$('#intro').hidden=true;$('#paths').hidden=true;$('#back').hidden=true;$('#back').textContent='Back to walk';showWalk()}
function travel(k,doHash=true){warmProject(k);if(k==='street'){street(doHash);return}if(k==='district'||k==='research'){goWalkStop(k==='district'?3:5,k,doHash);return}rememberWalkStop(k);if(!images[k]||k.startsWith('entrance'))return;if(doHash)hashFor(k);clearTravel();stop();const id=token;$('#profile').hidden=true;hideViews();$('#back').hidden=false;$('#journey-title').textContent=({restaurant:'ShiftFlow · Operations',server:'InfraWatch · Infrastructure',about:'Education and experience',district:'University team projects',grocer:'Haul-E · Inventory',career:'Interview Universe · Career studio',research:'Research district',analytics:'Telecommunications research lab',property:'Property analytics studio',skills:'Technical workspace',library:'University library'})[k];$('#journey').hidden=false;world.classList.remove('go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');world.classList.add('travelling','go-'+k);
function arrive(){if(id!==token)return;world.classList.remove('travelling','go-'+k);scene=k;swap(k);$('#back').textContent=backLabel(k);travelTimers.push(setTimeout(()=>{if(id!==token)return;$('#journey').hidden=true;$('#'+k).hidden=false;if(films.includes(k)){render(0);begin(D)}$('#'+k+' h1')?.setAttribute('tabindex','-1');$('#'+k+' h1')?.focus({preventScroll:true})},reduce?5:550))}
if(reduce){arrive();return}const cut={restaurant:'entrance',server:'entrance-server',grocer:'entrance-grocer',career:'entrance-career'}[k];if(cut){travelTimers.push(setTimeout(()=>{if(id!==token)return;world.classList.remove('travelling');swap(cut);$('#journey-title').textContent='Entering…';},360));travelTimers.push(setTimeout(arrive,1200))}else travelTimers.push(setTimeout(arrive,820))}
const dataShift=[['Baseline staffing','9 required','Nine positions covered','9 / 9','Positions filled<br>Normal fixture','In the normal lunch fixture, the optimizer covers all nine requested positions.'],['Increased demand and staff absences','16 required','Three absences in fixture','16','Positions required<br>Reallocation','Demand rises to sixteen positions. Three absences in the synthetic rush constrain available coverage.'],['Constraint-aware allocation','16 required','Seven positions assigned','7 / 16','9 gaps flagged<br>Rush result','Seven positions filled and nine gaps flagged. The team can see the shortfall rather than hiding it.']];
let incidentIndex=1;
function renderIncident(n){
 const record=window.INCIDENT_EVIDENCE[incidentIndex], phase=n===2?record.recovered:record.observed, obs=record.observed;
 const set=(id,v)=>{$('#'+id).textContent=v};
 $$('.incident-tabs button').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.incident)===incidentIndex)));
 $('.incident-question').textContent=incidentIndex===1?'Both network connections are reachable. Why does the application return 503?':incidentIndex===0?'The gateway still responds. Which downstream component is unreachable?':'The application returns 200. Why is the request slow?';
 set('lab-title',n===0?'Observed · '+record.name:n===1?'Diagnosis · '+obs.diagnosis.code.replaceAll('_',' '):'Recovery verified');
 set('ev-gateway',phase.gateway_tcp.reachable?'REACHABLE':'UNREACHABLE');
 set('ev-registry',phase.registry_tcp.reachable?'REACHABLE':'UNREACHABLE');
 set('ev-db',phase.activation_persisted?'YES':'NO');
 set('ev-http',phase.activation.status===null?'NO RESPONSE':String(phase.activation.status));
 set('ev-latency',phase.activation.duration_ms.toFixed(2)+' ms');
 set('ev-baseline',record.before.activation.duration_ms.toFixed(2)+' ms');
 set('ev-request','REQ '+phase.request_id);
 set('ev-trace-heading',n===2?'Recovery request log':'Correlated log evidence');
 set('ev-trace',phase.trace.map(t=>t.service+' · '+t.operation+' | '+t.status+' | '+t.duration_ms+' ms'+(t.error?' | '+t.error:'')+(t.db_write_ms!==undefined?' | DB '+t.db_write_ms+' ms':'')).join('\n'));
 set('ev-finding',n===2?'HTTP '+phase.activation.status+' · successful database persistence verified.':obs.diagnosis.evidence.join(' '));
 set('ev-action',n===2?'The controlled fault was removed; a new request confirmed recovery.':n===1?obs.diagnosis.next_step:'A response code alone is insufficient. Compare the network probes with the request log.');
 ['ev-gateway','ev-registry','ev-db','ev-http','ev-latency'].forEach(id=>$('#'+id).classList.remove('bad'));
 if(!phase.registry_tcp.reachable)$('#ev-registry').classList.add('bad');
 if(!phase.activation_persisted)$('#ev-db').classList.add('bad');
 if(phase.activation.status!==200)$('#ev-http').classList.add('bad');
 if(phase.activation.duration_ms>300)$('#ev-latency').classList.add('bad');
}
const dataHaul=[['Baseline inventory','360 g recorded','360 g','Current inventory','The recorded onion stock begins at 360 g. The team’s prototype checks how to handle changes to inventory.'],['Review proposed update','+500 g proposed','+500 g','Awaiting user confirmation','An AI-proposed purchase adds 500 g. The user must confirm that proposed change before the application applies it.'],['Inventory validation','860 g recorded','860 g','360 g + 500 g','The documented team demonstration confirms and validates the update: 360 g + 500 g = 860 g.']];const dataInterview=[['Interview practice question','Practice','Question / response / feedback','The collaborative prototype supports interview practice with a relevant question.'],['Sample candidate response','Reflect','Example answer','A sample answer describes an operational situation, the action taken and the priorities communicated.'],['Structured practice feedback','Improve','Illustrative feedback','A useful practice response identifies a concrete situation, explains personal action and clarifies the outcome. This example is hand-authored, not a live model result.']];
function render(n){step=n;left=D;let sec=$('#'+scene);sec.querySelectorAll('[data-step]').forEach((x,i)=>{x.classList.toggle('active',n===i);x.setAttribute('aria-current',n===i?'step':'false')});if(scene==='restaurant'){const d=dataShift[n];['shift-title','shift-badge','shift-crew','shift-result','shift-status','shift-caption'].forEach((id,i)=>{if(id==='shift-status')$('#'+id).innerHTML=d[i];else $('#'+id).textContent=d[i]});$('#shift-result').classList.toggle('warn',n===2);$('#crew').innerHTML=Array.from({length:n===0?9:n===1?3:7},(_,i)=>'<i style="--i:'+i+'" class="'+(n===1?'absent':'')+'"></i>').join('');let fill=n===0?9:n===1?0:7,total=n===0?9:16;$('#slots').innerHTML=Array.from({length:16},(_,i)=>'<div style="--i:'+i+'" class="slot '+(i>=total?'inactive':i<fill?'filled':n===2?'gap':'')+'"><span>POS '+String(i+1).padStart(2,'0')+'</span><i></i></div>').join('');$('#slots').setAttribute('aria-label',n===1?'16 required, 3 absences':fill+' of '+total+' positions filled'+(n===2?', nine gaps flagged':''))}else if(scene==='server'){renderIncident(n)}else if(scene==='grocer'){let d=dataHaul[n];['haul-title','haul-state','haul-result','haul-status','haul-caption'].forEach((id,i)=>$('#'+id).textContent=d[i]);$('#onions').innerHTML=Array.from({length:n===0?3:n===1?7:7},(_,i)=>'<i class="onion '+(n===1&&i>=3?'adding':'')+'"></i>').join('');$$('#grocer [data-phase]').forEach((el,i)=>el.classList.toggle('active',i===n))}else if(scene==='career'){let d=dataInterview[n];['interview-title','interview-result','interview-status','interview-caption'].forEach((id,i)=>$('#'+id).textContent=d[i]);$('#answer-block').hidden=n<1;$('#feedback-block').hidden=n<2}progress(0);label()}
function progress(frac){let b=$('#'+scene+' .progress div');if(b)b.style.width=(step+frac)/3*100+'%'}
function label(){let b=$('#'+scene+' [data-play]');if(b)b.textContent=playing?'Pause':step===2?'Play again':'Play';let g=$('#'+scene+' .glass');if(g)g.classList.toggle('paused',!playing)}
function advance(){if(!playing)return;if(step>=2){stop();progress(1);label();return}render(step+1);begin(D)}
function begin(ms=D){clearTimeout(timer);clearInterval(tick);left=ms;started=performance.now();playing=true;label();timer=setTimeout(advance,ms);if(!reduce)tick=setInterval(()=>progress(Math.min(1,(D-left+performance.now()-started)/D)),130)}
function pause(){left=Math.max(0,left-(performance.now()-started));stop();label()}
function backLabel(k){return 'Back to walk'}
function navigateBack(){if(caseMode){closeCase();return}street()}
function openCase(k,route=false){if(!films.includes(k))return;if(route){rememberWalkStop(k);clearTravel();stop();hideViews();$('#profile').hidden=true;scene=k;swap(k);$('#'+k).hidden=false;$('#back').hidden=false;$('#back').textContent=backLabel(k);$('#journey').hidden=true;render(0)}casePaused=playing;if(playing)pause();caseMode=k;$('#'+k).hidden=true;$('#case-detail').hidden=false;$('#case-detail').querySelectorAll('[data-case-content]').forEach(a=>a.hidden=a.dataset.caseContent!==k);$('#case-detail .case-sheet').scrollTop=0;$('#case-detail [data-case-close]').focus({preventScroll:true});if(location.hash!=='#'+hashes[k]+'-details')history.pushState({scene:k,detail:true},'',location.pathname+location.search+'#'+hashes[k]+'-details')}
function closeCase(doHash=true){if(!caseMode)return;$('#case-detail').hidden=true;$('#'+scene).hidden=false;caseMode=null;if(doHash)hashFor(scene);if(casePaused&&films.includes(scene))begin(left||D);casePaused=false;$('#'+scene+' [data-case]')?.focus({preventScroll:true})}
function profile(doHash=true){if(caseMode)closeCase(false);if(!$('#walk-scroller').hidden)$('#walk-scroller').inert=true;prevScene=scene;if(doHash)hashFor('profile');if(playing){pause();pausedForProfile=true}else pausedForProfile=false;$('#profile').hidden=false;$('#profile').scrollTop=0;$('#profile-close').focus({preventScroll:true})}
function closeProfile(doHash=true){$('#profile').hidden=true;$('#walk-scroller').inert=false;$('#express').focus({preventScroll:true});if(doHash)hashFor(scene);if(pausedForProfile&&films.includes(scene))begin(left||D);pausedForProfile=false}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.incident!==undefined&&scene==='server'){incidentIndex=Number(b.dataset.incident);stop();render(0);begin(D);return}if(b.dataset.case){openCase(b.dataset.case);return}if(b.dataset.caseRoute){openCase(b.dataset.caseRoute,true);return}if(b.hasAttribute('data-case-close')){closeCase();return}if(b.hasAttribute('data-index')){profile();return}if(b.dataset.open){if($('#profile').hidden===false)$('#profile').hidden=true;pausedForProfile=false;travel(b.dataset.open)}if(b.id==='back'){navigateBack();return}if(b.id==='express')profile();if(b.id==='profile-close')closeProfile();if(b.hasAttribute('data-step')&&films.includes(scene)){stop();render(Number(b.dataset.step));if(step===2)progress(1)}if(b.hasAttribute('data-play')&&films.includes(scene)){if(playing)pause();else if(step===2){render(0);begin(D)}else begin(left||D)}if(b.hasAttribute('data-replay')&&films.includes(scene)){stop();render(0);begin(D)}if(b.hasAttribute('data-skip')&&films.includes(scene)){stop();render(2);progress(1)}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#profile').hidden)closeProfile();else if(caseMode)closeCase();else if(scene!=='street'||!$('#journey').hidden)navigateBack()}});


const walkStops=[
 {key:null,area:'Operations &amp; infrastructure',x:50,y:86,size:.33},
 {key:'restaurant',area:'Operations &amp; infrastructure',kicker:'01 · Operations engineering',title:'ShiftFlow',summary:'A scheduling and station-allocation workbench for complex staffing constraints.',tags:['Python','SciPy / HiGHS','JavaScript'],proof:'39 Python tests · 72 browser/Python comparisons',action:'Explore ShiftFlow',side:'left',x:41,y:80,size:.28},
 {key:'server',area:'Operations &amp; infrastructure',kicker:'02 · Infrastructure reliability',title:'InfraWatch',summary:'Investigate real local failures using network probes, request logs and database evidence.',tags:['Python','SQLite','HTTP / TCP','Docker'],proof:'3 measured incident drills · verified recovery',action:'Explore InfraWatch',side:'right',x:59,y:78,size:.25},
 {key:'grocer',area:'University team projects',kicker:'03 · Collaborative application',title:'Haul-E',summary:'Meal planning and inventory operations with confirmed, validated AI suggestions.',tags:['React','TypeScript','Express','Gemini'],proof:'44 automated repository tests · 360 g to 860 g',action:'Explore Haul-E',side:'left',x:40,y:81,size:.28},
 {key:'career',area:'University team projects',kicker:'04 · Collaborative application',title:'Interview Universe',summary:'A staged CV analysis and interview-preparation application.',tags:['Python','Streamlit','OpenRouter'],proof:'Five development stages · startup and workflow checks',action:'Explore Interview Universe',side:'right',x:60,y:78,size:.25},
 {key:'analytics',area:'Academic research',kicker:'05 · Financial forecasting',title:'Grameenphone',summary:'A comparison of single-company and competitor-informed time-series forecasting.',tags:['Time-series analysis','Baseline comparison'],proof:'Analytical workflow design · three-person university team',action:'Read research case study',side:'left',x:41,y:81,size:.28},
 {key:'property',area:'Academic research',kicker:'06 · Property analytics',title:'Tokyo property sale prices',summary:'A joint analysis of historical Tokyo property transactions and prediction benchmarks.',tags:['Data analysis','Regression','Evaluation'],proof:'20,027 historical sales · 17 source columns',action:'Read research case study',side:'right',x:59,y:78,size:.25},
 {key:'skills',area:'Academic research',kicker:'07 · Technical competencies',title:'Skills and experience',summary:'Programming, applied analytics, networking, development workflows and operational coordination.',tags:['Python','R','JavaScript','Networking'],proof:'Academic skills, project technologies and ongoing learning',action:'View technical skills',side:'left',x:49,y:78,size:.24},
 {key:'about',area:'Education &amp; experience',kicker:'08 · Professional background',title:'Education and experience',summary:'From Bangladesh to Tokyo International University, a full tuition scholarship and practical experience in restaurant operations.',tags:['Digital business','Leadership','Communication'],proof:'Expected graduation · August 2027',action:'View experience and education',side:'right',x:35,y:83,size:.26}
];
let walkPx=0,walkUnit=480,walkIdx=-1,walkRaf=0,walkReady=false,walkActive=false,walkP=0;
const walkClamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const walkLerp=(a,b,t)=>a+(b-a)*t;
const walkSmooth=t=>{t=walkClamp(t,0,1);return t*t*(3-2*t)};
function sizeWalk(){
 const sc=$('#walk-scroller');if(!sc||sc.hidden)return;
 const old=walkUnit,prev=walkActive?sc.scrollTop/old:walkPx/old;
 walkUnit=Math.max(420,Math.min(690,Math.round(sc.clientHeight*.80)));
 $('#walk-stage').style.height=sc.clientHeight+'px';$('#walk-track').style.height=(sc.clientHeight+walkUnit*(walkStops.length-1))+'px';
 const snap=$('#walk-snaps');snap.replaceChildren();
 walkStops.forEach((_,i)=>{const el=document.createElement('div');el.className='walk-snap';el.style.top=(i*walkUnit)+'px';snap.append(el)});
 sc.scrollTop=walkClamp(prev,0,8)*walkUnit;walkPx=sc.scrollTop;
 paintWalk();
}
function paintWalk(){
 const sc=$('#walk-scroller');if(!sc||sc.hidden)return;
 walkPx=sc.scrollTop;
 const pos=walkClamp(sc.scrollTop/walkUnit,0,8);walkP=pos;
 const a=Math.floor(pos),b=Math.min(8,a+1),frac=pos-a;
 let idx=walkClamp(Math.round(pos),0,8);const st=walkStops[idx];
 // One continuous camera and one actor; painted backdrops dissolve over an opaque base.
 // The crossfade layer is revealed gradually over roughly one full scrolling interval.
 const group1=walkSmooth((pos-1.91)/1.18),group2=walkSmooth((pos-3.91)/1.18),group3=walkSmooth((pos-6.85)/1.15);
 const weights=[1,group1,group2,group3];
 const stage=$('#walk-stage'), isMobile=sc.clientWidth<=800;if(stage.scrollTop)stage.scrollTop=0;
 const progress=pos/8;
 const routeTurn=group3;
 // The canal path bends left; otherwise stay near the middle of the pavement.
 const streetX=50+Math.sin(pos*Math.PI*.58)*1.35;
 const x=walkLerp(streetX,isMobile?44:35,routeTurn);
 const cameraScale=1.035+.115*progress;
 const cameraPan=Math.sin(pos*.65)*(isMobile?.65:1.2);
 const cameraY=-1.15*progress;
 $$('.walk-layer').forEach((layer,i)=>{
  // Alpha compositing: never fade the outgoing layer to transparency underneath.
  layer.style.opacity=weights[i].toFixed(3);
  // All layers share the same camera coordinates, including during transitions.
  layer.style.transform=reduce?'none':'translate3d('+cameraPan.toFixed(2)+'%, '+cameraY.toFixed(2)+'%,0) scale('+cameraScale.toFixed(3)+')';
 });
 stage.style.setProperty('--intro-shade',(1-walkSmooth(pos/.85)).toFixed(3));
 const figure=$('#walk-figure');
 // Distance walked is global, not reset at a stop or backdrop transition.
 const frame=reduce?0:Math.floor(sc.scrollTop/18)%8;
 const gait=reduce?0:Math.sin(frame*Math.PI/2)*.14;
 figure.style.setProperty('--walker-frame',(frame/7*100).toFixed(3)+'%');
 figure.style.setProperty('--walker-x',(x+gait).toFixed(2)+'%');
 figure.style.setProperty('--walker-y',isMobile?'82.5%':'84%');
 // Lock the silhouette to a single consistent size for this viewport.
 // Only resizing the viewport changes the height, never navigation or scenery.
 const height=walkClamp(sc.clientHeight*(isMobile?.195:.215),isMobile?96:122,isMobile?158:196);
 figure.style.setProperty('--walker-h',Math.round(height)+'px');
 figure.dataset.frame=String(frame);
 $('#walk-progress-fill').style.width=(pos/8*100).toFixed(2)+'%';
 $('#walk-progress').setAttribute('aria-valuenow',pos.toFixed(2));
 $('#walk-count').textContent=idx===0?'Start of walk':'Stop '+idx+' of 8';$('#walk-instruction').textContent=idx===8?'End of the walk':'Scroll or swipe up to explore';
 $('#walk-prev').hidden=idx===0;
 $('#walk-next').innerHTML=idx===8?'Restart walk <span aria-hidden="true">↺</span>':'Continue <span aria-hidden="true">↓</span>';
 if(idx!==walkIdx){
  walkIdx=idx;sc.dataset.stop=String(idx);stage.dataset.stop=String(idx);
  $('#walk-location').innerHTML=st.area;
  $('#walk-intro').hidden=idx!==0;
  const card=$('#walk-discovery');card.hidden=idx===0;
  if(idx>0){
   card.dataset.side=st.side;card.dataset.key=st.key;warmProject(st.key);$('#destination-mark').textContent=({restaurant:'FLOOR PLAN / 配置',server:'NOC / 障害調査',grocer:'STOCK / 在庫',career:'STUDIO / 面接',analytics:'RESEARCH / 予測',property:'DATA / 不動産',skills:'WORKSPACE / 技術',about:'RIVERSIDE / 経歴'})[st.key]||'';
   $('#walk-kind').textContent=st.kicker;
   $('#walk-title').textContent=st.title;$('#walk-summary').textContent=st.summary;
   $('#walk-proof').textContent=st.proof;
   const tags=$('#walk-stack');tags.replaceChildren();st.tags.forEach(t=>{const chip=document.createElement('span');chip.textContent=t;tags.append(chip)});
   $('#walk-visit').textContent=st.action;$('#walk-visit').dataset.open=st.key;
   card.classList.remove('arrived');requestAnimationFrame(()=>card.classList.add('arrived'));
  }
 }
 const dist=Math.abs(pos-idx);
 if(!reduce){
  $('#walk-discovery').style.setProperty('--card-alpha',String(Math.max(.91,1-dist*.18)));
  $('#walk-discovery').style.setProperty('--card-rise',(dist*10).toFixed(1)+'px');
 }else{$('#walk-discovery').style.setProperty('--card-alpha','1');$('#walk-discovery').style.setProperty('--card-rise','0px')}
}
function scrollWalkTo(i,animate=true){const sc=$('#walk-scroller');sc.scrollTo({top:walkClamp(i,0,8)*walkUnit,behavior:reduce||!animate?'instant':'smooth'})}
function showWalk(target=null){
 const sc=$('#walk-scroller');let wasHidden=sc.hidden;sc.hidden=false;sc.inert=false;world.hidden=true;walkActive=false;
 if(target!==null)walkPx=target*walkUnit;
 if(wasHidden){sizeWalk();sc.scrollTop=walkClamp(walkPx,0,walkUnit*8)}
 walkActive=true;walkIdx=-1;paintWalk();sc.focus({preventScroll:true});
}
function hideWalk(){
 const sc=$('#walk-scroller');if(!sc.hidden)walkPx=sc.scrollTop;
 sc.hidden=true;sc.inert=false;world.hidden=false;walkActive=false;
}
function rememberWalkStop(k){
 const sc=$('#walk-scroller');const i=walkStops.findIndex(x=>x.key===k);
 // The native walk pause position is preserved. Deep-link/project-index visits return to their nearest scene.
 if(i>0&&(sc.hidden||!$('#profile').hidden))walkPx=i*walkUnit;
}
function goWalkStop(i,hash='street',doHash=true){
 clearTravel();stop();hideViews();$('#profile').hidden=true;$('#journey').hidden=true;scene='street';$('#back').hidden=true;$('#back').textContent='Back to walk';if(doHash)hashFor(hash);showWalk(i);
}
function initWalk(){
 if(walkReady)return;walkReady=true;
 const sc=$('#walk-scroller');const stage=$('#walk-stage');stage.addEventListener('scroll',()=>{if(stage.scrollTop||stage.scrollLeft){stage.scrollTop=0;stage.scrollLeft=0}},{passive:true});
 $('#walk-ticks')?.remove();
 for(let i=1;i<8;i++){let t=document.createElement('i');t.style.left=(i/8*100)+'%';$('.walk-ticks').append(t)}
 sc.addEventListener('scroll',()=>{if(!walkRaf)walkRaf=requestAnimationFrame(()=>{walkRaf=0;paintWalk()})},{passive:true});
 const onResize=()=>{if(!sc.hidden)sizeWalk()};
 addEventListener('resize',onResize,{passive:true});
 $('#walk-begin').addEventListener('click',()=>scrollWalkTo(1));
 $('#walk-next').addEventListener('click',()=>scrollWalkTo(walkIdx===8?0:walkIdx+1));
 $('#walk-prev').addEventListener('click',()=>scrollWalkTo(walkIdx-1));
 // Native scrolling, including touch, trackpad, wheel and keyboard, drives the entire experience.
 // Suppress all motion embellishment in reduced-motion mode, retaining the same content and direct links.
 showWalk(0);
}

function routeFromHash(){let alias=decodeURIComponent(location.hash.slice(1)).toLowerCase(),isDetail=alias.endsWith('-details'),k=routes[isDetail?alias.slice(0,-8):alias]||'street';if(isDetail&&films.includes(k)){openCase(k,true);return}if(k==='profile'){profile(false);return}$('#profile').hidden=true;clearTravel();stop();if(k==='street'){street(false);return}if(k==='district'||k==='research'){goWalkStop(k==='district'?3:5,k,false);return}rememberWalkStop(k);hideViews();scene=k;world.classList.remove('travelling','go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');swap(k);$('#journey').hidden=true;$('#'+k).hidden=false;$('#back').hidden=false;$('#back').textContent=backLabel(k);if(films.includes(k)){render(0);begin(D)}if(alias==='learning')setTimeout(()=>$('#learning-focus').scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'}),100)}
initWalk();addEventListener('popstate',routeFromHash);if(location.hash)routeFromHash();
