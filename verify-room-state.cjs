const fs=require('fs'),vm=require('vm'),assert=require('assert');
const E=(textContent='',dataset={},extra={})=>Object.assign({textContent,dataset,style:{},classList:{contains:()=>false},querySelector:()=>null,querySelectorAll:()=>[],setAttribute(){},append(){},addEventListener(){},hasAttribute(){return false}},extra);
const MapNode=(one={},many={})=>E('',{}, {querySelector:s=>one[s]??null,querySelectorAll:s=>many[s]??[]});
const sections={};
const wg=E('',{}, {dataset:{scene:'restaurant'}});
const doc={documentElement:E('',{}, {lang:'en'}),querySelector:s=>s==='#world'?wg:null,getElementById:id=>sections[id]??(['bg1','bg2'].includes(id)?E():null),createElement:()=>E(),addEventListener(){}};
const context={document:doc,window:{addEventListener(){}},MutationObserver:class{observe(){}},requestAnimationFrame:()=>0,console};
vm.createContext(context);
vm.runInContext(fs.readFileSync('incident-evidence.js','utf8'),context);
let source=fs.readFileSync('project-world-v17.js','utf8');
assert(source.includes('refresh();\n})();'));
source=source.replace('refresh();\n})();','globalThis.api={readDemoState,modernStateScreen,MODERN,sceneLabels};\n})();');
vm.runInContext(source,context);
const {readDemoState,modernStateScreen,MODERN}=context.api;
const B=stage=>E('',{v14Action:'stage:'+stage});
const render=(scene,state)=>{const meta=Object.values(MODERN).find(m=>m.scene===scene);return modernStateScreen('test-'+scene,meta,state)};
// ShiftFlow: actual 4/6 result, two unassigned positions.
let role=(r,workers)=>MapNode({':scope > b':E(r)},{':scope > div > span':workers.map(w=>E(w,{}, {classList:{contains:(c)=>c==='uncovered'&&w==='GAP'}}))});
sections.restaurant=MapNode({'.v14-steps [aria-current="step"]':B(1)},{'.v14-demo > .v14-stats .v14-stat strong':['4 / 6','2','12:00'].map(s=>E(s)),'.v14-roster .v14-assignment':[role('Kitchen',['W08','W06']),role('Counter',['W09','W07']),role('Handoff',['GAP','GAP'])]});
let s=readDemoState('restaurant');assert.equal(s.coverage,'4 / 6');assert.equal(s.gaps,'2');assert.equal(s.roster[2].slots[0].gap,true);assert(render('restaurant',s).includes('4 / 6 covered'));assert(render('restaurant',s).includes('W08'));
// Exact test evidence from repository: locked SQLite incident vs recovery.
sections.server=MapNode({'.v14-steps [aria-current="step"]':B(1),'.v14-incident-select [aria-pressed="true"]':E('Database write blocked',{v14Action:'incident:1'}),'.v14-quiz [aria-pressed="true"]':E('',{v14Action:'guess:1'}),'.v14-box .v14-callout':E('Correct evidence match')});
s=readDemoState('server');assert.equal(s.status,'503');assert.equal(s.latency,'155.55 ms');assert.equal(s.db,false);assert(s.correct);assert(render('server',s).includes('155.55 ms'));
sections.server=MapNode({'.v14-steps [aria-current="step"]':B(2),'.v14-incident-select [aria-pressed="true"]':E('Database write blocked',{v14Action:'incident:1'})});
s=readDemoState('server');assert.equal(s.status,'200');assert.equal(s.latency,'3.54 ms');assert.equal(s.db,true);assert(render('server',s).includes('DB WRITE OK'));
// Native Haul-E recorded replay: do not prematurely display validated inventory.
sections.grocer=MapNode({'[data-step][aria-current="step"]':E('',{step:'1'}),'#haul-result':E('+500 g'),'#haul-title':E('Review proposed update')});
s=readDemoState('grocer');assert.equal(s.stage,1);assert(render('grocer',s).includes('Awaiting user confirmation'));assert(!render('grocer',s).includes('860 g'));
sections.grocer=MapNode({'[data-step][aria-current="step"]':E('',{step:'2'}),'#haul-result':E('860 g'),'#haul-title':E('Inventory validation')});
s=readDemoState('grocer');assert(render('grocer',s).includes('860 g'));
// Interview: user text never copied into SVG, just boolean presence.
sections.career=MapNode({'.v14-steps [aria-current="step"]':B(2),'[data-v14-input="role"]':E('',{}, {value:'infrastructure',selectedOptions:[E('Infrastructure')]})},{'[data-v14-answer]':[E('',{}, {value:'DO NOT COPY THIS'}),E('',{}, {value:'sample action'}),E('',{}, {value:''})]});
s=readDemoState('career');assert.equal(s.completed,2);const career=render('career',s);assert(career.includes('2/3'));assert(!career.includes('DO NOT COPY THIS'));
// Forecasting method and horizon exact, no invented prediction curves.
sections.analytics=MapNode({'.research-explorer [data-model][aria-pressed="true"]':E('VAR (1)',{model:'var'}),'.research-explorer [data-horizon][aria-pressed="true"]':E('15 days',{horizon:'15'})});
s=readDemoState('analytics');assert.equal(s.horizon,15);assert(render('analytics',s).includes('VAR (1)'));assert(render('analytics',s).includes('15 days'));
const metricRow=(name,value,fill,negative)=>MapNode({':scope > div > span':E(name),'strong':E(value),'i':E('',{}, {style:{getPropertyValue:()=>fill}})});
const box=E('',{selectedMetric:'mae'}, {querySelectorAll:selector=>selector==='.research-bar'?[metricRow('Median','¥31.272M','100%'),metricRow('Linear','¥19.007M','60.78%'),metricRow('Tree','¥15.148M','48.44%'),metricRow('Forest','¥14.125M','45.17%')]:[]});
sections.property=MapNode({'.research-explorer[data-selected-metric]':box});
s=readDemoState('property');assert.equal(s.rows[3].value,'¥14.125M');assert(render('property',s).includes('¥14.125M'));
doc.documentElement.lang='ja';
s=readDemoState('property');assert(render('property',s).includes('テストデータ'));
console.log('Nine state/monitor checks passed; exact local evidence values, privacy, bilingual and stage boundaries.');
