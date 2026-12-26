
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));const world=$('#world'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;const mobile=matchMedia('(max-width: 800px) and (orientation: portrait)').matches;const images={street:mobile?'cel-street-mobile.webp':'cel-street.webp',entrance:'cel-entrance.webp','entrance-server':'cel-entrance-server.webp','entrance-grocer':'cel-entrance-grocer.webp','entrance-career':'cel-entrance-career.webp',restaurant:'modern-restaurant-v16.webp',server:'modern-server-v16.webp',about:'cel-riverside.webp',district:mobile?'cel-district-mobile.webp':'cel-district.webp',grocer:'modern-grocer-v16.webp',career:'modern-career-v16.webp',research:mobile?'research-city-mobile.webp':'research-city.webp',analytics:'modern-analytics-v16.webp',property:'modern-property-v16.webp',skills:'skills-lab.webp',library:'study-library.webp'};if(mobile)document.querySelector('#bg1').style.backgroundImage="url('cel-street-mobile.webp')";const warmImages=new Set();function warmImage(key){const path=images[key];if(!path||warmImages.has(path))return;warmImages.add(path);const img=new Image();img.decoding='async';img.src=path}
function warmProject(key){warmImage(key)}
let scene='street',prevScene='street',cap=0,front=1,step=0,playing=false,timer=0,tick=0,started=0,left=4200,travelTimers=[],token=0,pausedForProfile=false;const D=4200;const films=['restaurant','server','grocer','career'];const hashes={street:'home',restaurant:'shiftflow',server:'infrawatch',about:'about',district:'district',grocer:'haule',career:'interview',profile:'projects',research:'research',analytics:'telecom-forecasting',property:'tokyo-property',skills:'skills',library:'education'};const routes={home:'street',shiftflow:'restaurant',infrawatch:'server',haule:'grocer',interview:'career',about:'about',story:'about',learning:'skills',skills:'skills',research:'research','telecom-forecasting':'analytics','tokyo-property':'property',education:'library',contact:'profile',projects:'profile',district:'district',restaurant:'restaurant',server:'server',grocer:'grocer',career:'career'};function hashFor(k){let h=hashes[k]||'home';if(location.hash!=='#'+h)history.pushState({scene:k},'',location.pathname+location.search+'#'+h)};
function swap(key){let a=$('#bg'+front),b=$('#bg'+(3-front));b.style.backgroundImage="url('"+images[key]+"')";b.style.zIndex='-3';a.style.zIndex='-4';b.classList.add('on');a.classList.remove('on');front=3-front;world.dataset.scene=key}
function stop(){clearTimeout(timer);clearInterval(tick);timer=tick=0;playing=false}
function clearTravel(){travelTimers.forEach(clearTimeout);travelTimers=[];token++}
let caseMode=null,casePaused=false;function hideViews(){hideSceneDock();hideWalk();caseMode=null;casePaused=false;$('#case-detail').hidden=true;['restaurant','server','about','grocer','career','district','research','analytics','property','skills','library'].forEach(k=>$('#'+k).hidden=true);$('#intro').hidden=true;$('#paths').hidden=true}
function street(doHash=true){if(doHash)hashFor('street');clearTravel();stop();hideViews();$('#profile').hidden=true;$('#journey').hidden=true;world.classList.remove('travelling','go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');scene='street';swap('street');$('#intro').hidden=true;$('#paths').hidden=true;$('#back').hidden=true;$('#back').textContent='Back to walk';showWalk()}
function travel(k,doHash=true,peek=true){warmProject(k);if(k==='street'){street(doHash);return}if(k==='district'||k==='research'){goWalkStop(k==='district'?3:5,k,doHash);return}rememberWalkStop(k);if(!images[k]||k.startsWith('entrance'))return;if(doHash)hashFor(k);clearTravel();stop();const id=token;$('#profile').hidden=true;hideViews();$('#back').hidden=false;$('#journey-title').textContent=({restaurant:'ShiftFlow · Operations',server:'InfraWatch · Infrastructure',about:'Education and experience',district:'University team projects',grocer:'Haul-E · Inventory',career:'Interview Universe · Career studio',research:'Research district',analytics:'Telecommunications research lab',property:'Property analytics studio',skills:'Technical workspace',library:'University library'})[k];$('#journey').hidden=false;world.classList.remove('go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');world.classList.add('travelling','go-'+k);
function arrive(){if(id!==token)return;world.classList.remove('travelling','go-'+k);scene=k;swap(k);$('#back').textContent=backLabel(k);travelTimers.push(setTimeout(()=>{if(id!==token)return;$('#journey').hidden=true;$('#'+k).hidden=false;if(films.includes(k)){render(0)}showSceneDock(k,false);if(false)$('#scene-dock-toggle').focus({preventScroll:true});else $('#'+k+' h1')?.focus({preventScroll:true})},reduce?5:45))}
if(reduce){arrive();return}const projectRoom=['restaurant','server','grocer','career','analytics','property'].includes(k);if(projectRoom){travelTimers.push(setTimeout(arrive,peek?330:80))}else travelTimers.push(setTimeout(arrive,580))}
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
function backLabel(k){return savedRegion==='directory'?'Back to projects':savedRegion==='welcome'?'Back to portfolio':'Back to walk'}
function navigateBack(){if(caseMode){closeCase();return}const region=savedRegion;street(false);hashFor(region==='directory'?'profile':'street')}
function openCase(k,route=false){if(!films.includes(k))return;if(route){rememberWalkStop(k);clearTravel();stop();hideViews();$('#profile').hidden=true;scene=k;swap(k);$('#'+k).hidden=false;$('#back').hidden=false;$('#back').textContent=backLabel(k);$('#journey').hidden=true;render(0)}casePaused=playing;if(playing)pause();caseMode=k;showSceneDock(k,false);$('#'+k).hidden=true;$('#case-detail').hidden=false;$('#case-detail').querySelectorAll('[data-case-content]').forEach(a=>a.hidden=a.dataset.caseContent!==k);$('#case-detail .case-sheet').scrollTop=0;$('#case-detail [data-case-close]').focus({preventScroll:true});if(location.hash!=='#'+hashes[k]+'-details')history.pushState({scene:k,detail:true},'',location.pathname+location.search+'#'+hashes[k]+'-details')}
function closeCase(doHash=true){if(!caseMode)return;$('#case-detail').hidden=true;$('#'+scene).hidden=false;caseMode=null;showSceneDock(scene,false);if(doHash)hashFor(scene);if(casePaused&&films.includes(scene))begin(left||D);casePaused=false;$('#'+scene+' [data-case]')?.focus({preventScroll:true})}
function profile(doHash=true){stopTour();clearTravel();stop();hideViews();$('#profile').hidden=true;$('#journey').hidden=true;scene='street';$('#back').hidden=true;showWalk();if(doHash)hashFor('profile');exitJourney('directory')}
function closeProfile(doHash=true){if(doHash)hashFor('street');scrollPageTo(walkOffset())}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.incident!==undefined&&scene==='server'){incidentIndex=Number(b.dataset.incident);stop();render(0);begin(D);return}if(b.dataset.case){openCase(b.dataset.case);return}if(b.dataset.caseRoute){openCase(b.dataset.caseRoute,true);return}if(b.hasAttribute('data-case-close')){closeCase();return}if(b.hasAttribute('data-index')){profile();return}if(b.dataset.open){if($('#profile').hidden===false)$('#profile').hidden=true;pausedForProfile=false;travel(b.dataset.open,true,!b.closest('.hero-quick,#profile,#directory,#welcome,#walk-discovery')&&b.id!=='skills-nav')}if(b.id==='back'){navigateBack();return}if(b.id==='express')profile();if(b.id==='profile-close')closeProfile();if(b.hasAttribute('data-step')&&films.includes(scene)){stop();render(Number(b.dataset.step));if(step===2)progress(1)}if(b.hasAttribute('data-play')&&films.includes(scene)){if(playing)pause();else if(step===2){stop();render(0);begin(D)}else begin(left||D)}if(b.hasAttribute('data-replay')&&films.includes(scene)){stop();render(0);begin(D)}if(b.hasAttribute('data-skip')&&films.includes(scene)){stop();render(2);progress(1)}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#profile').hidden)closeProfile();else if(caseMode)closeCase();else if(scene!=='street'||!$('#journey').hidden)navigateBack()}});



let sceneDockPaused=false;
const sceneNames={restaurant:'ShiftFlow',server:'InfraWatch',grocer:'Haul-E',career:'Interview Universe',analytics:'Multivariate Time-Series Forecasting',property:'Tokyo Residential Property Price Modeling',skills:'Technical skills',about:'Education and experience',library:'Academic work'};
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
 {key:null,title:'An evening in Tokyo',area:'Operations & infrastructure'},
 {key:'restaurant',kicker:'01 · Operations engineering',title:'ShiftFlow',summary:'During peak shifts, I saw that headcount alone does not guarantee coverage. ShiftFlow explores how station demand, availability, qualifications and breaks can be translated into a constraint-based allocation process. The optimizer prioritizes coverage, identifies shortages and gives a manager a proposal to review.',tags:['Python','SciPy / HiGHS','JavaScript','HTTP / JSON'],proof:'Personal portfolio prototype inspired by crew coordination. The documented Python and browser implementations were checked with 39 Python tests and 72 scenario comparisons. All scenarios use fictional data, not employer records.'},
 {key:'server',kicker:'02 · Infrastructure reliability',title:'InfraWatch',summary:'A successful TCP connection does not prove an application is healthy. InfraWatch uses synthetic requests, TCP/HTTP probes, correlated logs and SQLite writes to distinguish three controlled local faults: a stopped service, a locked database and a delayed dependency. Each failure is followed by a measured recovery check.',tags:['Python','HTTP / TCP','SQLite','Docker Compose','CI'],proof:'Personal learning lab with two local services, correlated request IDs and independently verified database persistence. The public demo replays measured records; the Python workbench runs real local processes.'},
 {key:'grocer',kicker:'03 · Collaborative application',title:'Haul-E',summary:'A university team investigated how a kitchen inventory and meal-planning system could use AI suggestions without changing records blindly. I contributed reference sources, refined prompts and helped improve repeated meal suggestions. We also tested a workflow in which the user confirms an inventory update before deterministic validation.',tags:['React','TypeScript','Express','Gemini API','RAG'],proof:'Documented grocery purchase: onion inventory moved from 360 g to 860 g when a 500 g addition was confirmed. 44 automated repository tests; team prototype, not proven real-world adoption.'},
 {key:'career',kicker:'04 · Collaborative application',title:'Interview Universe',summary:'Job applicants need to connect genuine experiences to the position they are targeting. Our five-stage Streamlit workflow guides them through résumé input, role analysis, CV tailoring, interview practice and evaluation. I was responsible for Stage 3, where relevant experience is matched to job requirements and wording is improved without inventing credentials.',tags:['Python','Streamlit','pypdf','python-docx','Structured JSON'],proof:'My responsibility was Stage 3 CV tailoring. The five-stage application was developed by the university team; the public demonstration uses fictional inputs and fixed feedback, not a live hiring prediction.'},
 {key:'analytics',kicker:'05 · Financial time-series modeling',title:'Multivariate Time-Series Forecasting',summary:'I selected two telecommunications stocks and built the Orange analytical workflow as part of the team. We compared univariate ARIMA (1,2,1) with multivariate VAR (1), using January 2024–April 2026 price history and 5-, 10- and 15-day horizons. I helped interpret results using MAE and RMSE.',tags:['Orange','ARIMA','VAR','MAE / RMSE'],proof:'The original evaluation figures need reconciliation with printed forecasts, so I do not claim model superiority. This project demonstrates comparative modeling, workflow construction and the importance of checking numerical evidence.'},
 {key:'property',kicker:'06 · Regression and predictive modeling',title:'Tokyo Residential Property Price Modeling',summary:'Our joint research used 100,132 completed MLIT residential transactions in Tokyo’s 23 wards. We compared a constant median benchmark, linear regression, decision tree and random forest using five predictors: floor area, age, station walking time, type and ward. I presented modeling and evaluation.',tags:['Python','scikit-learn','Regression','Random forest','Cross-validation'],proof:'80,105 training and 20,027 held-out test records. Random forest achieved reported test MAE ¥14.125M versus ¥31.272M for the median benchmark (54.8% lower MAE), R² .749. Historical held-out analysis, not future forecasting or commercial appraisal.'},
 {key:'skills',kicker:'07 · Technical direction',title:'Skills and experience',summary:'I connect practical operations with programming, networking and reproducible development. My project and academic foundations include Python, R, JavaScript, data preparation, HTTP/TCP, SQLite, Git and automated tests. I am strengthening Linux, cloud fundamentals, scripting, endpoint management and secure service operations.',tags:['Python','R','JavaScript','Networking','Git / Docker','Cloud fundamentals'],proof:'Project technologies and academic foundations are distinguished from ongoing development priorities. Open my skills profile for specific methods, tools and evidence.'},
 {key:'roots',route:'about',kicker:'08 · Riverside / Chapter 1',title:'From Bangladesh to Tokyo',summary:'I grew up in Bangladesh, where football became one of my favourite things to do. Playing with friends, and continuing to play in Japan, has been an easy way to meet people, stay active and feel at home. A full tuition scholarship made studying in Japan possible, and coming here opened a new chapter in my life.',tags:['Bangladesh','Football','Full tuition scholarship'],proof:'I still play football with friends in Japan. The move to Tokyo was an important personal change, and the experiences since have shaped how I approach teamwork and responsibility.'},
 {key:'university',route:'about',kicker:'09 · Riverside / Chapter 2',title:'Learning in Tokyo',summary:'I entered Tokyo International University in September 2023 and expect to graduate in August 2027. Digital Business & Innovation gives me both a business perspective and technical foundations. I enjoy understanding how software, networks and operational processes fit together, and I have participated in international festival activities and language exchange.',tags:['Tokyo International University','Digital Business & Innovation','Networking','Cybersecurity'],proof:'Learning alongside people from different cultures has made me more comfortable adapting, asking questions and finding shared understanding.'},
 {key:'leadership',route:'about',kicker:'10 · Riverside / Chapter 3',title:'Earning responsibility at work',summary:'I began at McDonald’s Roppongi Hills in October 2023. Within ten months, I became a Crew Trainer and have trained and supported approximately 30–40 crew members in English and Japanese. On busy shifts, I coordinate station placement, communicate shortages and balance service with production. Training people from different backgrounds is practical multilingual experience, and the foundation for my interest in operational technology.',tags:['Crew Trainer','30–40 crew supported','Peak-shift coordination','English / Japanese training'],proof:'I train and support crew members in both Japanese and English, and adapt explanations to people with different language backgrounds.'},
 {key:'future',route:'about',kicker:'11 · Riverside / Chapter 4',title:'Where I want to go',summary:'I want to work on systems that make real operations more dependable. Bengali is my native language; I speak fluent English, use practical Japanese for crew training and workplace communication, and speak conversational Hindi. I enjoy football, Japanese karaoke and planning trips. My longer-term goal is to become someone others can rely on, support my family and contribute to the communities I belong to.',tags:['Bengali','English','Japanese','Hindi','Systems & automation'],proof:'The project directory and my full profile continue below. You can read everything without completing the walk.'}
];
const LAST_STOP=walkStops.length-1;let journeyEnabled=false;

let walkPx=0,walkUnit=480,walkIdx=-1,walkRaf=0,walkReady=false,walkActive=false,walkP=0;
let visualWalkPx=0,lastWalkTick=0,walkGait=0,walkViewportW=0,walkViewportH=0,lastCameraPair='',lastFrame=-1;
let lastScrollInput=0,visualBlend=0,blendPair=-1,blendSettling=false;
const walkClamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const walkLerp=(a,b,t)=>a+(b-a)*t;
const walkSmooth=t=>{t=walkClamp(t,0,1);return t*t*(3-2*t)};
// The street art is independent of project interiors. Each destination has its own physical setting.
const walkPlaces=[
 {slug:'arrival',label:'Tokyo · Evening arrival',wide:'walk-street.webp',portrait:'walk-street-mobile.webp',x:50,mx:50},
 {slug:'dining',label:'Restaurant street · 飲食街',wide:'city-dining.webp',portrait:'city-dining-mobile.webp',x:50,mx:47},
 {slug:'network',label:'Mobile and network district · 通信街',wide:'city-network.webp',portrait:'city-network-mobile.webp',x:50,mx:43},
 {slug:'market',label:'Neighborhood supermarket · 買い物',wide:'cel-district.webp',portrait:'cel-district-mobile.webp',x:52,mx:50},
 {slug:'career',label:'Coffee shop · 学びの街',wide:'city-career.webp',portrait:'city-career-mobile.webp',x:50,mx:46},
 {slug:'financial',label:'Financial district · 証券街',wide:'city-financial.webp',portrait:'city-financial-mobile.webp',x:50,mx:57},
 {slug:'property',label:'Residential neighborhood · 住宅街',wide:'city-property.webp',portrait:'city-property-mobile.webp',x:50,mx:45},
 {slug:'electronics',label:'Computer shop · 電気街',wide:'city-electronics.webp',portrait:'city-electronics-mobile.webp',x:50,mx:56},
 {slug:'river',label:'Riverside entrance · 川辺'},
 {slug:'river-bridge',label:'Along the bridge · 橋'},
 {slug:'river-park',label:'Riverside park · 公園'},
 {slug:'river-end',label:'Night river · 川辺の夜'}
];
// Panoramic streets are laid end-to-end, with one fixed horizontal ground line.
const panorama=$('.street-strip');
let walkLayers=[],streetWidth=0,segmentWidth=0,previousPos=0,lastDirection=1;
const projectWhy={
 restaurant:'My focus: translate a real operational problem into constraints and a transparent decision process.',
 server:'My focus: trace a symptom through dependencies with observable evidence, not a guessed cause.',
 grocer:'My role: refine reference sources and prompts; improve repeated meal suggestions; test validated updates.',
 career:'My role: Stage 3 CV tailoring, connecting real candidate evidence to requirements.',
 analytics:'My role: select the paired series, build the Orange workflow and understand horizon-specific evaluation.',
 property:'My role: joint research and presentation of modeling and evaluation. Team result, not a solo model.',
 skills:'Professional direction: enterprise infrastructure, workplace systems and practical automation.',
 roots:'Playing football has helped me meet people and stay connected in both countries.',
 university:'The connection between business processes and technical systems is what I find most interesting.',
 leadership:'A good shift depends on communicating clearly and noticing when someone else needs help.',
 future:'I hope to grow through real challenges and be someone colleagues can rely on.'
};
const proofFlows={
 restaurant:['Crew + constraints','Optimize','Station plan'],
 server:['Probe: 503','Trace: DB lock','Verified 200'],
 grocer:['360 g stock','Confirm +500 g','860 g validated'],
 career:['CV + role','Tailor & practice','Review feedback'],
 analytics:['ARIMA','VAR','5 / 10 / 15-day forecasts'],
 property:['100,132 records','4 models','Held-out evaluation'],
 skills:['Network','Automate','Operate securely'],
 roots:['Scholarship','Move to Japan','New life'],university:['Study','Collaborate','Learn'],leadership:['Observe','Coordinate','Support'],future:['Systems','Automation','Dependability']
};
function fillProof(el,key){
 el.replaceChildren();el.dataset.proof=key;(proofFlows[key]||[]).forEach((label,i)=>{if(i){const arrow=document.createElement('i');arrow.setAttribute('aria-hidden','true');arrow.textContent='→';el.append(arrow)}const node=document.createElement('span');node.textContent=label;el.append(node)});
}
// The world moves against independent pedestrian and vehicle velocities. Every
// actor enters and exits past the viewport boundary, without fading in place.
const cast=[];
const catCoats=[{file:'cat-cycle.webp',frames:6,ratio:1.333},{file:'cat-ginger-v16.webp',frames:4,ratio:1.40},{file:'cat-black-v16.webp',frames:4,ratio:1.40},{file:'cat-calico-v16.webp',frames:4,ratio:1.40}];
const trafficOptions=[{file:'cycle-v14.webp',ratio:1,type:'bicycle',speed:.18},{file:'cycle-woman-v15.webp',ratio:1,type:'bicycle',speed:.164}];
const outfits=['commuter-a-cycle.webp','commuter-b-cycle.webp','commuter-c-cycle.webp','commuter-d-cycle.webp','commuter-e-cycle.webp'];
let cityCamera=0,lastCityCamera=0,cityRaf=0,cityLast=0,cityW=0,cityH=0,sceneW=0,sceneH=0;
// Neighborhoods have independent rhythms. Pedestrians enter/exit off screen rather than fading on the sidewalk.
const peopleRhythm=[2,4,3,5,2,3,1,4,1,2,1,0];
const catRhythm=[1,1,0,2,0,0,1,0,1,1,1,0];
let castInitialized=false,lastCrowdSpawn=-9999,walkVelocity=0,cameraLead=0,directionTravel=0,streetInView=false;
const foregroundProps=[];
function streetDensity(rhythm){const n=walkClamp(walkP,0,LAST_STOP),i=Math.floor(n),j=Math.min(LAST_STOP,i+1);return Math.round(walkLerp(rhythm[i],rhythm[j],n-i))}
function desiredPopulation(kind){const compact=cityW<650;if(kind==='person')return Math.min(compact?3:5,Math.max(0,streetDensity(peopleRhythm)-(compact?1:0)));if(kind==='cat')return Math.min(compact?1:2,streetDensity(catRhythm));return 1}
function buildForeground(){
 const host=document.createElement('div');host.id='street-foreground';host.className='street-foreground';host.setAttribute('aria-hidden','true');
 // World-space curb details, not decorations in a screen-space overlay. Their low silhouettes
 // remain below the pedestrian footline; nearer objects move slightly faster than the buildings.
 const placements=[[.32,'bollard'],[2.78,'bollard'],[3.62,'bollard'],[5.71,'bollard'],[6.44,'bollard'],[8.65,'bollard']];
 for(const [location,type] of placements){const el=document.createElement('i');el.className='street-prop '+type;host.append(el);foregroundProps.push({el,location,type})}
 $('#street-artwork').append(host)
}
function paintForeground(camera){
 const width=sceneW,parallax=1.075;
 for(const p of foregroundProps){
  const x=(p.location*segmentWidth-camera)*parallax-width*.035;
  if(x< -100||x>width+100){if(!p.el.hidden)p.el.hidden=true;continue}
  p.el.hidden=false;p.el.style.setProperty('--prop-x',x.toFixed(1)+'px')
 }
}
function avatarHeight(h){return Math.round(walkClamp(h*(walkViewportW<=850?.286:.248),Math.min(126,h*.31),228))}
function buildCity(){
 const p=$('#city-passers'),road=$('#road-traffic');
 for(let i=0;i<5;i++){const el=document.createElement('i');el.className='city-npc';p.append(el);cast.push({el,kind:'person',i,dir:i%2?1:-1,outfit:i%outfits.length,baseSpeed:[.064,.078,.055,.071,.061][i],x:0,lane:i%2,personalGap:[.22,.26,.21,.24,.28][i]});}
 for(let i=0;i<3;i++){const el=document.createElement('i');el.className='city-npc cat';p.append(el);cast.push({el,kind:'cat',i,coat:i,dir:i%2?1:-1,baseSpeed:.040+i*.008,x:0,lane:i%2});}
 const el=document.createElement('i');road.append(el);cast.push({el,kind:'vehicle',i:0,x:0,dir:1,vehicle:0,baseSpeed:.18});
 buildForeground();
}
function prepCast(w,h){
 if(!w||!h)return;
 const oldW=cityW;cityW=w;cityH=h;
 cast.forEach((a,i)=>{
  const e=a.el,small=w<=650;
  if(oldW&&a.kind==='cat')a.x=(((a.x+125)/(oldW+250))*(w+250)+(w+250))%(w+250)-125;else if(oldW)a.x=a.x/oldW*w;
  else if(a.kind==='person')a.x=(a.i===0?.23:.82)*w;
  else if(a.kind==='cat')a.x=((w+250)*(a.i/3+.15))%(w+250)-125;
  else a.x=w*.08;
  if(a.kind==='person'){
   e.style.setProperty('--npc-h',Math.round(avatarHeight(h)*(.84+(a.lane===0?.065:0)+(a.i%3)*.025))+'px');
   e.style.setProperty('--screen-y',(h*(.815-a.lane*.041))+'px');
   e.style.setProperty('--npc-image','url('+outfits[a.outfit]+')');
   e.style.setProperty('--npc-light',String(.77+(a.i%3)*.045));
   e.style.setProperty('--cadence',(1.20-(a.i%3)*.09+a.lane*.05)+'s');
   if(!castInitialized)e.hidden=a.i>=desiredPopulation('person');
  }else if(a.kind==='cat'){
   applyCatStyle(a,h);e.style.setProperty('--screen-y',(h*(.847-a.lane*.018))+'px');e.style.setProperty('--cadence',(0.95+a.i*.07)+'s');if(!castInitialized)e.hidden=a.i>=desiredPopulation('cat');
  }else{
   applyTrafficStyle(a,h);
  }
  e.style.setProperty('--direction',String(a.dir));e.style.setProperty('--screen-x',a.x.toFixed(1)+'px');
 });
 castInitialized=true;lastCityCamera=cityCamera;
}
function applyCatStyle(a,h){const c=catCoats[a.coat];a.el.className='city-npc cat'+(c.frames===4?' cat-v16':'');a.el.style.setProperty('--npc-image','url('+c.file+')');a.el.style.setProperty('--npc-ratio',String(c.ratio));a.el.style.setProperty('--npc-h',Math.round(avatarHeight(h)*(.226+a.i*.009))+'px');}
function applyTrafficStyle(a,h){
 const o=trafficOptions[a.vehicle];a.baseSpeed=o.speed;a.type=o.type;const e=a.el;
 e.className='city-vehicle bicycle cycle';
 e.style.setProperty('--vehicle-image','url('+o.file+')');e.style.setProperty('--vehicle-ratio',String(o.ratio));e.style.setProperty('--vehicle-h',Math.round(avatarHeight(h)*1.07)+'px');e.style.setProperty('--screen-y',(h*.968)+'px');
}
function rotateOutfit(actor){
 const taken=new Set(cast.filter(x=>x!==actor&&x.kind==='person'&&!x.el.hidden).map(x=>x.outfit));
 for(let k=1;k<=outfits.length;k++){const next=(actor.outfit+k)%outfits.length;if(!taken.has(next)){actor.outfit=next;break}}
 actor.el.style.setProperty('--npc-image','url('+outfits[actor.outfit]+')');
}
function cityTick(now){
 cityRaf=0;const sc=$('#walk-scroller');
 if(sc.hidden||!walkActive||document.hidden||!streetInView){cityLast=0;return}
 if(!sc.inert&&!reduce&&inWalkViewport()){
  const dt=cityLast?Math.min(40,now-cityLast)/1000:0;const dx=cityCamera-lastCityCamera;
  // Slowly introduce actors from beyond the appropriate edge. A quiet neighborhood
  // retires surplus pedestrians only when they leave the frame, preserving continuity.
  for(const kind of ['person','cat']){
   const members=cast.filter(x=>x.kind===kind),active=members.filter(x=>!x.el.hidden),target=desiredPopulation(kind);
   if(active.length<target&&now-lastCrowdSpawn>900&&Math.abs(dx)<sceneW*.08){
    const actor=members.find(x=>x.el.hidden);if(actor){
     const margin=kind==='person'?Math.max(120,avatarHeight(sceneH)*.8):90;
     const peers=active.filter(x=>x.dir===actor.dir&&x.lane===actor.lane);
     const edge=actor.dir===1?-margin:cityW+margin;
     if(!peers.some(x=>Math.abs(x.x-edge)<Math.max(100,avatarHeight(sceneH)*.95))){actor.x=edge;if(kind==='person')rotateOutfit(actor);if(kind==='cat'){const coats=new Set(active.map(x=>x.coat));for(let j=1;j<=catCoats.length;j++){const k=(actor.coat+j)%catCoats.length;if(!coats.has(k)){actor.coat=k;break}}applyCatStyle(actor,cityH)}actor.el.hidden=false;actor.el.style.setProperty('--screen-x',actor.x.toFixed(1)+'px');lastCrowdSpawn=now}
    }
   }
  }
  for(const actor of cast){if(actor.el.hidden)continue;
   const a=actor;
   // Gentle yielding keeps a natural gap between people walking in the same lane.
   const gap=Math.max(62,avatarHeight(sceneH)*.67);
   let speed=a.baseSpeed*(window.cityLifeWalkingPace?.(a,now,walkP)??1);
   if(a.kind==='person'){
    for(const other of cast){if(other===a||other.kind!=='person'||other.el.hidden||other.lane!==a.lane||other.dir!==a.dir)continue;
     const d=(other.x-a.x)*a.dir;if(d>0&&d<gap)speed=Math.min(speed,other.baseSpeed*Math.max(.36,d/gap))
    }
   }
   a.x+=a.dir*speed*cityH*dt-dx;
   const margin=a.kind==='vehicle'?Math.max(260,cityH*.44):a.kind==='person'?Math.max(125,avatarHeight(sceneH)*.8):100;
   const span=cityW+margin*2;
   let wrapped=false;
   if(a.kind==='vehicle'){
    // Fewer bicycles pass in the residential and riverside sections. Rest offscreen only.
    const quiet=walkP>7.8||Math.abs(walkP-6)<.55;
    const before=quiet?cityW*.8:cityW*.33;
    if(a.x>cityW+margin+before||a.x< -margin-before){a.vehicle=(a.vehicle+1)%trafficOptions.length;a.dir=a.vehicle===0?1:-1;a.x=a.dir===1?-margin-before:cityW+margin+before;applyTrafficStyle(a,cityH);a.el.style.setProperty('--direction',String(a.dir))}
   }else{
    if(a.x < -margin||a.x > cityW+margin){
     const active=cast.filter(x=>x.kind===a.kind&&!x.el.hidden);
     if(active.length>desiredPopulation(a.kind)){a.el.hidden=true;continue}
     while(a.x < -margin){a.x+=span;wrapped=true}
     while(a.x > span-margin){a.x-=span;wrapped=true}
    }
    if(wrapped&&a.kind==='person'){
      rotateOutfit(a);
      // If the new edge is already busy, wait beyond it rather than overlap another sprite.
      const near=cast.find(x=>x!==a&&x.kind==='person'&&!x.el.hidden&&x.lane===a.lane&&Math.abs(x.x-a.x)<gap);
      if(near)a.x=a.x<cityW/2?Math.min(a.x,near.x-gap):Math.max(a.x,near.x+gap)
    }
    if(wrapped&&a.kind==='cat'){const others=new Set(cast.filter(x=>x.kind==='cat'&&x!==a&&!x.el.hidden).map(x=>x.coat));for(let j=1;j<=catCoats.length;j++){const k=(a.coat+j)%catCoats.length;if(!others.has(k)){a.coat=k;break}}applyCatStyle(a,cityH)}
   }
   a.el.style.setProperty('--screen-x',a.x.toFixed(1)+'px');
  }
 }
 lastCityCamera=cityCamera;cityLast=now;
 if(!reduce&&streetInView)cityRaf=requestAnimationFrame(cityTick);
}
function runCity(){if(!cityRaf&&!document.hidden&&walkActive&&!reduce&&streetInView){cityLast=0;lastCityCamera=cityCamera;cityRaf=requestAnimationFrame(cityTick)}}
function pauseCity(){if(cityRaf)cancelAnimationFrame(cityRaf);cityRaf=0;cityLast=0}
function setStreetVisibility(on){
 streetInView=Boolean(on)&&!$('#walk-scroller').hidden;
 $('#walk-stage').classList.toggle('street-active',streetInView);
 if(streetInView)runCity();else pauseCity();
}
const warmedPlates=new Set();
function ensurePlate(index,priority='low'){
 const plates=$$('.street-plate'),img=plates[index];if(!img||warmedPlates.has(index))return;
 warmedPlates.add(index);
 img.loading='eager';if('fetchPriority' in img&&priority==='high')img.fetchPriority='high';
 // decode requests ensure a plate is ready while it is still adjacent; images retain
 // their original sources and CSS has an exact low-resolution fallback until decode.
 if(typeof img.decode==='function')img.decode().catch(()=>{});
}
function warmWalkArt(position=0){
 const count=$$('.street-plate').length;if(!count)return;
 const normalized=walkClamp(position+.5,0,LAST_STOP+.5);
 const stride=(LAST_STOP+1)/count;
 const current=Math.min(count-1,Math.floor(normalized/stride));
 ensurePlate(current,'high');
 if(!journeyEnabled)return;
 const within=normalized-current*stride;
 // The adjacent panel is requested ahead of the moving camera, not on entering
 // it. A fast swipe can still use the matching small fallback during decoding.
 if(within>stride*.17)ensurePlate(current+1);
 if(within<stride*.48)ensurePlate(current-1);
}
function cancelWalkFrame(){if(walkRaf)cancelAnimationFrame(walkRaf);walkRaf=0;lastWalkTick=0}
// The page and the illustrated journey have independent scroll positions.
// Only the native scene scrollport drives the animation; the outer page is always one ordinary document.
function walkOffset(){return $('#walk-track').offsetTop}
function directoryOffset(){return $('#directory').offsetTop}
function identityOffset(){const sc=$('#walk-scroller');return sc.scrollTop+$('#identity').getBoundingClientRect().top-sc.getBoundingClientRect().top-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height'))||58)}
function sceneScrollport(){return $('#street-view')}
function localWalkPx(){return journeyEnabled?walkClamp(sceneScrollport().scrollTop,0,walkUnit*LAST_STOP):0}
function inWalkViewport(){const sc=$('#walk-scroller'),y=sc.scrollTop;return y+sc.clientHeight>walkOffset()&&y<directoryOffset()}
let savedPageY=0,savedRegion='welcome',savedRegionOffset=0,savedScenePosition=0;
function rememberPage(){
 const sc=$('#walk-scroller'),y=sc.scrollTop; savedPageY=y;savedScenePosition=localWalkPx()/walkUnit;
 if(y<walkOffset()){savedRegion='welcome';savedRegionOffset=y}
 else if(y>=directoryOffset()-4){savedRegion='directory';savedRegionOffset=y-directoryOffset()}
 else{savedRegion='walk';savedRegionOffset=y-walkOffset()}
}
function restorePage(){
 const sc=$('#walk-scroller');sceneScrollport().scrollTop=savedScenePosition*walkUnit;
 sc.scrollTop=savedRegion==='welcome'?savedRegionOffset:savedRegion==='directory'?directoryOffset()+savedRegionOffset:walkOffset()+savedRegionOffset;
}
function scrollPageTo(y,smooth=true){const sc=$('#walk-scroller');stopTour();sc.scrollTo({top:y,behavior:smooth&&!reduce?'smooth':'auto'})}
function setJourney(enabled,preserve=false){
 const sc=$('#walk-scroller'),track=$('#walk-track'),view=sceneScrollport();
 const oldPosition=preserve?localWalkPx()/walkUnit:0;
 journeyEnabled=Boolean(enabled);track.classList.toggle('journey-enabled',journeyEnabled);
 sc.dataset.journey=journeyEnabled?'active':'preview';
 view.dataset.journey=journeyEnabled?'active':'preview';
 track.style.setProperty('--walk-distance','0px');
 $('#scene-scroll-distance').style.height=(journeyEnabled?walkUnit*LAST_STOP:0)+'px';
 if(!preserve){walkPx=0;visualWalkPx=0;savedScenePosition=0;walkIdx=-1;lastDirection=1;walkGait=0;walkVelocity=0;cameraLead=0;directionTravel=0;view.scrollTop=0}
 else view.scrollTop=oldPosition*walkUnit;
 $('#walk-exit').hidden=false;$('#walk-prev').hidden=!journeyEnabled;$('#walk-tour').hidden=false;
 if(!sc.hidden){sizeWalk();paintWalk(true)}
}
function beginJourney(tour=false){
 if(!journeyEnabled)setJourney(true);
 scrollPageTo(walkOffset(),false);
 if(tour)startTour();else scrollWalkTo(Math.min(LAST_STOP,Math.floor(localWalkPx()/walkUnit)+1),true)
}
function exitJourney(to='directory'){
 // Moving around the portfolio must never reset or disable the journey.
 stopTour();
 if(to==='identity')scrollPageTo(identityOffset(),false);
 else if(to==='welcome')scrollPageTo(0,false);
 else scrollPageTo(directoryOffset(),false)
}
function sizeWalk(){
 const sc=$('#walk-scroller');if(!sc||sc.hidden)return;
 const view=sceneScrollport(),nextWidth=sc.clientWidth,nextHeight=sc.clientHeight,nextSceneW=view.clientWidth,nextSceneH=view.clientHeight;
 if(!nextWidth||!nextHeight||!nextSceneW||!nextSceneH)return;
 const position=localWalkPx()/walkUnit;
 walkViewportW=nextWidth;walkViewportH=nextHeight;sceneW=nextSceneW;sceneH=nextSceneH;
 walkUnit=Math.max(920,Math.min(1500,Math.round(walkViewportH*1.60)));
 segmentWidth=Math.max(sceneH*.83,sceneW*.61);streetWidth=segmentWidth*walkStops.length;panorama.style.setProperty('--panorama-width',streetWidth+'px');
 $('#walk-track').style.setProperty('--walk-distance','0px');
 $('#scene-scroll-distance').style.height=(journeyEnabled?walkUnit*LAST_STOP:0)+'px';
 view.scrollTop=walkClamp(position,0,LAST_STOP)*walkUnit;
 walkPx=localWalkPx();visualWalkPx=walkPx;
 warmWalkArt(walkPx/walkUnit);paintWalk(true);prepCast(sceneW,sceneH);
}
function requestWalkFrame(){
 if(walkRaf||!walkActive||$('#walk-scroller').hidden)return;
 walkRaf=requestAnimationFrame(walkTick);
}
function walkTick(now){
 walkRaf=0;const sc=$('#walk-scroller');if(!walkActive||sc.hidden){lastWalkTick=0;return}
 // Smooth only presentation. Native touch, trackpad, mouse wheel, and keyboard scroll remain in control.
 const dt=lastWalkTick?Math.min(45,now-lastWalkTick):16.7;lastWalkTick=now;
 walkPx=localWalkPx();const diff=walkPx-visualWalkPx;
 const before=visualWalkPx;
 if(reduce||Math.abs(diff)<.28)visualWalkPx=walkPx;
 else visualWalkPx+=diff*(1-Math.exp(-dt/(sceneW<650?117:102)));
 const travelled=visualWalkPx-before;
 // Distance-based gait follows actual feet travel. Low-pass direction and velocity
 // avoid a flicker when a trackpad or touch gesture reverses or overshoots.
 const worldTravel=travelled*segmentWidth/walkUnit;
 walkVelocity+=((worldTravel/Math.max(dt,.001))-walkVelocity)*(1-Math.exp(-dt/125));
 if(!reduce&&Math.abs(worldTravel)>.06){
   directionTravel=walkClamp(directionTravel+worldTravel,-12,12);
   if(directionTravel>2.5)lastDirection=1;else if(directionTravel< -2.5)lastDirection=-1;
   walkGait+=Math.min(dt/78,Math.abs(worldTravel)/Math.max(7,avatarHeight(sceneH)*.088))
 }
 const idle=(now-lastScrollInput>180&&Math.abs(walkPx-visualWalkPx)<=1.0);
 paintWalk(false,dt,idle);
 if(Math.abs(walkPx-visualWalkPx)>.28||!idle||blendSettling||Math.abs(cameraLead)>.14)requestWalkFrame();
 else {visualWalkPx=walkPx;walkVelocity=0;lastWalkTick=0;paintWalk(true,dt,true)}
}
function paintWalk(immediate=false,dt=16.7,idle=true){
 const sc=$('#walk-scroller');if(!sc||sc.hidden)return;
 const rawPosition=visualWalkPx/walkUnit;const pos=walkClamp(rawPosition,0,LAST_STOP);walkP=pos;
 const finalReached=journeyEnabled&&rawPosition>=LAST_STOP-.02;$('#loop-curtain').classList.toggle('walk-complete',finalReached);$('#loop-curtain').setAttribute('aria-hidden',String(!finalReached));
 const idx=walkClamp(Math.round(pos),0,LAST_STOP),st=walkStops[idx],stage=$('#walk-stage'),isMobile=walkViewportW<=800;
 const actorWorld=(pos+.5)*segmentWidth;
 // Slight movement-aware look-ahead opens space toward the next storefront,
 // smoothly returning to an unhurried central composition when the character stops.
 const targetLead=reduce||idle?0:walkClamp(walkVelocity*240,-sceneW*.055,sceneW*.055);
 cameraLead+=(targetLead-cameraLead)*(1-Math.exp(-dt/155));
 if(reduce||Math.abs(cameraLead)<.08)cameraLead=0;
 const screenAnchor=sceneW*(isMobile?.51:.55)-cameraLead;
 const camera=walkClamp(actorWorld-screenAnchor,0,Math.max(0,streetWidth-sceneW));
 panorama.style.setProperty('--camera-x',(-camera).toFixed(2)+'px');cityCamera=camera;
 paintForeground(camera);
 const arrival=idx>0&&idx<8?Math.max(0,1-Math.abs(pos-idx)*1.75):0;
 stage.style.setProperty('--arrival-light',(arrival*.14).toFixed(3));
 const figure=$('#walk-figure');
 const frame=reduce||idle?0:Math.floor(walkGait)%8;figure.classList.toggle('standing',idle||reduce);
 if(frame!==lastFrame){lastFrame=frame;figure.style.setProperty('--walker-frame',(frame/7*100).toFixed(3)+'%');figure.dataset.frame=String(frame)}
 figure.style.setProperty('--walker-x',((actorWorld-camera)/sceneW*100).toFixed(2)+'%');
 figure.style.setProperty('--walker-h',avatarHeight(sceneH)+'px');
 figure.style.setProperty('--facing',String(lastDirection));
 figure.style.setProperty('--gait-bob',idle||reduce?'0px':(-Math.abs(Math.sin(walkGait*Math.PI/4))*1.1).toFixed(2)+'px');
 $('#walk-progress-fill').style.width=(pos/LAST_STOP*100).toFixed(2)+'%';
 $('#walk-progress').setAttribute('aria-valuenow',pos.toFixed(2));
 if(idx!==walkIdx){
  walkIdx=idx;sc.dataset.stop=String(idx);stage.dataset.stop=String(idx);stage.dataset.place=walkPlaces[idx].slug;
  $('#walk-count').textContent=idx===0?'Departure':(idx===LAST_STOP?'Riverside · Full circle':'Location '+idx+' of '+LAST_STOP);
  const instruction=$('#walk-instruction');instruction.textContent=idx===LAST_STOP?'Scroll the page to see all projects.':journeyEnabled?'Swipe the city to walk; scroll notes to browse.':'Start walking, or scroll the page.';instruction.dataset.ja=idx===LAST_STOP?'ページを下へスクロールして作品一覧へ。':journeyEnabled?'街をスワイプして移動、説明欄でページをスクロール。':'散策を開始、またはページをスクロール。';
  $('#walk-prev').hidden=idx===0||!journeyEnabled;const nextButton=$('#walk-next');nextButton.textContent=idx===LAST_STOP?'Projects ↓':idx===0?'Start walking →':'Next →';nextButton.dataset.ja=idx===LAST_STOP?'作品一覧 ↓':idx===0?'散策を開始 →':'次へ →';$('#walk-exit').hidden=false;$('#walk-tour').hidden=idx===LAST_STOP;
  updateWalkLocation(idx);
  $('#walk-intro').hidden=idx!==0;
  const card=$('#walk-discovery');card.hidden=idx===0;$('#walk-preview').open=false;$('.walk-content').scrollTop=0;
  if(idx>0){
   card.dataset.side='left';card.dataset.key=st.key;card.dataset.biography=String(!!st.route);$('#walk-preview-label').textContent=st.route?'More of my story':'Evidence & contribution';
   $('#walk-kind').textContent=st.kicker;$('#walk-title').textContent=st.title;$('#walk-summary').textContent=st.summary;$('#walk-why').textContent=projectWhy[st.key];$('#walk-proof').textContent=st.proof;
   const tags=$('#walk-stack');tags.replaceChildren();st.tags.forEach(t=>{const chip=document.createElement('span');chip.textContent=t;tags.append(chip)});
   fillProof($('#walk-mini'),st.key);
   $('#walk-visit').textContent=st.route?'Read full profile ↗':st.key==='skills'?'Technical skills ↗':'Project details ↗';$('#walk-visit').dataset.open=st.route||st.key;
   card.classList.remove('arrived');requestAnimationFrame(()=>card.classList.add('arrived'));
  }
 }
 const dist=Math.abs(pos-idx);const opacity=reduce||idle?1:Math.max(.16,1-Math.max(0,dist-.20)*2.7);
 $('#walk-discovery').style.setProperty('--card-alpha',String(opacity));
 $('#walk-discovery').style.setProperty('--card-rise',reduce?'0px':(dist*8).toFixed(1)+'px');
 $('#walk-intro').style.opacity=idx===0?String(Math.max(.1,1-pos*1.8)):'0';
 const tanuki=$('#tanuki');tanuki.tabIndex=(pos>2.4&&pos<3.5)?0:-1;
 previousPos=pos;
}
// Explicit Replay and navigation controls are the only ways to reset the journey.
function updateWalkLocation(idx){const stage=$('#walk-stage');$('#walk-location').textContent=stage.classList.contains('cinema-only')&&idx>0?walkStops[idx].title:walkPlaces[idx].label}
function idxIsRiver(){return walkIdx>=8}
let tourOn=false,tourTimer=0,moveRaf=0,moveSerial=0,guideTarget=null;
function cancelMove(){moveSerial++;if(moveRaf)cancelAnimationFrame(moveRaf);moveRaf=0;guideTarget=null;$('#walk-next')?.removeAttribute('aria-busy')}
function stopTour(cancel=true){
 tourOn=false;clearTimeout(tourTimer);tourTimer=0;
 if(cancel)cancelMove();
 const button=$('#walk-tour');if(button){button.textContent='▶ Tour';button.setAttribute('aria-pressed','false')}const auto=$('#walk-auto-start');if(auto){auto.textContent='▶ Guided tour';auto.setAttribute('aria-pressed','false')}
}
function scrollWalkTo(i,animate=true,done=null){
 const sc=$('#walk-scroller'),view=sceneScrollport();cancelMove();i=walkClamp(i,0,LAST_STOP);if(!tourOn&&inWalkViewport()&&Math.abs(sc.scrollTop-walkOffset())>2)sc.scrollTop=walkOffset();
 const start=view.scrollTop,target=i*walkUnit;warmWalkArt(i);
 if(reduce||!animate||Math.abs(target-start)<1){view.scrollTop=target;walkPx=target;lastScrollInput=performance.now();requestWalkFrame();if(done)done();return}
 const serial=moveSerial,started=performance.now();
 const distance=Math.abs(target-start)/Math.max(1,walkUnit)*segmentWidth;
 // A human stride is about half to two-thirds of body height per second.
 // Durations scale with the actual illustrated distance rather than jumping a block in 1.8 seconds.
 const walkingSpeed=Math.max(65,avatarHeight(sceneH)*.52);
 const duration=walkClamp(distance/walkingSpeed*1000,1600,12500);guideTarget=i;$('#walk-next').setAttribute('aria-busy','true');
 function move(now){
  if(serial!==moveSerial||sc.hidden)return;
  const t=walkClamp((now-started)/duration,0,1);
  // Smooth accelerate/decelerate, no browser snap or second scroll animation.
  view.scrollTop=walkLerp(start,target,walkSmooth(t));
  if(t<1)moveRaf=requestAnimationFrame(move);
  else{moveRaf=0;guideTarget=null;$('#walk-next').removeAttribute('aria-busy');if(done)done()}
 }
 moveRaf=requestAnimationFrame(move);
}
function tourNext(){
 if(!tourOn||$('#walk-scroller').hidden||document.hidden){stopTour();return}
 const next=Math.min(LAST_STOP,Math.max(1,Math.round(localWalkPx()/walkUnit)+1));
 scrollWalkTo(next,true,()=>{if(!tourOn)return;if(next===LAST_STOP){stopTour(false);return}tourTimer=setTimeout(tourNext,idxIsRiver()?5500:4200)})
}
function startTour(){
 if(!journeyEnabled){beginJourney(true);return}
 if(tourOn){stopTour();return}
 if(reduce){if(walkIdx!==LAST_STOP)scrollWalkTo(walkIdx+1,false);return}
 $('#walk-preview').open=false;cancelMove();tourOn=true;$('#walk-tour').textContent='Ⅱ Pause';$('#walk-tour').setAttribute('aria-pressed','true');$('#walk-auto-start').textContent='Ⅱ Pause tour';$('#walk-auto-start').setAttribute('aria-pressed','true');
 if(walkIdx===LAST_STOP){stopTour(false);return}
 tourNext()
}

function showWalk(target=null){
 const sc=$('#walk-scroller');const wasHidden=sc.hidden;sc.hidden=false;sc.inert=false;world.hidden=true;walkActive=false;cancelWalkFrame();
 if(wasHidden||!walkViewportW)sizeWalk();
 if(target!==null){setJourney(true,true);sceneScrollport().scrollTop=target*walkUnit;sc.scrollTop=walkOffset()}else if(wasHidden){restorePage()}
 visualWalkPx=localWalkPx();walkPx=visualWalkPx;walkActive=true;walkVelocity=0;cameraLead=0;directionTravel=0;walkIdx=-1;lastFrame=-1;lastCameraPair='';blendPair=-1;lastScrollInput=0;warmWalkArt(walkPx/walkUnit);paintWalk(true);runCity();if(document.documentElement.hasAttribute('data-walk-keyboard'))sc.focus({preventScroll:true});
}
function hideWalk(){
 stopTour();const sc=$('#walk-scroller');if(!sc.hidden){rememberPage();walkPx=Math.min(localWalkPx(),LAST_STOP*walkUnit)}
 sc.hidden=true;sc.inert=false;world.hidden=false;walkActive=false;setStreetVisibility(false);cancelWalkFrame();pauseCity();
}
function rememberWalkStop(k){
 const sc=$('#walk-scroller');const i=walkStops.findIndex(x=>x.key===k);
 // The native walk pause position is preserved. Deep-link/project-index visits return to their nearest scene.
 if(i>0&&sc.hidden&&savedRegion==='walk'&&journeyEnabled)savedScenePosition=i;else if(k==='about'&&sc.hidden&&savedRegion==='walk')savedScenePosition=8;
}
function goWalkStop(i,hash='street',doHash=true){
 clearTravel();stop();hideViews();$('#profile').hidden=true;$('#journey').hidden=true;scene='street';$('#back').hidden=true;$('#back').textContent='Back to walk';if(doHash)hashFor(hash);showWalk(i);
}
function initWalk(){
 if(walkReady)return;walkReady=true;
 const sc=$('#walk-scroller'),stage=$('#walk-stage'),view=sceneScrollport();
 const artwork=document.createElement('div');artwork.id='street-artwork';artwork.className='street-artwork';
 while(view.firstChild)artwork.append(view.firstChild);
 const distance=document.createElement('div');distance.id='scene-scroll-distance';distance.setAttribute('aria-hidden','true');
 view.append(artwork,distance);view.tabIndex=0;view.setAttribute('role','region');view.setAttribute('aria-label','Tokyo walk scenery — scroll or swipe within the street to travel');
 artwork.append($('#loop-curtain'));
 const exit=$('#walk-exit');exit.textContent='Projects ↗';exit.dataset.ja='作品一覧 ↗';exit.setAttribute('aria-label','Open all projects');
 const previous=$('#walk-prev');previous.textContent='←';previous.setAttribute('aria-label','Previous location');
 const toplink=document.createElement('button');toplink.id='walk-top';toplink.type='button';toplink.textContent='Top ↑';toplink.dataset.ja='上へ ↑';toplink.setAttribute('aria-label','Back to the top of the portfolio');toplink.addEventListener('click',()=>scrollPageTo(0));$('.walk-location').append(toplink);
 buildCity();
 const rail=$('#rail-window');if(rail){if('IntersectionObserver' in window){const trainObserver=new IntersectionObserver(entries=>entries.forEach(entry=>rail.classList.toggle('train-visible',entry.isIntersecting)),{threshold:.03,root:view});trainObserver.observe(rail)}else rail.classList.add('train-visible')}
 $('#walk-view-toggle').addEventListener('click',()=>{stopTour();const active=stage.classList.toggle('cinema-only');if(active){stage.classList.remove('notes-expanded');$('#walk-expand').setAttribute('aria-expanded','false');$('#walk-expand').textContent='More ↑'}$('#walk-view-toggle').setAttribute('aria-pressed',String(active));$('#walk-view-toggle').textContent=active?'Notes':'Scenery';$('#walk-view-toggle').setAttribute('aria-label',active?'Show portfolio notes':'Expand the scenery');updateWalkLocation(Math.max(0,walkIdx));});
 $('#walk-expand').addEventListener('click',()=>{stopTour();const active=stage.classList.toggle('notes-expanded');$('#walk-expand').setAttribute('aria-expanded',String(active));$('#walk-expand').textContent=active?'Less ↓':'More ↑'});
 const archive=$('#profile .profile-inner');$('#directory-content').append(archive);const demoKeys=['restaurant','server','grocer','career','analytics','property'];
 const demoVisuals=['cel-restaurant.webp','cel-server.webp','cel-grocer.webp','cel-career.webp','telecom-lab.webp','property-lab.webp'];
 $$('#directory .index-card').forEach((card,i)=>{const visual=document.createElement('button');visual.className='demo-visual';visual.dataset.open=demoKeys[i];visual.setAttribute('aria-label','Open '+card.querySelector('h2').textContent+' demonstration');visual.style.backgroundImage='url('+demoVisuals[i]+')';const label=document.createElement('span');label.textContent=i<4?'▶ Open demonstration':'↗ Research walkthrough';visual.append(label);card.prepend(visual);const proof=document.createElement('div');proof.className='mini-proof';proof.setAttribute('aria-label','Project workflow illustration');fillProof(proof,demoKeys[i]);card.querySelector('.case-links')?.before(proof)});
 $('#tanuki').addEventListener('click',e=>{e.stopPropagation();const note=$('#egg-note');note.hidden=false;clearTimeout(note._timer);note._timer=setTimeout(()=>note.hidden=true,3800)});
 stage.addEventListener('scroll',()=>{if(stage.scrollTop||stage.scrollLeft){stage.scrollTop=0;stage.scrollLeft=0}},{passive:true});
 $('#walk-ticks')?.remove();for(let i=1;i<LAST_STOP;i++){let t=document.createElement('i');t.style.left=(i/LAST_STOP*100)+'%';$('.walk-ticks').append(t)}
 view.addEventListener('scroll',()=>{walkPx=localWalkPx();warmWalkArt(walkPx/walkUnit);lastScrollInput=performance.now();requestWalkFrame()},{passive:true});
 sc.addEventListener('scroll',()=>{if(!inWalkViewport()&&(tourOn||moveRaf))stopTour();if(!('IntersectionObserver' in window))setStreetVisibility(inWalkViewport())},{passive:true});
 if('IntersectionObserver' in window){
  const cityObserver=new IntersectionObserver(entries=>entries.forEach(entry=>setStreetVisibility(entry.isIntersecting&&entry.intersectionRatio>.015)),{root:sc,threshold:[0,.02,.15]});
  cityObserver.observe(view);
 }else setStreetVisibility(inWalkViewport());
 // Browser-toolbar changes may resize the scrollport without a window resize event.
 let resizeRaf=0;
 const onResize=()=>{
  if(sc.hidden||resizeRaf)return;
  resizeRaf=requestAnimationFrame(()=>{
   resizeRaf=0;
   if(!sc.hidden&&(sc.clientWidth!==walkViewportW||sc.clientHeight!==walkViewportH||$('#street-view').clientWidth!==sceneW||$('#street-view').clientHeight!==sceneH)){
    const target=guideTarget;cancelMove();cancelWalkFrame();sizeWalk();if(target!==null&&tourOn){scrollWalkTo(target,true,()=>{if(tourOn&&target<LAST_STOP)tourTimer=setTimeout(tourNext,idxIsRiver()?5500:4200);else stopTour(false)})}
   }
  });
 };
 if('ResizeObserver' in window){const observer=new ResizeObserver(onResize);observer.observe(sc);observer.observe($('#street-view'))}
 addEventListener('resize',onResize,{passive:true});
 window.visualViewport?.addEventListener('resize',onResize,{passive:true});
 addEventListener('pageshow',onResize,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stopTour();pauseCity()}else{onResize();runCity()}});
 document.addEventListener('keydown',e=>{
  // Home / End always travel the outer portfolio, not the native inner street scrollport.
  if(!sc.hidden&&!sc.inert&&['Home','End'].includes(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')&&!document.activeElement?.isContentEditable){e.preventDefault();scrollPageTo(e.key==='Home'?0:sc.scrollHeight-sc.clientHeight,false);return}
  if(!sc.hidden&&!sc.inert&&journeyEnabled&&view.contains(document.activeElement)&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stopTour();scrollWalkTo(Math.round(localWalkPx()/walkUnit)+(e.key==='ArrowRight'?1:-1));return}
  if(e.key==='Tab'||['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)){
   document.documentElement.setAttribute('data-walk-keyboard','');
   if(!sc.hidden&&!sc.inert&&document.activeElement===document.body&&e.key!=='Tab')sc.focus({preventScroll:true});
  }
 });
 document.addEventListener('pointerdown',()=>document.documentElement.removeAttribute('data-walk-keyboard'),{passive:true});
 $('#walk-begin').addEventListener('click',()=>{stopTour();if(!journeyEnabled)beginJourney();else scrollWalkTo(1)});
 $('#walk-next').addEventListener('click',()=>{stopTour();if(!journeyEnabled)beginJourney();else if(walkIdx===LAST_STOP)scrollPageTo(directoryOffset());else scrollWalkTo(walkIdx+1,true)});
 $('#walk-prev').addEventListener('click',()=>{stopTour();scrollWalkTo(walkIdx-1)});
 $('#walk-auto-start').addEventListener('click',startTour);$('#walk-tour').addEventListener('click',startTour);
 $('#walk-preview').addEventListener('toggle',()=>{if($('#walk-preview').open)stopTour()});
 sc.addEventListener('wheel',()=>{if(tourOn||moveRaf)stopTour()},{passive:true});
 sc.addEventListener('touchmove',()=>{if(tourOn||moveRaf)stopTour()},{passive:true});
 sc.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape'].includes(e.key)&&(tourOn||moveRaf))stopTour()});
 // No wheel/touch interception; native momentum continues, with proximity snapping only.
 $('#enter-walk').addEventListener('click',()=>{if(!journeyEnabled)setJourney(true);scrollPageTo(walkOffset(),false)});
 $('#walk-exit').addEventListener('click',()=>{hashFor('profile');exitJourney('directory')});
 $('#about-nav').addEventListener('click',()=>{street(false);history.pushState({scene:'street'},'',location.pathname+location.search+'#identity');exitJourney('identity')});
 $('#home-nav').addEventListener('click',()=>{street(false);history.pushState({scene:'street'},'',location.pathname+location.search+'#home');exitJourney('welcome')});
 $('#return-welcome').addEventListener('click',()=>{exitJourney('welcome');hashFor('street')});
 $('#replay-walk').addEventListener('click',()=>{hashFor('street');setJourney(true);scrollPageTo(walkOffset(),false)});
 showWalk();setJourney(false);sc.scrollTop=0;warmWalkArt(0);
}

function routeFromHash(){let alias=decodeURIComponent(location.hash.slice(1)).toLowerCase(),isDetail=alias.endsWith('-details'),k=routes[isDetail?alias.slice(0,-8):alias]||'street';if(isDetail&&films.includes(k)){openCase(k,true);return}if(k==='profile'){profile(false);return}$('#profile').hidden=true;clearTravel();stop();if(k==='street'){street(false);if(alias==='identity'){exitJourney('identity')}else if(alias==='home'||!alias){exitJourney('welcome')}return}if(k==='district'||k==='research'){goWalkStop(k==='district'?3:5,k,false);return}rememberWalkStop(k);hideViews();scene=k;world.classList.remove('travelling','go-restaurant','go-server','go-about','go-district','go-grocer','go-career','go-research','go-analytics','go-property','go-skills','go-library');swap(k);$('#journey').hidden=true;$('#'+k).hidden=false;$('#back').hidden=false;$('#back').textContent=backLabel(k);showSceneDock(k,false);if(films.includes(k)){render(0);begin(D)}if(alias==='learning')setTimeout(()=>$('#learning-focus').scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'}),100)}
initWalk();addEventListener('popstate',routeFromHash);if(location.hash)routeFromHash();
