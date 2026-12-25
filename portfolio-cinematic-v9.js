
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));const world=$('#world'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;const mobile=matchMedia('(max-width: 800px) and (orientation: portrait)').matches;const images={street:mobile?'cel-street-mobile.webp':'cel-street.webp',entrance:'cel-entrance.webp','entrance-server':'cel-entrance-server.webp','entrance-grocer':'cel-entrance-grocer.webp','entrance-career':'cel-entrance-career.webp',restaurant:'cel-restaurant.webp',server:'cel-server.webp',about:'cel-riverside.webp',district:mobile?'cel-district-mobile.webp':'cel-district.webp',grocer:'cel-grocer.webp',career:'cel-career.webp',research:mobile?'research-city-mobile.webp':'research-city.webp',analytics:'telecom-lab.webp',property:'property-lab.webp',skills:'skills-lab.webp',library:'study-library.webp'};if(mobile)document.querySelector('#bg1').style.backgroundImage="url('cel-street-mobile.webp')";const warmImages=new Set();function warmImage(key){const path=images[key];if(!path||warmImages.has(path))return;warmImages.add(path);const img=new Image();img.decoding='async';img.src=path}
function warmProject(key){warmImage(key);const entrance={restaurant:'entrance',server:'entrance-server',grocer:'entrance-grocer',career:'entrance-career'}[key];if(entrance)warmImage(entrance)}
let scene='street',prevScene='street',cap=0,front=1,step=0,playing=false,timer=0,tick=0,started=0,left=4200,travelTimers=[],token=0,pausedForProfile=false;const D=4200;const films=['restaurant','server','grocer','career'];const hashes={street:'home',restaurant:'shiftflow',server:'infrawatch',about:'about',district:'district',grocer:'haule',career:'interview',profile:'projects',research:'research',analytics:'telecom-forecasting',property:'tokyo-property',skills:'skills',library:'education'};const routes={home:'street',shiftflow:'restaurant',infrawatch:'server',haule:'grocer',interview:'career',about:'about',story:'about',learning:'skills',skills:'skills',research:'research','telecom-forecasting':'analytics','tokyo-property':'property',education:'library',contact:'profile',projects:'profile',district:'district',restaurant:'restaurant',server:'server',grocer:'grocer',career:'career'};function hashFor(k){let h=hashes[k]||'home';if(location.hash!=='#'+h)history.pushState({scene:k},'',location.pathname+location.search+'#'+h)};
function swap(key){let a=$('#bg'+front),b=$('#bg'+(3-front));b.style.backgroundImage="url('"+images[key]+"')";b.style.zIndex='-3';a.style.zIndex='-4';b.classList.add('on');a.classList.remove('on');front=3-front;world.dataset.scene=key}
function stop(){clearTimeout(timer);clearInterval(tick);timer=tick=0;playing=false}
function clearTravel(){travelTimers.forEach(clearTimeout);travelTimers=[];token++}
let caseMode=null,casePaused=false;function hideViews(){hideSceneDock();hideWalk();caseMode=null;casePaused=false;$('#case-detail').hidden=true;['restaurant','server','about','grocer','career','district','research','analytics','property','skills','library'].forEach(k=>$('#'+k).hidden=true);$('#intro').hidden=true;$('#paths').hidden=true}
function street(doHash=true){if(doHash)hashFor('street');clearTravel();stop();hideViews();$('#profile').hidden=true;$('#journey').hidden=true;world.classList.remove('travelling','go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');scene='street';swap('street');$('#intro').hidden=true;$('#paths').hidden=true;$('#back').hidden=true;$('#back').textContent='Back to walk';showWalk()}
function travel(k,doHash=true,peek=true){warmProject(k);if(k==='street'){street(doHash);return}if(k==='district'||k==='research'){goWalkStop(k==='district'?3:5,k,doHash);return}rememberWalkStop(k);if(!images[k]||k.startsWith('entrance'))return;if(doHash)hashFor(k);clearTravel();stop();const id=token;$('#profile').hidden=true;hideViews();$('#back').hidden=false;$('#journey-title').textContent=({restaurant:'ShiftFlow · Operations',server:'InfraWatch · Infrastructure',about:'Education and experience',district:'University team projects',grocer:'Haul-E · Inventory',career:'Interview Universe · Career studio',research:'Research district',analytics:'Telecommunications research lab',property:'Property analytics studio',skills:'Technical workspace',library:'University library'})[k];$('#journey').hidden=false;world.classList.remove('go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');world.classList.add('travelling','go-'+k);
function arrive(){if(id!==token)return;world.classList.remove('travelling','go-'+k);scene=k;swap(k);$('#back').textContent=backLabel(k);travelTimers.push(setTimeout(()=>{if(id!==token)return;$('#journey').hidden=true;$('#'+k).hidden=false;if(films.includes(k)){render(0)}showSceneDock(k,peek);if(peek)$('#scene-dock-toggle').focus({preventScroll:true});else $('#'+k+' h1')?.focus({preventScroll:true})},reduce?5:550))}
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
function openCase(k,route=false){if(!films.includes(k))return;if(route){rememberWalkStop(k);clearTravel();stop();hideViews();$('#profile').hidden=true;scene=k;swap(k);$('#'+k).hidden=false;$('#back').hidden=false;$('#back').textContent=backLabel(k);$('#journey').hidden=true;render(0)}casePaused=playing;if(playing)pause();caseMode=k;showSceneDock(k,false);$('#'+k).hidden=true;$('#case-detail').hidden=false;$('#case-detail').querySelectorAll('[data-case-content]').forEach(a=>a.hidden=a.dataset.caseContent!==k);$('#case-detail .case-sheet').scrollTop=0;$('#case-detail [data-case-close]').focus({preventScroll:true});if(location.hash!=='#'+hashes[k]+'-details')history.pushState({scene:k,detail:true},'',location.pathname+location.search+'#'+hashes[k]+'-details')}
function closeCase(doHash=true){if(!caseMode)return;$('#case-detail').hidden=true;$('#'+scene).hidden=false;caseMode=null;showSceneDock(scene,false);if(doHash)hashFor(scene);if(casePaused&&films.includes(scene))begin(left||D);casePaused=false;$('#'+scene+' [data-case]')?.focus({preventScroll:true})}
function profile(doHash=true){stopTour();if(caseMode)closeCase(false);if(!$('#walk-scroller').hidden)$('#walk-scroller').inert=true;prevScene=scene;if(doHash)hashFor('profile');if(playing){pause();pausedForProfile=true}else pausedForProfile=false;$('#profile').hidden=false;$('#profile').scrollTop=0;$('#profile-close').focus({preventScroll:true})}
function closeProfile(doHash=true){$('#profile').hidden=true;$('#walk-scroller').inert=false;$('#express').focus({preventScroll:true});if(doHash)hashFor(scene);if(pausedForProfile&&films.includes(scene)&&!world.classList.contains('scene-peek'))begin(left||D);pausedForProfile=false}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.incident!==undefined&&scene==='server'){incidentIndex=Number(b.dataset.incident);stop();render(0);begin(D);return}if(b.dataset.case){openCase(b.dataset.case);return}if(b.dataset.caseRoute){openCase(b.dataset.caseRoute,true);return}if(b.hasAttribute('data-case-close')){closeCase();return}if(b.hasAttribute('data-index')){profile();return}if(b.dataset.open){if($('#profile').hidden===false)$('#profile').hidden=true;pausedForProfile=false;travel(b.dataset.open,true,!b.closest('.hero-quick,#profile')&&b.id!=='skills-nav')}if(b.id==='back'){navigateBack();return}if(b.id==='express')profile();if(b.id==='profile-close')closeProfile();if(b.hasAttribute('data-step')&&films.includes(scene)){stop();render(Number(b.dataset.step));if(step===2)progress(1)}if(b.hasAttribute('data-play')&&films.includes(scene)){if(playing)pause();else if(step===2){render(0);begin(D)}else begin(left||D)}if(b.hasAttribute('data-replay')&&films.includes(scene)){stop();render(0);begin(D)}if(b.hasAttribute('data-skip')&&films.includes(scene)){stop();render(2);progress(1)}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#profile').hidden)closeProfile();else if(caseMode)closeCase();else if(scene!=='street'||!$('#journey').hidden)navigateBack()}});



let sceneDockPaused=false;
const sceneNames={restaurant:'ShiftFlow',server:'InfraWatch',grocer:'Haul-E',career:'Interview Universe',analytics:'Grameenphone',property:'Tokyo property sale prices',skills:'Technical skills',about:'Education and experience',library:'Academic work'};
function hideSceneDock(){world.classList.remove('scene-peek');$('#scene-dock').hidden=true;sceneDockPaused=false}
function showSceneDock(k,peek){const dock=$('#scene-dock');if(!sceneNames[k]){hideSceneDock();return}dock.hidden=false;$('#scene-dock-title').textContent=sceneNames[k];$('#scene-dock-label').textContent=caseMode?'Technical evidence':'Inside the location';setScenePeek(peek)}
function setScenePeek(peek){
 const button=$('#scene-dock-toggle');
 world.classList.toggle('scene-peek',peek);
 button.setAttribute('aria-expanded',String(!peek));
 button.textContent=peek?(caseMode?'Read evidence ↑':'View '+(films.includes(scene)?'project':'details')+' ↑'):'↓ View scenery';
 if(peek){sceneDockPaused=playing;if(playing)pause()}
 else if(!caseMode&&films.includes(scene)&&(sceneDockPaused||step===0)&&!playing){begin(sceneDockPaused?left||D:D);sceneDockPaused=false}
}
$('#scene-dock-toggle').addEventListener('click',()=>setScenePeek(!world.classList.contains('scene-peek')));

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
let visualWalkPx=0,lastWalkTick=0,walkGait=0,walkViewportW=0,walkViewportH=0,lastCameraPair='',lastFrame=-1;
let lastScrollInput=0,visualBlend=0,blendPair=-1,blendSettling=false;
const walkClamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const walkLerp=(a,b,t)=>a+(b-a)*t;
const walkSmooth=t=>{t=walkClamp(t,0,1);return t*t*(3-2*t)};
// The street art is independent of project interiors. Each destination has its own physical setting.
const walkPlaces=[
 {slug:'arrival',label:'Tokyo · Evening arrival',wide:'walk-street.webp',portrait:'walk-street-mobile.webp',x:50,mx:50},
 {slug:'dining',label:'Restaurant alley · 飲食街',wide:'city-dining.webp',portrait:'city-dining-mobile.webp',x:50,mx:47},
 {slug:'network',label:'Network & rail district · 通信街',wide:'city-network.webp',portrait:'city-network-mobile.webp',x:50,mx:43},
 {slug:'market',label:'Neighborhood market · 商店街',wide:'cel-district.webp',portrait:'cel-district-mobile.webp',x:52,mx:50},
 {slug:'career',label:'Career studio street · 学びの街',wide:'city-career.webp',portrait:'city-career-mobile.webp',x:50,mx:46},
 {slug:'financial',label:'Telecommunications & research district · 研究街',wide:'city-financial.webp',portrait:'city-financial-mobile.webp',x:50,mx:57},
 {slug:'property',label:'Residential neighborhood · 住宅街',wide:'city-property.webp',portrait:'city-property-mobile.webp',x:50,mx:45},
 {slug:'electronics',label:'Electronics district · 電気街',wide:'city-electronics.webp',portrait:'city-electronics-mobile.webp',x:50,mx:56},
 {slug:'river',label:'Riverside · 川辺',wide:'walk-river.webp',portrait:'walk-river-mobile.webp',x:35,mx:44}
];
const loadedWalkArt=new Map(), artRequests=new Map();
let walkLayers=[];
function loadWalkArt(i){
 const place=walkPlaces[i];if(!place)return;
 const path=walkViewportW<=800?place.portrait:place.wide;
 const layer=walkLayers[i];if(!layer)return;
 if(loadedWalkArt.get(i)===path||artRequests.get(i)===path)return;
 artRequests.set(i,path);
 const img=new Image();img.decoding='async';img.src=path;
 const ready=()=>{if(artRequests.get(i)!==path)return;layer.style.backgroundImage='url("'+path+'")';loadedWalkArt.set(i,path);artRequests.delete(i);if(walkActive)requestWalkFrame()};
 const fallback=()=>{if(artRequests.get(i)!==path)return;artRequests.delete(i);if(path!==place.wide){const fallbackImage=new Image();fallbackImage.src=place.wide;fallbackImage.onload=()=>{layer.style.backgroundImage='url("'+place.wide+'")';loadedWalkArt.set(i,path);if(walkActive)requestWalkFrame()}}};
 if(img.complete&&img.naturalWidth)ready();else {img.onload=ready;img.onerror=fallback}
}
function warmWalkArt(pos){
 const lo=walkClamp(Math.floor(pos),0,8);
 // Decode current and next two scenes before they come into view. Previous is retained for reverse scrolling.
 for(const i of [lo,lo+1,lo+2,lo-1])if(i>=0&&i<walkPlaces.length)loadWalkArt(i);
}
function cancelWalkFrame(){if(walkRaf)cancelAnimationFrame(walkRaf);walkRaf=0;lastWalkTick=0}
function sizeWalk(){
 const sc=$('#walk-scroller');if(!sc||sc.hidden)return;
 const nextWidth=sc.clientWidth,nextHeight=sc.clientHeight;
 if(!nextWidth||!nextHeight)return;
 const old=walkUnit,prev=walkActive?sc.scrollTop/old:walkPx/old;
 walkViewportW=nextWidth;walkViewportH=nextHeight;
 walkUnit=Math.max(470,Math.min(800,Math.round(walkViewportH*.88)));
 $('#walk-track').style.setProperty('--walk-distance',(walkUnit*(walkStops.length-1))+'px');
 const snap=$('#walk-snaps');snap.replaceChildren();
 walkStops.forEach((_,i)=>{const el=document.createElement('div');el.className='walk-snap';el.style.top=(i*walkUnit)+'px';snap.append(el)});
 sc.scrollTop=walkClamp(prev,0,8)*walkUnit;walkPx=sc.scrollTop;visualWalkPx=walkPx;
 warmWalkArt(walkPx/walkUnit);paintWalk(true);
}
function requestWalkFrame(){
 if(walkRaf||!walkActive||$('#walk-scroller').hidden)return;
 walkRaf=requestAnimationFrame(walkTick);
}
function walkTick(now){
 walkRaf=0;const sc=$('#walk-scroller');if(!walkActive||sc.hidden){lastWalkTick=0;return}
 // Smooth only presentation. Native touch, trackpad, mouse wheel, and keyboard scroll remain in control.
 const dt=lastWalkTick?Math.min(50,now-lastWalkTick):16.7;lastWalkTick=now;
 walkPx=sc.scrollTop;const diff=walkPx-visualWalkPx;
 const before=visualWalkPx;
 if(reduce||Math.abs(diff)<.28)visualWalkPx=walkPx;
 else visualWalkPx+=diff*(1-Math.exp(-dt/76));
 const travelled=visualWalkPx-before;
 // Spatial gait keeps the same eight-frame cel sprite, with a cap preventing skipped poses on fast mouse wheels.
 if(!reduce&&Math.abs(travelled)>.08)walkGait+=Math.min(dt/96,Math.abs(travelled)/24);
 const idle=(now-lastScrollInput>160&&Math.abs(walkPx-visualWalkPx)<=1.0);
 paintWalk(false,dt,idle);
 if(Math.abs(walkPx-visualWalkPx)>.28||!idle||blendSettling)requestWalkFrame();
 else {visualWalkPx=walkPx;lastWalkTick=0;paintWalk(true,dt,true)}
}
function paintWalk(immediate=false,dt=16.7,idle=true){
 const sc=$('#walk-scroller');if(!sc||sc.hidden)return;
 const pos=walkClamp(visualWalkPx/walkUnit,0,8);walkP=pos;
 const a=Math.floor(pos),b=Math.min(8,a+1),frac=pos-a;
 // While moving, the plates dissolve; when the user pauses between chapters, finish the dissolve into the visible chapter without moving the real scroll position.
 const blendTarget=(reduce||idle)?(frac>=.5?1:0):walkSmooth((frac-.08)/.84);
 if(immediate||reduce||blendPair!==a){visualBlend=blendTarget;blendPair=a}else visualBlend+=(blendTarget-visualBlend)*(1-Math.exp(-dt/95));
 if(Math.abs(visualBlend-blendTarget)<.004)visualBlend=blendTarget;
 blendSettling=Math.abs(visualBlend-blendTarget)>.004;
 const blend=visualBlend;
 const idx=walkClamp(Math.round(pos),0,8),st=walkStops[idx];
 const stage=$('#walk-stage'),isMobile=walkViewportW<=800;
 const progress=pos/8;
 warmWalkArt(pos);
 // Only the outgoing and incoming plates are rendered. If an asset is still decoding, hold the previous plate, never black.
 let low=loadedWalkArt.has(a)?a:(Number(stage.dataset.visiblePlate)||0);
 if(!walkLayers[low])low=0;
 let high=loadedWalkArt.has(b)?b:low;
 const incoming=high!==low?blend:0;
 const streetX=walkLerp(isMobile?walkPlaces[a].mx:walkPlaces[a].x,isMobile?walkPlaces[b].mx:walkPlaces[b].x,blend);
 const x=streetX+Math.sin(pos*Math.PI*.58)*.75;
 // Continuous camera drift and perspective with no per-stop reset. Tiny motion avoids exaggerating perspective.
 // Each shot actually advances through its own perspective before it cuts.
 const cameraPhase=walkSmooth(frac),pan=Math.sin(pos*.9)*(isMobile?.85:1.5);
 const walking=!idle&&!reduce;
 const breath=walking?Math.sin(walkGait*Math.PI/4)*.10:0;
 const cameraTransform=(scale,shift)=>reduce?'none':'translate3d('+pan.toFixed(2)+'%, '+(shift+breath).toFixed(2)+'%,0) scale('+scale.toFixed(3)+')';
 const outTransform=cameraTransform(1.045+.15*cameraPhase,-1.8*cameraPhase);
 const inTransform=cameraTransform(1.015+.03*cameraPhase,0);
 const pair=low+':'+high;
 if(pair!==lastCameraPair){lastCameraPair=pair;walkLayers.forEach((layer,i)=>{layer.style.visibility=(i===low||i===high)?'visible':'hidden';layer.style.zIndex=i===high?'-5':'-6';layer.style.opacity=i===low?'1':'0';layer.style.willChange=(i===low||i===high)?'transform,opacity':'auto'})}
 walkLayers[low].style.transform=outTransform;walkLayers[low].style.opacity='1';
 if(high!==low){walkLayers[high].style.transform=inTransform;walkLayers[high].style.opacity=incoming.toFixed(3)}
 stage.dataset.visiblePlate=String(incoming>.55?high:low);
 stage.style.setProperty('--intro-shade',(1-walkSmooth(pos/.85)).toFixed(3));
 // Keep constant size and foot position; only the existing sprite frame changes as you scroll.
 const figure=$('#walk-figure');
 const frame=reduce?0:Math.floor(walkGait)%8;
 if(frame!==lastFrame){lastFrame=frame;figure.style.setProperty('--walker-frame',(frame/7*100).toFixed(3)+'%');figure.dataset.frame=String(frame)}
 const gait=walking?Math.sin(walkGait*Math.PI/4)*.32:0;
 figure.style.setProperty('--walker-x',(x+gait).toFixed(2)+'%');
 // Feet sit on the road: a gentle longitudinal step and synchronized shadow,
 // not a large sideways slide or a sprite changing size between districts.
 const depth=reduce?0:Math.sin(frac*Math.PI)*3.4;
 figure.style.setProperty('--walker-y',((isMobile?80.8:82.8)-depth).toFixed(2)+'%');
 const height=walkClamp(walkViewportH*(isMobile?.17:.195),isMobile?91:115,isMobile?143:178)*(1-depth*.012);
 figure.style.setProperty('--gait-bob',(walking?-Math.abs(Math.sin(walkGait*Math.PI/4))*1.4:0).toFixed(2)+'px');
 figure.style.setProperty('--walker-h',Math.round(height)+'px');
 $('#walk-progress-fill').style.width=(pos/8*100).toFixed(2)+'%';
 $('#walk-progress').setAttribute('aria-valuenow',pos.toFixed(2));
 if(idx!==walkIdx){
  walkIdx=idx;sc.dataset.stop=String(idx);stage.dataset.stop=String(idx);stage.dataset.place=walkPlaces[idx].slug;
  $('#walk-count').textContent=idx===0?'Start of walk':'Stop '+idx+' of 8';
  $('#walk-instruction').textContent=idx===8?'End of the walk':'Scroll or swipe up to explore';
  $('#walk-prev').hidden=idx===0;$('#walk-next').innerHTML=idx===8?'Restart walk <span aria-hidden="true">↺</span>':'Continue <span aria-hidden="true">↓</span>';
  $('#walk-location').textContent=walkPlaces[idx].label;
  $('#walk-intro').hidden=idx!==0;
  const card=$('#walk-discovery');card.hidden=idx===0;$('#walk-preview').open=false;
  if(idx>0){
   card.dataset.side=st.side;card.dataset.key=st.key;
   $('#destination-mark').textContent=({restaurant:'FLOOR PLAN / 配置',server:'NOC / 障害調査',grocer:'STOCK / 在庫',career:'STUDIO / 面接',analytics:'RESEARCH / 予測',property:'DATA / 不動産',skills:'WORKSPACE / 技術',about:'RIVERSIDE / 経歴'})[st.key]||'';
   $('#walk-kind').textContent=st.kicker;$('#walk-title').textContent=st.title;$('#walk-summary').textContent=st.summary;$('#walk-proof').textContent=st.proof;
   const tags=$('#walk-stack');tags.replaceChildren();st.tags.forEach(t=>{const chip=document.createElement('span');chip.textContent=t;tags.append(chip)});
   $('#walk-visit').textContent=st.action;$('#walk-visit').dataset.open=st.key;
   card.classList.remove('arrived');requestAnimationFrame(()=>card.classList.add('arrived'));
  }
 }
 const dist=Math.abs(pos-idx);
 $('#walk-discovery').style.setProperty('--card-alpha',reduce?'1':String(Math.max(.91,1-dist*.14)));
 $('#walk-discovery').style.setProperty('--card-rise',reduce?'0px':(dist*5).toFixed(1)+'px');
}

let tourOn=false,tourTimer=0,moveRaf=0,moveSerial=0,guideTarget=null;
function cancelMove(){moveSerial++;if(moveRaf)cancelAnimationFrame(moveRaf);moveRaf=0;guideTarget=null}
function stopTour(cancel=true){
 tourOn=false;clearTimeout(tourTimer);tourTimer=0;
 if(cancel)cancelMove();
 const button=$('#walk-tour');if(button){button.textContent='▶ Tour';button.setAttribute('aria-pressed','false')}const auto=$('#walk-auto-start');if(auto){auto.textContent='▶ Guided tour';auto.setAttribute('aria-pressed','false')}
}
function scrollWalkTo(i,animate=true,done=null){
 const sc=$('#walk-scroller');cancelMove();i=walkClamp(i,0,8);
 const start=sc.scrollTop,target=i*walkUnit;
 if(reduce||!animate||Math.abs(target-start)<1){sc.scrollTop=target;if(done)done();return}
 const serial=moveSerial,started=performance.now(),duration=tourOn?2800:1250;guideTarget=i;
 function move(now){
  if(serial!==moveSerial||sc.hidden)return;
  const t=walkClamp((now-started)/duration,0,1);
  // Smooth accelerate/decelerate, no browser snap or second scroll animation.
  sc.scrollTop=walkLerp(start,target,walkSmooth(t));
  if(t<1)moveRaf=requestAnimationFrame(move);
  else{moveRaf=0;guideTarget=null;if(done)done()}
 }
 moveRaf=requestAnimationFrame(move);
}
function tourNext(){
 if(!tourOn||$('#walk-scroller').hidden||document.hidden){stopTour();return}
 const next=Math.min(8,Math.max(1,Math.round($('#walk-scroller').scrollTop/walkUnit)+1));
 scrollWalkTo(next,true,()=>{if(!tourOn)return;if(next===8){stopTour(false);return}tourTimer=setTimeout(tourNext,3800)})
}
function startTour(){
 if(tourOn){stopTour();return}
 if(reduce){scrollWalkTo(walkIdx===8?0:walkIdx+1,false);return}
 $('#walk-preview').open=false;cancelMove();tourOn=true;$('#walk-tour').textContent='Ⅱ Pause';$('#walk-tour').setAttribute('aria-pressed','true');$('#walk-auto-start').textContent='Ⅱ Pause tour';$('#walk-auto-start').setAttribute('aria-pressed','true');
 if(walkIdx===8){scrollWalkTo(0,false);tourTimer=setTimeout(tourNext,300);return}
 tourNext()
}

function showWalk(target=null){
 const sc=$('#walk-scroller');let wasHidden=sc.hidden;sc.hidden=false;sc.inert=false;world.hidden=true;walkActive=false;cancelWalkFrame();
 if(target!==null)walkPx=target*walkUnit;
 if(wasHidden){sizeWalk();sc.scrollTop=walkClamp(walkPx,0,walkUnit*8)}
 visualWalkPx=sc.scrollTop;walkPx=sc.scrollTop;walkActive=true;walkIdx=-1;lastFrame=-1;lastCameraPair='';blendPair=-1;lastScrollInput=0;warmWalkArt(walkPx/walkUnit);paintWalk(true);if(document.documentElement.hasAttribute('data-walk-keyboard'))sc.focus({preventScroll:true});
}
function hideWalk(){
 stopTour();const sc=$('#walk-scroller');if(!sc.hidden)walkPx=sc.scrollTop;
 sc.hidden=true;sc.inert=false;world.hidden=false;walkActive=false;cancelWalkFrame();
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
 const sc=$('#walk-scroller');const stage=$('#walk-stage');walkLayers=Array.from(stage.querySelectorAll('.walk-layer'));
 stage.addEventListener('scroll',()=>{if(stage.scrollTop||stage.scrollLeft){stage.scrollTop=0;stage.scrollLeft=0}},{passive:true});
 $('#walk-ticks')?.remove();for(let i=1;i<8;i++){let t=document.createElement('i');t.style.left=(i/8*100)+'%';$('.walk-ticks').append(t)}
 sc.addEventListener('scroll',()=>{walkPx=sc.scrollTop;lastScrollInput=performance.now();requestWalkFrame()},{passive:true});
 // Browser-toolbar changes may resize the scrollport without a window resize event.
 let resizeRaf=0;
 const onResize=()=>{
  if(sc.hidden||resizeRaf)return;
  resizeRaf=requestAnimationFrame(()=>{
   resizeRaf=0;
   if(!sc.hidden&&(sc.clientWidth!==walkViewportW||sc.clientHeight!==walkViewportH)){
    const target=guideTarget;cancelMove();cancelWalkFrame();sizeWalk();if(target!==null&&tourOn){scrollWalkTo(target,true,()=>{if(tourOn&&target<8)tourTimer=setTimeout(tourNext,3800);else stopTour(false)})}
   }
  });
 };
 if('ResizeObserver' in window)new ResizeObserver(onResize).observe(sc);
 addEventListener('resize',onResize,{passive:true});
 window.visualViewport?.addEventListener('resize',onResize,{passive:true});
 addEventListener('pageshow',onResize,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTour();else onResize()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Tab'||['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)){
   document.documentElement.setAttribute('data-walk-keyboard','');
   if(!sc.hidden&&!sc.inert&&document.activeElement===document.body&&e.key!=='Tab')sc.focus({preventScroll:true});
  }
 });
 document.addEventListener('pointerdown',()=>document.documentElement.removeAttribute('data-walk-keyboard'),{passive:true});
 $('#walk-begin').addEventListener('click',()=>{stopTour();scrollWalkTo(1)});
 $('#walk-next').addEventListener('click',()=>{stopTour();scrollWalkTo(walkIdx===8?0:walkIdx+1,walkIdx!==8)});
 $('#walk-prev').addEventListener('click',()=>{stopTour();scrollWalkTo(walkIdx-1)});
 $('#walk-auto-start').addEventListener('click',startTour);$('#walk-tour').addEventListener('click',startTour);
 $('#walk-preview').addEventListener('toggle',()=>{if($('#walk-preview').open)stopTour()});
 sc.addEventListener('wheel',()=>{if(tourOn||moveRaf)stopTour()},{passive:true});
 sc.addEventListener('touchmove',()=>{if(tourOn||moveRaf)stopTour()},{passive:true});
 sc.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape'].includes(e.key)&&(tourOn||moveRaf))stopTour()});
 // No wheel/touch interception; native momentum continues, with proximity snapping only.
 showWalk(0);warmWalkArt(0);
}

function routeFromHash(){let alias=decodeURIComponent(location.hash.slice(1)).toLowerCase(),isDetail=alias.endsWith('-details'),k=routes[isDetail?alias.slice(0,-8):alias]||'street';if(isDetail&&films.includes(k)){openCase(k,true);return}if(k==='profile'){profile(false);return}$('#profile').hidden=true;clearTravel();stop();if(k==='street'){street(false);return}if(k==='district'||k==='research'){goWalkStop(k==='district'?3:5,k,false);return}rememberWalkStop(k);hideViews();scene=k;world.classList.remove('travelling','go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');swap(k);$('#journey').hidden=true;$('#'+k).hidden=false;$('#back').hidden=false;$('#back').textContent=backLabel(k);showSceneDock(k,false);if(films.includes(k)){render(0);begin(D)}if(alias==='learning')setTimeout(()=>$('#learning-focus').scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'}),100)}
initWalk();addEventListener('popstate',routeFromHash);if(location.hash)routeFromHash();
