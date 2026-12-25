/* Independent accessible demo enhancement, after portfolio-journey-v13 (no dependencies). */
(()=>{
"use strict";
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
let lang=document.documentElement.lang==="ja"?"ja":"en";
const fixture={"slots":["11:00","11:30","12:00","12:30","13:00","13:30"],"roles":["kitchen","counter","handoff"],"workers":[{"id":"W01","skills":["kitchen","handoff"],"available":["11:00","11:30","12:00","12:30","13:00","13:30"],"max_slots":5,"max_consecutive":3},{"id":"W02","skills":["counter","handoff"],"available":["11:00","11:30","12:00","12:30","13:00","13:30"],"max_slots":5,"max_consecutive":3},{"id":"W03","skills":["kitchen","counter"],"available":["11:00","11:30","12:00","12:30","13:00","13:30"],"max_slots":5,"max_consecutive":3},{"id":"W04","skills":["handoff"],"available":["11:00","11:30","12:00","12:30","13:00","13:30"],"max_slots":4,"max_consecutive":3},{"id":"W05","skills":["kitchen","counter"],"available":["11:30","12:00","12:30","13:00"],"max_slots":4,"max_consecutive":3},{"id":"W06","skills":["kitchen","handoff"],"available":["12:00","12:30","13:00","13:30"],"max_slots":4,"max_consecutive":3},{"id":"W07","skills":["counter","handoff"],"available":["11:00","11:30","12:00","12:30"],"max_slots":4,"max_consecutive":3},{"id":"W08","skills":["kitchen","handoff"],"available":["11:00","11:30","12:00","12:30","13:00","13:30"],"max_slots":4,"max_consecutive":3},{"id":"W09","skills":["counter","handoff"],"available":["12:00","12:30","13:00"],"max_slots":3,"max_consecutive":3}],"demand":{"11:00":{"kitchen":1,"counter":1,"handoff":1},"11:30":{"kitchen":1,"counter":1,"handoff":1},"12:00":{"kitchen":2,"counter":2,"handoff":2},"12:30":{"kitchen":2,"counter":2,"handoff":2},"13:00":{"kitchen":1,"counter":1,"handoff":1},"13:30":{"kitchen":1,"counter":1,"handoff":1}}};
const pick=(en,ja)=>lang==="ja"?ja:en;
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const text=(en,ja,cls="")=>'<span class="'+cls+'" data-v14-en="'+safe(en)+'" data-v14-ja="'+safe(ja)+'">'+safe(pick(en,ja))+'</span>';
const btn=(action,en,ja,cls="")=>'<button type="button" data-v14-action="'+action+'" class="'+cls+'">'+text(en,ja)+'</button>';
const lab=(en,ja)=>text(en,ja,"v14-eyebrow");
const labels={restaurant:[["Set inputs","入力条件"],["Run allocation","割当実行"],["Review result","結果確認"]],server:[["Collect evidence","証拠収集"],["Diagnose","原因分析"],["Verify recovery","復旧確認"]],career:[["Choose question","質問選択"],["Build answer","回答作成"],["Review checklist","確認リスト"]]};
const state={restaurant:{stage:0,time:"12:00",absent:new Set(),run:false},server:{stage:0,incident:1,selection:null,checked:false},career:{stage:0,role:"operations",answer:["","",""]}};
const panels={},timers={};
const roleNames={kitchen:["Kitchen","キッチン"],counter:["Counter","カウンター"],handoff:["Handoff","受け渡し"]};
const pair=x=>pick(x[0],x[1]);
function solveShift(time,absent){
  const required=fixture.roles.flatMap(role=>Array.from({length:fixture.demand[time][role]},(_,i)=>({role,position:i+1})));
  const available=fixture.workers.filter(w=>w.available.includes(time)&&!absent.has(w.id));
  // Exact maximum bipartite matching for a single fixture time slot, not cross-slot scheduling.
  const assigned=new Map();
  function assign(slotIndex,visited){
    const slot=required[slotIndex];
    for(const w of available){
      if(!w.skills.includes(slot.role)||visited.has(w.id))continue;
      visited.add(w.id);
      if(!assigned.has(w.id)||assign(assigned.get(w.id),visited)){assigned.set(w.id,slotIndex);return true}
    }
    return false;
  }
  required.forEach((_,i)=>assign(i,new Set()));
  const entries=required.map((slot,i)=>({...slot,worker:[...assigned.entries()].find(([,idx])=>idx===i)?.[0]||null}));
  return {entries,available,covered:entries.filter(x=>x.worker).length,total:required.length};
}
function controls(key){
  const s=state[key],steps=labels[key];
  return '<div class="v14-steps" aria-label="'+pick("Walkthrough steps","手順")+'">'+steps.map((x,i)=>'<button type="button" data-v14-action="stage:'+i+'" aria-current="'+(s.stage===i?"step":"false")+'" class="'+(s.stage===i?"active":s.stage>i?"complete":"")+'"><i>'+(s.stage>i?"✓":String(i+1))+'</i>'+text(x[0],x[1])+'</button>').join("")+'</div>';
}
function footer(key){
  let s=state[key],playing=!!timers[key];
  const next=key==="restaurant"&&s.stage===0?["Run allocation","割当を実行"]:key==="server"&&s.stage===1?["Verify recovery","復旧を確認"]:key==="career"&&s.stage===1?["Review my response","回答を確認"]:["Next step","次へ"];
  return '<div class="v14-footer">'+btn("restart","Restart","最初から","v14-reset")+btn(playing?"pause":"replay",playing?"Pause replay":"Replay walkthrough",playing?"再生を停止":"手順を再生","v14-replay")+(s.stage<2?btn("next",next[0],next[1],"v14-primary"):btn("restart","Try another run","もう一度試す","v14-primary"))+'</div>';
}
function sectionHeading(en,ja,detailEn,detailJa){
 return '<div class="v14-head"><div>'+lab("INTERACTIVE WORKBENCH","操作デモ")+'<h2>'+text(en,ja)+'</h2><p>'+text(detailEn,detailJa)+'</p></div><i aria-hidden="true">●</i></div>';
}
function stat(en,ja,val,mod=""){return '<div class="v14-stat '+mod+'">'+text(en,ja)+'<strong>'+safe(val)+'</strong></div>'}
function shiftHTML(){
 const s=state.restaurant,m=solveShift(s.time,s.absent),holes=m.total-m.covered;let body="";
 if(s.stage===0){
   body= '<div class="v14-box"><div class="v14-field"><label for="v14-time">'+text("Fixture time","対象時刻")+'</label><select id="v14-time" data-v14-input="time">'+fixture.slots.map(t=>'<option '+(t===s.time?"selected":"")+'>'+t+'</option>').join("")+'</select></div><p class="v14-muted">'+text("Choose workers who are absent. Unavailable workers at this time are excluded automatically.","欠勤者を選択してください。対象時刻に勤務できない従業員は自動的に除外されます。")+'</p><div class="v14-worker-list">'+fixture.workers.map(w=>{
 const available=w.available.includes(s.time);return '<label class="v14-worker '+(!available?"unavailable":"")+'"><input type="checkbox" data-v14-absent="'+w.id+'" '+(s.absent.has(w.id)?"checked ":"")+(!available?"disabled":"")+'><div><b>'+w.id+'</b><small>'+w.skills.map(r=>pair(roleNames[r])).join(" / ")+'</small></div>'+text(available?"Absent?":"Off shift",available?"欠勤？":"勤務時間外","v14-worker-state")+'</label>'
 }).join("")+'</div><div class="v14-preset">'+btn("clearAbsence","All scheduled present","欠勤なし")+btn("absencePreset","Mark W01–W05 absent","W01〜W05を欠勤に")+'</div></div><div class="v14-stats">'+stat("Required worker-slots","必要枠",m.total)+stat("Available crew","勤務可能人数",m.available.length)+'</div>';
 }else{
   const rows=fixture.roles.map(role=>'<div class="v14-assignment"><b>'+pair(roleNames[role])+'</b><div>'+m.entries.filter(x=>x.role===role).map(x=>'<span class="'+(x.worker?"covered":"uncovered")+'">'+safe(x.worker||pick("GAP","不足"))+'</span>').join("")+'</div></div>').join("");
   body='<div class="v14-stats">'+stat("Covered positions","充足枠",m.covered+" / "+m.total,"good")+stat("Uncovered positions","未充足枠",holes,holes?"bad":"good")+stat("Fixture time","対象時刻",s.time)+'</div><div class="v14-box">'+lab("Qualified assignment","有資格者の割当")+'<div class="v14-roster">'+rows+'</div><p class="v14-muted">'+text("Calculated in your browser: maximize coverage with one worker per slot; workers can only perform qualified roles and must be available.","ブラウザー内で計算：1人1枠、資格と勤務可能時間を守り、充足枠を最大化します。")+'</p></div>';
   if(s.stage===2)body+='<div class="v14-callout">'+text(holes?"Review uncovered positions. A shortage remains explicit; no unqualified worker is assigned.":"Every required position has an eligible worker in this time slice.",holes?"未充足枠を確認してください。不足を明示し、資格のない従業員は割り当てません。":"この時間帯の必要枠はすべて有資格者で充足しています。")+'</div><details class="v14-box"><summary>'+text("Original recorded results (separate fixtures)","既存の記録結果（別のケース）")+'</summary><div class="v14-stats">'+stat("Normal fixture","通常時","9/9")+stat("Rush + 3 absences","繁忙時＋3人欠勤","7/16","bad")+'</div><p class="v14-muted">'+text("These are documented replay results, not outputs of this single-slot sandbox. The full ShiftFlow app handles break and multi-slot constraints.","上記は記録済みの再現結果で、この単一時間帯デモの出力ではありません。完全版は休憩と複数時間帯の制約も扱います。")+'</p></details>';
 }
 return sectionHeading("Build a shift plan","シフト割当を試す","A single-time-slice exercise using the real fictional lunch fixture. Change attendance, run the matching algorithm and inspect uncovered roles.","実際の架空ランチ用データを使う単一時間帯の演習。出勤状況を変え、割当を計算し、不足枠を確認できます。")+controls("restaurant")+body+'<p class="v14-note">'+text("Local sample only. Uses examples/lunch.json (not employee data); one-slot maximum matching, not the full multi-slot optimizer. See source and the live app for complete constraints.","ローカルサンプルのみ。examples/lunch.json（実従業員データではありません）に基づく1時間帯の最大マッチングで、完全版の複数時間帯最適化とは異なります。")+'</p>'+footer("restaurant");
}
const cases=[["Registry process terminated","レジストリ停止"],["Database write blocked","DB書き込みロック"],["Slow registry requests","レジストリ処理遅延"]];
const diagnoses=[["Registry unreachable","レジストリ到達不可"],["Database write lock","DB書き込みロック"],["Registry processing latency","レジストリ処理遅延"]];
function infraHTML(){
 const s=state.server,r=window.INCIDENT_EVIDENCE?.[s.incident];if(!r)return sectionHeading("Evidence unavailable","証拠を読み込めません","Load incident-evidence.js first.","incident-evidence.js を先に読み込んでください。");
 const p=s.stage===2?r.recovered:r.observed;let body='<div class="v14-incident-select">'+cases.map((c,i)=>'<button type="button" data-v14-action="incident:'+i+'" aria-pressed="'+(i===s.incident)+'" class="'+(i===s.incident?"active":"")+'">'+text(c[0],c[1])+'</button>').join("")+'</div>';
 body+='<div class="v14-topology"><div><small>GATEWAY TCP</small><strong class="'+(p.gateway_tcp.reachable?"good":"bad")+'">'+pick(p.gateway_tcp.reachable?"REACHABLE":"UNREACHABLE",p.gateway_tcp.reachable?"到達可能":"到達不可")+'</strong></div><span aria-hidden="true">→</span><div><small>REGISTRY TCP</small><strong class="'+(p.registry_tcp.reachable?"good":"bad")+'">'+pick(p.registry_tcp.reachable?"REACHABLE":"UNREACHABLE",p.registry_tcp.reachable?"到達可能":"到達不可")+'</strong></div><span aria-hidden="true">→</span><div><small>DB WRITE</small><strong class="'+(p.activation_persisted?"good":"bad")+'">'+pick(p.activation_persisted?"VERIFIED":"NOT SAVED",p.activation_persisted?"確認済":"未保存")+'</strong></div></div><div class="v14-stats">'+stat("Activation HTTP","HTTPステータス",p.activation.status??"—",p.activation.status===200?"good":"bad")+stat("Latency","応答時間",p.activation.duration_ms.toFixed(2)+" ms",p.activation.duration_ms>300?"bad":"")+stat("Baseline","基準",r.before.activation.duration_ms.toFixed(2)+" ms")+'</div>';
 const max=Math.max(r.before.activation.duration_ms,r.observed.activation.duration_ms,r.recovered.activation.duration_ms,1);
 body+='<div class="v14-box">'+lab("Recorded comparison","記録データ比較")+'<div class="v14-latencies">'+[["Baseline","基準",r.before],["Incident","障害",r.observed],["Recovery","復旧",r.recovered]].map((x,i)=>'<div><b>'+text(x[0],x[1])+'</b><i><em style="width:'+Math.max(2,x[2].activation.duration_ms/max*100).toFixed(1)+'%" class="'+(i===1?"fault":"")+'"></em></i><span>'+x[2].activation.duration_ms.toFixed(2)+' ms</span></div>').join("")+'</div></div>';
 body+='<div class="v14-logs"><div>'+lab("Correlated request log","関連ログ")+'<code>'+safe(p.request_id)+'</code></div><pre>'+safe(p.trace.map(t=>t.service+" | "+t.operation+" | "+t.status+" | "+t.duration_ms+" ms"+(t.error?" | "+t.error:"")+(t.db_write_ms!==undefined?" | DB "+t.db_write_ms+" ms":"")).join("\n"))+'</pre></div>';
 if(s.stage===0)body+='<div class="v14-callout">'+text("Read TCP, HTTP, latency, persistence and the matching request ID. Which layer likely failed?","TCP、HTTP、応答時間、保存の有無、リクエストIDを照合し、障害層を考えてください。")+'</div>';
 if(s.stage===1){body+='<div class="v14-box">'+lab("Your diagnosis","原因を選ぶ")+'<div class="v14-quiz">'+diagnoses.map((d,i)=>'<button type="button" data-v14-action="guess:'+i+'" aria-pressed="'+(s.selection===i)+'" class="'+(s.selection===i?"active":"")+'">'+text(d[0],d[1])+'</button>').join("")+'</div>'+btn("checkDiagnosis","Check against recorded evidence","記録証拠と照合する","v14-primary")+(s.checked?'<div class="v14-callout"><b>'+text(s.selection===s.incident?"Correct evidence match":"Recheck the evidence",s.selection===s.incident?"証拠と一致":"証拠を再確認")+'</b><p>'+safe(r.observed.diagnosis.evidence.join(" "))+'</p><p>'+safe(r.observed.diagnosis.next_step)+'</p></div>':'')+'</div>'}
 if(s.stage===2)body+='<div class="v14-callout good"><b>'+text("Recovery verified by a new request","新規リクエストで復旧確認")+'</b><p>'+text("Controlled fault removed; HTTP response returned to 200 and database persistence was independently verified.","制御された障害を解除。HTTP 200 とDB保存を独立に確認しました。")+'</p><details><summary>'+text("View the exact controlled fault","実施した障害条件")+'</summary>'+safe(r.controlled_fault)+'</details></div>';
 return sectionHeading("Incident response desk","障害対応コンソール","Investigate real recorded local evidence. Select a measured incident, identify its cause, then inspect the separate recovery request.","実際に記録したローカル証拠を調査。障害を選び、原因を分析し、復旧時の別リクエストを確認します。")+controls("server")+body+'<p class="v14-note">'+text("Real measurements from isolated local Python/SQLite processes using synthetic requests. This viewer replays records, not live production traffic. Exact log tokens and measured values are unchanged.","隔離したローカルPython/SQLite環境の架空リクエストによる実測値。記録の再現であり、本番通信ではありません。ログと数値は元の記録と同一です。")+'</p>'+footer("server");
}
const roleQuestions={operations:{name:["Operations","業務運用"],question:["Describe a time you helped a team under pressure.","プレッシャーの中でチームを支えた経験を説明してください。"],sample:[["During a fictional lunch rush, a handoff station became a bottleneck.","架空の昼食時の繁忙で受け渡し工程がボトルネックになりました。"],["I identified the crowded station, moved eligible crew and communicated priorities.","混雑箇所を特定し、有資格者を再配置して優先順位を共有しました。"],["The team could focus on the priority handoff. I would measure order delays to check improvement.","チームが優先工程に集中できました。改善確認には待ち時間を計測します。"]]},infrastructure:{name:["Infrastructure","インフラ"],question:["Describe how you would investigate an unreliable service.","不安定なサービスの調査方法を説明してください。"],sample:[["A fictional service accepted TCP but returned HTTP 503.","架空サービスはTCP接続可能でもHTTP 503を返しました。"],["I compared dependency probes and matched logs by request ID.","依存サービスのプローブとリクエストIDに紐づくログを照合しました。"],["I would verify a fresh HTTP 200 and successful database persistence after the fix.","修正後に新規HTTP 200とDB保存成功を確認します。"]]},business:{name:["Business & data","ビジネス・データ"],question:["Describe a decision that could benefit from comparing evidence.","複数の証拠を比較することで改善できる意思決定を説明してください。"],sample:[["A fictional team needed to compare two forecasting methods.","架空のチームが2つの予測方法を比較する必要がありました。"],["I kept the evaluation period consistent and compared each method against a baseline.","評価期間を統一し、それぞれの方法を基準モデルと比較しました。"],["I would report the comparison, assumptions, limitations and measurement rather than overstate accuracy.","精度を誇張せず、比較結果と前提、限界、評価方法を報告します。"]]}};
function careerHTML(){
 const s=state.career,r=roleQuestions[s.role];let body='<div class="v14-box">'+lab("Role / CV tailoring preview","志望分野・CV調整プレビュー")+'<div class="v14-field"><label for="v14-role">'+text("Target role","志望分野")+'</label><select id="v14-role" data-v14-input="role">'+Object.entries(roleQuestions).map(([k,v])=>'<option value="'+k+'" '+(s.role===k?"selected":"")+'>'+pair(v.name)+'</option>').join("")+'</select></div><blockquote>'+text(r.question[0],r.question[1])+'</blockquote><div class="v14-callout">'+lab("Illustrative tailored CV evidence","CV調整の例")+'<p>'+text(r.sample[1][0],r.sample[1][1])+'</p><small>'+text("Prewritten sample linking evidence to the selected role; not generated by a model.","志望分野に証拠を結びつけた事前作成例であり、AI生成ではありません。")+'</small></div></div>';
 if(s.stage>=1){const prompts=[["Situation — what was happening?","状況 — 何が起きていたか？"],["Action — what did you do?","行動 — 自分は何をしたか？"],["Result — what happened or would you measure?","結果 — 何が起きたか・何を計測するか？"]];
 body+='<div class="v14-box">'+lab("Structure your answer","回答を整理する")+btn("sample","Load fictional example","架空例を入力","v14-sample")+'<div class="v14-answer">'+prompts.map((p,i)=>'<label>'+text(p[0],p[1])+'<textarea data-v14-answer="'+i+'" rows="3" placeholder="'+pick("Optional sample text","練習用テキスト")+'">'+safe(s.answer[i])+'</textarea></label>').join("")+'</div><p class="v14-muted">'+text("Practice only. Use fictional text, and do not enter personal or confidential information; nothing is sent or saved.","練習用です。架空の文章を使用し、個人情報や機密情報は入力しないでください。送信や保存はされません。")+'</p></div>';
 }
 if(s.stage===2){const n=s.answer.filter(x=>x.trim()).length;
   body+='<div class="v14-box" aria-live="polite">'+lab("Transparent checklist","確認リスト")+'<div class="v14-stats">'+stat("Fields completed","入力済み項目",n+" / 3",n===3?"good":"")+'</div><div class="v14-checks">'+[["Situation included","状況記載"],["Action included","行動記載"],["Outcome or measure included","結果・測定方法記載"]].map((x,i)=>'<div><b class="'+(s.answer[i].trim()?"good":"bad")+'">'+(s.answer[i].trim()?"✓":"○")+'</b>'+text(x[0],x[1])+'</div>').join("")+'</div><p class="v14-muted">'+text("Field presence is not an evaluation of quality. Re-read your evidence: is the situation specific, are your own actions clear, and is the result grounded in fact?","入力有無のみを確認し、質を評価するものではありません。具体的な状況、自分の行動、事実に基づく結果かを再確認してください。")+'</p>'+btn("refreshChecklist","Refresh checklist","確認を更新")+'</div>';
 }
 return sectionHeading("Interview practice studio","面接練習スタジオ","Choose a role, draft a structured response and check that the key pieces are present.","志望分野を選び、回答を整理し、必要な要素が含まれているか確認できます。")+controls("career")+body+'<p class="v14-note">'+text("Interactive demonstration inspired by the team project. I contributed Stage 3 CV tailoring; this practice panel uses deterministic field-presence checks; not live AI feedback, interview scoring or hiring prediction. The team source/demo remains linked above.","チーム制作を参考にした操作デモです。私はステージ3のCV調整を担当しました。この練習画面は入力有無を機械的に確認するのみで、AIによる評価、面接採点、採用予測ではありません。完全版へのリンクは上部にあります。")+'</p>'+footer("career");
}
const renderers={restaurant:shiftHTML,server:infraHTML,career:careerHTML};
function repaint(key){if(panels[key])panels[key].innerHTML=renderers[key]();}
function cancel(key){if(timers[key]){clearTimeout(timers[key]);delete timers[key]}}
function restart(key,preserve=false){cancel(key);const s=state[key];s.stage=0;if(!preserve){if(key==="restaurant"){s.time="12:00";s.absent.clear()}else if(key==="server"){s.incident=1;s.selection=null;s.checked=false}else{s.role="operations";s.answer=["","",""]}}repaint(key)}
function go(key,stage){const s=state[key];s.stage=Math.max(0,Math.min(2,stage));repaint(key)}
function autoplay(key){cancel(key);const s=state[key];s.stage=0;if(key==="server"){s.selection=null;s.checked=false}if(key==="career"&&!s.answer.some(x=>x.trim()))s.answer=roleQuestions[s.role].sample.map(pair);
 function tick(){if(q("#"+key)?.hidden){cancel(key);repaint(key);return}if(s.stage<2){s.stage++;if(key==="server"&&s.stage===1){s.selection=s.incident;s.checked=true}timers[key]=setTimeout(tick,3600);repaint(key)}else{cancel(key);repaint(key)}}
 timers[key]=setTimeout(tick,2600);repaint(key);
}
function action(key,name){
 const s=state[key];if(name==="replay"){autoplay(key);return}if(name==="pause"){cancel(key);repaint(key);return}cancel(key);
 if(name==="restart"){restart(key);return}if(name==="next"){go(key,s.stage+1);return}if(name.startsWith("stage:")){go(key,Number(name.split(":")[1]));return}
 if(name==="clearAbsence")s.absent.clear();else if(name==="absencePreset")s.absent=new Set(["W01","W02","W03","W04","W05"]);else if(name.startsWith("incident:")){s.incident=Number(name.split(":")[1]);s.stage=0;s.selection=null;s.checked=false}else if(name.startsWith("guess:")){s.selection=Number(name.split(":")[1]);s.checked=false}else if(name==="checkDiagnosis"){if(s.selection!==null)s.checked=true;else{const el=panels[key].querySelector(".v14-quiz button");el?.focus();return}}else if(name==="sample")s.answer=roleQuestions[s.role].sample.map(pair);
 repaint(key);
}
for(const key of Object.keys(renderers)){
 let sec=q("#"+key),glass=sec?.querySelector(".glass");if(!glass)continue;
 const panel=document.createElement("div");panel.className="v14-demo";panel.dataset.v14Demo=key;glass.classList.add("v14-enhanced");glass.append(panel);panels[key]=panel;repaint(key);
 panel.addEventListener("click",e=>{const b=e.target.closest("[data-v14-action]");if(b){e.stopPropagation();action(key,b.dataset.v14Action)}});
 panel.addEventListener("change",e=>{const el=e.target,s=state[key];if(el.dataset.v14Input==="time"){cancel(key);s.time=el.value;repaint(key)}else if(el.dataset.v14Input==="role"){cancel(key);s.role=el.value;s.answer=["","",""];repaint(key)}else if(el.dataset.v14Absent){cancel(key);if(el.checked)s.absent.add(el.dataset.v14Absent);else s.absent.delete(el.dataset.v14Absent);repaint(key)}});
 panel.addEventListener("input",e=>{if(e.target.dataset.v14Answer!==undefined){cancel(key);state[key].answer[Number(e.target.dataset.v14Answer)]=e.target.value}});
 new MutationObserver(()=>{if(sec.hidden){cancel(key);repaint(key)}}).observe(sec,{attributes:true,attributeFilter:["hidden"]});
}
// Preserve Haul-E walkthrough; explicit restart maps to its existing first chapter.
const haul=q("#grocer .playbar .controls");if(haul&&!haul.querySelector(".v14-haul-reset")){
 const b=document.createElement("button");b.type="button";b.className="v14-haul-reset";b.innerHTML=text("Restart","最初から");b.addEventListener("click",()=>q("#grocer [data-step='0']")?.click());haul.append(b);
}
const thumbnails={
restaurant:'<div class="v14-thumb-bar"><b>ShiftFlow</b><span>WORKFORCE / 12:00</span></div><div class="v14-thumb-grid"><div class="v14-thumb-side"><strong>9/9</strong><small>Normal fixture</small><i>7/16</i><small>Rush fixture</small></div><div class="v14-thumb-floor">'+Array.from({length:16},(_,i)=>'<i class="'+(i<7?"green":"red")+'"></i>').join("")+'</div></div><div class="v14-thumb-foot"><i></i><b>39 tests · 72 comparisons</b></div>',
server:'<div class="v14-thumb-bar"><b>InfraWatch</b><span>INCIDENT / REAL LAB</span></div><div class="v14-thumb-network"><b>TCP<br><i class="greenText">OK</i></b><i>→</i><b>HTTP<br><i class="redText">503</i></b><i>→</i><b>DB<br><i class="redText">LOCK</i></b></div><div class="v14-thumb-log"><span>registry · database_locked</span><span>gateway · registry_http_503</span></div><div class="v14-thumb-foot"><i></i><b>155.55 ms · traced request</b></div>',
grocer:'<div class="v14-thumb-bar"><b>Haul-E</b><span>INVENTORY / TEAM</span></div><div class="v14-thumb-receipt"><i aria-hidden="true">◉</i><div><small>Onion stock</small><strong>360 g</strong></div><div><small>Confirmed add</small><strong>+500 g</strong></div></div><div class="v14-thumb-total"><span>Validated inventory</span><b>860 g</b></div><div class="v14-thumb-foot"><i></i><b>Propose · Confirm · Validate</b></div>',
career:'<div class="v14-thumb-bar"><b>Interview Universe</b><span>PRACTICE / TEAM</span></div><div class="v14-thumb-interview"><small>PROMPT</small><p>Describe a situation under pressure.</p><small>STRUCTURED RESPONSE</small><div><i>Situation</i><i>Action</i><i>Result</i></div></div><div class="v14-thumb-foot"><i></i><b>Question · Answer · Review</b></div>',
analytics:'<div class="v14-thumb-bar"><b>'+text("Multivariate Forecasting","多変量時系列予測")+'</b><span>RESEARCH / METHOD</span></div><div class="v14-thumb-research"><div><b>ARIMA (1,2,1)</b><i>Company-only series</i></div><span>⇄</span><div><b>VAR (1)</b><i>Paired stocks</i></div></div><div class="v14-thumb-total"><span>RMSE / MAE</span><b>5 / 10 / 15 days</b></div><div class="v14-thumb-foot"><i></i><b>Workflow design · team research</b></div>',
property:'<div class="v14-thumb-bar"><b>'+text("Tokyo Property","東京不動産分析")+'</b><span>ANALYSIS / DATASET</span></div><div class="v14-thumb-grid"><div class="v14-thumb-side"><strong>20,027</strong><small>Held-out sales</small><i>80,105</i><small>Training records</small></div><div class="v14-thumb-property" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div><div class="v14-thumb-foot"><i></i><b>100,132 clean records · held-out evaluation</b></div>'
};
function enhanceLibrary(){
 qa("#directory .index-card").forEach(card=>{
  const visual=q(".demo-visual",card);if(!visual||visual.dataset.v14Visual)return;const key=visual.dataset.open||q(".case-links [data-open]",card)?.dataset.open;if(!thumbnails[key])return;
  visual.dataset.v14Visual=key;visual.classList.add("v14-visual");visual.style.backgroundImage="none";visual.innerHTML='<span class="v14-thumb-frame">'+thumbnails[key]+'</span><span class="v14-thumb-launch">'+text(key==="analytics"||key==="property"?"Explore research":"Open demonstration",key==="analytics"||key==="property"?"研究を確認":"デモを開く")+'</span>';
  if(key==="analytics"){const h=q("h2",card);if(h){h.innerHTML=text("Multivariate Time-Series Forecasting","多変量時系列予測");visual.setAttribute("aria-label","Open multivariate time-series forecasting research")}}
 });
}
enhanceLibrary();
// Support late-mounted archive and translation integration.
const directory=q("#directory");if(directory)new MutationObserver(()=>enhanceLibrary()).observe(directory,{childList:true,subtree:true});
window.demoUpgradeSetLanguage=function(next){lang=String(next).startsWith("ja")?"ja":"en";Object.keys(panels).forEach(repaint);qa("[data-v14-en]").forEach(el=>el.textContent=lang==="ja"?el.dataset.v14Ja:el.dataset.v14En)};
new MutationObserver(()=>{const next=document.documentElement.lang;if(next&&next!==lang)window.demoUpgradeSetLanguage(next)}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
window.demoUpgradeSetLanguage(lang);
})();
