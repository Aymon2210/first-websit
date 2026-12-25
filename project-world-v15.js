/* Scene-specific animated art mounted within the original photographic background layers.
   No external assets, network requests, or motion dependencies. All screen overlays are illustrative. */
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
const artwork={restaurant,server,grocer,career,analytics,property,skills,library,about};
function defs(p){return `<defs><linearGradient id="${p}-glass" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#fff" stop-opacity=".11"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#071720" stop-opacity=".45"/></linearGradient><filter id="${p}-soft"><feGaussianBlur stdDeviation="3.8"/></filter><radialGradient id="${p}-amber"><stop stop-color="#f9cb87" stop-opacity=".44"/><stop offset="1" stop-color="#f7bc72" stop-opacity="0"/></radialGradient><radialGradient id="${p}-blue"><stop stop-color="#a6ddec" stop-opacity=".44"/><stop offset="1" stop-color="#9bcddc" stop-opacity="0"/></radialGradient></defs>`;}
const state=new WeakMap();
function sceneFor(bg){const str=bg.style.backgroundImage||'';for(const [filename,scene] of Object.entries(sceneByImage))if(str.includes(filename))return scene;return null}
function create(bg,scene){
 let old=state.get(bg);if(old?.scene===scene)return;
 if(old?.svg)old.svg.remove();
 if(!scene){bg.removeAttribute('data-project-world');state.delete(bg);return}
 const svg=document.createElementNS(N,'svg'),p='pw-'+bg.id+'-'+scene;
 const size=scene==='about'?[1672,941]:[764,508];
 svg.setAttribute('viewBox','0 0 '+size.join(' '));svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('class','project-world-art');
 svg.innerHTML=defs(p)+artwork[scene](p);
 bg.setAttribute('data-project-world',scene);
 bg.append(svg);state.set(bg,{scene,svg,w:size[0],h:size[1]});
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
let raf=0;
function refresh(){raf=0;layers.forEach(bg=>{create(bg,sceneFor(bg));position(bg)});}
function schedule(){if(!raf)raf=requestAnimationFrame(refresh)}
layers.forEach(bg=>new MutationObserver(schedule).observe(bg,{attributes:true,attributeFilter:['style','class']}));
new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['class','hidden','data-scene']});
if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(schedule);layers.forEach(bg=>ro.observe(bg));ro.observe(root)}
window.addEventListener('resize',schedule,{passive:true});
window.addEventListener('orientationchange',schedule,{passive:true});
document.addEventListener('visibilitychange',()=>root.classList.toggle('pw-page-paused',document.hidden));
refresh();
})();
