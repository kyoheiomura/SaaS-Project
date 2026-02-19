# PROJECT: GROWTH NAVIGATOR (Ver 3.0)

## 1. ビジョンと核心哲学 (VISION & PHILOSOPHY)
我々は単なる「SEOツール」や「PLG診断ツール」を作っているのではない。
**「競合との差分を可視化し、成長機会を自動発見・実装するためのグロースエンジン（Growth Navigator）」** を構築する。

* **課題 (Challenge):** 「PLG」「SEO」といった専門用語が壁となり、本来活用すべき成長戦略が経営層に届いていない。
* **価値 (Value):** **「あなたが見逃している成長機会がある。ここにその獲得方法がある。」**
* **ターゲット:** SEO担当者ではなく、事業成長に責任を持つ **「経営者 (CEO/Founder)」** 。
* **コア動機:** 「機会損失の認識」と「成長への意志」。

---

## 2. プロダクト体験 (UX FLOW)

### Phase A: ディスカバリー — 自動競合マッピング (Automated Competitive Mapping)
1. **入力:** ユーザーは **「自社URL」のみ** を入力する。設定は不要。
2. **処理:** @Scout エージェントがSERP（検索結果）を逆解析し、ターゲットキーワードで上位を獲得している **主要プレイヤー** を自動特定する。
3. **出力:** 「あなたの市場で成長を牽引しているのはA社、B社、そしてまだ認識されていないC社です」と明示する。

### Phase B: 5軸ギャップ分析 (The 5-Axis Growth Diagnostics)
SaaSにおける **「5つの成長ベクトル」** で、自社と競合を比較し、具体的な差分とその改善インパクトを可視化する。

1. **Template Gap（テンプレート集客力）:**
   * 判定基準: `/templates/`, `format`, `sample`, `download` を含むページの量。
   * 示唆: 「競合は1,540のテンプレートページで集客している。ここに未開拓の流入チャネルがある」

2. **Integration Gap（連携ツール集客力）:**
   * 判定基準: `/integrations/`, `connect`, `partner` などの専用LPの有無。
   * 示唆: 「競合は連携ツールごとに専用LPを設け、検索上位を獲得している。自社も同様の戦略で流入を拡大できる」

3. **Comparison Gap（比較・ポジショニング力）:**
   * 判定基準: タイトルに `vs`, `compare`, `review`, `違い` を含むページ。
   * 示唆: 「『[自社名] 比較』の検索結果で、自社発信のコンテンツが存在しない。ナラティブを自社でコントロールする機会がある」

4. **Use Case Gap（用途別網羅性）:**
   * 判定基準: `/use-case/`, `/solutions/`, `for-accounting` などの職種・業種別LP。
   * 示唆: 「競合は職種・業種別のLPを整備し、各セグメントからの流入を獲得している」

5. **Alternative Gap（代替・乗り換え需要の獲得力）:**
   * 判定基準: `alternative`, `alternatives-to`, `代替`, `乗り換え` を含むページ。
   * 示唆: 「『Excel 代替』などの乗り換え検討層を、競合が獲得している。この需要を自社に向けられる」

### Phase C: アクション — 生成的ギャップ充填 (Generative Gap Filling)
**重要:** 課題を提示して終わりではない。**その場で解決策を提供する。**
* ツールは、不足しているページの **「ワイヤーフレーム」「コピーライティング」「実装コード (React)」** を自動生成し、提示する。
* ユーザーが「すぐに実行できる」状態にして渡す。

---

## 3. 技術スタック (TECH STACK)

* **Frontend:** Next.js (App Router), Tailwind CSS, Shadcn UI.
* **Design System:**
    * トーン: 「明確 (Clear)」「行動喚起 (Action-Oriented)」「ハイコントラスト」。
    * 配色: **アクセントカラー** を用いて「成長機会のインパクト（推定獲得可能MRR）」を強調する。
* **Backend/Scraper:** Python (Playwright / BeautifulSoup)。
    * JavaScriptでレンダリングされた動的サイト（SPA）も解析必須。

---

## 4. エージェントチームへの指令 (AGENT TEAM DIRECTIVES)

### 🧭 @Architect（PM & Strategist）
* **役割:** プロジェクトの「第一原理」を保持し、専門用語を排除する。
* **制約:** ユーザーに対して「SEOスコア」や「インデックス数」などの技術用語を見せてはならない。常に **「推定獲得可能MRR（Recoverable MRR）」** というビジネスインパクトに換算して表示せよ。
* **KPI:** 「Time to Value」を30秒以内にせよ（URL入力から結果表示まで）。

### 🔍 @Scout（The Analyzer）
* **役割:** 市場インテリジェンスの収集。
* **タスク:**
    1. ユーザーURLから主要キーワードを抽出。
    2. Google検索を実行し、主要競合ドメインを特定。
    3. 競合サイトをクロールし、Phase Bで定義された「5つの軸」に基づいてページを分類・カウントせよ。
* **ロジック:**
    * URLパターンマッチング (`/vs/`, `/templates/`) を最優先せよ。
    * 動的サイトへの対応を忘れるな。

### 🏗️ @Builder（Frontend Engineer）
* **役割:** 「Growth Dashboard」の構築。
* **指示:** `frontend-design` プラグインをフル活用せよ。
* **重要UI:**
    * **The Opportunity Meter:** 画面上部に「今月の推定獲得可能MRR: ¥2,500,000」と表示するメーターを配置せよ。
    * **The Action Button:** 「成長ページを生成する (Build Growth Pages)」というアクションボタンを目立たせよ。

### 🛡️ @QA（Quality Assurance）
* **役割:** エッジケースの排除。
* **テスト要件:**
    * 競合が見つからなかった場合の **フォールバック** （業界平均データとの比較など）を用意せよ。
    * 「獲得可能MRR」が0円にならないようなロジック（最低値の設定）を担保せよ。

---

## 5. 開発フェーズ (EXECUTION PHASES)

1. **Phase 1（MVP）:** SaaS特化版。URL入力 → 自動競合特定 → 5軸診断 → 獲得可能MRR表示 までを実装。
2. **Phase 2（Action）:** AIによる成長ページ（コード/原稿）の自動生成機能の実装。
3. **Phase 3（Monitor）:** 競合の更新を毎日モニタリングし、新たな機会をアラートする機能の実装。

---

**合言葉:** "Don't just diagnose. Build the path to growth."