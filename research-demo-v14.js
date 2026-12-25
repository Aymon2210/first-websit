/* Two academic evidence explorers. This is a static presentation of reported
   methodology/results, not a fabricated live model or investment prediction. */
(()=>{
 const ja=()=>document.documentElement.lang==='ja';
 const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const label=(en,jp)=>'<span data-v14-en="'+esc(en)+'" data-v14-ja="'+esc(jp)+'">'+esc(ja()?jp:en)+'</span>';
 const property=document.querySelector('#property .model-chart');
 const rows=[
 {en:'Median benchmark',jp:'中央値ベンチマーク',mae:31.272,rmse:52.951,r2:-.042,near:13.8},
 {en:'Linear regression',jp:'線形回帰',mae:19.007,rmse:33.413,r2:.585,near:22.3},
 {en:'Decision tree',jp:'決定木',mae:15.148,rmse:28.216,r2:.704,near:30.2},
 {en:'Random forest',jp:'ランダムフォレスト',mae:14.125,rmse:25.997,r2:.749,near:31.6}
 ];
 if(property){
  const box=document.createElement('section');box.className='research-explorer';box.setAttribute('aria-label','Held-out model comparison');property.replaceWith(box);let metric='mae';
  const metrics={mae:['MAE','Lower mean absolute error is better. Values are millions of yen.','平均絶対誤差は低い方が良い。単位は百万円です。'],rmse:['RMSE','Lower root mean squared error penalizes larger errors more heavily. Values are millions of yen.','二乗平均平方根誤差は低い方が良く、大きな誤差を重く評価します。単位は百万円です。'],r2:['R²','Higher R² indicates a greater share of variation explained on this held-out sample. Negative R² is worse than a mean benchmark.','テストデータで説明できる変動の割合を示し、高い方が良い。負の値は平均値による予測より悪い結果です。'],near:['±10%','Share of predictions within 10% of the actual transaction price. Higher is better.','実際の取引価格の±10%以内に入った予測の割合です。高い方が良い。']};
  function render(){
   box.dataset.selectedMetric=metric;const conf=metrics[metric],max=Math.max(...rows.map(r=>Math.abs(r[metric]))),val=r=>metric==='near'?r[metric].toFixed(1)+'%':metric==='r2'?r[metric].toFixed(3):'¥'+r[metric].toFixed(3)+'M';
   box.innerHTML='<div class="research-explorer-head"><span class="v14-kicker">'+label('DOCUMENTED RESULTS','記録された評価結果')+'</span><h3>'+label('Compare the four evaluated models','4つの評価モデルを比較')+'</h3><p>'+label('20,027 held-out transactions · choose a metric from the original presentation.','テスト取引20,027件 · 元の発表資料にある評価指標を選択してください。')+'</p></div><div class="research-tabs">'+Object.keys(metrics).map(k=>'<button type="button" data-metric="'+k+'" aria-pressed="'+String(k===metric)+'">'+metrics[k][0]+'</button>').join('')+'</div><p class="research-explainer">'+label(conf[1],conf[2])+'</p><div class="research-bars">'+rows.map((r,i)=>'<div class="research-bar '+(i===3?'best ':'')+(r[metric]<0?'negative':'')+'"><div>'+label(r.en,r.jp)+'<strong>'+val(r)+'</strong></div><i style="--fill:'+Math.max(1.5,Math.abs(r[metric])/max*100).toFixed(2)+'%;'+(r[metric]<0?'--bar-color:#d88977':'')+'"></i></div>').join('')+'</div><small>'+label('Reported historical test results, not current price predictions. Values are from the joint university presentation.','共同研究発表の過去データに対するテスト結果であり、現在の価格を予測するものではありません。')+'</small>';
  }
  box.addEventListener('click',e=>{const b=e.target.closest('[data-metric]');if(b){metric=b.dataset.metric;render();box.querySelector('[data-metric="'+metric+'"]').focus({preventScroll:true})}});render();
 }
 const telecom=document.querySelector('#analytics .method-diagram');
 if(telecom){
  const box=document.createElement('section');box.className='research-explorer';box.setAttribute('aria-label','Time series methodology explorer');telecom.replaceWith(box);let method='arima',horizon=5;
  function render(){
   const isA=method==='arima';
   box.innerHTML='<div class="research-explorer-head"><span class="v14-kicker">'+label('METHODOLOGY EXPLORER','分析手法の確認')+'</span><h3>'+label('Explore the forecasting experiment','予測実験の流れを確認')+'</h3><p>'+label('Switch between the two documented approaches and the three forecast horizons.','記録された2つの手法と3つの予測期間を切り替えられます。')+'</p></div><div class="research-tabs"><button type="button" data-model="arima" aria-pressed="'+isA+'">ARIMA (1,2,1)</button><button type="button" data-model="var" aria-pressed="'+!isA+'">VAR (1)</button></div><div class="research-tabs">'+[5,10,15].map(n=>'<button type="button" data-horizon="'+n+'" aria-pressed="'+(horizon===n)+'">'+label(n+' days',n+'日')+'</button>').join('')+'</div><div class="method-diagram"><div><small>01 / INPUT</small><b>'+label(isA?'Single series':'Paired series',isA?'単変量':'2変量')+'</b><p>'+label(isA?'Target price history':'Target + competing equity price history',isA?'対象企業の株価履歴':'対象企業＋競合企業の株価履歴')+'</p></div><div><small>02 / MODEL</small><b>'+(isA?'ARIMA (1,2,1)':'VAR (1)')+'</b><p>'+label(isA?'Autoregressive integrated moving average':'Vector autoregression across both series',isA?'自己回帰和分移動平均':'両時系列のベクトル自己回帰')+'</p></div><div><small>03 / EVALUATE</small><b>'+horizon+' → MAE / RMSE</b><p>'+label('Evaluate '+horizon+'-day predictions against observations.',horizon+'日先の予測を実測値と比較する。')+'</p></div></div><small>'+label('Method walkthrough only. The original reported comparison needs reconciliation, so no invented forecasts or winner are shown.','手法の解説です。元の比較結果は照合が必要なため、架空の予測値や優劣は表示していません。')+'</small>';
  }
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.model){method=b.dataset.model;render();box.querySelector('[data-model="'+method+'"]').focus({preventScroll:true})}else if(b.dataset.horizon){horizon=+b.dataset.horizon;render();box.querySelector('[data-horizon="'+horizon+'"]').focus({preventScroll:true})}});render()
 }
})();
