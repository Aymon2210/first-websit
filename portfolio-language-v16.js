/* In-place bilingual UI. Existing elements and event handlers remain intact. */
(() => {
'use strict';
const pairs = `
Multilingual crew training in English and Japanese, peak-time coordination, cross-cultural collaboration, team research and business analysis.|英語・日本語でのクルー育成、繁忙時の配置調整、異文化協働、共同研究、業務分析。
The illustrated streets are inspired by Tokyo. Store signs are fictional; there is no implied sponsorship or affiliation.|街並みは東京の日常をもとにしたオリジナルのイラストです。店舗名は架空であり、提携・協賛関係を示すものではありません。
Back to top|トップに戻る
Projects ↓|作品一覧 ↓
Scroll the street to walk|街並みをスクロールして散策
Scroll outside the street to browse|街並みの外をスクロールして閲覧
Back to walk|散策に戻る
Replay walk|散策をもう一度
Walk finished|散策終了
I train and support crew members in both Japanese and English, and adapt explanations to people with different language backgrounds.|日本語と英語の両方でクルーの育成・サポートを行い、相手の言語背景に合わせて説明を工夫しています。
I began at McDonald’s Roppongi Hills in October 2023. Within ten months, I became a Crew Trainer and have trained and supported approximately 30–40 crew members in English and Japanese. On busy shifts, I coordinate station placement, communicate shortages and balance service with production. Training people from different backgrounds is practical multilingual experience, and the foundation for my interest in operational technology.|2023年10月にマクドナルド六本木ヒルズ店で勤務を開始しました。10か月以内にクルートレーナーへ昇格し、約30～40名を英語と日本語で育成・サポートしてきました。繁忙時は配置調整、不足物品の共有、接客と製造の連携を行います。異なる背景を持つ人への育成は実践的な多言語経験であり、業務を支える技術への関心の原点です。
I want to work on systems that make real operations more dependable. Bengali is my native language; I speak fluent English, use practical Japanese for crew training and workplace communication, and speak conversational Hindi. I enjoy football, Japanese karaoke and planning trips. My longer-term goal is to become someone others can rely on, support my family and contribute to the communities I belong to.|実際の業務をより安定させるシステムに携わりたいです。母語はベンガル語で、英語は流暢、日本語はスタッフ育成・業務連携に実践的に使用し、ヒンディー語は日常会話が可能です。サッカー、日本の歌のカラオケ、旅行計画を楽しんでいます。将来は周囲から信頼され、家族と地域社会に貢献できる人を目指しています。
Multilingual crew training|多言語でのクルー育成
English / Japanese training|英語・日本語での育成
The illustrated city is fictionalized; projects are independent.|街並みは架空であり、作品は独立したものです。
Explore the Tokyo walk|東京の散策へ
Start walking|散策を開始
Start walking →|散策を開始 →
Move at a relaxed pace|ゆっくり歩いて進む
Back to projects|作品一覧に戻る
Back to portfolio|ポートフォリオに戻る
Restaurant street · 飲食街|飲食街
Mobile and network district · 通信街|携帯・通信街
Neighborhood supermarket · 買い物|近所のスーパー
Coffee shop · 学びの街|カフェ・学びの街
Financial district · 証券街|金融街
Computer shop · 電気街|パソコンショップ
I grew up in Bangladesh, where football became one of my favourite things to do. Playing with friends, and continuing to play in Japan, has been an easy way to meet people, stay active and feel at home. A full tuition scholarship made studying in Japan possible, and coming here opened a new chapter in my life.|バングラデシュで育ち、サッカーが好きになりました。日本でも友人とプレーし、さまざまな人と交流しながら元気に過ごしています。授業料全額免除の奨学金で日本への留学が実現し、新しい生活が始まりました。
Playing football has helped me meet people and stay connected in both countries.|サッカーを通して、両国で人とのつながりが深まりました。
Thanks for walking with me.|最後まで見ていただき、ありがとうございます。
My projects, CV and full profile are just below.|この先で作品、履歴書、プロフィールを確認できます。
Back to city|街へ戻る
Back to walk|散策へ戻る
Skills|スキル
Demos|実演
CV|履歴書
GitHub profile|GitHubプロフィール
Tokyo, Japan · Portfolio|東京、日本 · ポートフォリオ
A walk through Tokyo.|東京を歩く。
Digital Business & Innovation|デジタルビジネス・イノベーション
Tokyo International University|東京国際大学
Systems, automation & applied analytics|システム運用・業務自動化・データ活用
I connect practical operations experience with software, data analysis and digital business. Expected graduation: August 2027.|現場運営の経験を、ソフトウェア、データ分析、デジタルビジネスにつなげています。2027年8月卒業予定。
Academic projects|大学でのプロジェクト
Research district|研究エリア
Applications|アプリケーション
Team projects|共同開発
Restaurant / 店舗|飲食店
Monitoring lab / 監視室|監視ラボ
Riverside / 川辺|川辺
Experience & education|職務経験・学歴
Analytics & research|分析・研究
University team projects|大学の共同研究・開発
Collaborative projects|チームプロジェクト
Team-built applications focused on trustworthy automation and applied AI.|信頼性を重視した自動化とAIの活用に取り組んだ共同開発プロジェクト。
Produce shop / 青果店|青果店
Career studio / 就職支援室|就職支援スタジオ
Operations & infrastructure|業務運営・インフラ
First district|最初のエリア
Academic research|大学での研究
Research and development|研究・開発
Applied forecasting, property analytics and the technical foundations behind my projects.|予測・不動産分析と、プロジェクトを支える技術的基礎。
Telecom data analysis|通信業界のデータ分析
Property data analysis|不動産データ分析
Tokyo real estate|東京の不動産
Professional development|技術力の向上
Technical skills|技術スキル
Previous district|前のエリア
Portfolio · Tokyo, Japan|ポートフォリオ · 東京
Operations engineering · Personal prototype|業務運営の改善 · 個人プロトタイプ
Operations engineering · Personal portfolio prototype|業務運営の改善 · 個人プロトタイプ
Workforce scheduling and constraint optimization|人員配置計画と制約付き最適化
Live demo|デモを開く
Source & tests|ソース・テスト
Technical case study|技術事例
FLOOR OPERATIONS / 配置計画|現場運営 / 配置計画
39 Python tests · 72 browser/Python comparisons|Pythonテスト39件 · ブラウザ版とPython版の比較72件
Inspired by my experience coordinating crew. A qualified worker is not interchangeable with just any worker: the allocation respects station qualifications, availability and break constraints.|スタッフの配置調整の経験から着想を得ました。勤務可能時間、休憩、各業務への習熟度を考慮して配置します。
Baseline staffing|通常時の人員配置
9 required|必要人数9
Nine positions covered|9枠すべて配置済み
Positions filled|配置済みの枠
Normal fixture|通常時の架空シナリオ
In the normal lunch fixture, the optimizer covers all nine requested positions.|通常の昼シフトでは、最適化により必要な9枠すべてを割り当てます。
Documented fictional fixture replay, not live optimization or employer data. Source documents 39 local Python tests and 72 matching comparisons.|架空のテストシナリオを再現したもので、実際の最適化処理や勤務先のデータではありません。Pythonテスト39件と一致した比較72件をソースに記録しています。
Pause|一時停止
Replay ↻|再生し直す ↻
Replay|再生し直す
Result →|結果へ →
Play|再生
Play again|もう一度再生
Recovery|復旧
Infrastructure reliability · Personal learning lab|インフラの信頼性 · 個人学習用ラボ
Infrastructure reliability · Personal portfolio prototype|インフラの信頼性 · 個人プロトタイプ
Incident investigation · recorded local evidence|障害調査 · ローカル実測の記録
Full evidence workbench|実測データの詳細
Source / reproduce|ソース・再現手順
NETWORK OPERATIONS / 障害調査|ネットワーク運用 / 障害調査
RECORDED LAB · 3 REAL DRILLS|実測記録 · 3種類の障害検証
Both network connections are reachable. Why does the application return 503?|両方のネットワーク接続が可能なのに、なぜアプリケーションは503を返すのか？
Database lock|データベースのロック
Registry outage|レジストリ停止
Slow registry|レジストリの遅延
Observed failure|検知した障害
MEASURED REPLAY|実測データの再生
GATEWAY TCP|ゲートウェイ TCP
REGISTRY TCP|レジストリ TCP
REACHABLE|接続可能
UNREACHABLE|接続不可
DB WRITE VERIFIED|DB書き込み確認
YES|はい
NO|いいえ
APPLICATION RESPONSE|アプリ応答
REQUEST LATENCY|リクエスト遅延
BASELINE|基準値
Correlated log evidence|関連ログの記録
Recorded results from real, isolated Python processes and SQLite using synthetic requests. The website replays evidence; no live backend or production network is involved.|独立したPythonプロセスとSQLiteに対し、架空のリクエストで実測した記録です。サイトでは結果を再生しており、稼働中のバックエンドや商用ネットワークは使用していません。
Applied AI · University team project|AIの活用 · 大学の共同開発
Applied AI · Three-person university team project|AIの活用 · 大学の3人チーム
Inventory validation and meal planning|在庫更新の検証と献立計画
Team demo (access may be required)|チームのデモ（アクセス権が必要な場合あり）
Team source|チームのソース
INVENTORY RECEIPT / 在庫管理|在庫管理 / 購入記録
Our three-person team explored a confirmation-and-validation workflow: AI proposes a change, a person approves it, and the application verifies the update.|3人のチームで、AIが変更を提案し、利用者が承認した後、アプリケーションが更新内容を検証する仕組みを検討しました。
Baseline inventory|更新前の在庫
REPLAY|記録の再生
Onion inventory|玉ねぎの在庫
360 g recorded|360 g を記録
Propose|提案
Confirm|確認
Validate|検証
Current inventory|現在の在庫
The recorded stock begins at 360 g of onion. A team-built workflow tests how to handle a grocery update safely.|玉ねぎ360 gから開始し、買い物による在庫変更を安全に扱う流れをチームで検証します。
Optional team demo may require access. Documented three-person university prototype, not a live AI session or commercial inventory. The update requires user confirmation and validation; no waste reduction was measured.|チームデモはアクセス権が必要な場合があります。大学の3人チームによる記録済みプロトタイプで、AIのライブ実行や商用在庫システムではありません。在庫更新には確認と検証が必要であり、廃棄削減効果は測定していません。
CV analysis and interview preparation|履歴書分析と面接対策
CAREER STUDIO / 面接練習|キャリアスタジオ / 面接練習
Five development stages|5段階の開発
University team prototype: document extraction, analysis, tailoring, interview practice and evaluation. The visible example is illustrative, not a live model result.|書類の抽出、分析、応募先に合わせた改善、面接練習、評価を含む大学の共同プロトタイプ。表示例は説明用で、AIのライブ結果ではありません。
Interview practice question|面接練習の質問
SAMPLE|サンプル
Prompt|質問
Tell me about a situation where you helped a team under pressure.|忙しい状況でチームを支えた経験を教えてください。
Answer|回答
During a busy shift, I assessed the bottleneck, adjusted crew positions and communicated priorities.|繁忙時にボトルネックを確認し、スタッフの配置を調整して優先事項を共有しました。
Practice feedback: give one concrete example, explain your individual action, then describe the outcome.|練習用フィードバック：具体的な事例、ご自身の行動、結果を順に説明しましょう。
Practice|練習
Question / response / feedback|質問 / 回答 / フィードバック
The prototype supports interview practice by presenting a question relevant to the candidate's preparation.|候補者の準備状況に合わせた質問を提示し、面接練習を支援します。
Optional team demo may require access. Hand-authored illustration of the team prototype's interview practice flow, not live AI feedback, hiring prediction, or a real employer interview.|チームデモはアクセス権が必要な場合があります。手作成の面接練習例で、AIのライブ評価、採用予測、実際の企業面接ではありません。
Education · Professional experience|学歴 · 職務経験
My story|私の歩み
Aymon Tousif · Bangladesh to Japan · Systems, automation and dependable operations|Aymon Tousif · バングラデシュから日本へ · システム運用と自動化
01 · BANGLADESH|01 · バングラデシュ
100% tuition scholarship|授業料100%免除の奨学金
An opportunity to study abroad.|留学への道を開いた機会。
02 · TOKYO|02 · 東京
Crew member → Crew Trainer|クルー → クルートレーナー
Learned to take responsibility during crowded shifts.|繁忙時に責任を持つことを学びました。
03 · NEXT|03 · これから
Reliable operations through technology|技術で安定した業務運営を支える
Connecting what I study to real operational problems.|学んだことを現場の課題につなげる。
01 / From Bangladesh to Japan|01 / バングラデシュから日本へ
02 / Education and life in Tokyo|02 / 東京での学びと生活
03 / Responsibility in practice|03 / 現場での責任
Research & coursework|研究・学修
Technical development|技術力の向上
04 / Where I want to go|04 / 今後の目標
Outside of work|趣味・関心
Tuition scholarship|授業料免除の奨学金
Aug 2027|2027年8月
Expected graduation|卒業予定
Technical competencies · Academic and practical|技術スキル · 学修・実践
Skills and experience|スキルと経験
The technologies, methods and professional skills behind my portfolio. Project technologies and ongoing study are distinguished below.|ポートフォリオを支える技術、手法、実務スキルです。プロジェクトで使用した技術と現在学習中の領域を区別して紹介します。
Programming and data analysis|プログラミングとデータ分析
NumPy, pandas, Matplotlib, Seaborn; data preparation, visualization, scripting and project prototypes.|NumPy、pandas、Matplotlib、Seaborn。データ準備・可視化、スクリプト作成、プロトタイプ開発。
Statistical analysis, hypothesis testing, data manipulation and academic assignments.|統計分析、仮説検定、データ処理、大学の課題。
Interactive web interfaces, DOM manipulation, JSON; exposure through React team development.|インタラクティブなウェブ画面、DOM操作、JSON、Reactを活用したチーム開発経験。
Analysis libraries|分析ライブラリ
scikit-learn preprocessing; NetworkX graph coursework; statistical forecasting and evaluation.|scikit-learnによる前処理、NetworkXを用いたグラフ、統計的予測と評価。
Systems, infrastructure and development|システム・インフラ・開発
Networking|ネットワーク
TCP/IP, DNS, HTTP, network architecture, service reliability and diagnostic concepts.|TCP/IP、DNS、HTTP、ネットワーク構成、サービスの信頼性と診断の基礎。
Cybersecurity|サイバーセキュリティ
University laboratory work examining common web application vulnerabilities and security principles.|ウェブアプリケーションの一般的な脆弱性とセキュリティ原則を検証した大学の演習。
Development workflows|開発ワークフロー
Git, GitHub, testing, documentation, APIs; Docker Compose and CI configuration in InfraWatch.|Git、GitHub、テスト、文書化、API。InfraWatchでのDocker ComposeとCI設定。
Operational data|運用データ
Local SQLite usage in InfraWatch; structured data validation and reproducible test fixtures.|InfraWatchでのローカルSQLite利用、構造化データの検証、再現可能なテストデータ。
Corporate infrastructure engineering · Focus areas|企業ITインフラ · 関心分野
Technical direction aligned with enterprise IT infrastructure, workplace systems and automation. Evidence and learning priorities are separated.|企業IT基盤、職場のシステム、業務自動化に関心があります。実績と学習中の領域を区別しています。
Network & service reliability|ネットワーク・サービスの信頼性
Academic + project evidence|学修・プロジェクトでの経験
TCP/IP, DNS, HTTP, network architecture, health probes, logs, incident diagnosis and recovery validation.|TCP/IP、DNS、HTTP、ネットワーク構成、稼働確認、ログ、障害の診断と復旧確認。
Automation & scripting|自動化・スクリプト
Project evidence / ongoing learning|プロジェクト経験・継続学習
Python, JSON, REST, test automation; extending this to Bash, PowerShell and repeatable administration workflows.|Python、JSON、REST、テスト自動化。Bash、PowerShell、再現可能な運用手順へ学習を広げています。
Operating systems & endpoints|OS・端末管理
Developing|学習中
Linux fundamentals, Windows and macOS workplace administration, device configuration, access management and troubleshooting.|Linuxの基礎、Windows・macOSの業務端末管理、端末設定、アクセス管理、トラブル対応。
Cloud & identity|クラウド・ID管理
Azure fundamentals, cloud networking, virtual machines, identity and access management, Microsoft Entra ID and endpoint management concepts.|Azureの基礎、クラウドネットワーク、仮想マシン、ID・アクセス管理、Microsoft Entra IDと端末管理の概念。
Containers & delivery|コンテナ・デリバリー
Project technology + continued study|使用技術・継続学習
Docker Compose, GitHub Actions, version control and automated testing; Kubernetes concepts as the next area of study.|Docker Compose、GitHub Actions、バージョン管理、自動テスト。次の学習領域としてKubernetesの基礎。
Security & operational improvement|セキュリティ・業務改善
Academic + project context|学修・プロジェクトの経験
Secure service configuration, least privilege, vulnerability awareness, incident triage and operational documentation.|安全なサービス設定、最小権限、脆弱性への意識、障害の切り分け、運用文書。
Developing skills indicate learning priorities, not professional production experience.|「学習中」は学習の重点領域を示すもので、商用環境での実務実績ではありません。
Business and professional competencies|業務・実務スキル
Process analysis, marketing modeling, workforce coordination, training, operational problem-solving and cross-cultural communication. Daily workplace communication in Japanese; English and Bangla.|業務プロセス分析、マーケティングモデリング、人員調整、スタッフ育成、現場の問題解決、異文化コミュニケーション。職場では日常的に日本語を使用し、英語とベンガル語も話します。
Academic research district|大学研究エリア
Education and work history|学歴・職務経歴
University coursework|大学での学修
All projects|全プロジェクト
Applied analytics · Team of three|応用分析 · 3人チーム
Grameenphone forecasting|Grameenphone の株価予測
Time-series analysis|時系列分析
Feature comparison|特徴量の比較
Model evaluation|モデル評価
Forecasting|予測
Research question|研究課題
My contribution|自分の担当
Analytical design|分析設計
Baseline|基準モデル
Additional information|追加情報
Evaluate|評価
Finding|結果
Relevance|活用可能性
Tokyo property research|東京の不動産研究
Applied analytics · Joint university project|応用分析 · 大学の共同研究
Tokyo property sale prices|東京都の不動産取引価格
Data analysis|データ分析
Regression problem|回帰分析
Baseline evaluation|基準モデルの評価
Data visualization|データ可視化
Data and problem|データと課題
Approach|分析方法
Understand|データ理解
Establish a baseline|基準モデルの設定
Interpret and communicate|解釈と結果の共有
Scope and limitations|適用範囲と限界
Telecom forecasting|通信企業の株価予測
Academic background|学歴
Technical coursework|技術分野の学修
Projects|プロジェクト
Tokyo property|東京の不動産
TECHNICAL CASE STUDY|技術事例
Demo|実演
Source code|ソースコード
Test evidence|テスト記録
Technical stack and implementation|使用技術と実装
Problem and contribution|課題と自分の貢献
Architecture and workflow|構成と処理の流れ
Key design decision|設計上の工夫
Verification and evidence|検証と根拠
Scope and next steps|適用範囲・今後の課題
Return to interactive demonstration|インタラクティブな実演へ戻る
Allocation model, HTTP server and scheduling workflow|人員配置モデル、HTTPサーバー、スケジュール処理
Mixed-integer optimization, minimizing uncovered slots before reassignment|混合整数最適化。未配置枠の最小化を再配置より優先
Browser workbench with bounded dynamic-programming implementation|動的計画法によるブラウザ版の実演
Local operator interface and readiness/health endpoints|ローカル操作画面、稼働状況確認エンドポイント
Reproducible tests, scenario comparisons and documentation|再現可能なテスト、シナリオ比較、文書化
Demand and availability|需要と勤務可能時間
Required positions, attendance, breaks and eligibility|必要枠、出勤、休憩、担当可能業務
Optimization|最適化
Hard constraints prevent double booking and unqualified assignments|制約により重複配置と未習熟業務への配置を防止
Manager review|管理者の確認
Compare proposals, pin eligible crew and acknowledge shortages|提案の比較、担当可能者の固定、人員不足の確認
Python tests passed|Pythonテスト合格
Browser / Python scenario comparisons matched coverage and weighted shortages|ブラウザ版とPython版の配置・不足数の比較結果一致
Baseline worker-slot coverage in the recorded CLI scenario|CLIの記録済み通常シナリオでの配置完了枠数
Measured incident evidence|障害の実測記録
Reproduce the lab|ラボを再現
Automated checks|自動検証
Two local HTTP services, TCP probes and controlled fault runner|2つのローカルHTTPサービス、TCP確認、制御された障害発生処理
Actual subscriber activation writes; lock contention drill|加入処理のDBへの実書き込み、ロック競合検証
Measured incident-case viewer, raw JSON evidence|障害実測ビューア、JSONの生データ
Isolated, reproducible single-host lab configuration|独立した再現可能な単一ホストのラボ構成
Automated diagnosis tests, repeatable failure and recovery checks|診断の自動テスト、再現可能な障害・復旧確認
Layer-specific checks, correlated structured logs and JSON export|層ごとの確認、紐付けた構造化ログ、JSON出力
Collect|収集
Run synthetic activation requests and TCP/HTTP checks against local services|ローカルサービスに架空の加入リクエストとTCP/HTTP確認を実行
Persist & correlate|保存・照合
Match the gateway and registry logs by request ID; independently check persisted database writes|リクエストIDでゲートウェイとレジストリのログを照合し、DBへの保存を個別に確認
Diagnose & review|診断・確認
Classify evidence, restore the controlled fault, verify successful activation and export the report|根拠から障害を分類し、復旧後の加入処理を確認してレポートを出力
3 drills|3種類の障害検証
Registry stopped, database write lock, slow registry|レジストリ停止、DB書き込みロック、レジストリ遅延
Both TCP checks reachable; correlated SQLite lock error|両TCP接続可能、SQLiteロックエラーをログで確認
Verified|確認済み
All three recovered; database persistence checked|3ケースすべて復旧、DBへの永続化を確認
Verification details|検証の詳細
Interactive interface and typed inventory routines|操作画面と型付きの在庫処理
Frontend development and styling|フロントエンド開発・スタイリング
Server-side integration for optional AI features|任意のAI機能とのサーバー側連携
Retrieval-augmented generation|検索拡張生成（RAG）
Reference material supplied to relevant AI queries|関連するAI問い合わせに参考情報を提供
Local persistence|ローカル保存
Stock, plans and grocery data kept in the browser|在庫、献立、買い物データをブラウザに保存
Automated tests|自動テスト
Mocked AI responses, TypeScript checks and production build|AI応答のモック、TypeScript検証、ビルド
Make a proposal|変更を提案
AI can suggest a structured inventory change|AIが構造化された在庫変更を提案
The user reviews and approves the operation|利用者が変更を確認・承認
Validate and apply|検証・適用
Deterministic logic checks quantities and updates stored inventory|確定的な処理により数量を確認し、保存在庫を更新
Documented grocery purchase demonstration adding 500 g|500 gを追加した買い物デモの記録
Automated team repository tests passed|チームのリポジトリの自動テスト合格
Build|ビルド
TypeScript and production build passed; mocked AI responses|TypeScript検証・本番ビルド合格、AI応答はモック
Document extraction, workflow logic and model integration|書類抽出、ワークフロー処理、モデル連携
Interactive stages, input controls and results dashboard|段階別の操作画面、入力、結果ダッシュボード
Extract text from text-based PDF and Word documents|テキストPDFやWord文書から文字を抽出
Optional OpenAI-compatible model requests|任意のOpenAI互換モデルへのリクエスト
Role matching, rubric responses and feedback evidence|職種との適合性、評価基準に基づく回答、フィードバック
Startup and walkthrough smoke checks|起動と操作の基本動作確認
Extract & compare|抽出・比較
Capture résumé text and job requirements|履歴書と募集要件の情報を取得
Tailor & rehearse|応募書類の改善・練習
Review candidate evidence, draft suggestions and practice questions|応募者の根拠を確認し、改善案、練習質問を提示
Reflect|振り返り
Review feedback on skills, examples, clarity and motivation|スキル、具体例、わかりやすさ、動機のフィードバックを確認
5 stages|5段階
Input, analysis, tailoring, interview and evaluation|入力、分析、応募先向け改善、面接、評価
Syntax checks|構文チェック
All five Python stages validated|Pythonの5段階すべてを検証
Final startup, navigation and fixed-prompt controls checked|起動、画面遷移、固定質問の操作を確認
Inside the location|施設内
View project ↑|プロジェクトを見る ↑
View details ↑|詳細を見る ↑
↓ View scenery|↓ 景色を見る
Technical evidence|技術的な根拠
Read evidence ↑|根拠を見る ↑
TOKYO, JAPAN / PERSONAL PORTFOLIO|東京、日本 / ポートフォリオ
Hello, こんにちは。|こんにちは。
I'm Aymon|私は Aymon
Tousif.|Tousif です。
From Bangladesh to Tokyo, from busy restaurant shifts to building software prototypes. I'm studying Digital Business & Innovation at Tokyo International University, and I want to make everyday work more reliable through technology.|バングラデシュから東京へ。飲食店の繁忙時の現場経験を生かして、ソフトウェアのプロトタイプを開発しています。東京国際大学でデジタルビジネス・イノベーションを学び、技術で日々の業務をより安定させたいと考えています。
TIU · Full tuition scholarship|東京国際大学 · 授業料100%免除の奨学金
Graduating August 2027|2027年8月卒業予定
Take a walk with me|東京を一緒に散策
View projects & CV|プロジェクト・履歴書を見る
CV / English ↗|履歴書（英語）↗
01 — The city I call home|01 — 私の暮らす街
SCROLL TO EXPLORE|スクロールして散策
Professional portfolio · optional illustrated journey|ポートフォリオ · 散策は任意
Midnight snack heist discovered. 🦝|夜のおやつ泥棒を発見。🦝
PORTFOLIO / フィールドノート|ポートフォリオ / フィールドノート
More ↑|もっと見る ↑
Less ↓|閉じる ↓
Tokyo, Japan · Personal portfolio|東京、日本 · ポートフォリオ
The places behind the projects.|プロジェクトの背景となる場所。
Tokyo International University · Digital Business & Innovation|東京国際大学 · デジタルビジネス・イノベーション
Expected graduation: August 2027|2027年8月卒業予定
Tokyo International University · DBI · Aug 2027|東京国際大学 · DBI · 2027年8月
From leading busy restaurant shifts to studying networks and software in Tokyo, I explore how technology can make everyday operations more reliable.|飲食店の繁忙時の現場運営から、東京でのネットワーク・ソフトウェアの学びへ。日々の業務の信頼性を技術で高める方法を探求しています。
Recruiter quick access|採用ご担当者向け
Workforce allocation|人員配置
Incident investigation|障害調査
Begin the walk|散策を始める
Scroll or swipe to move|スクロール・スワイプで移動
▶ Guided tour|▶ ガイドツアー
Ⅱ Pause tour|Ⅱ ツアーを一時停止
Ⅱ Pause|Ⅱ 一時停止
Evidence & contribution|根拠と自分の貢献
Project details ↗|プロジェクト詳細 ↗
All demos ↗|すべての実演 ↗
Scroll onwards to the next destination.|スクロールして次の場所へ進めます。
THE NEXT CHAPTER|次の一歩
“A scholarship opened the door. The rest is mine to earn.”|「奨学金が道を開いてくれた。これからは自分の努力で成長したい。」
I want to make that opportunity count by building useful things and becoming someone others can rely on.|役に立つものを作り、周囲から信頼される人になることで、この機会を大切にしたいです。
Operations & infrastructure|業務運営・インフラ
Start of walk|散策の出発点
Scroll or swipe up to explore|上へスクロール・スワイプして散策
Scenery|景色
Notes|説明
▶ Tour|▶ ツアー
Continue|続ける
THE NEXT CHAPTER / 次の一歩|次の一歩
Let's build something|人や社会の役に立つ
that matters.|ものを作りたい。
I'm Aymon Tousif, a Digital Business & Innovation student based in Tokyo. My interests are infrastructure reliability, practical automation and business operations. I bring experience coordinating people under pressure, a cross-cultural perspective and a commitment to learning by building.|東京でデジタルビジネス・イノベーションを学ぶAymon Tousifです。インフラの信頼性、業務自動化、現場運営に関心があります。繁忙時の調整経験、異文化の視点、実際に作りながら学ぶ姿勢を大切にしています。
Career profile · English ↗|キャリアプロフィール（英語）↗
Workforce allocation · Python / optimization|人員配置 · Python / 最適化
Incident investigation · Python / networking|障害調査 · Python / ネットワーク
Tokyo, Japan · Thanks for visiting.|東京、日本 · ご覧いただきありがとうございます。
Walk again ↻|もう一度散策 ↻
Back to hello ↑|最初のページへ ↑
Explore city|街を散策
Aymon Tousif · Project archive|Aymon Tousif · プロジェクト一覧
Projects & demos|プロジェクト・実演
Digital Business & Innovation, Tokyo International University · Expected graduation August 2027. I combine software, data and operational experience to explore reliable technology and business processes.|東京国際大学 デジタルビジネス・イノベーション専攻 · 2027年8月卒業予定。ソフトウェア、データ、現場運営の経験を生かし、信頼性の高い技術と業務プロセスを探求しています。
Career profile / CV|キャリアプロフィール / 履歴書
Education and experience|学歴・職務経験
Project demonstration library|プロジェクトの実演一覧
Six documented projects and research pieces. Open the demonstrations to see the workflows, evidence, technology and individual or team contributions. Research entries are case-study walkthroughs, not live prediction engines.|6件のプロジェクトと研究を掲載しています。実演では処理の流れ、検証結果、技術、個人・チームでの貢献をご確認いただけます。研究は事例紹介であり、予測モデルのライブ実行ではありません。
A workforce scheduling and allocation workbench inspired by peak-period restaurant operations.|飲食店の繁忙時の現場運営を着想とした人員配置支援ツール。
A reproducible telecom-themed incident investigation lab: distinguish network failure, a blocked database write and slow downstream processing using real local probes and correlated logs.|通信サービスを題材にした再現可能な障害調査ラボ。ローカルで実測した確認結果と関連ログを用いて、通信障害、DB書き込みのロック、依存先の遅延を切り分けます。
A meal-planning and kitchen inventory prototype combining deterministic data operations with AI-assisted suggestions.|確定的なデータ処理とAIによる提案を組み合わせた献立計画・在庫管理プロトタイプ。
A staged CV-analysis and interview-preparation application connecting a candidate's experience to a target job description.|応募者の経験と募集要件をつなぐ段階型の履歴書分析・面接対策アプリ。
· Python tests passed|· Pythonテスト合格
Interactive demonstration|インタラクティブな実演
3 real local drills|ローカルでの障害実測3件
· Registry outage, SQLite write lock, measured latency and recovery|· レジストリ停止、SQLite書き込みロック、遅延の実測と復旧
· Documented grocery purchase demonstration adding 500 g|· 500 gを追加した買い物デモの記録
· Input, analysis, tailoring, interview and evaluation|· 入力、分析、応募先向け改善、面接、評価
Research demonstrations|研究の紹介
Time-series analysis · Three-person team|時系列分析 · 3人チーム
Research walkthrough|研究事例を見る
Property analytics · Joint research|不動産分析 · 共同研究
Baseline modeling|基準モデルの設定
Visualization|可視化
Skills and professional background|スキルと職務経験
Programming & analytics|プログラミング・分析
Python, R, pandas, NumPy, statistics and visualization; JavaScript/TypeScript web prototypes.|Python、R、pandas、NumPy、統計、可視化。JavaScript/TypeScriptのウェブプロトタイプ。
Systems & development|システム・開発
Networking fundamentals, cybersecurity coursework, HTTP/TCP, SQLite, Git, testing and Docker/CI project context.|ネットワークとセキュリティの基礎、HTTP/TCP、SQLite、Git、テスト、プロジェクトでのDocker/CI利用。
Operations & collaboration|現場運営・チームワーク
Crew training and peak-time coordination, team research, business analysis and Japanese workplace communication.|スタッフ育成、繁忙時の調整、チーム研究、業務分析、日本語での職場コミュニケーション。
Full skills profile|スキルの詳細
Education and work experience|学歴・職務経験
Entering…|入室中…
ShiftFlow · Operations|ShiftFlow · 業務運営
InfraWatch · Infrastructure|InfraWatch · インフラ
Haul-E · Inventory|Haul-E · 在庫管理
Interview Universe · Career studio|Interview Universe · 就職支援スタジオ
Telecommunications research lab|通信業界の研究ラボ
Property analytics studio|不動産分析スタジオ
Technical workspace|技術学習エリア
University library|大学図書館
Increased demand and staff absences|需要増加と欠勤
16 required|必要枠16
Three absences in fixture|架空の欠勤3名
Positions required|必要枠数
Reallocation|再配置
Demand rises to sixteen positions. Three absences in the synthetic rush constrain available coverage.|必要枠が16に増加。架空の繁忙時に3名が欠勤し、可能な配置が制限されます。
Constraint-aware allocation|制約を考慮した配置
Seven positions assigned|7枠に配置
9 gaps flagged|未配置9枠を表示
Rush result|繁忙時の結果
Seven positions filled and nine gaps flagged. The team can see the shortfall rather than hiding it.|7枠を配置し、9枠の不足を明示。人員不足を隠さず、チームが状況を確認できます。
The gateway still responds. Which downstream component is unreachable?|ゲートウェイは応答しています。どの依存先に接続できないのでしょうか？
The application returns 200. Why is the request slow?|HTTP 200が返るのに、なぜリクエストが遅いのでしょうか？
Recovery verified|復旧確認済み
NO RESPONSE|応答なし
Recovery request log|復旧時のリクエストログ
The controlled fault was removed; a new request confirmed recovery.|制御された障害を解除し、新たなリクエストで復旧を確認しました。
A response code alone is insufficient. Compare the network probes with the request log.|応答コードだけでは不十分です。ネットワークの確認結果とリクエストログを比較します。
The recorded onion stock begins at 360 g. The team’s prototype checks how to handle changes to inventory.|記録された玉ねぎの在庫は360 g。チームのプロトタイプで在庫変更の扱いを検証します。
Review proposed update|提案された変更を確認
+500 g proposed|+500 g の提案
Awaiting user confirmation|利用者の承認待ち
An AI-proposed purchase adds 500 g. The user must confirm that proposed change before the application applies it.|AIが500 gの購入を提案。更新を適用する前に利用者が内容を確認します。
Inventory validation|在庫更新の検証
860 g recorded|860 g を記録
The documented team demonstration confirms and validates the update: 360 g + 500 g = 860 g.|チームの記録済みデモでは、変更を確認・検証して360 g + 500 g = 860 gに更新します。
The collaborative prototype supports interview practice with a relevant question.|共同プロトタイプでは関連する質問を出し、面接練習を支援します。
Sample candidate response|応募者の回答例
Example answer|回答例
A sample answer describes an operational situation, the action taken and the priorities communicated.|回答例では現場の状況、取った行動、共有した優先事項を説明します。
Structured practice feedback|構造化された練習用フィードバック
Improve|改善
Illustrative feedback|フィードバック例
A useful practice response identifies a concrete situation, explains personal action and clarifies the outcome. This example is hand-authored, not a live model result.|具体的な状況、自分の行動、結果を明確に説明することが重要です。手作成の例であり、AIのライブ結果ではありません。
01 · Operations engineering|01 · 業務運営の改善
A scheduling and station-allocation workbench for complex staffing constraints.|複雑な勤務条件を考慮するスケジュール・人員配置ツール。
02 · Infrastructure reliability|02 · インフラの信頼性
Investigate real local failures using network probes, request logs and database evidence.|ネットワーク確認、リクエストログ、DBの記録からローカルで発生させた障害を調査。
3 measured incident drills · verified recovery|3種類の障害を実測・復旧確認済み
03 · Collaborative application|03 · 共同アプリ開発
Meal planning and inventory operations with confirmed, validated AI suggestions.|AIによる提案を利用者が確認・検証する献立計画と在庫管理。
44 automated repository tests · 360 g to 860 g|自動テスト44件 · 360 g から 860 g
04 · Collaborative application|04 · 共同アプリ開発
A staged CV analysis and interview-preparation application.|段階型の履歴書分析・面接対策アプリ。
Five development stages · startup and workflow checks|5段階の開発 · 起動と操作の検証
05 · Financial forecasting|05 · 金融予測
A comparison of single-company and competitor-informed time-series forecasting.|単一企業と競合企業の情報を用いる時系列予測の比較。
Baseline comparison|基準モデルとの比較
Analytical workflow design · three-person university team|分析ワークフローの設計 · 大学の3人チーム
06 · Property analytics|06 · 不動産分析
A joint analysis of historical Tokyo property transactions and prediction benchmarks.|東京の不動産取引履歴と予測基準の共同分析。
Regression|回帰分析
Evaluation|評価
07 · Technical competencies|07 · 技術スキル
Programming, applied analytics, networking, development workflows and operational coordination.|プログラミング、応用分析、ネットワーク、開発手順、現場調整。
Cloud|クラウド
Academic skills, project technologies and ongoing learning|学んだスキル、使用技術、継続学習
08 · Riverside / Chapter 1|08 · 川辺 / 第1章
From Bangladesh to Tokyo|バングラデシュから東京へ
I came to Japan after earning a full tuition scholarship. That opportunity made studying abroad possible and gave me a responsibility to make it count.|授業料100%免除の奨学金を得て来日しました。留学への道を開いてくれたこの機会を大切にしたいと考えています。
Bangladesh|バングラデシュ
Football|サッカー
09 · Riverside / Chapter 2|09 · 川辺 / 第2章
Learning in Tokyo|東京での学び
I study Digital Business & Innovation at Tokyo International University, with expected graduation in August 2027. I enjoy exploring how software, networks and business processes connect.|東京国際大学でデジタルビジネス・イノベーションを専攻し、2027年8月に卒業予定です。ソフトウェア、ネットワーク、業務プロセスのつながりを学ぶことに関心があります。
TIU English Track|TIU 英語トラック
Applied statistics|応用統計
I have participated in university international festival activities and language exchange, gaining experience collaborating with people from different cultures.|大学の国際交流イベントや言語交流に参加し、異なる文化背景を持つ人々と協力する経験を積みました。
10 · Riverside / Chapter 3|10 · 川辺 / 第3章
Responsibility in practice|現場での責任
Starting as a new crew member in Tokyo, I progressed to Crew Trainer at McDonald’s. Coordinating peak shifts taught me how bottlenecks, priorities and communication affect an entire team.|東京のマクドナルドで新人クルーとしてスタートし、クルートレーナーになりました。繁忙時の調整を通じ、ボトルネック、優先事項、意思疎通がチーム全体に影響することを学びました。
Crew Trainer|クルートレーナー
Peak-shift coordination|繁忙時の調整
Japanese workplace|日本語の職場
During busy shifts I coordinate station placement, training, operational priorities and stock shortages. My interest in ShiftFlow grew from seeing these issues firsthand.|繁忙時にはポジション配置、育成、業務の優先事項、品切れに対応しています。ShiftFlowはこうした課題を経験したことから生まれました。
11 · Riverside / Chapter 4|11 · 川辺 / 第4章
Where I want to go|今後の目標
I want to connect reliable infrastructure and practical automation with day-to-day business needs. I hope to become someone colleagues can rely on, and help teams solve problems that matter.|信頼性の高いインフラと実用的な自動化を日々の業務につなげたいと思います。周囲から信頼され、チームの課題解決を支えられる人を目指しています。
Systems & automation|システム運用・自動化
Continuous learning|継続学習
Teamwork|チームワーク
Bengali, English and everyday workplace Japanese. Outside work I enjoy football, exploring Tokyo, music and travel. My next step is developing practical infrastructure, cloud and systems engineering skills.|ベンガル語、英語、職場での日常的な日本語を使用しています。趣味はサッカー、東京散策、音楽、旅行です。今後はインフラ・クラウド・システム運用の実践力を高めたいと思います。
Tokyo · Evening arrival|東京 · 夜の到着
Restaurant alley · 飲食街|飲食街
Network & rail district · 通信街|通信街・鉄道
Neighborhood market · 商店街|商店街
Career studio street · 学びの街|学びの街
Telecommunications & research district · 研究街|通信・研究街
Residential neighborhood · 住宅街|住宅街
Electronics district · 電気街|電気街
Riverside entrance · 川辺|川辺への入口
Along the bridge · 橋|橋のたもと
Riverside park · 公園|川辺の公園
Night river · 川辺の夜|川辺の夜
Why: peak-time crew assignments taught me that staffing constraints matter.|着想：繁忙時の人員配置から、勤務条件を考慮する重要性を学びました。
Why: availability alone cannot tell you why an application failed.|着想：稼働確認だけではアプリケーションの障害原因がわかりません。
Why: stock updates need confirmation rather than trusting free-form AI output.|着想：AIの自由形式の出力をそのまま信頼せず、在庫更新の確認が必要です。
Why: candidates need practice linked to real role requirements and evidence.|着想：応募者の面接練習には実際の職種要件と根拠が必要です。
Why: compare whether competitor information adds value to forecasting.|着想：競合企業の情報が予測に役立つかを比較します。
Why: establish a defensible baseline before interpreting predicted prices.|着想：予測結果を解釈する前に妥当な基準を設定します。
Infrastructure, automation and workplace systems are my technical direction.|インフラ、業務自動化、職場のシステムが技術面での関心分野です。
My family and earning that opportunity are why I take education seriously.|家族の支えと留学の機会が、学びを大切にする理由です。
I bring curiosity, a cross-cultural perspective and a practical approach to technical learning.|好奇心、異文化の視点、実践を通して技術を学ぶ姿勢を大切にしています。
A shift is reliable when every person understands their role and nobody is left solving problems alone.|全員が役割を理解し、問題を一人で抱え込まないことが安定した現場運営につながります。
I want to grow into work that helps colleagues, my family and the communities I am part of.|同僚、家族、地域社会の役に立てる仕事を目指します。
Crew + constraints|人員・制約
Optimize|最適化
Station plan|配置計画
Probe: 503|応答: 503
Trace: DB lock|ログ: DBロック
Verified 200|200確認済み
360 g stock|在庫 360 g
Confirm +500 g|+500 g 確認
860 g validated|860 g 検証済み
CV + role|履歴書・職種
Tailor & practice|改善・練習
Review feedback|フィードバック
Price history|株価履歴
+ Competitor|+ 競合企業
Compare models|モデル比較
Median baseline|中央値基準
Network|ネットワーク
Automate|自動化
Operate securely|安全な運用
Scholarship|奨学金
Move to Japan|来日
New life|新しい生活
Study|学ぶ
Collaborate|協力
Learn|成長
Observe|観察
Coordinate|調整
Support|支援
Systems|システム
Automation|自動化
Dependability|信頼性
Departure|出発
Riverside · Full circle|川辺 · 散策の終点
Scroll on to my portfolio|スクロールしてポートフォリオへ
Scroll / swipe to walk|スクロール・スワイプで散策
Portfolio ↓|ポートフォリオ ↓
Begin →|出発 →
Next|次へ
More of my story|私の歩みを詳しく
Read full profile ↗|プロフィール詳細 ↗
Technical skills ↗|技術スキル ↗
▶ Open demonstration|▶ 実演を開く
↗ Research walkthrough|↗ 研究事例
The number of people available does not determine whether every station can operate safely and efficiently. Qualifications, breaks, attendance changes and station-level demand all constrain the feasible allocation.|人数だけで各ポジションを安全かつ効率的に運営できるとは限りません。習熟度、休憩、出勤状況の変化、ポジションごとの必要人数などが配置の制約となります。
I drew on my restaurant operations experience to define station-qualification rules and the practical need for reviewed assignments. This is a personal portfolio prototype, not a system deployed by my employer.|飲食店での現場経験をもとに担当業務への習熟度の条件と、配置案を確認する必要性を考えました。個人ポートフォリオのプロトタイプであり、勤務先で導入されたシステムではありません。
Coverage takes priority over preserving the previous allocation. The local model minimizes uncovered worker-slots first, then minimizes reassignment while maintaining the best attainable coverage. Shortages are reported explicitly instead of hiding infeasibility.|以前の配置を維持することよりも必要枠を埋めることを優先します。ローカルモデルは未配置の枠数を最小化し、その配置率を維持しながら変更数を最小化します。配置が不可能な場合も人員不足を明示します。
All results are from fictional scenarios. Browser state is temporary; the standalone local implementation has no authentication and should not be exposed to a network. Work-time policies, real demand and workplace integrations would need independent validation.|結果はすべて架空のシナリオに基づきます。ブラウザの状態は一時的で、ローカル版には認証がないためネットワークに公開すべきではありません。勤務時間の規則、実際の需要、職場システムとの連携は別途検証が必要です。
A service can accept a TCP connection while its application returns an HTTP error. A single availability indicator can misleadingly suggest that an internal service is working.|TCP接続を受け入れていても、アプリケーションがHTTPエラーを返す場合があります。単一の稼働指標だけでは内部サービスが正常であると誤認する可能性があります。
The key question is not just which endpoint failed, but what evidence distinguishes a connectivity problem from a downstream dependency failure. This is a personal learning lab, not production infrastructure employment.|単にどのエンドポイントが失敗したかではなく、通信障害と依存先の障害をどの根拠で区別できるかが重要です。個人学習用ラボであり、商用インフラの運用実務ではありません。
Diagnosis deliberately ignores the injected fault label. It only uses measured probes, HTTP responses and correlated logs; insufficient evidence yields an unknown cause rather than a fabricated explanation.|診断では意図的に障害の設定ラベルを使わず、実測確認、HTTP応答、関連ログのみを使用します。根拠が不足する場合は説明を作り出さず、原因不明と判定します。
The public case viewer and this portfolio now replay measured local test evidence, including request logs and verified recovery. No real customers or operator network are involved. Local experiments do not establish production SLA or security; continuous monitoring, formal tracing and a hardened deployment remain next steps.|公開の実測ビューアと本ポートフォリオでは、リクエストログと復旧確認を含むローカルの検証結果を再生します。実際の顧客や通信事業者のネットワークは使用していません。商用環境のSLAやセキュリティを保証するものではなく、継続監視、トレーシング、安全なデプロイが今後の課題です。
Generative AI can propose useful grocery and meal-planning updates, but free-form responses should not directly change an application's inventory records.|生成AIは買い物や献立計画について有用な提案ができる一方、自由形式の回答が在庫記録を直接変更すべきではありません。
I contributed as part of the three-person TIU team and helped explore and test the confirmation-and-validation workflow. The implementation and repository are a collaborative effort.|TIUの3人チームの一員として、確認と検証を含む処理の流れを検討・テストしました。実装とリポジトリは共同で取り組んだ成果です。
AI planning and calculation are kept separate. Inventory writes require explicit confirmation and validation. Structured results can be checked rather than treating natural-language output as authoritative.|AIによる提案と計算処理を分離しました。在庫の書き込みには明示的な承認と検証が必要です。自然言語の出力を正しいと仮定せず、構造化された結果を確認できるようにしました。
This is a university prototype, not a commercial deployment. No measured waste-reduction claim is made. Nutrition numbers are estimates; live AI availability was not verified in repository tests.|大学のプロトタイプであり、商用導入実績ではありません。廃棄削減効果は測定していません。栄養数値は推定値であり、リポジトリのテストでライブAIの利用可能性は検証していません。
A candidate needs to understand how their actual experience matches role requirements, practice evidence-based responses and identify gaps without treating generated suggestions as factual credentials.|応募者は自らの経験と職種要件の関連性を理解し、根拠に基づく回答を練習し、不足する点を特定する必要があります。生成された提案を事実上の資格として扱わないことも重要です。
University team contributor; my academic work included the CV-tailoring stage. The full application and repository reflect the team's work, not an individually authored production product.|大学の共同開発に参加し、応募先に合わせて履歴書を改善する段階を担当しました。アプリとリポジトリ全体はチームの成果であり、個人で制作した商用製品ではありません。
Separate the fictional walkthrough from optional live AI so a reviewer can safely try the app without an API key or private résumé. Model-generated feedback is a practice aid, not an employment prediction.|架空の入力を使う操作例と任意のライブAI機能を分離し、APIキーや個人の履歴書なしでも安全に試せるようにしました。AIのフィードバックは練習用で、採用の予測ではありません。
No live API call or full live interview was verified in the cited tests. The optional model workflow processes inputs externally; use fictional or redacted information. Feedback is not validated for hiring decisions.|記載のテストではライブAPIの呼び出しや面接全体のライブ実行は未検証です。任意のモデル機能は入力内容を外部で処理するため、架空または匿名化した情報を使用してください。採用判断に利用できることは検証していません。
Coming to Japan was possible because I earned a 100% tuition scholarship. My family could only support studying abroad if I secured that opportunity, so it became both a personal milestone and a responsibility. I wanted to make the most of it by learning, working and adapting in a new country.|授業料100%免除の奨学金を獲得して来日することができました。家族の支援を得て留学するための条件でもあり、大きな達成であると同時に責任を感じました。新しい国で学び、働き、環境に適応して、この機会を大切にしたいと思いました。
I study Digital Business & Innovation at Tokyo International University in the English Track, with expected graduation in August 2027. My interests span programming, networking, cybersecurity, applied statistics and business operations. I enjoy understanding both how a system works and the problem it is meant to solve.|東京国際大学の英語トラックでデジタルビジネス・イノベーションを専攻し、2027年8月卒業予定です。プログラミング、ネットワーク、サイバーセキュリティ、応用統計、業務運営に関心があります。システムの仕組みと解決する課題の両方を理解することが好きです。
Living and studying with people from different countries has helped me communicate across cultures. I have been involved in university international festival activities and language exchange. I use English and Bengali, and Japanese in everyday workplace communication.|異なる国の人々と生活し、学ぶことで異文化コミュニケーションを身につけてきました。大学の国際交流イベントや言語交流にも参加してきました。英語とベンガル語を話し、職場では日常的に日本語を使用しています。
At McDonald’s in Tokyo, I started as a new crew member and progressed to Crew Trainer. During busy shifts, I coordinate crew placement, communicate shortages and priorities, and balance service and production demands. When pressure builds, a small bottleneck in one station can affect the whole team. ShiftFlow grew out of that practical observation.|東京のマクドナルドで新人クルーとして働き始め、クルートレーナーに昇格しました。繁忙時にはスタッフ配置の調整、不足や優先事項の共有、サービスと調理の調整を行います。一つの業務の小さな遅れがチーム全体に影響するという現場での気づきがShiftFlowの着想です。
Work has taught me that being dependable is not only about completing my own tasks. It means understanding what others need, communicating clearly and stepping forward when a team faces a problem.|職場での経験から、信頼されることは自分の業務を終えることだけではないと学びました。周囲の必要とすることを理解し、明確に伝え、チームが問題に直面した際に自ら行動することが重要です。
Python and R for analysis; JavaScript and web interfaces; Linux, monitoring, networking and operational automation as ongoing learning priorities. I use Japanese in everyday workplace communication.|PythonとRによる分析、JavaScriptとウェブ画面の開発に取り組んでいます。Linux、監視、ネットワーク、業務自動化も継続学習中です。職場では日常的に日本語を使用します。
I want to develop as an engineer who can connect reliable infrastructure, networks and automation with everyday business needs. My immediate priorities are strengthening practical Python and shell scripting, Linux administration, networking, cloud systems, identity and endpoint management, and reproducible testing.|信頼性の高いインフラ、ネットワーク、自動化を日々の業務のニーズにつなげられるエンジニアを目指します。Python、シェルスクリプト、Linux運用、ネットワーク、クラウド、ID・端末管理、再現可能なテストの実践力を高めたいです。
Over time, I hope to take responsibility for systems and projects that solve real operational problems, help colleagues grow and contribute positively to the communities I am part of in Japan and Bangladesh.|将来は実際の業務課題を解決するシステムやプロジェクトに責任を持ち、同僚の成長を支援し、日本とバングラデシュの社会に貢献したいと考えています。
Football, exploring Tokyo, learning Japanese, music and travel. I value curiosity, teamwork, reliability and the experience of learning from people with different perspectives.|サッカー、東京散策、日本語学習、音楽、旅行が趣味です。好奇心、チームワーク、信頼性、異なる視点を持つ人々から学ぶことを大切にしています。
Technical coursework|技術分野の学修
Programming, applied statistics, networking, cybersecurity and digital business development. My coursework connects technical methods to business processes and research questions.|プログラミング、応用統計、ネットワーク、サイバーセキュリティ、デジタルビジネス開発。技術的な手法と業務プロセス、研究課題のつながりを学んでいます。
Explore my research in telecommunications forecasting and Tokyo property prices, alongside my university team applications.|通信企業の株価予測、東京の不動産取引価格の研究に加え、大学のチーム開発プロジェクトもご確認いただけます。
Read research case study|研究事例を見る
View technical skills|技術スキルを見る
Explore ShiftFlow|ShiftFlow を見る
Explore InfraWatch|InfraWatch を見る
Explore Haul-E|Haul-E を見る
Explore Interview Universe|Interview Universe を見る
Academic work|大学での取り組み
Show portfolio notes|ポートフォリオの説明を表示
Expand the scenery|景色を広げる
Project workflow illustration|プロジェクトの処理フロー
Operations &amp; infrastructure|業務運営・インフラ
Research walkthrough|研究事例
An evening in Tokyo|東京の夜
During peak shifts, I saw that headcount alone does not guarantee coverage. ShiftFlow explores how station demand, availability, qualifications and breaks can be translated into a constraint-based allocation process. The optimizer prioritizes coverage, identifies shortages and gives a manager a proposal to review.|繁忙時の現場で、人数だけでは必要な業務をカバーできないことに気づきました。ShiftFlowは業務ごとの需要、勤務可能時間、習熟度、休憩を制約付きの配置プロセスとして扱う方法を検討します。必要枠の充足を優先し、不足を明示して管理者が確認できる配置案を提示します。
Personal portfolio prototype inspired by crew coordination. The documented Python and browser implementations were checked with 39 Python tests and 72 scenario comparisons. All scenarios use fictional data, not employer records.|スタッフ配置の経験をもとにした個人プロトタイプです。Python版とブラウザ版は39件のPythonテストと72件のシナリオ比較で確認しました。すべて架空のデータを使用し、勤務先の記録は使用していません。
A successful TCP connection does not prove an application is healthy. InfraWatch uses synthetic requests, TCP/HTTP probes, correlated logs and SQLite writes to distinguish three controlled local faults: a stopped service, a locked database and a delayed dependency. Each failure is followed by a measured recovery check.|TCP接続の成功だけではアプリが正常とは言えません。InfraWatchでは架空のリクエスト、TCP/HTTP確認、関連ログ、SQLiteの書き込みを用いて、サービス停止、DBロック、依存先の遅延という3種類の制御されたローカル障害を切り分けます。各障害の後に復旧を実測確認します。
Personal learning lab with two local services, correlated request IDs and independently verified database persistence. The public demo replays measured records; the Python workbench runs real local processes.|2つのローカルサービス、紐付けたリクエストID、独立したDB保存確認による個人学習用ラボです。公開デモは実測記録を再生し、Python版では実際のローカルプロセスを動かします。
A three-person university team investigated how a kitchen inventory and meal-planning system could use AI suggestions without changing records blindly. I contributed reference sources, refined prompts and helped improve repeated meal suggestions. We also tested a workflow in which the user confirms an inventory update before deterministic validation.|大学の3人チームで、記録を無条件に変更せずAIの提案を活用できる在庫管理と献立計画の仕組みを検討しました。私は参考情報の選定、プロンプトの改善、献立提案の重複改善に貢献しました。利用者が在庫変更を承認してから確定的な処理で検証する流れもテストしました。
Documented grocery purchase: onion inventory moved from 360 g to 860 g when a 500 g addition was confirmed. 44 automated repository tests; team prototype, not proven real-world adoption.|記録済みの買い物デモでは500 gの追加を承認し、玉ねぎの在庫が360 gから860 gになりました。リポジトリの自動テスト44件。チームのプロトタイプであり、実際の利用実績は未確認です。
Job applicants need to connect genuine experiences to the position they are targeting. Our five-stage Streamlit workflow guides them through résumé input, role analysis, CV tailoring, interview practice and evaluation. I was responsible for Stage 3, where relevant experience is matched to job requirements and wording is improved without inventing credentials.|求職者は実際の経験と志望職種を結び付ける必要があります。Streamlitを使った5段階の仕組みで、履歴書入力、職種分析、応募先向け改善、面接練習、評価を支援します。私は経験を募集要件に合わせ、事実にない資格を作らず表現を改善する第3段階を担当しました。
My responsibility was Stage 3 CV tailoring. The five-stage application was developed by the university team; the public demonstration uses fictional inputs and fixed feedback, not a live hiring prediction.|担当は第3段階の履歴書改善です。5段階のアプリは大学のチームで開発しました。公開デモは架空の入力と固定フィードバックを使用し、ライブの採用予測ではありません。
05 · Financial time-series modeling|05 · 金融時系列モデル
Multivariate Time-Series Forecasting|多変量時系列予測
I selected two telecommunications stocks and built the Orange analytical workflow in a three-person team. We compared univariate ARIMA (1,2,1) with multivariate VAR (1), using January 2024–April 2026 price history and 5-, 10- and 15-day horizons. I helped interpret results using MAE and RMSE.|3人チームで通信企業2社の株式を選定し、Orangeで分析フローを設計しました。2024年1月から2026年4月の株価履歴を用い、5・10・15日の予測期間で単変量ARIMA(1,2,1)と多変量VAR(1)を比較しました。MAEとRMSEによる結果の解釈にも取り組みました。
The original evaluation figures need reconciliation with printed forecasts, so I do not claim model superiority. This project demonstrates comparative modeling, workflow construction and the importance of checking numerical evidence.|元の評価指標と掲載された予測値には照合が必要であり、モデル間の優劣は断定していません。比較モデルの構築、分析フローの設計、数値の根拠を確認する重要性を学んだ研究です。
06 · Regression and predictive modeling|06 · 回帰分析・予測モデル
Tokyo Residential Property Price Modeling|東京都の住宅取引価格予測
Our joint research used 100,132 completed MLIT residential transactions in Tokyo’s 23 wards. We compared a constant median benchmark, linear regression, decision tree and random forest using five predictors: floor area, age, station walking time, type and ward. I presented modeling and evaluation.|共同研究では国土交通省の東京23区の住宅取引データ100,132件を使用しました。床面積、築年数、駅徒歩時間、物件種別、区という5つの説明変数を使い、中央値の基準モデル、線形回帰、決定木、ランダムフォレストを比較しました。私はモデルと評価に関する発表を担当しました。
80,105 training and 20,027 held-out test records. Random forest achieved reported test MAE ¥14.125M versus ¥31.272M for the median benchmark (54.8% lower MAE), R² .749. Historical held-out analysis, not future forecasting or commercial appraisal.|学習データ80,105件、評価用データ20,027件。ランダムフォレストの報告テストMAEは1,412.5万円で、中央値の基準3,127.2万円より54.8%低く、R²は0.749でした。過去データの評価であり、将来予測や商用の鑑定ではありません。
Random forest|ランダムフォレスト
Linear regression|線形回帰
Cross-validation|交差検証
07 · Technical direction|07 · 技術面の目標
I connect practical operations with programming, networking and reproducible development. My project and academic foundations include Python, R, JavaScript, data preparation, HTTP/TCP, SQLite, Git and automated tests. I am strengthening Linux, cloud fundamentals, scripting, endpoint management and secure service operations.|現場運営の経験をプログラミング、ネットワーク、再現可能な開発につなげています。プロジェクトと学修の基礎としてPython、R、JavaScript、データ準備、HTTP/TCP、SQLite、Git、自動テストを扱いました。Linux、クラウドの基礎、スクリプト、端末管理、安全なサービス運用の学習を進めています。
Cloud fundamentals|クラウドの基礎
Project technologies and academic foundations are distinguished from ongoing development priorities. Open my skills profile for specific methods, tools and evidence.|プロジェクトで使用した技術や学修で身につけた基礎と、継続学習の目標を区別しています。具体的な手法、ツール、検証記録はスキルページでご確認いただけます。
Growing up in Bangladesh, I learned to work toward goals patiently. Playing football with friends taught me to enjoy teamwork and connect with people. Earning a full tuition scholarship made studying abroad possible, and I felt a responsibility to make that opportunity count.|バングラデシュで育ち、目標に向け地道に取り組む姿勢を学びました。学校のサッカーチームの主将として、様々な個性を持つ仲間の意見に耳を傾け、一つの目標に向かって進む大切さを学びました。授業料100%免除の奨学金を得て留学が可能になり、その機会を大切にする責任を感じました。
Full tuition scholarship|授業料100%免除の奨学金
I still play football with friends in Japan. The move to Tokyo was an important personal change, and the experiences since have shaped how I approach teamwork and responsibility.|日本でも友人とサッカーを続けています。東京への移住は大きな転機であり、その後の経験がチームワークや責任への向き合い方を形づくりました。
I entered Tokyo International University in September 2023 and expect to graduate in August 2027. Digital Business & Innovation gives me both a business perspective and technical foundations. I enjoy understanding how software, networks and operational processes fit together, and I have participated in international festival activities and language exchange.|2023年9月に東京国際大学へ入学し、2027年8月に卒業予定です。デジタルビジネス・イノベーション専攻でビジネスの視点と技術的基礎を学んでいます。ソフトウェア、ネットワーク、現場の業務プロセスのつながりに関心があり、国際交流イベントや言語交流にも参加しました。
Learning alongside people from different cultures has made me more comfortable adapting, asking questions and finding shared understanding.|様々な文化背景を持つ人々と学ぶことで、環境に適応し、疑問を尋ね、相互理解を得ることに慣れてきました。
Earning responsibility at work|現場で任される責任
I began at McDonald’s Roppongi Hills in October 2023. Within ten months, I became a Crew Trainer and have trained and supported approximately 30–40 crew members. On busy shifts, I coordinate station placement, communicate shortages and balance service with production. This experience is the practical foundation for my interest in operational technology.|2023年10月にマクドナルド六本木ヒルズ店で働き始め、10か月でクルートレーナーに昇格しました。これまで約30〜40人のクルーの育成・支援に携わりました。繁忙時には配置調整、不足の共有、接客と調理のバランス調整を行っています。この経験が現場の業務技術への関心の土台となっています。
30–40 crew supported|約30〜40人のスタッフを支援
Working in Japanese and English has taught me to communicate clearly under pressure, notice where colleagues need support and take responsibility instead of waiting for someone else to solve a problem.|日本語と英語で働くことで、忙しい状況下でも明確に伝え、同僚が支援を必要とする場面に気づき、他の人を待つのではなく責任を持って行動することを学びました。
I want to work on systems that make real operations more dependable. Bengali is my native language; I speak fluent English, use Japanese in the workplace and speak conversational Hindi. I enjoy football, Japanese karaoke and planning trips. My longer-term goal is to become someone others can rely on, support my family and contribute to the communities I belong to.|実際の業務をより安定させるシステムに携わりたいです。ベンガル語が母語で、英語は流暢、日本語は職場で使用し、ヒンディー語は日常会話ができます。サッカー、日本語のカラオケ、旅行計画が趣味です。将来は周囲から信頼され、家族を支え、社会に貢献できる人になりたいです。
Bengali|ベンガル語
English|英語
Japanese|日本語
Hindi|ヒンディー語
The project directory and my full profile continue below. You can read everything without completing the walk.|以下にプロジェクト一覧と詳しいプロフィールをご用意しています。散策を完了しなくてもすべてご覧いただけます。
Time-series modeling district · 研究街|時系列予測 · 研究街
My focus: translate a real operational problem into constraints and a transparent decision process.|重視した点：現場の実際の課題を制約と透明性のある意思決定プロセスに置き換えること。
My focus: trace a symptom through dependencies with observable evidence, not a guessed cause.|重視した点：原因を推測せず、観測可能な根拠から依存関係をたどること。
My role: refine reference sources and prompts; improve repeated meal suggestions; test validated updates.|担当：参考情報とプロンプトの改善、献立提案の重複改善、検証付きの更新テスト。
My role: Stage 3 CV tailoring, connecting real candidate evidence to requirements.|担当：第3段階の履歴書改善。応募者の実際の経験と募集要件を結び付けること。
My role: select the paired series, build the Orange workflow and understand horizon-specific evaluation.|担当：2つの時系列の選定、Orange分析フロー構築、予測期間ごとの評価の理解。
My role: joint research and presentation of modeling and evaluation. Team result, not a solo model.|担当：共同研究およびモデル・評価に関する発表。個人で構築したモデルではなくチームの成果。
Professional direction: enterprise infrastructure, workplace systems and practical automation.|今後の方向性：企業ITインフラ、職場のシステム、実用的な自動化。
Learning to lead a team started long before I moved to Japan.|チームをまとめることを学び始めたのは、来日するよりも前のことでした。
The connection between business processes and technical systems is what I find most interesting.|業務プロセスと技術システムのつながりに最も関心があります。
A good shift depends on communicating clearly and noticing when someone else needs help.|良い現場運営には明確な意思疎通と、周囲が支援を必要とする時に気づくことが大切です。
I hope to grow through real challenges and be someone colleagues can rely on.|実際の課題への挑戦を通じて成長し、同僚から信頼される人になりたいです。
5 / 10 / 15-day forecasts|5・10・15日予測
100,132 records|100,132件の取引
4 models|4モデル
Held-out evaluation|独立テストデータでの評価
Scroll past to projects, or start the walk|下へスクロールしてプロジェクトを見るか、散策を開始
Start walk →|散策を開始 →
UNIVARIATE|単変量
MULTIVARIATE|多変量
EVALUATION|評価
01 / DATA|01 / データ
02 / PREPROCESS|02 / 前処理
03 / MODELS|03 / モデル
Digital Business & Innovation · 100% tuition scholarship · Expected graduation August 2027|デジタルビジネス・イノベーション専攻 · 授業料100%免除の奨学金 · 2027年8月卒業予定
CV / English|履歴書（英語）
Return to welcome|トップへ戻る
Portfolio navigation|ポートフォリオのナビゲーション
Career CV in English|英語のキャリアプロフィール
Switch portfolio language|表示言語を切り替える
Illustrated night walk in Tokyo|イラストで巡る東京の夜
ShiftFlow project inside the restaurant|飲食店内のShiftFlowプロジェクト
Technology stack|使用技術
9 of 9 positions filled|9枠中9枠配置済み
Demonstration chapters|実演の章
Normal lunch|通常の昼シフト
Rush with absences|欠勤のある繁忙時
Gap result|不足枠の結果
InfraWatch measured incident investigation|InfraWatchの障害実測調査
Choose measured incident|実測する障害を選択
Gateway, registry, and database evidence|ゲートウェイ、レジストリ、DBの記録
Incident evidence chapters|障害検証の章
Observed incident|観測した障害
Diagnosis|診断
Verified recovery|復旧検証済み
Haul-E collaborative inventory prototype inside the grocery shop|青果店内のHaul-E共同在庫プロトタイプ
Original stock|更新前の在庫
Propose and confirm update|変更の提案と承認
Validated inventory|検証済みの在庫
Interview Universe collaborative practice prototype inside the career studio|キャリアスタジオ内のInterview Universe共同面接練習プロトタイプ
Practice prompt|練習用の質問
Sample answer|回答例
Example feedback|フィードバック例
Technical skills and competencies|技術スキル
Telecom price forecasting research|通信企業の株価予測研究
Tokyo property price research|東京の不動産価格研究
Education and academic work|学歴と大学での取り組み
Technical project case study|技術プロジェクトの事例
Scroll to explore the portfolio|スクロールしてポートフォリオを見る
Animated Tokyo streets|東京の街のアニメーション
Continuous Tokyo street|続く東京の街
Discover the alley snack thief|路地の夜食泥棒を見つける
Portfolio notes|ポートフォリオの説明
Walk progress|散策の進行状況
Previous stop|前の場所
Skip the walk and open all projects|散策を終了して全プロジェクトへ
Projects, career profile and links|プロジェクト、プロフィール、リンク
Jump directly to featured projects|主なプロジェクトへ移動
Project and skills directory|プロジェクト・スキル一覧
`;
const dict=new Map(pairs.trim().split('\n').filter(x=>x.includes('|')).map(line=>{const i=line.indexOf('|');return [line.slice(0,i),line.slice(i+1)]}));
const normalize=s=>s.trim().replace(/\s+/g,' ');
const rev=new Map();
for (const [en,ja] of dict) if (!rev.has(ja)) rev.set(ja,en);
let lang=new URLSearchParams(location.search).get('lang')==='ja'?'ja':'en';
const seen=new WeakMap(), attrs=new WeakMap();
const skip='script,style,code,pre,textarea,[contenteditable],[data-v14-ja]';
function localize(en){
 const key=normalize(en);
 if(dict.has(key))return dict.get(key);
 let m;
 if((m=key.match(/^Location (\d+) of (\d+)$/)))return `全${m[2]}地点中 ${m[1]}地点`;
 if((m=key.match(/^POS (\d+)$/)))return `枠 ${m[1]}`;
 if((m=key.match(/^Observed · (.+)$/)))return `観測 · ${dict.get(m[1])||m[1]}`;
 if((m=key.match(/^Diagnosis · (.+)$/)))return `診断 · ${m[1]}`;
 if((m=key.match(/^Open (.+) demonstration$/)))return `${dict.get(m[1])||m[1]} の実演を開く`;
 if((m=key.match(/^(\d+(?:,\d+)*) sales$/)))return `${m[1]}件の取引`;
 if((m=key.match(/^(\d+) languages$/)))return `${m[1]}言語`;
 return en.trim();
}
function textNode(n){
 const p=n.parentElement;if(!p||p.closest(skip)||p.id==='language-toggle')return;
 const raw=n.nodeValue;if(!raw||!raw.trim())return;
 let state=seen.get(n);
 if(!state||state.rendered!==raw){
  const en=raw;
  state={en,ja:p.hasAttribute('data-ja')&&Array.from(p.childNodes).filter(x=>x.nodeType===3&&x.textContent.trim()).length===1?p.getAttribute('data-ja'):localize(en)};
  seen.set(n,state);
 }
 // Whitespace can include newlines/non-breaking spaces; replace the entire core when normalized differs.
 const desired=lang==='ja'&&state.ja!==state.en.trim()?state.en.match(/^\s*/)[0]+state.ja+state.en.match(/\s*$/)[0]:state.en;
 state.rendered=desired;if(raw!==desired)n.nodeValue=desired;
}
function attrNode(el){
 if(!el||el.closest(skip)||el.id==='language-toggle')return;
 for(const key of ['aria-label','title','placeholder']){
  const value=el.getAttribute(key);if(!value)continue;
  let all=attrs.get(el);if(!all){all={};attrs.set(el,all)}
  let s=all[key];if(!s||s.rendered!==value){s={en:value,ja:el.getAttribute('data-ja-'+key)||localize(value)};all[key]=s}
  const desired=lang==='ja'?s.ja:s.en;s.rendered=desired;if(desired!==value)el.setAttribute(key,desired);
 }
}
function process(root){
 if(root.nodeType===3){textNode(root);return;}
 if(root.nodeType!==1&&root.nodeType!==9)return;
 if(root.nodeType===1)attrNode(root);
 if(root.querySelectorAll)root.querySelectorAll('[aria-label],[title],[placeholder]').forEach(attrNode);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=walker.nextNode()))textNode(n);
}
const linkDefaults=new WeakMap();
function updateLinks(){
 document.querySelectorAll('a[href]').forEach(a=>{
  const href=a.getAttribute('href');if(!href||!/^recruiter\.html(?:[?#]|$)/.test(href))return;
  if(!linkDefaults.has(a)){if(/(?:\?|&)lang=/.test(href))return;linkDefaults.set(a,href)}
  const base=linkDefaults.get(a);
  const url=new URL(base,location.href);if(lang==='ja')url.searchParams.set('lang','ja');
  a.setAttribute('href',url.pathname.split('/').pop()+url.search+url.hash);
 });
}
function setLang(value,changeUrl=true){
 lang=value==='ja'?'ja':'en';document.documentElement.lang=lang;
 if(changeUrl){const url=new URL(location.href);if(lang==='ja')url.searchParams.set('lang','ja');else url.searchParams.delete('lang');history.replaceState(history.state,'',url)}
 process(document.body); const button=document.getElementById('language-toggle');
 if(button){button.textContent=lang==='ja'?'EN':'日本語';button.setAttribute('aria-label',lang==='ja'?'Switch to English':'日本語に切り替える');button.setAttribute('aria-pressed',String(lang==='ja'));button.setAttribute('title',lang==='ja'?'English':'日本語')}
 updateLinks(); if(typeof window.demoUpgradeSetLanguage==='function')window.demoUpgradeSetLanguage(lang);
 window.dispatchEvent(new CustomEvent('portfolio-language-change',{detail:{lang}}));
}
window.portfolioSetLanguage=setLang;window.portfolioGetLanguage=()=>lang;
function start(){
 setLang(lang,false);
 document.getElementById('language-toggle')?.addEventListener('click',()=>setLang(lang==='ja'?'en':'ja'));
 const observer=new MutationObserver(records=>{for(const r of records){
 if(r.type==='characterData')textNode(r.target);
 else if(r.type==='attributes')attrNode(r.target);
 else r.addedNodes.forEach(process);
 }});
 observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();