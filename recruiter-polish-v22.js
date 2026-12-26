/* Recruiter shortcuts and targeted bilingual corrections. Loaded after the existing
   portfolio navigation and language controller; leaves the walk and demo engines intact. */
(() => {
'use strict';
const byId=id=>document.getElementById(id);
const isJa=()=>document.documentElement.lang==='ja';
const norm=s=>String(s||'').trim().replace(/\s+/g,' ');
const domCopy=(el,en,ja)=>{
 if(!el)return;
 // Existing demo language controller honors this pair and does not feed it into
 // the broad DOM translator, preserving the original language on every switch.
 el.dataset.v14En=en;el.dataset.v14Ja=ja;
 const active=isJa()?ja:en;if(el.textContent!==active)el.textContent=active;
};
const textButton=(en,ja,attrs={})=>{
 const b=document.createElement('button');b.type='button';
 Object.entries(attrs).forEach(([k,v])=>b.setAttribute(k,v));
 domCopy(b,en,ja);return b;
};
const textLink=(en,ja,href,external=false)=>{
 const a=document.createElement('a');a.href=href;if(external){a.target='_blank';a.rel='noopener noreferrer';}
 domCopy(a,en,ja);return a;
};
function openContact(push=true){
 const target=byId('contact'),sc=byId('walk-scroller');
 if(!target||!sc)return;
 // A route can be selected while walking or inside a project. Use the existing
 // archive router to leave the room/stop auto-walking, then jump only the outer page.
 if(typeof profile==='function')profile(false);
 else if(typeof street==='function')street(false);
 if(push&&location.hash!=='#contact')history.pushState({scene:'profile'},'',location.pathname+location.search+'#contact');
 requestAnimationFrame(()=>{
  const top=target.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop;
  if(typeof scrollPageTo==='function')scrollPageTo(Math.max(0,top-58),false);
  else sc.scrollTop=Math.max(0,top-58);
  byId('contact-title')?.focus({preventScroll:true});
 });
}
function shortcutNav(){
 const quick=document.querySelector('.welcome-quick'),nav=document.querySelector('header .nav');
 if(!quick||!nav||byId('recruiter-contact-shortcut'))return;
 quick.classList.add('recruiter-quick-v22');quick.setAttribute('role','group');
 quick.setAttribute('aria-label','Career shortcuts');quick.dataset.jaAriaLabel='経歴・連絡先へのリンク';
 const links=Array.from(quick.querySelectorAll('a'));
 if(links[0])domCopy(links[0],'CV / English ↗','英語の経歴 ↗');
 if(links[1])domCopy(links[1],'CV / 日本語 ↗','日本語の経歴 ↗');
 if(links[2])domCopy(links[2],'GitHub profile ↗','GitHub ↗');
 const contact=textButton('Contact & links ↓','連絡先・リンク ↓',{id:'recruiter-contact-shortcut',class:'recruiter-contact-v22'});
 contact.addEventListener('click',()=>openContact());quick.append(contact);
 const navContact=textButton('Contact','連絡先',{id:'recruiter-nav-contact',class:'nav-contact-v22'});
 navContact.addEventListener('click',()=>openContact());nav.insertBefore(navContact,byId('language-toggle'));
 const contactTitle=byId('contact-title');if(contactTitle)contactTitle.tabIndex=-1;
 // Keep the city as the distinctive experience but make the professional route
 // the easiest button to identify. Same IDs and their original click handlers.
 const archive=byId('skip-walk'),walk=byId('enter-walk');
 if(archive&&walk){
  archive.classList.add('recruiter-primary-v22');walk.classList.add('recruiter-secondary-v22');
  walk.before(archive); // Match keyboard order to the visual order.
  archive.setAttribute('aria-label','View all six projects and career profile');archive.dataset.jaAriaLabel='全6作品と経歴を確認';
 }
 // Give hiring managers a shortcut directly to the evidence and source from
 // the featured cards without competing with the card's existing demo action.
 for(const [key,repo] of [['restaurant','shiftflow'],['server','infra-watch']]){
  const card=document.querySelector('#welcome .featured-project[data-open="'+key+'"]');if(!card)continue;
  const row=document.createElement('div');row.className='featured-review-v22';
  row.append(textButton('Technical case study ↗','技術事例 ↗',{'data-case-route':key}),
   textLink('Source code ↗','ソースコード ↗','https://github.com/Aymon2210/'+repo,true));
  card.after(row);
 }
 // Respect direct Japanese CV links and ensure a clear path from top to the
 // existing contact section. No personal addresses or new contact channels added.
 const contactActions=document.querySelector('#contact .contact-actions');
 if(contactActions){
  const links=contactActions.querySelectorAll('a');
  if(links[0])domCopy(links[0],'Career profile / CV (English) ↗','英語の経歴・履歴書 ↗');
  if(links[1])domCopy(links[1],'Career profile / CV (日本語) ↗','日本語の経歴・履歴書 ↗');
  if(links[2])domCopy(links[2],'GitHub profile ↗','GitHubプロフィール ↗');
 }
 if(location.hash==='#contact')openContact(false);
 window.addEventListener('popstate',()=>{if(location.hash==='#contact')openContact(false);});
}
// Only exact, previously visible phrases or UI labels, plus verified project
// team corrections. Technical names remain in English. No wholesale DOM remapping.
const staticPairs=[
 ['Our team explored a confirmation-and-validation workflow: AI proposes a change, a person approves it, and the application verifies the update.','AIが変更を提案し、利用者が承認した後にアプリケーションが更新内容を検証する流れをチームで検討しました。'],
 ['Optional team demo may require access. Documented university team prototype, not a live AI session or commercial inventory. The update requires user confirmation and validation; no waste reduction was measured.','共同開発のデモはアクセス権が必要な場合があります。大学のプロトタイプの記録であり、AIのライブ実行や商用在庫システムではありません。在庫更新には承認と検証が必要です。廃棄削減効果は測定していません。'],
 ['Systems, automation & applied analytics · Tokyo International University · Expected graduation August 2027.','システム・業務自動化・データ活用 · 東京国際大学 · 2027年8月卒業予定。'],
 ['The illustrated journey requires JavaScript, but my CV and project repositories are available directly.','イラストによる散策にはJavaScriptが必要ですが、履歴書と作品のリポジトリは直接ご覧いただけます。'],
 ['Career profile / CV (English)','経歴・履歴書（英語）'],
 ['ShiftFlow: workforce allocation','ShiftFlow：人員配置'],
 ['InfraWatch: measured incident evidence','InfraWatch：実測に基づく障害調査'],
 ['Haul-E: collaborative inventory project','Haul-E：在庫管理の共同開発'],
 ['Interview Universe: collaborative CV-tailoring project','Interview Universe：応募書類改善の共同開発'],
 ['Source code','ソースコード'],
 ['View projects & CV','作品・経歴を見る'],
 ['Explore the Tokyo walk','東京の散策へ'],
 ['Scenery','街並み'],
 ['Expand the scenery','街並みを拡大'],
 ['Project workflow illustration','プロジェクトの流れ'],
 ['Evidence & contribution','検証と担当内容'],
 ['Feature comparison','特徴量の比較'],
 ['Applied AI · Two-person university project','AIの活用 · 大学の2人チーム'],
 ['WORKFORCE / 12:00','人員配置 / 12:00'],
 ['Rush fixture','繁忙時の架空シナリオ'],
 ['39 tests · 72 comparisons','39件のテスト · 72ケース比較'],
 ['INCIDENT / REAL LAB','障害調査 / 実測'],
 ['155.55 ms · traced request','155.55 ms · 追跡したリクエスト'],
 ['INVENTORY / TEAM','在庫管理 / 共同開発'],
 ['Onion stock','玉ねぎの在庫'],
 ['Confirmed add','追加の承認'],
 ['Propose · Confirm · Validate','提案 · 承認 · 検証'],
 ['PRACTICE / TEAM','練習 / 共同開発'],
 ['PROMPT','質問'],
 ['Describe a situation under pressure.','忙しい状況で対応した経験を教えてください。'],
 ['STRUCTURED RESPONSE','回答の組み立て'],
 ['Situation','状況'],
 ['Action','行動'],
 ['Result','結果'],
 ['Question · Answer · Review','質問 · 回答 · 振り返り'],
 ['RESEARCH / METHOD','研究 / 分析手法'],
 ['Company-only series','対象企業のみの時系列'],
 ['Paired stocks','2社の株価時系列'],
 ['5 / 10 / 15 days','5日・10日・15日'],
 ['Workflow design · team research','分析フロー設計 · 共同研究'],
 ['ANALYSIS / DATASET','分析 / データセット'],
 ['Held-out sales','独立テスト用取引'],
 ['Training records','学習用取引'],
 ['100,132 clean records · held-out evaluation','100,132件 · 独立テストデータで評価']
];
const dynamicPairs=[
 ['Personal portfolio prototype inspired by crew coordination. The documented Python and browser implementations were checked with 39 Python tests and 72 scenario comparisons. All scenarios use fictional data, not employer records.',
  'スタッフ配置の経験をもとにした個人プロトタイプです。Python版とブラウザ版は39件のPythonテストと72件のシナリオ比較で確認しました。すべて架空のデータを使用し、勤務先の記録は使用していません。',
  'Two-person portfolio prototype inspired by crew coordination. The documented Python and browser implementations were checked with 39 Python tests and 72 scenario comparisons. All scenarios use fictional data, not employer records.',
  'スタッフ配置の経験をもとにした2人の共同プロトタイプです。Python版とブラウザ版は39件のPythonテストと72件のシナリオ比較で確認しました。すべて架空のデータを使用し、勤務先の記録は使用していません。'],
 ['Personal learning lab with two local services, correlated request IDs and independently verified database persistence. The public demo replays measured records; the Python workbench runs real local processes.',
  '2つのローカルサービス、紐付けたリクエストID、独立したDB保存確認による個人学習用ラボです。公開デモは実測記録を再生し、Python版では実際のローカルプロセスを動かします。',
  'Two-person learning lab with two local services, correlated request IDs and independently verified database persistence. The public demo replays measured records; the Python workbench runs real local processes.',
  '2人で取り組んだ検証用ラボです。2つのローカルサービスでリクエストIDを紐付け、DBへの保存を別途確認しました。公開デモは実測記録を再生し、Python版では実際のローカルプロセスを動かします。'],
 ['A university team investigated how a kitchen inventory and meal-planning system could use AI suggestions without changing records blindly. I contributed reference sources, refined prompts and helped improve repeated meal suggestions. We also tested a workflow in which the user confirms an inventory update before deterministic validation.',
  '大学のチームで、記録を無条件に変更せずAIの提案を活用できる在庫管理と献立計画の仕組みを検討しました。私は参考情報の選定、プロンプトの改善、献立提案の重複改善に貢献しました。利用者が在庫変更を承認してから確定的な処理で検証する流れもテストしました。',
  'A two-person university team investigated how a kitchen inventory and meal-planning system could use AI suggestions without changing records blindly. I contributed reference sources, refined prompts and helped improve repeated meal suggestions. We also tested a workflow in which the user confirms an inventory update before deterministic validation.',
  '大学の2人チームで、記録を無条件に変更せずAIの提案を活用できる在庫管理・献立計画の仕組みを検討しました。参考情報の選定、プロンプトの改善、献立提案の重複改善に貢献し、利用者が在庫変更を承認した後に一定のルールに沿って検証する流れもテストしました。'],
 ['I selected two telecommunications stocks and built the Orange analytical workflow as part of the team. We compared univariate ARIMA (1,2,1) with multivariate VAR (1), using January 2024–April 2026 price history and 5-, 10- and 15-day horizons. I helped interpret results using MAE and RMSE.',
  '共同チームで通信企業2社の株式を選定し、Orangeで分析フローを設計しました。2024年1月から2026年4月の株価履歴を用い、5・10・15日の予測期間で単変量ARIMA(1,2,1)と多変量VAR(1)を比較しました。MAEとRMSEによる結果の解釈にも取り組みました。',
  'I selected two telecommunications stocks and built the Orange analytical workflow as part of the two-person team. We compared univariate ARIMA (1,2,1) with multivariate VAR (1), using January 2024–April 2026 price history and 5-, 10- and 15-day horizons. I helped interpret results using MAE and RMSE.',
  '2人の共同研究で通信企業2社の株式を選定し、Orangeで分析フローを構築しました。2024年1月から2026年4月の株価履歴を用いて5日、10日、15日先の単変量ARIMA(1,2,1)と多変量VAR(1)を比較し、MAEとRMSEを使った結果の解釈に取り組みました。']

];
const statics=new Map();
staticPairs.forEach(([en,ja])=>{statics.set(norm(en),[en,ja]);statics.set(norm(ja),[en,ja])});
const caseCorrections=[
 ['I drew on my restaurant operations experience to define station-qualification rules and the practical need for reviewed assignments. This is a personal portfolio prototype, not a system deployed by my employer.',
  '飲食店での現場経験をもとに担当業務への習熟度の条件と、配置案を確認する必要性を考えました。個人ポートフォリオのプロトタイプであり、勤務先で導入されたシステムではありません。',
  'I drew on my restaurant operations experience to define station-qualification rules and the practical need for reviewed assignments. This is a portfolio prototype developed by two people, not a system deployed by my employer.',
  '飲食店での現場経験をもとに担当業務への習熟度の条件と、配置案を確認する必要性を考えました。2人で開発したポートフォリオのプロトタイプであり、勤務先で導入されたシステムではありません。'],
 ['The key question is not just which endpoint failed, but what evidence distinguishes a connectivity problem from a downstream dependency failure. This is a personal learning lab, not production infrastructure employment.',
  '単にどのエンドポイントが失敗したかではなく、通信障害と依存先の障害をどの根拠で区別できるかが重要です。個人学習用ラボであり、商用インフラの運用実務ではありません。',
  'The key question is not just which endpoint failed, but what evidence distinguishes a connectivity problem from a downstream dependency failure. This is a two-person learning lab, not production infrastructure employment.',
  '単にどのエンドポイントが失敗したかではなく、通信障害と依存先の障害をどの根拠で区別できるかが重要です。2人で取り組んだ検証用ラボであり、商用インフラの運用実務ではありません。']
];
for(const [oldEn,oldJa,en,ja] of caseCorrections){for(const key of [oldEn,oldJa,en,ja])statics.set(norm(key),[en,ja]);}
function correctStatic(){
 // Search only leaf textual elements in accessible existing panels. Some links
 // use child spans for arrows; preserve those spans by handling their text node.
 const root=document.body, walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const list=[];let n;while((n=walker.nextNode()))list.push(n);
 for(n of list){
  const parent=n.parentElement;if(!parent||parent.hasAttribute('data-ja')||parent.closest('script,style,svg,code,pre,textarea,[data-v14-en]'))continue;
  const pair=statics.get(norm(n.nodeValue));if(!pair||parent.children.length||parent.id==='walk-proof'||parent.id==='walk-summary')continue;
  domCopy(parent,pair[0],pair[1]);
 }
 // aria labels do not affect text or navigation state.
 const ariaPairs=[
  ['#walk-view-toggle','Expand the scenery','街並みを拡大'],
  ['#walk-mini','Project workflow illustration','プロジェクトの流れ'],
  ['#street-view','Tokyo walk scenery — scroll or swipe within the street to travel','東京の散策：街並みの上でスクロール・スワイプして進む'],
  ['#walk-top','Back to the top of the portfolio','ポートフォリオのトップへ戻る'],
  ['#walk-prev','Previous location','前の場所'],
  ['#walk-exit','Open all projects','全作品を表示'],
  ['header .nav a.nav-cv:not(.nav-github)','Career profile / CV','経歴・履歴書'],
  ['#directory [data-project-key="analytics"] button[aria-label]','Open multivariate time-series forecasting research','多変量時系列予測の研究を開く']
 ];
 for(const [selector,en,ja] of ariaPairs){
  const el=document.querySelector(selector);if(el){el.dataset.jaAriaLabel=ja;const next=isJa()?ja:en;if(el.getAttribute('aria-label')!==next)el.setAttribute('aria-label',next);}
 }
}
const translations=new Map();
for(const [oldEn,oldJa,newEn,newJa] of dynamicPairs){
 const p=[newEn,newJa];for(const x of [oldEn,oldJa,newEn,newJa].filter(Boolean))translations.set(norm(x),p);
}
function correctDynamic(){
 for(const id of ['walk-summary','walk-proof']){
  const el=byId(id);if(!el)continue;
  const pair=translations.get(norm(el.textContent));
  if(pair){
   const next=isJa()?pair[1]:pair[0];
   if(el.textContent!==next)el.textContent=next;
  }
 }
}
let savedAnchor=null;
function rememberReadingPosition(){
 const sc=byId('walk-scroller');if(!sc||sc.hidden)return;savedAnchor=null;
 const header=document.querySelector('header'),top=(header?.getBoundingClientRect().bottom||0)+12;
 const candidates=[...document.querySelectorAll('#walk-stage,#welcome,#directory .index-card,#identity .bio-chapter,#contact,#directory')].filter(el=>{
  const r=el.getBoundingClientRect();return r.bottom>top&&r.top<top+100;
 }).sort((a,b)=>Math.abs(a.getBoundingClientRect().top-top)-Math.abs(b.getBoundingClientRect().top-top));
 const anchor=candidates[0];if(anchor)savedAnchor={anchor,top:anchor.getBoundingClientRect().top};
}
function restoreReadingPosition(){
 const saved=savedAnchor; savedAnchor=null;if(!saved)return;
 const sc=byId('walk-scroller');if(!sc||sc.hidden)return;
 const align=()=>{if(!saved.anchor.isConnected||sc.hidden)return;
  const delta=saved.anchor.getBoundingClientRect().top-saved.top;
  if(Math.abs(delta)>1)sc.scrollTop+=delta;
 };
 align();requestAnimationFrame(align);
}
function start(){
 shortcutNav();correctStatic();correctDynamic();
 const obs=new MutationObserver(correctDynamic);
 for(const id of ['walk-summary','walk-proof']){const el=byId(id);if(el)obs.observe(el,{childList:true,characterData:true,subtree:true});}
 byId('language-toggle')?.addEventListener('click',rememberReadingPosition,true);
 window.addEventListener('portfolio-language-change',()=>{
  document.querySelectorAll('.recruiter-quick-v22 [data-v14-en],.featured-review-v22 [data-v14-en],.nav-contact-v22[data-v14-en],#contact .contact-actions [data-v14-en]').forEach(el=>domCopy(el,el.dataset.v14En,el.dataset.v14Ja));
  correctStatic();correctDynamic();restoreReadingPosition();
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
