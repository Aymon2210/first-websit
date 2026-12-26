/* Evidence-first project review. Adds to the existing case/research pages only;
   no network requests or runtime simulator hooks. Existing language switch
   translates individual elements through data-ja. */
(() => {
  'use strict';
  const pair = (en, ja) => [en, ja];
  const cases = {
    restaurant: {
      accent: '#efce83', badge: pair('Reproducible local solver', 'ローカルで再現可能な最適化'),
      flow: [
        [pair('Shift & demand', 'シフト・需要'), pair('Attendance, breaks, required positions', '出勤・休憩・必要配置')],
        [pair('Eligibility gate', '資格条件'), pair('Exclude unqualified and training-only crew', '未習熟・研修中の担当者を除外')],
        [pair('Optimize', '最適化'), pair('Python MILP / browser exact DP', 'Python MILP／ブラウザの厳密DP')],
        [pair('Manager review', '管理者確認'), pair('Show gaps; compare and approve a plan', '不足を可視化し、案を比較・承認')]
      ],
      challenge: pair('A headcount is not coverage. The scheduler must never fill a station with somebody who cannot work it independently, even when the result leaves a shortage.','人数が足りても全ポジションが埋まるとは限りません。単独で担当できないスタッフを無理に配置せず、不足として示します。'),
      role: pair('Defined the distinction between submitting shifts and station assignment, as well as station skill versus training status. The prototype is a two-person portfolio project.','勤務希望の申請と当日のポジション配置を区別し、習熟度と研修中の状態を別の条件として定義しました。成果は2人の共同開発です。'),
      proof: {
        value: '24/24 → 15/24', caption: pair('Recorded CLI baseline vs five absences: covered worker-slots out of 24 (not people). 39 Python tests; 72 browser/Python scenario comparisons.','CLIの記録：通常24枠、5名欠勤で15枠を充足（人数ではなく計24の人員枠）。Pythonテスト39件、ブラウザ・Python比較72件。')
      },
      read: pair('Python 3.11+; run from a fresh clone. Activate the virtual environment (Windows PowerShell: .venv\\Scripts\\Activate.ps1; macOS/Linux: source .venv/bin/activate). Run the exact five-absence CLI fixture, then compare baseline.json and shortage.json.','Python 3.11以降。新規クローンから実行し、仮想環境を有効化します（Windows PowerShell: .venv\\Scripts\\Activate.ps1、macOS/Linux: source .venv/bin/activate）。5名欠勤の同一CLI条件を実行し、baseline.json と shortage.json を比較します。'),
      cmd: 'git clone https://github.com/Aymon2210/shiftflow.git\ncd shiftflow\npython -m venv .venv\n# Activate .venv (see README)\npython -m pip install -r requirements.txt\npython -m unittest discover -s tests -v\npython shiftflow.py examples/lunch.json --output baseline.json\npython shiftflow.py examples/lunch.json --previous baseline.json --absent W01 --absent W03 --absent W05 --absent W06 --absent W08 --output shortage.json',
      alternative: pair('For the browser version, choose Trainer absence and confirm attendance. Review the shortage before approving a proposal. The browser uses fictional inputs; it is not a workplace deployment.','ブラウザ版は研修担当者欠勤のシナリオを選び、出勤を確認して不足を調べ、承認前に配置案を確認します。架空データを使う試作であり実運用ではありません。'),
      links: [[pair('Browser demo','ブラウザ実演'),'https://aymon2210.github.io/shiftflow/'],[pair('Eligibility logic','資格判定の実装'),'https://github.com/Aymon2210/shiftflow/blob/main/workplace.py#L124-L137'],[pair('Recorded solver output','記録済み結果'),'https://github.com/Aymon2210/shiftflow/blob/main/evidence/shortage.json'],[pair('Setup + tests','セットアップ・テスト'),'https://github.com/Aymon2210/shiftflow#reproducible-results']]
    },
    server: {
      accent: '#86d8e8', badge: pair('Measured incident evidence','実測された障害の証跡'),
      flow: [
        [pair('Local investigator','ローカル調査ツール'),pair('Synthetic HTTP activation + TCP probes','架空のHTTP有効化・TCP確認')],
        [pair('Activation gateway','有効化ゲートウェイ'),pair('Forward /register with request ID','同一リクエストIDで /register')],
        [pair('Registry + SQLite','登録サービス・SQLite'),pair('Commit a record or log a real error','書き込み、または実測エラー')],
        [pair('Correlate & verify','紐付け・復旧確認'),pair('Join logs; check HTTP and persisted row','ログ・HTTP・保存済み行を照合')]
      ],
      challenge: pair('A successful TCP connection does not establish application health. A 503 with both probes reachable needs log correlation, not a guessed network diagnosis.','TCP接続が成功してもアプリケーションの正常性は判断できません。TCPが通る状態で503が出たら、原因を推測せずログを照合します。'),
      role: pair('Design emphasis: diagnose why a service failed, not only whether it responded; use observed probes, correlated request IDs and persisted data as evidence. The lab is a two-person learning project, not a production system.','設計で重視したのは、応答有無だけでなく障害の理由を調べること。実測プローブ・リクエストID・保存データを証拠に使う2人の学習用プロジェクトです。'),
      proof: {
        value: '503 → 200', caption: pair('Measured SQLite-lock drill: TCP remained reachable, registry log identified the lock, then a successful request and persisted database row verified recovery.','SQLiteロック障害時、TCPは到達可能。登録ログでロックを確認し、解除後の成功応答とDB保存行により復旧を検証。')
      },
      read: pair('Requires Python 3.12; no external packages. This runs isolated, loopback-only services and a temporary local database. Stop with Ctrl+C; never expose the service to the internet.','Python 3.12が必要。外部ライブラリは不要です。ループバック限定のサービスと一時DBを実行します。Ctrl+Cで停止し、外部ネットワークには公開しないでください。'),
      cmd: 'git clone https://github.com/Aymon2210/infra-watch.git\ncd infra-watch/incident-lab\npython investigate.py --output evidence-local.json\npython -m unittest -v test_lab\npython -m unittest -v test_workbench\npython workbench.py',
      alternative: pair('Open http://127.0.0.1:4173/ after starting the local workbench, choose the SQLite write-lock drill, investigate and restore. The public Pages demo only replays recorded measurements; run locally to create a new measurement.','ローカル版起動後 http://127.0.0.1:4173/ を開き、SQLiteの書き込みロックを発生させ、調査・復旧します。公開版は実測結果の再生のみ。新しい実測値はローカル版で取得できます。'),
      links: [[pair('Recorded workbench','実測リプレイ'),'https://aymon2210.github.io/infra-watch/'],[pair('Measured report','測定レポート'),'https://aymon2210.github.io/infra-watch/evidence-report.html'],[pair('Reproduce and tests','再現手順・テスト'),'https://github.com/Aymon2210/infra-watch/tree/main/incident-lab']]
    },
    grocer: {
      accent: '#91d6ae', badge: pair('Validated inventory logic','検証済み在庫処理'),
      flow: [
        [pair('User & inventory','利用者・在庫'),pair('Preferences and current stock','好み・現在庫')],
        [pair('Proposal','更新提案'),pair('Optional AI/RAG or manual input','AI/RAG（任意）・手入力')],
        [pair('Confirm & validate','確認・検証'),pair('Approval and deterministic quantity checks','承認と数量の決定的検証')],
        [pair('Persist','保存'),pair('Validated inventory plus local state','検証済み在庫・ローカル保存')]
      ],
      challenge: pair('Free-form model output must not mutate inventory directly. Separate suggestions from state changes, and require explicit confirmation and deterministic validation.','モデルの自由な出力で在庫を書き換えず、提案と状態更新を分離します。明示的な利用者確認と決定的な検証が必要です。'),
      role: pair('Contributed reference-source organization, prompt refinement and repeated-meal improvements; helped test the confirmation and validation workflow.','参考情報源の整理、プロンプト改善、重複する献立提案の改善を担当し、確認・検証フローのテストにも参加しました。'),
      proof: {value:'360 + 500 = 860 g',caption:pair('Documented onion-stock update. 44 automated repository tests passed, with mocked AI responses. No measured commercial waste reduction.','記録済みの玉ねぎ在庫更新。AI応答を模擬したリポジトリの自動テスト44件に合格。商用での廃棄削減効果は未測定。')},
      read: pair('Node.js 22.12+ and npm. Run from a clean clone. Non-AI features need no key; repository tests use mocked provider responses.','Node.js 22.12以降、npmが必要。新規クローンから実行します。AI以外の機能はキー不要で、テストではプロバイダの応答を模擬します。'),
      cmd: 'git clone https://github.com/SaraFahmida/haul-e.git\ncd haul-e\nnpm ci\nnpm run lint\nnpm test\nnpm run build\nnpm run dev',
      alternative: pair('Open http://localhost:3000. Review or replay the stock update in the portfolio; the hosted team demo may require access. Live AI availability was not verified.','http://localhost:3000 を開きます。ポートフォリオで在庫更新を確認・再生できます。チームデモはアクセス権が必要な場合があります。ライブAIの動作は未検証です。'),
      links: [[pair('Team source','共同開発ソース'),'https://github.com/SaraFahmida/haul-e'],[pair('Verification','検証記録'),'https://github.com/SaraFahmida/haul-e/blob/main/VERIFICATION.md'],[pair('RAG source notes','RAGの実装説明'),'https://github.com/SaraFahmida/haul-e/blob/main/WHERE-IS-RAG.md']]
    },
    career: {
      accent: '#b8b8f7', badge: pair('Five-stage evidence workflow','根拠を評価する5段階の流れ'),
      flow: [
        [pair('Read résumé + role','履歴書・求人情報'),pair('Extract and compare evidence','抽出し根拠を比較')],
        [pair('Tailor CV · stage 3','履歴書改善・第3段階'),pair('Connect actual experience to requirements','実際の経験を求人要件に対応')],
        [pair('Practice','面接練習'),pair('Fictional questions or optional AI','架空の質問・任意のAI')],
        [pair('Review','結果の確認'),pair('Structured practice feedback','構造化した練習用フィードバック')]
      ],
      challenge: pair('A stronger résumé should be relevant without inventing experience. Keep suggested wording distinct from the original evidence; label sample feedback as practice, not a hiring prediction.','応募書類は経験を捏造せず求人に関連付ける必要があります。提案文と元の根拠を分け、評価例は採用予測でなく練習用として表示します。'),
      role: pair('Responsible for Stage 3 CV tailoring, linking candidate evidence to role requirements and improving wording. The five-stage application is a collaborative result.','第3段階の履歴書改善を担当し、経験を求人要件に結び付け、表現を改善しました。5段階のアプリ全体は共同成果です。'),
      proof: {value:pair('5 stages','5段階'),caption:pair('All five Python stages passed syntax checks; startup AppTest passed. Hosted example smoke checks used fixed prompts, not live external AI.','Pythonの5段階すべての構文検証と起動AppTestに合格。公開デモのスモークテストは固定質問で、ライブ外部AIは未使用。')},
      read: pair('Clone the source and create a virtual environment, then activate it for your operating system. Run the fictional, key-free walkthrough without real candidate information.','ソースをクローンし仮想環境を作成・有効化します。候補者の実データを入力せず、APIキー不要の架空の実演を利用します。'),
      cmd: 'git clone https://github.com/SaraFahmida/interview-universe.git\ncd interview-universe\npython -m venv .venv\n# Activate .venv (see README)\npython -m pip install -r requirements.txt\npython -m py_compile stage1_cv_input.py stage2_analysis.py stage3_cv_tailoring.py stage4_interview.py stage5_evaluation.py\npython -m streamlit run portfolio_demo.py',
      alternative: pair('The optional live backend requires your own OpenRouter key and consent to external processing. Live API calls were not verified; use fictional or redacted examples, never another person’s CV.','ライブ版は自分のOpenRouterキーと外部処理への同意が必要です。ライブAPIは未検証です。第三者の履歴書は使わず、架空または匿名化した例を使用してください。'),
      links: [[pair('Team source and setup','共同ソース・起動手順'),'https://github.com/SaraFahmida/interview-universe'],[pair('Stage 3 source','第3段階のソース'),'https://github.com/SaraFahmida/interview-universe/blob/main/stage3_cv_tailoring.py']]
    },
    analytics: {
      accent: '#83c9c5', badge: pair('Analytical method · reported study','分析手法・研究記録'),
      flow: [
        [pair('Historical prices','株価履歴'),pair('Two telecom companies · Jan 2024–Apr 2026','通信2社・2024年1月〜2026年4月')],
        [pair('Model comparison','モデル比較'),pair('ARIMA (1,2,1) vs VAR (1)','ARIMA (1,2,1) と VAR (1)')],
        [pair('Forecast horizons','予測期間'),pair('5, 10 and 15 days','5・10・15日先')],
        [pair('Evaluate errors','誤差評価'),pair('MAE / RMSE and reconciliation','MAE・RMSE・結果照合')]
      ],
      challenge: pair('Including competitor data gives a different information set, so accuracy comparisons need consistent horizon and error calculations. A numerical inconsistency in the original presentation prevents a defensible winner claim.','競合データを加えると情報量が変化するため、予測期間と誤差計算を統一した比較が必要です。元の発表には数値比較の不一致があり、優劣は断定できません。'),
      role: pair('Selected the paired stocks, built the Orange analytical workflow and interpreted/presented the results with a teammate.','通信2社を選定し、Orange分析ワークフローを構築して、チームメンバーと結果の解釈・発表を行いました。'),
      proof:{value:'5 / 10 / 15',caption:pair('Three forecast horizons; two model families. This is a methodology walkthrough, not a verified reproduction of forecast-error values.','3つの予測期間、2種類のモデル。予測誤差値を再現検証した結果ではなく、手法の説明です。')},
      read:pair('Reproduction protocol (not an executed rerun): recover the original time series and Orange workflow; align dates; refit both models using the same cutoff for each horizon; recompute MAE and RMSE against actual prices.','再現の手順（再実行は未検証）：元の時系列データとOrangeワークフローを用意し、日付を揃え、各予測期間で同じ学習打切り時点を用いてモデルを再学習し、実測株価に対するMAE・RMSEを再計算します。'),
      cmd: '',
      alternative:pair('The original dataset and runnable workflow are not linked publicly here. Use this portfolio’s horizon selector to review the method; it does not establish model superiority.','元データと実行可能なワークフローはこの公開ページに掲載していません。予測期間の選択画面で手法を確認できますが、モデル優劣の証明にはなりません。'),
      links:[]
    },
    property: {
      accent: '#e9bd96', badge: pair('Held-out model comparison','ホールドアウト評価・モデル比較'),
      flow: [
        [pair('MLIT transactions','国交省取引データ'),pair('100,132 historical Tokyo sales','東京の過去取引100,132件')],
        [pair('Prepare & split','前処理・分割'),pair('Five features; 80:20 train/test','5変数・訓練80%／テスト20%')],
        [pair('Train / tune','学習・調整'),pair('Median, linear, tree and forest','中央値・線形回帰・決定木・RF')],
        [pair('Held-out evaluation','テスト評価'),pair('MAE, RMSE, R² on 20,027 records','20,027件でMAE・RMSE・R²')]
      ],
      challenge: pair('A lower error than the median baseline does not make a commercial valuation tool. Randomly held-out historical records are not a future-period test; missing land area and coarse location constrain accuracy.','中央値基準より誤差が小さくても商用査定にはなりません。過去取引のランダム分割は将来予測の検証ではなく、土地面積の欠落と粗い位置情報も精度を制限します。'),
      role: pair('Joint research; presented the model building and evaluation portion. The reported metrics are team results, not an individually authored model.','共同研究のモデル構築・評価に関する発表を担当しました。数値は共同成果であり、個人で構築したモデルとはしていません。'),
      proof:{value:pair('54.8% lower MAE','MAE 54.8%低減'),caption:pair('Reported random forest MAE ¥14.125M vs median baseline ¥31.272M on historical holdout; a 54.8% reduction in error, not prediction accuracy.','過去のテスト取引での報告値：ランダムフォレストMAE 1,412.5万円、中央値基準3,127.2万円。誤差が54.8%減少した値で、正解率ではありません。')},
      read:pair('Reproduction protocol (not an executed rerun): use the same MLIT extraction, cleaning and exact split; reproduce imputation/encoding on training only; tune tree models within training; recompute test metrics.','再現の手順（再実行は未検証）：同じ国交省データ抽出、データクリーニング、分割を使用し、学習データのみで補完・符号化します。学習内で木モデルを調整して、テスト指標を再計算します。'),
      cmd:'',
      alternative:pair('The cleaned extraction and runnable experiment are not publicly linked here. Portfolio comparison reproduces the reported metric table, not model fitting; recover original seed/parameters before claiming independent reproduction.','クリーニング済みデータと実行可能な実験コードはこの公開ページに掲載していません。比較表示は報告済み指標表の表示であり、学習を実行しません。再現検証には元の乱数シード・パラメータが必要です。'),
      links:[]
    }
  };

  function item(tag, content, cls) {
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(content) {
      if(Array.isArray(content)){node.textContent=content[0];node.setAttribute('data-ja',content[1]);}
      else node.textContent=content;
    }
    return node;
  }
  function section(key, d) {
    const root=item('section',null,'ev22-panel');
    root.dataset.ev22=key;
    root.style.setProperty('--ev22-accent',d.accent);
    const badge=item('p',d.badge,'ev22-badge');
    const diagram=item('ol',null,'ev22-flow');
    diagram.setAttribute('aria-label','Sequential architecture / workflow');
    diagram.setAttribute('data-ja-aria-label','設計・データの流れ');
    d.flow.forEach((entry,i)=>{
      const li=item('li',null,'ev22-node');
      const n=item('span',String(i+1).padStart(2,'0'),'ev22-n');n.setAttribute('aria-hidden','true');
      li.append(n,item('strong',entry[0]),item('span',entry[1],'ev22-node-detail'));
      diagram.append(li);
    });
    const columns=item('div',null,'ev22-review');
    [[pair('Technical challenge','技術的な課題'),d.challenge],[pair('My contribution / design focus','担当・設計上の着眼点'),d.role]].forEach(([label,body])=>{
      const card=item('div',null,'ev22-note');
      card.append(item('strong',label),item('p',body));columns.append(card);
    });
    const proof=item('div',null,'ev22-result');
    proof.append(item('strong',d.proof.value,'ev22-metric'),item('p',d.proof.caption));
    const detail=item('details',null,'ev22-reproduce');
    const label=d.cmd?pair('Inspect source & reproduce','ソース確認・再現手順'):pair('What independent reproduction requires','独立した再現検証に必要なもの');
    const summary=item('summary',label);
    const instructions=item('div',null,'ev22-instructions');
    instructions.append(item('p',d.read));
    if(d.cmd) {
      const pre=item('pre');pre.append(item('code',d.cmd));instructions.append(pre);
    }
    instructions.append(item('p',d.alternative));
    if(d.links.length){
      const links=item('div',null,'ev22-links');
      d.links.forEach(([name,url])=>{
        const a=item('a',name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
      });instructions.append(links);
    }
    detail.append(summary,instructions);
    root.append(badge,diagram,columns,proof,detail);
    return root;
  }

  // The existing case and research panels own navigation and playback.
  // Only replace the old three-step workflow diagram with the more useful
  // proof sheet; preserve all other copy, research metrics and controls.
  function init() {
    Object.entries(cases).forEach(([key,d])=>{
      const container=document.querySelector('[data-case-content="'+key+'"]')
        ||document.querySelector('#'+key+' .research-paper');
      if(!container||container.querySelector('[data-ev22="'+key+'"]'))return;
      const old=container.querySelector('.workflow,.method-diagram');
      if(old){
        old.replaceWith(section(key,d));
      } else {
        const lead=container.querySelector('.case-lead');
        if(lead)lead.insertAdjacentElement('afterend',section(key,d));
      }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
