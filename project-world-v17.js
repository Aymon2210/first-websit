/* V17 project room visuals, bound to the active embedded demo state.
   Original backgrounds preserved; all quantitative values come from displayed local records. */
(()=>{
'use strict';
const root=document.querySelector('#world'),layers=['bg1','bg2'].map(id=>document.getElementById(id)).filter(Boolean);
if(!root||!layers.length)return;
const N='http://www.w3.org/2000/svg';
const sceneByImage={
 'cel-restaurant.webp':'restaurant','cel-server.webp':'server','cel-grocer.webp':'grocer','cel-career.webp':'career',
 'telecom-lab.webp':'analytics','property-lab.webp':'property','skills-lab.webp':'skills','study-library.webp':'library',
 'cel-riverside.webp':'about'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=(x,y,t,size=12,fill='currentColor',extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(t)}</text>`;
const rect=(x,y,w,h,fill,attrs='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${attrs}/>`;
const path=(d,stroke,width=1,attrs='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none" ${attrs}/>`;
const dot=(x,y,r,fill,attrs='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attrs}/>`;
const delays=(i,d=.24)=>`style="--pw-delay:${(i*d).toFixed(2)}s"`;
function board(prefix,transform,content,w=270,h=200,tone='#20272a'){
 return `<defs><clipPath id="${prefix}-screen"><rect width="${w}" height="${h}" rx="4"/></clipPath></defs><g transform="${transform}" clip-path="url(#${prefix}-screen)" class="pw-screen">${rect(0,0,w,h,tone,'opacity=".94" rx="4"')}${rect(0,0,w,h,'url(#'+prefix+'-glass)','opacity=".36"')}${content}</g>`;
}
function meter(x,y,w,color){return rect(x,y,w,6,'#182d33','rx="3"')+rect(x,y,w,6,color,'rx="3" class="pw-meter"')}
function rackLeds(list,color){return list.map((p,i)=>dot(p[0],p[1],p[2]||1.7,p[3]||color,`class="pw-led" ${delays(i,.21)}`)).join('')}
function restaurant(p){
 const ticket=(x,y,title,num,i)=>`<g class="pw-ticket" ${delays(i,.8)}>${rect(x,y,73,40,'#563c20','stroke="#dbab65" stroke-opacity=".72" stroke-width=".8" rx="2"')}${tx(x+8,y+15,title,10,'#e9cc99','font-weight="700"')}${tx(x+8,y+28,num,10,'#bc8d48')}${rect(x+8,y+32,51,2,'#f1bc65','class="pw-tick-line"')}</g>`;
 const screen=board(p,'matrix(.965,-.035,.016,.985,474,65)',
   tx(13,22,'SHIFT FLOW  /  SERVICE',16,'#f1c785','font-weight="800" letter-spacing=".8"')+
   tx(13,37,'Illustrative order board',10,'#bda26d')+path('M13 44H256','#8d6940',.8)+
   ['KITCHEN','COUNTER','HANDOFF'].map((t,i)=>tx(13+i*86,59,t,10,'#d1bc91','font-weight="700"')).join('')+
   ticket(13,66,'Order','PREP',0)+ticket(99,66,'Order','CHECK',1)+ticket(185,66,'Order','PICK UP',2)+
   ticket(13,113,'Crew slot','AVAILABLE',3)+ticket(99,113,'Crew slot','ASSIGNED',4)+ticket(185,113,'Crew slot','REVIEW',5)+
   rect(12,167,244,21,'#2b3725','rx="3"')+
   tx(20,181,'Coverage review   ·   manager approval',10,'#d8cf9b')+
   dot(246,177,3,'#a4d5a2','class="pw-led"')
   ,270,200,'#2e251a');
 const wisps=[
  'M30 286C12 267 56 257 34 232S24 199 49 176S64 145 50 131',
  'M44 281C74 264 30 240 47 214S62 185 38 164',
  'M19 267C39 252 21 232 40 210S33 177 45 155'
 ].map((d,i)=>path(d,'#d6d1bd',10-i*2,`stroke-linecap="round" opacity=".4" filter="url(#${p}-soft)" class="pw-steam" ${delays(i,1.2)}`)).join('');
 const steamSmall=path('M641 395C630 383 660 368 646 355S641 335 654 322','#e6c9a7',3,'stroke-linecap="round" filter="url(#'+p+'-soft)" class="pw-steam pw-bowl-steam"');
 return screen+wisps+steamSmall+
  `<ellipse cx="367" cy="39" rx="72" ry="54" fill="url(#${p}-amber)" class="pw-warm-glow"/>`;
}
function server(p){
 const ui=board(p,'matrix(.946,-.04,.016,.998,479,90)',
 tx(13,20,'INFRAWATCH / LOCAL LAB',15,'#abdcf0','font-weight="800" letter-spacing=".7"')+
 tx(13,35,'Evidence replay · illustration',10,'#739cb6')+path('M13 42H256','#527d99',.6)+
 ['TCP','HTTP','DB'].map((t,i)=>rect(13+i*82,52,76,39,'#163e5a','stroke="#6097b0" stroke-width=".8" rx="3"')+tx(51+i*82,66,t,10,'#a0d4e6','text-anchor="middle"')+dot(51+i*82,79,3,i===1?'#f2b482':'#98e1c9',`class="pw-led" ${delays(i,.6)}`)).join('')+
 rect(13,101,244,52,'#0f3046','rx="2"')+
 Array.from({length:5},(_,i)=>path('M13 '+(108+i*10)+'H257','#54839c',.4,'opacity=".45"')).join('')+
 path('M16 136L35 133 55 137 74 120 91 135 109 128 124 136 144 111 157 139 176 130 194 133 212 121 230 136 254 124','#82e4d3',2,'stroke-linecap="round" class="pw-wave" pathLength="100"')+
 tx(13,168,'gateway → registry → storage',10,'#9bb8c8')+
 path('M18 182H251','#517b93',2,'stroke-linecap="round"')+
 path('M18 182H251','#a9f6e3',3,'stroke-linecap="round" stroke-dasharray="5 50" class="pw-packets"')
 ,270,193,'#132f4a');
 const leds=rackLeds([[6,109],[14,111],[22,114],[35,116],[40,119],[103,87],[109,91],[117,93],[110,112],[105,195],[112,196],[120,196],[104,313],[112,313],[120,315],[177,119],[181,121],[181,239],[183,316],[184,382],[212,322],[220,226],[42,253],[39,256],[6,265],[54,438],[108,446],[108,450],[119,340],[568,313],[544,327]],'#f8cd74');
 return ui+leds+path('M75 4C111 13 92 45 126 51S158 68 150 97','#90d7e5',1.5,'stroke-dasharray="3 22" stroke-linecap="round" opacity=".75" class="pw-packets"')+
   `<ellipse cx="303" cy="408" rx="30" ry="100" fill="url(#${p}-blue)" class="pw-light-breathe" opacity=".22"/>`;
}
function grocer(p){
 const ui=board(p,'matrix(.965,-.04,.008,1.11,478,55)',
 tx(16,23,'HAUL-E  /  在庫',18,'#e4e8c5','font-weight="800" letter-spacing=".6"')+
 tx(16,39,'Sample receipt · onion purchase',11,'#c2d8b2')+path('M16 47H254','#92ad8d',.8)+
 `<g class="pw-receipt-sheet">${rect(26,55,218,105,'#e1dcc0','rx="3"')}${tx(39,75,'STOCK   /   ONIONS',12,'#355045','font-weight="700"')}${tx(39,94,'Recorded stock',11,'#4c5b49')}${tx(228,94,'360 g',13,'#354e3f','text-anchor="end" font-weight="700"')}${path('M39 103H230','#8ea086',.6,'stroke-dasharray="2 3"')}${tx(39,117,'Purchase confirmed',11,'#4f644e','class="pw-receipt-step2"')}${tx(228,117,'+500 g',13,'#526c54','text-anchor="end" font-weight="700" class="pw-receipt-step2"')}${rect(38,124,193,28,'#42664c','rx="2" class="pw-receipt-step3"')}${tx(48,142,'VALIDATED',10,'#d9edce','font-weight="700" class="pw-receipt-step3"')}${tx(221,144,'860 g',16,'#edf6dc','text-anchor="end" font-weight="800" class="pw-receipt-step3"')}</g>`+
 tx(16,181,'PROPOSE   ·   CONFIRM   ·   VALIDATE',10,'#b8d1ac','letter-spacing=".1"')
 ,270,194,'#203b2b');
 // Scanner-like highlight on the illustrated fresh vegetable scale; localized rather than a generic screen overlay.
 const produceGlow=`<ellipse cx="280" cy="315" rx="48" ry="26" fill="url(#${p}-amber)" class="pw-produce-glow" opacity=".28"/>`;
 return ui+produceGlow+
 `<g class="pw-restock-highlight">${path('M238 284Q270 263 307 298L328 317','#d8bd85',1.6,'stroke-dasharray="3 5" stroke-linecap="round"')}${dot(280,292,3.5,'#f6d9a9','class="pw-led"')}</g>`;
}
function career(p){
 const ui=board(p,'matrix(.923,-.035,.015,.93,483,65)',
 tx(13,21,'INTERVIEW UNIVERSE',15,'#e2d4f3','font-weight="800" letter-spacing=".55"')+
 tx(14,37,'Sample preparation session',10,'#b4a8d2')+path('M14 44H256','#8874a7',.7)+
 ['CV','ROLE','TAILOR'].map((v,i)=>rect(13+i*82,52,75,23,'#3d3c66','stroke="#9c8abb" stroke-width=".6" rx="3"')+tx(51+i*82,67,v,10,'#dad4eb','text-anchor="middle" font-weight="700"')+rect(13+i*82,76,75,2,'#bdb1e4',`class="pw-stage-line" ${delays(i,.7)}`)).join('')+
 rect(13,87,244,76,'#dad5e1','rx="3"')+
 tx(24,103,'SITUATION',10,'#5e4e77','font-weight="700"')+
 rect(24,108,201,3,'#9086a6','rx="1" class="pw-doc-line"')+
 tx(24,124,'ACTION',10,'#5e4e77','font-weight="700"')+
 rect(24,128,211,3,'#867aa2','rx="1" class="pw-doc-line" style="--pw-delay:.8s"')+
 tx(24,144,'RESULT',10,'#5e4e77','font-weight="700"')+
 rect(24,148,177,3,'#867aa2','rx="1" class="pw-doc-line" style="--pw-delay:1.5s"')+
 rect(217,147,2,8,'#53486f','class="pw-cursor"')+
 tx(14,183,'Human review · practice only',11,'#c6bbdc')
 ,270,200,'#322f50');
 return ui+
 `<g class="pw-pencil-light">${path('M117 319L229 305 250 334 141 349Z','#f4dfba',1.8,'stroke-opacity=".7" stroke-dasharray="5 8"')}${path('M135 324L221 314','#e7cfae',1.4,'class="pw-paper-mark" pathLength="100"')}</g>`+
 `<ellipse cx="103" cy="207" rx="47" ry="36" fill="url(#${p}-amber)" class="pw-warm-glow" opacity=".32"/>`;
}
function smallChart(x,y,w,h,kind,p){
 return `<g transform="translate(${x} ${y})">${rect(0,0,w,h,'#19423b','rx="2" opacity=".93"')}${Array.from({length:4},(_,i)=>path('M2 '+(5+i*(h-9)/3)+'H'+(w-2),'#81a99a',.4,'opacity=".45"')).join('')}${path(`M2 ${h-8}L${w*.18} ${h*.62} ${w*.32} ${h*.78} ${w*.44} ${h*.41} ${w*.59} ${h*.54} ${w*.73} ${h*.24} ${w*.87} ${h*.38} ${w-2} 5`,kind===1?'#b8e3b5':'#93e7bc',1.5,'stroke-linecap="round" pathLength="100" class="pw-wave"')}${rect(2,4,2,h-8,'#d4ffcb','class="pw-chart-cursor" rx="1" style="--pw-sweep:'+Math.max(5,w-7)+'px"')}</g>`;
}
function projection(p,x,y,w,h,body,tone='#12303c',stroke='#628d97'){
 return `<g transform="translate(${x} ${y})" class="pw-projection">${rect(-3,-3,w+6,h+6,'#05121c','opacity=".32" rx="7"')}${rect(0,0,w,h,tone,`rx="4" stroke="${stroke}" stroke-width="1" opacity=".84"`)}${rect(0,0,w,h,'url(#'+p+'-glass)','rx="4" opacity=".16"')}${body}</g>`;
}
function analytics(p){
 const panel=projection(p,468,134,241,164,
 tx(12,20,'TELECOM FORECASTING',13,'#b3e1d7','font-weight="800"')+
 tx(12,35,'Method comparison · schematic',10,'#8db6b3')+path('M12 43H229','#6e9b9a',.6)+
 tx(12,59,'ARIMA (1,2,1)',11,'#a4dfc1')+tx(120,59,'VAR (1)',11,'#dbbf91')+
 rect(12,67,217,58,'#092b34','rx="2"')+
 Array.from({length:4},(_,i)=>path('M12 '+(75+i*14)+'H229','#6d9597',.5,'opacity=".3"')).join('')+
 path('M16 108L30 105 45 112 62 91 82 97 101 86 119 95 141 78 161 97 183 72 207 84 225 79','#8be1c1',1.6,'stroke-linecap="round" pathLength="100" class="pw-wave"')+
 path('M16 106L32 113 50 95 70 104 92 91 112 100 133 87 151 94 170 79 192 91 208 76 225 86','#d5b482',1.6,'stroke-linecap="round" pathLength="100" class="pw-wave pw-wave2"')+
 tx(12,146,'5 / 10 / 15 days · RMSE / MAE',10,'#acd0c9')
 ,'#10313a','#7ba2a4');
 return smallChart(88,248,67,73,0,p)+smallChart(255,253,40,39,1,p)+smallChart(369,242,23,31,1,p)+panel+
 `<g class="pw-study-highlight">${path('M88 123L154 143 194 139','#a3d2bf',1.4,'stroke-dasharray="3 4" opacity=".75"')}${dot(154,143,3,'#b8e3bf','class="pw-led"')}</g>`;
}
function property(p){
 const panel=projection(p,487,121,226,174,
 tx(12,20,'TOKYO PROPERTY STUDY',13,'#e7d7b7','font-weight="800"')+
 tx(12,36,'Dataset · 23 wards',10,'#c9bc9f')+path('M12 44H214','#9f957c',.8)+
 tx(12,67,'100,132',23,'#f0d9aa','font-weight="800"')+tx(12,81,'clean completed-sale records',10,'#ccbc9f')+
 rect(12,96,202,21,'#493c31','rx="3"')+
 rect(12,96,161.6,21,'#9dba97','rx="3" class="pw-split-grow"')+
 rect(173.6,96,40.4,21,'#cda16f','rx="2" class="pw-split-last"')+
 tx(12,132,'80,105 training',10,'#bad4af')+tx(214,132,'20,027 held out',10,'#e2bd8d','text-anchor="end"')+
 tx(12,155,'Median baseline → model evaluation',10,'#d2c4a6')
 ,'#312d29','#a18a68');
 const map=path('M57 40L104 24 121 51 105 83 61 73 49 54Z','#dfbd82',2,'stroke-linejoin="round" pathLength="100" class="pw-map-trace"')+
 path('M105 83L139 97 161 73 139 51 121 51Z','#e7bc88',1.6,'stroke-linejoin="round" pathLength="100" class="pw-map-trace pw-wave2"')+
 path('M28 273L94 267 114 286 62 307 40 294Z','#e8c191',1.8,'stroke-linejoin="round" pathLength="100" class="pw-map-trace"')+
 dot(62,289,3.5,'#ffe0ae','class="pw-led"')+
 path('M265 400L309 389 358 400 393 410 373 420 318 416 289 408Z','#e9c383',1.7,'stroke-linejoin="round" pathLength="100" class="pw-map-trace pw-wave2"');
 const windows=rackLeds([[371,185,4,'#f6bf76'],[399,208,3,'#f8d09a'],[463,187,4,'#fbe4a4'],[461,231,4,'#edba7e'],[530,190,3,'#f3be7a'],[539,232,3,'#f1c17a'],[530,119,1.8,'#dba26c']], '#ffce8e');
 return panel+map+windows;
}
function skills(p){
 const laptop=`<g transform="matrix(.92,-.04,.18,.98,215,278)">${rect(0,0,96,65,'#233f4f','rx="2"')}${tx(5,10,'DEV WORKSPACE',7,'#a8d7d8','font-weight="800"')}${tx(5,21,'$ python',7,'#d0e5d4')}${tx(5,31,'$ git status',7,'#a9d2b0','class="pw-terminal-line"')}${tx(5,41,'$ curl -I ...',7,'#e4d5a6','class="pw-terminal-line" style="--pw-delay:.7s"')}${rect(5,48,3,7,'#cedfae','class="pw-cursor"')}</g>`;
 const leds=rackLeds([[43,276],[49,276],[61,278],[67,277],[74,277],[86,276],[98,272],[345,339],[351,340],[369,339],[384,335],[391,341],[391,345]], '#a8dba9');
 const panel=projection(p,491,134,223,148,
 tx(12,20,'TECHNICAL WORKSPACE',13,'#afdcd5','font-weight="800"')+
 tx(12,35,'Example commands · not executing',10,'#9cb8b4')+path('M12 42H211','#718f94',.7)+
 tx(12,63,'$ python -m unittest',11,'#c6e1c5','class="pw-terminal-line"')+
 tx(12,83,'$ git status',11,'#d7d9b3','class="pw-terminal-line" style="--pw-delay:.7s"')+
 tx(12,103,'$ curl -I localhost',11,'#c6d9dc','class="pw-terminal-line" style="--pw-delay:1.4s"')+
 rect(12,119,5,11,'#b3e2cb','class="pw-cursor"')
 ,'#122f36','#6b959b');
 return laptop+leds+panel+
 `<ellipse cx="291" cy="211" rx="46" ry="36" fill="url(#${p}-amber)" class="pw-warm-glow" opacity=".28"/>`;
}
function library(p){
 const page=`<g>${path('M278 403Q300 392 323 403L350 423Q325 416 300 429L272 427Z','#dfa66a',1,'stroke-opacity=".5"')}<path d="M278 405Q293 386 310 389Q321 396 326 405Q302 401 286 422L272 427Z" stroke="#debd90" stroke-width="1" fill="#eee1b9" fill-opacity=".9" class="pw-page-turn"/>${path('M222 408L257 402M219 413L257 408M220 418L252 414','#b89976',.85,'class="pw-study-lines"')}${path('M290 410L326 405M292 415L329 409M290 420L330 415','#b89976',.85,'class="pw-study-lines"')}</g>`;
 const lighting=`<ellipse cx="235" cy="291" rx="49" ry="40" fill="url(#${p}-amber)" class="pw-warm-glow"/><ellipse cx="331" cy="279" rx="26" ry="22" fill="url(#${p}-amber)" class="pw-light-breathe" opacity=".4"/>`;
 return page+lighting+rackLeds([[365,119,1.6,'#e8b5a0'],[306,186,1.5,'#f4c78a'],[323,195,1.4,'#edbd82'],[370,201,1.4,'#ff8d77']], '#ffcf8d');
}
function about(p){
 const ripples=[[1150,850,36,7],[1280,884,32,6],[1441,861,37,7],[1193,895,32,6],[1370,744,22,5],[1570,759,28,5],[1033,690,16,3],[1503,902,30,6],[1290,814,27,4],[954,601,12,2]].map((v,i)=>`<ellipse cx="${v[0]}" cy="${v[1]}" rx="${v[2]}" ry="${v[3]}" stroke="#6d9b9f" stroke-width="1.4" fill="none" class="pw-ripple" ${delays(i,.54)}/>`).join('');
 const shimmer=[956,1093,1290,1444,1620].map((x,i)=>`<g class="pw-water-glimmer" ${delays(i,.7)}>${Array.from({length:5},(_,j)=>rect(x+(j%2?-10:3),565+j*57+i*17,16+(j%3)*6,2,'#efbf78','opacity=".55" rx="1"')).join('')}</g>`).join('');
 const bridge=`<g class="pw-bridge-pass"><ellipse cx="947" cy="435" rx="9" ry="3" fill="#f9d7a5" opacity=".6"/><circle cx="950" cy="435" r="2.6" fill="#fff2cd"/><circle cx="933" cy="437" r="1.6" fill="#e28762"/></g>`;
 return ripples+shimmer+bridge+rackLeds([[1379,256,3,'#ed746d'],[1378,302,3,'#f3a08c'],[1140,317,2.5,'#e56c67'],[1152,317,2.5,'#e56c67']], '#f5b6a2');
}
/* Original modern artwork uses a normalized 1000px-wide frame, independent of image compression. */
const MODERN={
 'modern-restaurant-v16.webp':{scene:'restaurant',h:562.5,screen:[405,64,759,64,405,231],mobile:61},
 'modern-server-v16.webp':{scene:'server',h:562.5,screen:[290,114,676,114,290,270],mobile:50,leds:[[48,99,1.5],[75,96,1.8],[64,160,2],[97,176,1.6],[78,263,1.8],[98,328,2],[54,361,1.5],[81,378,1.6],[159,176,2],[175,200,1.5],[169,246,2],[173,291,2],[171,345,1.8],[175,373,1.5],[176,435,1.6],[984,170,2],[985,210,1.6],[990,244,2],[982,265,2]]},
 'modern-grocer-v16.webp':{scene:'grocer',h:562.5,screen:[382,93,709,93,382,261],mobile:56},
 'modern-career-v16.webp':{scene:'career',h:562.5,screen:[425,157,761,150,423,286],mobile:60,leds:[[831,36,1.6,'#f4ba99'],[823,128,1.8,'#f4d39c'],[844,131,1.4,'#eeb1a6']]},
 'modern-analytics-v16.webp':{scene:'analytics',h:562.5,screen:[322,201,689,190,321,332],mobile:51,leds:[[247,228,2,'#c7f4d8'],[276,239,1.8,'#a9dcc6'],[294,208,2,'#b9ebd7'],[267,193,1.8,'#a6e2d1'],[292,254,1.8,'#b6d7bf']]},
 'modern-property-v16.webp':{scene:'property',h:562.5,screen:[367,184,774,179,367,324],mobile:58,leds:[[350,88,3,'#f7d39a'],[375,89,2.5,'#fdd394'],[405,105,3,'#e5b57e'],[445,143,2.5,'#fcd6a0'],[790,199,2,'#f2c27e'],[813,225,3,'#f3bc7a'],[837,228,2,'#efc68b'],[806,269,2,'#ffd598'],[745,14,1.7,'#ed9882']]}
};
/* V17: scene monitor artwork mirrors the currently selected embedded demonstration.
   Read only the existing public DOM/record data; no duplicated computations, no private answer text. */
const q=(sel,ctx=document)=>ctx?.querySelector(sel),qa=(sel,ctx=document)=>Array.from(ctx?.querySelectorAll(sel)||[]);
const txt=(el)=>el?.textContent?.trim()||'';
const ja=()=>document.documentElement.lang?.toLowerCase().startsWith('ja');
const tr=(en,jp)=>ja()?jp:en;
const phase=(sec)=>{const b=q('.v14-steps [aria-current="step"]',sec);return b?Number(b.dataset.v14Action.split(':').pop()):null};
const nativeStage=(sec)=>Number(q('[data-step][aria-current="step"]',sec)?.dataset.step??q('[data-phase].active',sec)?.dataset.phase??-1);
const sceneLabels={
 restaurant:['ShiftFlow','ShiftFlow'],
 server:['InfraWatch','InfraWatch'],
 grocer:['Haul-E','Haul-E'],
 career:['Interview Universe','Interview Universe'],
 analytics:['Time-series research','時系列研究'],
 property:['Tokyo property modeling','東京不動産価格モデリング']
};
function waiting(scene){return {scene,lang:ja()?'ja':'en',ready:false,headline:tr('Open the demo','デモを開く'),summary:tr('Waiting for demo state','デモの状態を待っています')};}
function readDemoState(scene){
 const sec=document.getElementById(scene);if(!sec)return waiting(scene);
 const base={scene,lang:ja()?'ja':'en',ready:true};
 if(scene==='restaurant'){
   const stage=phase(sec),stats=qa('.v14-demo > .v14-stats .v14-stat strong',sec).map(txt);
   if(stage===null||!stats.length)return waiting(scene);
   const time=stage===0?q('[data-v14-input="time"]',sec)?.value:stats[2];
   if(stage===0)return {...base,stage,time,required:stats[0],available:stats[1],headline:tr('Inputs ready','入力条件'),summary:tr(stats[0]+' slots · '+stats[1]+' available',stats[0]+'枠 · 勤務可能'+stats[1]+'人')};
   const roster=qa('.v14-roster .v14-assignment',sec).map(row=>({role:txt(q(':scope > b',row)),slots:qa(':scope > div > span',row).map(el=>({name:txt(el),gap:el.classList.contains('uncovered')}))}));
   return {...base,stage,time,coverage:stats[0],gaps:stats[1],roster,headline:stage===1?tr('Computed allocation','割当計算結果'):tr('Review assignment','割当を確認'),summary:tr(stats[0]+' covered · '+stats[1]+' open',stats[0]+'充足 · '+stats[1]+'不足')};
 }
 if(scene==='server'){
   const stage=phase(sec),sel=q('.v14-incident-select [aria-pressed="true"]',sec);
   const n=sel?Number(sel.dataset.v14Action.split(':')[1]):-1,rec=window.INCIDENT_EVIDENCE?.[n];
   if(stage===null||!rec)return waiting(scene);
   const d=stage===2?rec.recovered:rec.observed,guess=q('.v14-quiz [aria-pressed="true"]',sec),checked=stage===1&&!!q('.v14-box .v14-callout',sec);
   const status=d.activation.status===null?'—':String(d.activation.status),lat=d.activation.duration_ms.toFixed(2)+' ms';
   return {...base,stage,n,caseName:txt(sel),status,latency:lat,baseline:rec.before.activation.duration_ms.toFixed(2)+' ms',gateway:d.gateway_tcp.reachable,registry:d.registry_tcp.reachable,db:d.activation_persisted,request:d.request_id,checked,guess:guess?.dataset.v14Action,correct:checked&&guess?.dataset.v14Action==='guess:'+n,headline:stage===2?tr('Recovery verified','復旧確認済み'):stage===1?tr('Diagnosis review','原因分析'):tr('Recorded incident','記録された障害'),summary:'HTTP '+status+' · '+lat};
 }
 if(scene==='grocer'){
   const stage=nativeStage(sec),result=txt(q('#haul-result',sec));if(stage<0||!result)return waiting(scene);
   return {...base,stage,result,title:txt(q('#haul-title',sec)),headline:stage===0?tr('Recorded inventory','記録在庫'):stage===1?tr('Awaiting confirmation','確認待ち'):tr('Validated inventory','検証済み在庫'),summary:stage===1?tr(result+' proposed · review',result+' 提案 · 確認'):result};
 }
 if(scene==='career'){
   const stage=phase(sec),sel=q('[data-v14-input="role"]',sec);if(stage===null||!sel)return waiting(scene);
   const fields=qa('[data-v14-answer]',sec).map(e=>!!e.value?.trim());
   const completed=fields.reduce((n,x)=>n+Number(x),0);
   return {...base,stage,role:txt(sel.selectedOptions?.[0]),roleKey:sel.value,fields,completed,headline:stage===0?tr('Choose practice question','練習質問を選択'):stage===1?tr('Build structured response','回答を整理'):tr('Check field presence','入力有無を確認'),summary:stage===0?txt(sel.selectedOptions?.[0]):tr(completed+' / 3 fields present',completed+' / 3 項目入力済み')};
 }
 if(scene==='analytics'){
   const model=q('.research-explorer [data-model][aria-pressed="true"]',sec),horizon=q('.research-explorer [data-horizon][aria-pressed="true"]',sec);
   if(!model||!horizon)return waiting(scene);
   return {...base,method:model.dataset.model,horizon:Number(horizon.dataset.horizon),headline:tr('Selected method / horizon','選択した手法・予測期間'),summary:txt(model)+' · '+txt(horizon)};
 }
 if(scene==='property'){
   const el=q('.research-explorer[data-selected-metric]',sec),metric=el?.dataset.selectedMetric;
   if(!metric)return waiting(scene);
   const rows=qa('.research-bar',el).map(r=>({name:txt(q(':scope > div > span',r)),value:txt(q('strong',r)),fill:Math.max(0,Math.min(100,parseFloat(q('i',r)?.style.getPropertyValue('--fill'))||0)),negative:r.classList.contains('negative')}));
   const names={mae:'MAE',rmse:'RMSE',r2:'R²',near:'±10%'};
   return {...base,metric,metricName:names[metric]||metric,rows,headline:tr('Held-out model comparison','テストデータでのモデル比較'),summary:(names[metric]||metric)+' · '+tr('20,027 test records','テスト20,027件')};
 }
 return waiting(scene);
}
function modernScreen(p,g,body,skin){
 const [x1,y1,x2,y2,x3,y3]=g.screen;
 const transform=`matrix(${(x2-x1)/330},${(y2-y1)/330},${(x3-x1)/150},${(y3-y1)/150},${x1},${y1})`;
 return board(p,transform,body,330,150,skin);
}
const modLabel=(label,sub,accent,dim)=>tx(12,17,label,14,accent,'font-weight="800" letter-spacing=".35"')+tx(12,30,sub,9,dim)+path('M12 35H318',dim,.6,'opacity=".75"');
const palette={restaurant:['#36281d','#ffdca1','#c6ab75'],server:['#123344','#a7e1e5','#86b5c0'],grocer:['#143b31','#ddeacb','#a1c4a5'],career:['#382648','#e8d9f0','#c2b2d6'],analytics:['#0d343c','#b5e9d7','#86b3a9'],property:['#30392c','#f4dfb9','#c9c0a2']};
function statTile(x,y,w,label,value,color,fill='#243e46'){
 return rect(x,y,w,44,fill,'rx="4" stroke="'+color+'" stroke-opacity=".30" stroke-width=".7"')+tx(x+9,y+13,label,9,color,'font-weight="650"')+tx(x+9,y+34,value,19,color,'font-weight="800" class="pw-state-number"');
}
function modernStateScreen(p,g,s){
 const [skin,accent,dim]=palette[s.scene],label=modLabel(sceneLabels[s.scene][ja()?1:0].toUpperCase(),s.headline,accent,dim);
 if(!s.ready)return modernScreen(p,g,label+tx(12,81,s.summary,16,accent)+path('M12 99H318',dim,1,'stroke-dasharray="5 15" class="pw-packets"'),skin);
 let content='',secondary='';
 if(s.scene==='restaurant'){
   if(s.stage===0)content=statTile(12,47,97,tr('Fixture time','対象時刻'),s.time,accent,'#493122')+statTile(116,47,97,tr('Demand','必要枠'),s.required,accent,'#493122')+statTile(220,47,98,tr('Available','勤務可能'),s.available,'#bfe2b2','#304335')+
   tx(12,115,tr('Set attendance → run allocation','出勤条件を設定 → 割当実行'),12,accent)+tx(12,134,tr('Fictional single-slot exercise','架空データの単一時間帯デモ'),9,dim);
   else{
     const rows=(s.roster||[]).slice(0,3).map((row,i)=>{const x=12+i*103;return rect(x,46,97,66,'#473222','rx="3"')+tx(x+7,59,row.role,10,accent,'font-weight="800"')+row.slots.slice(0,2).map((slot,j)=>rect(x+7,65+j*20,82,17,slot.gap?'#75423a':'#365941','rx="3" class="pw-state-number"')+tx(x+13,77+j*20,slot.name,11,slot.gap?'#ffcab9':'#d7f1bf','font-weight="800"')).join('')}).join('');
     content=rows+rect(12,120,306,20,s.gaps==='0'?'#304b35':'#57382c','rx="3"')+tx(20,134,s.summary,12,s.gaps==='0'?'#bfe5b4':'#f3c8a9','font-weight="800"');
   }
 }else if(s.scene==='server'){
   const stages=[['GATEWAY',s.gateway],['REGISTRY',s.registry],['DB WRITE',s.db]];
   content=stages.map(([name,ok],i)=>{const x=12+i*103;return rect(x,42,97,35,'#1a4253','rx="3" stroke="#4a8799" stroke-width=".6"')+tx(x+7,55,name,9,'#acd7e1','font-weight="800"')+dot(x+10,66,3,ok?'#8fe0ba':'#ffab88','class="pw-led"')+tx(x+18,69,ok?'OK':'FAIL',10,ok?'#b1e9ca':'#ffb59c','font-weight="800"')}).join('')+
   statTile(12,84,97,'HTTP',s.status,s.status==='200'?'#b4e7bf':'#ffc09d')+
   statTile(116,84,97,tr('Latency','応答時間'),s.latency,'#c8e9e6')+
   rect(220,84,98,44,'#173744','rx="4"')+tx(228,97,tr('Baseline','基準'),9,dim)+tx(228,116,s.baseline,12,accent,'font-weight="800"')+
   tx(12,141,s.stage===1&&s.checked?(s.correct?tr('Evidence match','証拠と一致'):tr('Recheck the evidence','証拠を再確認')):s.stage===2?tr('Fresh request · persistence verified','新規リクエスト · 保存確認'):tr('Recorded local request · not live network','記録済みローカルリクエスト'),9,dim);
   if(s.request)content+=tx(318,141,s.request.slice(0,8),8,dim,'text-anchor="end"');
   // The two secondary monitors display the same real recorded status, without fictional graphs.
   secondary=rect(389,300,91,63,'#113644','rx="2"')+tx(394,312,'HTTP',8,'#93c5c9')+tx(394,337,s.status,19,s.status==='200'?'#a5e6be':'#ffb89e','font-weight="800"')+tx(394,352,s.latency,8,'#b5d9d8')+
   rect(493,302,114,56,'#123b3a','rx="2"')+tx(500,315,'TCP / STORAGE',8,'#a6d1ca')+tx(500,336,s.registry?'REGISTRY OK':'REGISTRY FAIL',9,s.registry?'#b3e4bd':'#ffbf9d','font-weight="700"')+tx(500,349,s.db?'DB WRITE OK':'DB NOT SAVED',9,s.db?'#b3e4bd':'#ffbf9d');
 }else if(s.scene==='grocer'){
   content=rect(12,43,306,96,'#e5e3cf','rx="4"')+tx(23,59,tr('ITEM: ONIONS','品目：玉ねぎ'),10,'#415c48','font-weight="700"')+tx(23,76,tr('Recorded inventory','記録在庫'),10,'#4c6250')+tx(306,76,'360 g',13,'#355741','font-weight="800" text-anchor="end"')+
   path('M23 84H306','#8c9f87',.6,'stroke-dasharray="2 3"');
   if(s.stage===0)content+=tx(23,103,tr('Purchase not yet proposed','購入は未提案'),11,'#527052')+tx(23,123,tr('Current stock · 360 g','現在在庫 · 360 g'),12,'#355741','font-weight="800"');
   else if(s.stage===1)content+=tx(23,102,tr('Proposed change','変更提案'),11,'#566643')+tx(306,102,s.result,14,'#765b39','font-weight="800" text-anchor="end"')+rect(23,111,283,20,'#b3a87e','rx="3"')+tx(31,124,tr('Awaiting user confirmation','ユーザーの確認待ち'),10,'#4f5939','font-weight="700"');
   else content+=tx(23,101,tr('Confirmed purchase','確認済み購入'),11,'#426449')+tx(306,101,'+500 g',13,'#426449','font-weight="800" text-anchor="end"')+rect(23,110,283,21,'#43704f','rx="3"')+tx(31,124,tr('VALIDATED','検証済み'),10,'#e4f0d5','font-weight="800"')+tx(298,126,s.result,16,'#e6f5d7','font-weight="800" text-anchor="end"');
   if(s.stage>=1)secondary=tx(474,385,s.stage===1?s.result:'500 g',11,'#b7e9cf','text-anchor="middle" font-weight="800"');
 }else if(s.scene==='career'){
   const stages=[tr('ROLE','志望分野'),tr('ANSWER','回答'),tr('CHECKLIST','確認')];
   content=stages.map((t,i)=>rect(12+i*103,43,97,24,i===s.stage?'#c5aacd':'#4a3f61','rx="3"')+tx(60+i*103,58,t,10,i===s.stage?'#332948':'#d6c9e5','font-weight="800" text-anchor="middle"')).join('')+
   tx(12,81,tr('Target','志望分野')+': '+s.role,11,accent,'font-weight="700"');
   if(s.stage===0)content+=rect(12,89,306,48,'#d5d0df','rx="3"')+tx(22,107,tr('Role-specific sample prepared','職種別の練習例'),12,'#5b4d74','font-weight="700"')+tx(22,125,tr('Continue to build your response','続けて回答を作成'),10,'#635579');
   else{const labels=[tr('Situation','状況'),tr('Action','行動'),tr('Result','結果')];
   content+=rect(12,89,306,48,'#d5d0df','rx="3"')+labels.map((l,i)=>tx(22,101+i*12,l,9,'#5b4d74','font-weight="700"')+rect(105,94+i*12,169,7,s.fields[i]?'#6c9a88':'#afa7ba','rx="2"')+tx(306,101+i*12,s.fields[i]?'✓':'—',10,s.fields[i]?'#355e4b':'#6f657c','font-weight="800" text-anchor="end"')).join('')+tx(306,81,s.completed+'/3',13,accent,'font-weight="800" text-anchor="end"');}
 }else if(s.scene==='analytics'){
   const isArima=s.method==='arima',method=isArima?'ARIMA (1,2,1)':'VAR (1)';
   content=rect(12,48,96,53,'#1e4c51','rx="4"')+tx(20,63,tr('INPUT','入力'),9,dim)+tx(20,82,isArima?tr('Single series','単変量'):tr('Paired series','2変量'),11,accent,'font-weight="800"')+
   rect(117,48,96,53,'#2d665f','rx="4"')+tx(125,63,tr('METHOD','手法'),9,dim)+tx(125,82,method,10,accent,'font-weight="800"')+
   rect(222,48,96,53,'#1e4c51','rx="4"')+tx(230,63,tr('HORIZON','予測期間'),9,dim)+tx(230,82,tr(s.horizon+' days',s.horizon+'日'),13,accent,'font-weight="800"')+
   path('M16 106H314','#82bfa7',1.8,'stroke-dasharray="4 17" class="pw-packets"')+
   tx(12,125,'MAE / RMSE',12,accent,'font-weight="700"')+tx(318,140,tr('Method walkthrough · no forecast values','手法解説・架空の数値なし'),8.5,dim,'text-anchor="end"');
   secondary=rect(194,272,73,49,'#133d3e','rx="2"')+tx(198,283,'MODEL',7,'#b6d9cf')+tx(198,296,isArima?'ARIMA':'VAR',11,'#afdcc7','font-weight="800"')+tx(198,309,tr(s.horizon+' days',s.horizon+'日'),8,'#a0c3bb');
 }else if(s.scene==='property'){
   const labels=[tr('Median','中央値'),tr('Linear','線形'),tr('Tree','決定木'),tr('Forest','森林')],unit=s.metric==='mae'||s.metric==='rmse'?tr('JPY millions','百万円'):'';
   content=tx(12,48,s.metricName+(unit?' · '+unit:''),11,accent,'font-weight="800"')+
   (s.rows||[]).slice(0,4).map((r,i)=>{const y=56+i*18;return tx(12,y+11,labels[i]||r.name,10,accent,'font-weight="600"')+rect(79,y,163,12,'#434c38','rx="2"')+rect(79,y,Math.max(1.5,163*r.fill/100),12,r.negative?'#cd927e':i===3?'#bce3ad':'#9fbf96','rx="2" class="pw-state-number"')+tx(318,y+10,r.value,10,accent,'text-anchor="end" font-weight="800"')}).join('')+
   tx(12,140,tr('Reported historical test results · 20,027 held out','過去のテスト結果 · 20,027件'),8.6,dim);
 }
 return modernScreen(p,g,label+content,skin)+secondary;
}
function modernAmbient(p,g,col){
 return (g.leds||[]).map((a,i)=>dot(a[0],a[1],a[2]||2,a[3]||col,`class="pw-led" ${delays(i,.17)}`)).join('');
}
function roomAmbient(p,g){
 if(g.scene==='restaurant')return `<ellipse cx="128" cy="400" rx="52" ry="26" fill="url(#${p}-amber)" class="pw-warm-glow"/>`+
 ['M152 395C122 369 187 343 173 310S161 282 181 264','M166 389C191 365 146 342 173 318S188 281 168 265','M126 389C159 363 117 349 143 322'].map((d,i)=>path(d,'#f0e1d1',7-i*1.5,`stroke-linecap="round" filter="url(#${p}-soft)" class="pw-steam" ${delays(i,.8)}`)).join('');
 if(g.scene==='server')return modernAmbient(p,g,'#9bdac9');
 if(g.scene==='grocer')return path('M295 305L360 305 348 339 285 339Z','#8be6bf',1.5,'stroke-dasharray="5 15" class="pw-packets" opacity=".4"')+modernAmbient(p,g,'#a5e4b9');
 if(g.scene==='career')return path('M688 395L757 384M700 399L768 388','#e1d2bc',1.6,'stroke-linecap="round" pathLength="100" class="pw-paper-mark" opacity=".6"')+`<ellipse cx="809" cy="238" rx="50" ry="24" fill="url(#${p}-amber)" class="pw-warm-glow" opacity=".5"/>`+modernAmbient(p,g,'#cfbae8');
 if(g.scene==='analytics')return modernAmbient(p,g,'#98cbb9');
 if(g.scene==='property')return path('M316 411L366 412 392 429 353 447 303 435Z','#f7d78a',1.8,'stroke-linejoin="round" pathLength="100" class="pw-map-trace"')+path('M470 416L517 418 533 437 503 455 463 446 449 429Z','#a9e5d0',1.8,'stroke-linejoin="round" pathLength="100" class="pw-map-trace pw-wave2"')+modernAmbient(p,g,'#c9d5a7');
 return '';
}
function modernArt(p,g,s) {return `<g class="pw-reactive-content">${modernStateScreen(p,g,s)}</g>`+roomAmbient(p,g)}


const artwork={restaurant,server,grocer,career,analytics,property,skills,library,about};
function defs(p){return `<defs><linearGradient id="${p}-glass" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#fff" stop-opacity=".11"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#071720" stop-opacity=".45"/></linearGradient><filter id="${p}-soft"><feGaussianBlur stdDeviation="3.8"/></filter><radialGradient id="${p}-amber"><stop stop-color="#f9cb87" stop-opacity=".44"/><stop offset="1" stop-color="#f7bc72" stop-opacity="0"/></radialGradient><radialGradient id="${p}-blue"><stop stop-color="#a6ddec" stop-opacity=".44"/><stop offset="1" stop-color="#9bcddc" stop-opacity="0"/></radialGradient></defs>`;}
const state=new WeakMap();
function sceneFor(bg){
 const str=bg.style.backgroundImage||'';
 for(const [media,g] of Object.entries(MODERN))if(str.includes(media))return {scene:g.scene,media,modern:g};
 for(const [media,scene] of Object.entries(sceneByImage))if(str.includes(media))return {scene,media,modern:null};
 return null;
}
function create(bg,info){
 const scene=info?.scene,media=info?.media,modern=info?.modern;
 let old=state.get(bg);if(old?.media===media&&old?.scene===scene)return;
 if(old?.svg)old.svg.remove();
 if(!scene){bg.removeAttribute('data-project-world');bg.removeAttribute('data-project-world-style');state.delete(bg);return}
 const svg=document.createElementNS(N,'svg'),p='pw-'+bg.id+'-'+scene;
 const size=modern?[1000,modern.h]:(scene==='about'?[1672,941]:[764,508]);
 svg.setAttribute('viewBox','0 0 '+size.join(' '));svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('class','project-world-art');
 const initial=modern?readDemoState(scene):null;
 svg.innerHTML=defs(p)+(modern?modernArt(p,modern,initial):artwork[scene](p));
 if(initial)svg.setAttribute('data-pw-sync-state',String(initial.stage??initial.metric??initial.method??''));
 bg.setAttribute('data-project-world',scene);bg.setAttribute('data-project-world-style',modern?'modern':'legacy');
 if(modern)bg.style.setProperty('--pw-modern-x',modern.mobile+'%');
 else bg.style.removeProperty('--pw-modern-x');
 bg.append(svg);state.set(bg,{scene,media,svg,w:size[0],h:size[1],modern,p,signature:initial?JSON.stringify(initial):''});
}
function percent(pos,fallback=.5){if(!pos)return fallback;const p=parseFloat(pos);if(pos.endsWith('%')&&Number.isFinite(p))return p/100;if(pos==='left'||pos==='top')return 0;if(pos==='right'||pos==='bottom')return 1;return fallback}
function position(bg){
 const s=state.get(bg);if(!s)return;
 const w=bg.clientWidth,h=bg.clientHeight;if(!w||!h)return;
 const cs=getComputedStyle(bg),size=cs.backgroundSize.split(',')[0].trim();
 const scale=size==='contain'?Math.min(w/s.w,h/s.h):size.startsWith('auto 100%')?h/s.h:size.startsWith('100% auto')?w/s.w:Math.max(w/s.w,h/s.h);
 const iw=s.w*scale,ih=s.h*scale,x=percent(cs.backgroundPositionX),y=percent(cs.backgroundPositionY);
 Object.assign(s.svg.style,{width:iw+'px',height:ih+'px',left:(w-iw)*x+'px',top:(h-ih)*y+'px'});
}
const projectRooms=new Set(['restaurant','server','grocer','career','analytics','property']);
const ribbon=document.createElement('div');
ribbon.className='pw-live-ribbon';ribbon.setAttribute('role','status');ribbon.setAttribute('aria-live','polite');ribbon.setAttribute('aria-atomic','true');ribbon.hidden=true;
const ribbonHead=document.createElement('small'),ribbonTitle=document.createElement('b'),ribbonValue=document.createElement('span');ribbon.append(ribbonHead,ribbonTitle,ribbonValue);root.append(ribbon);
let ribbonSignature='';
function syncRoom(){
 const scene=root.dataset.scene,active=projectRooms.has(scene)&&!root.classList.contains('travelling');
 if(active){if(root.dataset.pwProjectRoom!==scene)root.dataset.pwProjectRoom=scene}else if(root.hasAttribute('data-pw-project-room'))root.removeAttribute('data-pw-project-room');
 ribbon.hidden=!active||root.hidden;
 if(!active)return null;
 const d=readDemoState(scene),s=[d.lang,d.headline,d.summary,scene].join('|');
 if(ribbonSignature!==s){ribbonSignature=s;ribbonHead.textContent=tr('SYNCHRONIZED DEMO','デモ連動');ribbonTitle.textContent=d.headline;ribbonValue.textContent=d.summary}
 return d;
}
function syncLayer(bg,data){
 const layer=state.get(bg);if(!layer?.modern||!data||data.scene!==layer.scene)return;
 const signature=JSON.stringify(data);if(signature===layer.signature)return;
 const content=layer.svg.querySelector('.pw-reactive-content');if(!content)return;
 content.innerHTML=modernStateScreen(layer.p,layer.modern,data);
 layer.signature=signature;
 layer.svg.setAttribute('data-pw-sync-state',String(data.stage??data.metric??data.method??''));
}
let raf=0;
function refresh(){raf=0;const d=syncRoom();layers.forEach(bg=>{create(bg,sceneFor(bg));position(bg);syncLayer(bg,d)});}

function schedule(){if(!raf)raf=requestAnimationFrame(refresh)}
layers.forEach(bg=>new MutationObserver(schedule).observe(bg,{attributes:true,attributeFilter:['style','class']}));
new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['class','hidden','data-scene']});
if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(schedule);layers.forEach(bg=>ro.observe(bg));ro.observe(root)}
for(const key of projectRooms){const sec=document.getElementById(key);if(!sec)continue;
 new MutationObserver(schedule).observe(sec,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed','aria-current','class','data-selected-metric','hidden','value','selected','checked']});
 sec.addEventListener('input',schedule,{passive:true});sec.addEventListener('change',schedule,{passive:true});
}
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
window.addEventListener('resize',schedule,{passive:true});
window.addEventListener('orientationchange',schedule,{passive:true});
document.addEventListener('visibilitychange',()=>root.classList.toggle('pw-page-paused',document.hidden));
refresh();
})();
