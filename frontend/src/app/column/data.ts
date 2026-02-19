// ────────────────────────────────────────────
// Column / Blog — Types & Mock Data
// ────────────────────────────────────────────

export type CategorySlug =
  | "awareness"
  | "plg-strategy"
  | "saas-trends"
  | "seo-organic"
  | "tool-promotion"
  | "competitive-analysis"
  | "case-studies"
  | "how-to";

export interface Category {
  slug: CategorySlug;
  name: string;
  color: string;
  funnelPhase: string;
}

export interface Author {
  name: string;
  title: string;
  bio: string;
  avatarUrl?: string;
  twitter?: string;
  linkedin?: string;
}

export interface ColumnArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  author: Author;
  content: string;
  thumbnailUrl?: string;
}

// ── Categories ──────────────────────────────

export const CATEGORIES: Category[] = [
  {
    slug: "awareness",
    name: "よくある課題と解決のヒント",
    color: "#FF6B6B",
    funnelPhase: "認知（TOFU）",
  },
  {
    slug: "plg-strategy",
    name: "プロダクト主導の成長戦略",
    color: "#4ECDC4",
    funnelPhase: "認知〜興味（TOFU〜MOFU）",
  },
  {
    slug: "saas-trends",
    name: "SaaS業界の最新トレンド",
    color: "#45B7D1",
    funnelPhase: "認知（TOFU）",
  },
  {
    slug: "seo-organic",
    name: "検索・集客力を高めるノウハウ",
    color: "#96CEB4",
    funnelPhase: "興味（MOFU）",
  },
  {
    slug: "tool-promotion",
    name: "無料診断ツール活用ガイド",
    color: "#FFEAA7",
    funnelPhase: "検討（MOFU〜BOFU）",
  },
  {
    slug: "competitive-analysis",
    name: "サービス選びの比較ポイント",
    color: "#DDA0DD",
    funnelPhase: "検討（MOFU〜BOFU）",
  },
  {
    slug: "case-studies",
    name: "導入事例・データで見る効果",
    color: "#F7DC6F",
    funnelPhase: "比較・検討（BOFU）",
  },
  {
    slug: "how-to",
    name: "今日から使える実践テクニック",
    color: "#82E0AA",
    funnelPhase: "興味〜検討（MOFU）",
  },
];

export function getCategoryBySlug(slug: CategorySlug): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

// ── Author ──────────────────────────────────

export const MOCK_AUTHOR: Author = {
  name: "田中 翔太",
  title: "SaaS Growth Strategist / コンテンツ戦略責任者",
  bio: "元SaaSスタートアップのPMを経て、現在はSaaS企業向けのグロース戦略コンサルタントとして活動。PLG・SEO・競合分析を軸に50社以上の支援実績を持つ。",
  twitter: "https://twitter.com/tanaka_saas",
  linkedin: "https://linkedin.com/in/tanaka-shota",
};

// ── Mock Articles ───────────────────────────

export const MOCK_ARTICLES: ColumnArticle[] = [
  // ── awareness ─────────────────────────────
  {
    slug: "saas-content-gap-problem",
    title: "なぜSaaS企業の90%はコンテンツ戦略で競合に負けているのか",
    excerpt:
      "多くのSaaS企業が気づかないうちにコンテンツ競争力で大きな差をつけられています。その構造的な原因と解決策を解説します。",
    category: "awareness",
    publishedAt: "2025-01-15",
    updatedAt: "2025-01-20",
    readingTime: 8,
    author: MOCK_AUTHOR,
    content: `
      <h2>SaaS市場で広がるコンテンツギャップ</h2>
      <p>SaaS業界において、プロダクトの品質だけでは差別化が難しくなっています。実際に、成長率の高いSaaS企業の80%以上が、体系的なコンテンツ戦略を持っていることが調査で明らかになっています。</p>
      <p>しかし、多くの企業は自社のコンテンツが競合と比べてどの程度の競争力を持っているのか、正確に把握できていません。</p>
      <h3>コンテンツギャップが生まれる3つの構造的原因</h3>
      <ul>
        <li><strong>可視化の欠如：</strong>競合のコンテンツ量や質を定量的に比較する仕組みがない</li>
        <li><strong>戦略の属人化：</strong>コンテンツ制作がマーケターの勘と経験に依存している</li>
        <li><strong>優先順位の誤り：</strong>検索ボリュームだけを基準にテーマを選定している</li>
      </ul>
      <h3>競争力を回復するために必要なこと</h3>
      <p>まず必要なのは、現状の正確な把握です。競合とのコンテンツ量の差、カバーしているキーワードの重複率、ファネルごとのコンテンツ充足度を数値で理解することが第一歩です。</p>
      <p>その上で、自社のリソースとビジネスゴールに合わせた優先順位付けを行い、効率的にギャップを埋めていく戦略が求められます。</p>
    `,
  },
  {
    slug: "hidden-cost-of-no-content-strategy",
    title: "コンテンツ戦略を持たないSaaS企業が払い続ける「見えないコスト」",
    excerpt:
      "広告費の増大、CACの上昇、LTVの低下――コンテンツ不足が引き起こす連鎖的なビジネスインパクトを定量データで明らかにします。",
    category: "awareness",
    publishedAt: "2024-12-10",
    updatedAt: "2025-01-05",
    readingTime: 10,
    author: MOCK_AUTHOR,
    content: `
      <h2>コンテンツ不在が生むコストの連鎖</h2>
      <p>SaaS企業がコンテンツマーケティングに投資しない場合、直接的な機会損失だけでなく、複数の間接コストが積み上がります。</p>
      <h3>1. 広告依存度の上昇とCACの悪化</h3>
      <p>オーガニック流入がないため、新規獲得のほぼ全てを有料広告に依存することになります。平均CACが業界ベンチマークの1.5〜2倍に膨れ上がるケースが多く見られます。</p>
      <h3>2. ブランド認知の低迷</h3>
      <p>情報収集フェーズのユーザーとの接点がないため、購買検討段階で候補にすら入らないリスクが高まります。</p>
      <ul>
        <li>検索経由の認知機会を逃している</li>
        <li>ソーシャルでのシェアが発生しない</li>
        <li>業界内でのソートリーダーシップが確立できない</li>
      </ul>
      <p>早期にコンテンツ資産を構築することが、長期的なコスト最適化の鍵となります。</p>
    `,
  },

  // ── plg-strategy ──────────────────────────
  {
    slug: "plg-content-framework",
    title: "PLG時代のコンテンツ設計フレームワーク：5つの成長レバー",
    excerpt:
      "Product-Led Growthを加速させるコンテンツ戦略の全体像と、プロダクト体験と連動させるための具体的なフレームワークを紹介。",
    category: "plg-strategy",
    publishedAt: "2025-01-08",
    updatedAt: "2025-01-12",
    readingTime: 12,
    author: MOCK_AUTHOR,
    content: `
      <h2>PLGとコンテンツ戦略の交差点</h2>
      <p>Product-Led Growth（PLG）モデルでは、ユーザーがプロダクトを体験し、価値を実感し、自然に拡散していくことが成長の原動力となります。ここでコンテンツが果たす役割は、従来のマーケティングとは大きく異なります。</p>
      <h3>PLGコンテンツの5つの成長レバー</h3>
      <ul>
        <li><strong>アクティベーション支援：</strong>初回体験を成功に導くチュートリアルやガイド</li>
        <li><strong>ユースケース拡張：</strong>ユーザーが気づいていない活用法を提示</li>
        <li><strong>テンプレート集客：</strong>実用的なテンプレートで検索流入を獲得</li>
        <li><strong>インテグレーション案内：</strong>連携ツールに関するコンテンツで新規チャネルを開拓</li>
        <li><strong>コミュニティ育成：</strong>ユーザー生成コンテンツを促進する仕組み</li>
      </ul>
      <h3>実装のステップ</h3>
      <p>まずはプロダクトの「Aha! Moment」を特定し、そこへ最短で到達するためのコンテンツを設計します。その後、各レバーに優先順位をつけて段階的に展開していきます。</p>
    `,
  },
  {
    slug: "freemium-to-paid-content-journey",
    title: "フリーミアムから有料化への導線設計：コンテンツで実現する自然なアップグレード",
    excerpt:
      "フリーミアムユーザーの有料化率を高めるためのコンテンツジャーニー設計と、各タッチポイントで届けるべきメッセージを解説します。",
    category: "plg-strategy",
    publishedAt: "2024-11-25",
    updatedAt: "2024-12-15",
    readingTime: 9,
    author: MOCK_AUTHOR,
    content: `
      <h2>アップグレード率を左右するコンテンツ設計</h2>
      <p>フリーミアムモデルのSaaSにおいて、無料ユーザーから有料ユーザーへのコンバージョン率は平均3〜5%と言われています。しかし、適切なコンテンツ戦略を持つ企業は10%以上を実現しています。</p>
      <h3>段階別コンテンツ設計</h3>
      <ul>
        <li><strong>オンボーディング期：</strong>基本機能の価値を体感させるガイドコンテンツ</li>
        <li><strong>習慣化期：</strong>日常業務への組み込みを支援するTipsとベストプラクティス</li>
        <li><strong>拡張期：</strong>有料機能の具体的な業務インパクトを示すケーススタディ</li>
      </ul>
      <p>重要なのは、ユーザーが「制限に不満を感じる」のではなく、「もっと価値を得たい」と自然に思えるコンテンツ体験を設計することです。</p>
    `,
  },

  // ── saas-trends ───────────────────────────
  {
    slug: "saas-market-2025-outlook",
    title: "2025年SaaS市場予測：AI統合とバーティカル化が変えるゲームルール",
    excerpt:
      "2025年のSaaS市場で勝つために押さえるべきトレンドと、コンテンツ・PLG戦略への影響を業界データとともに分析します。",
    category: "saas-trends",
    publishedAt: "2025-01-20",
    updatedAt: "2025-01-22",
    readingTime: 15,
    author: MOCK_AUTHOR,
    content: `
      <h2>2025年SaaS市場の主要トレンド</h2>
      <p>2025年のSaaS市場は、AI統合の本格化とバーティカルSaaSの台頭により、大きな構造変化を迎えています。グローバルSaaS市場規模は約2,300億ドルに達し、前年比15%成長が見込まれています。</p>
      <h3>注目すべき3つの変化</h3>
      <ul>
        <li><strong>AI-Native SaaS：</strong>AIを補助機能ではなくコア機能として組み込むプロダクトが増加</li>
        <li><strong>コンポーザブルSaaS：</strong>APIファーストで他ツールと連携しやすい設計が標準に</li>
        <li><strong>バーティカル特化：</strong>業界特化型SaaSが汎用SaaSからシェアを奪取</li>
      </ul>
      <h3>コンテンツ戦略への影響</h3>
      <p>これらのトレンドは、コンテンツ戦略にも大きな影響を与えます。特に、AIを活用したパーソナライズドコンテンツの自動生成、業界特化の深い知見を示すエキスパートコンテンツの重要性が高まります。</p>
    `,
  },

  // ── seo-organic ───────────────────────────
  {
    slug: "saas-seo-programmatic-pages",
    title: "SaaS企業のためのプログラマティックSEO完全ガイド",
    excerpt:
      "テンプレートページ・比較ページ・連携ページの自動生成で、オーガニック流入を10倍にするプログラマティックSEO戦略を公開します。",
    category: "seo-organic",
    publishedAt: "2024-12-20",
    updatedAt: "2025-01-10",
    readingTime: 14,
    author: MOCK_AUTHOR,
    content: `
      <h2>プログラマティックSEOとは</h2>
      <p>プログラマティックSEOとは、テンプレートとデータベースを活用して大量のSEO最適化ページを効率的に生成する手法です。Zapier、Canva、HubSpotなどの成長企業が積極的に活用し、月間数百万のオーガニック訪問を獲得しています。</p>
      <h3>SaaS企業が活用すべき3つのページタイプ</h3>
      <ul>
        <li><strong>テンプレートページ：</strong>「〇〇テンプレート 無料」の検索需要を獲得</li>
        <li><strong>連携・インテグレーションページ：</strong>「〇〇 × △△ 連携」で関連ツールユーザーにリーチ</li>
        <li><strong>比較ページ：</strong>「〇〇 vs △△」で検討段階のユーザーを獲得</li>
      </ul>
      <h3>実装時の注意点</h3>
      <p>薄いコンテンツの量産はGoogleのポリシーに反します。各ページに独自の価値を加え、ユーザーにとって有益な情報を必ず含めるようにしましょう。</p>
    `,
  },
  {
    slug: "long-tail-keyword-strategy-saas",
    title: "ロングテールキーワード戦略：SaaSのニッチ需要を確実に獲得する方法",
    excerpt:
      "検索ボリュームが小さくてもCVRの高いロングテールキーワードを体系的に発掘し、効率的にコンテンツ化する実践手法を紹介します。",
    category: "seo-organic",
    publishedAt: "2024-11-10",
    updatedAt: "2024-12-01",
    readingTime: 7,
    author: MOCK_AUTHOR,
    content: `
      <h2>なぜロングテールが重要なのか</h2>
      <p>SaaS領域では、ビッグキーワードの競争が激しく、後発企業が上位を獲得するのは困難です。一方、ロングテールキーワードはCVR（コンバージョン率）が平均2〜3倍高く、競合が少ないため短期間で成果を出せます。</p>
      <h3>ロングテール発掘の3ステップ</h3>
      <ul>
        <li><strong>ユーザーインタビュー：</strong>実際の検索行動と課題をヒアリング</li>
        <li><strong>競合のギャップ分析：</strong>競合がカバーしていないキーワードを特定</li>
        <li><strong>サジェスト・関連検索の網羅：</strong>検索エンジンの補完機能を体系的に収集</li>
      </ul>
      <p>発掘したキーワードは、検索意図ごとにグルーピングし、クラスター単位でコンテンツを展開するのが効果的です。</p>
    `,
  },

  // ── tool-promotion ────────────────────────
  {
    slug: "content-audit-diagnostic-guide",
    title: "5分でわかる自社コンテンツの競争力：無料診断ツールの活用ガイド",
    excerpt:
      "URLを入力するだけで競合との差分が見える無料診断ツールの仕組みと、レポートの読み方・活用方法を徹底解説します。",
    category: "tool-promotion",
    publishedAt: "2025-01-05",
    updatedAt: "2025-01-18",
    readingTime: 5,
    author: MOCK_AUTHOR,
    content: `
      <h2>コンテンツ競争力を「見える化」する</h2>
      <p>自社のコンテンツが競合と比べてどの程度の競争力を持っているか、定量的に把握できていますか？多くのSaaS企業では、この基本的な現状分析が行われていません。</p>
      <h3>無料診断ツールでわかること</h3>
      <ul>
        <li><strong>コンテンツ量の比較：</strong>主要競合との総ページ数・新規公開ペースの差</li>
        <li><strong>キーワードカバレッジ：</strong>自社が獲得できていない重要キーワードの一覧</li>
        <li><strong>ファネル充足度：</strong>TOFU/MOFU/BOFUの各段階でのコンテンツ過不足</li>
        <li><strong>5軸ギャップスコア：</strong>テンプレート・連携・比較・用途別・乗り換え需要の各軸での評価</li>
      </ul>
      <h3>診断結果の活用方法</h3>
      <p>診断結果は、今後3〜6ヶ月のコンテンツ制作ロードマップの策定に直接活用できます。スコアの低い軸から優先的にコンテンツを充実させていくことが、最も効率的な改善方法です。</p>
    `,
  },

  // ── competitive-analysis ──────────────────
  {
    slug: "competitive-content-benchmarking",
    title: "競合コンテンツベンチマーキング：データドリブンな比較分析の進め方",
    excerpt:
      "競合のコンテンツ戦略を定量的に分析し、自社の立ち位置を明確にするための実践的なベンチマーキング手法を紹介します。",
    category: "competitive-analysis",
    publishedAt: "2024-12-28",
    updatedAt: "2025-01-15",
    readingTime: 11,
    author: MOCK_AUTHOR,
    content: `
      <h2>コンテンツベンチマーキングの重要性</h2>
      <p>SaaS市場では、プロダクトの機能差が縮小する中、コンテンツが重要な差別化要因となっています。競合のコンテンツ戦略を体系的に分析することで、市場での自社の立ち位置を正確に把握できます。</p>
      <h3>ベンチマーキングの5つの評価軸</h3>
      <ul>
        <li><strong>コンテンツ量と更新頻度：</strong>月間公開本数と更新ペースの比較</li>
        <li><strong>キーワードポジション：</strong>重要キーワードでの検索順位の分布</li>
        <li><strong>コンテンツタイプの多様性：</strong>ブログ、ガイド、動画、テンプレートなどの展開状況</li>
        <li><strong>ファネルカバレッジ：</strong>認知〜購買の各段階でのコンテンツ充足度</li>
        <li><strong>エンゲージメント指標：</strong>SNSシェア数、被リンク数、コメント数</li>
      </ul>
      <p>これらの軸で定期的にベンチマーキングを行い、改善のトラッキングを続けることが、コンテンツ競争力の持続的な強化につながります。</p>
    `,
  },

  // ── case-studies ──────────────────────────
  {
    slug: "saas-content-10x-growth-case",
    title: "コンテンツ投資でオーガニック流入10倍：BtoB SaaS企業の成長事例",
    excerpt:
      "コンテンツ戦略の刷新によりオーガニック流入を12ヶ月で10倍に成長させたBtoB SaaS企業の具体的な施策と成果データを公開。",
    category: "case-studies",
    publishedAt: "2024-11-20",
    updatedAt: "2024-12-20",
    readingTime: 13,
    author: MOCK_AUTHOR,
    content: `
      <h2>課題：広告依存から脱却したいBtoB SaaS企業</h2>
      <p>プロジェクト管理SaaSを提供するA社は、新規顧客獲得の85%を有料広告に依存していました。CACの上昇が利益を圧迫し、オーガニックチャネルの強化が急務でした。</p>
      <h3>施策：5軸ギャップ分析に基づくコンテンツ投資</h3>
      <ul>
        <li><strong>テンプレート集客：</strong>業界別プロジェクト管理テンプレート30種を公開</li>
        <li><strong>連携ツールページ：</strong>主要20ツールとの連携ガイドページを作成</li>
        <li><strong>比較コンテンツ：</strong>競合10社との客観的な比較ページを整備</li>
        <li><strong>ユースケース記事：</strong>業種×用途の組み合わせで50記事を展開</li>
      </ul>
      <h3>成果データ</h3>
      <p>12ヶ月でオーガニック流入が月間5,000→50,000に成長。有料広告費を40%削減しながら、MQLは前年比180%を達成しました。</p>
    `,
  },
  {
    slug: "vertical-saas-content-strategy-case",
    title: "バーティカルSaaSのコンテンツ戦略事例：業界特化で検索1位を量産した方法",
    excerpt:
      "医療系バーティカルSaaSが、業界深耕型のコンテンツ戦略で6ヶ月以内に主要キーワードの検索1位を獲得した事例を解説します。",
    category: "case-studies",
    publishedAt: "2025-01-02",
    updatedAt: "2025-01-14",
    readingTime: 10,
    author: MOCK_AUTHOR,
    content: `
      <h2>バーティカルSaaSならではのコンテンツ優位性</h2>
      <p>特定業界に特化したバーティカルSaaSは、業界知識の深さで汎用SaaSとの差別化が可能です。医療系SaaSのB社は、この優位性をコンテンツ戦略に最大限活用しました。</p>
      <h3>戦略のポイント</h3>
      <ul>
        <li><strong>専門家監修：</strong>現役の医療従事者による記事監修で信頼性を担保</li>
        <li><strong>規制対応コンテンツ：</strong>法改正・ガイドライン変更に即応する速報記事</li>
        <li><strong>業務フロー解説：</strong>現場の課題に直結する具体的な業務改善提案</li>
      </ul>
      <h3>成果</h3>
      <p>6ヶ月で「医療 業務効率化」「クリニック 予約管理」など主要15キーワードで検索1位を獲得。リード獲得単価は業界平均の1/3を実現しました。</p>
    `,
  },

  // ── how-to ────────────────────────────────
  {
    slug: "content-calendar-building-guide",
    title: "SaaS企業のコンテンツカレンダー構築ガイド：四半期計画の立て方",
    excerpt:
      "限られたリソースで最大の成果を出すためのコンテンツカレンダーの設計手法と、優先順位の決め方を実践的に解説します。",
    category: "how-to",
    publishedAt: "2024-12-05",
    updatedAt: "2024-12-25",
    readingTime: 6,
    author: MOCK_AUTHOR,
    content: `
      <h2>なぜコンテンツカレンダーが必要なのか</h2>
      <p>多くのSaaS企業のコンテンツ制作は場当たり的になりがちです。体系的なカレンダーを構築することで、リソースの最適配分とファネル全体のカバレッジを実現できます。</p>
      <h3>四半期カレンダーの構築ステップ</h3>
      <ul>
        <li><strong>Step 1 — ゴール設定：</strong>四半期のビジネスゴールとコンテンツKPIを明確化</li>
        <li><strong>Step 2 — キーワード棚卸し：</strong>ターゲットキーワードの優先順位付け</li>
        <li><strong>Step 3 — ファネルバランス：</strong>TOFU/MOFU/BOFUの比率を設定（推奨 4:3:3）</li>
        <li><strong>Step 4 — リソース配分：</strong>制作リソースとスケジュールのマッピング</li>
        <li><strong>Step 5 — レビューサイクル：</strong>月次で実績を振り返り、翌月の計画を調整</li>
      </ul>
      <p>最初から完璧を目指す必要はありません。まず1四半期分を作成し、実績データを元に改善を重ねていくことが重要です。</p>
    `,
  },
  {
    slug: "saas-blog-writing-framework",
    title: "SaaS企業のブログ記事作成フレームワーク：読まれて成果が出る記事の書き方",
    excerpt:
      "検索上位を獲得し、リード獲得にも貢献するSaaS企業のブログ記事を効率的に作成するためのフレームワークを公開します。",
    category: "how-to",
    publishedAt: "2024-10-28",
    updatedAt: "2024-11-15",
    readingTime: 8,
    author: MOCK_AUTHOR,
    content: `
      <h2>SaaSブログに求められる品質基準</h2>
      <p>SaaS企業のブログ記事は、単なる情報発信ではなく、見込み客のファネル移動を促す戦略的な資産です。検索エンジンとユーザーの両方を満足させる記事構成が求められます。</p>
      <h3>記事作成フレームワーク「SOLVE」</h3>
      <ul>
        <li><strong>S（Situation）：</strong>読者が直面している状況・課題を明確化</li>
        <li><strong>O（Outcome）：</strong>記事を読んで得られる成果を冒頭で提示</li>
        <li><strong>L（Logic）：</strong>論理的な構成で解決策を段階的に解説</li>
        <li><strong>V（Validation）：</strong>データ・事例・専門家の見解で裏付け</li>
        <li><strong>E（Execution）：</strong>読者がすぐに実行できるアクションを提供</li>
      </ul>
      <p>このフレームワークに沿って記事を構成することで、読者にとって価値が高く、検索エンジンにも評価されるコンテンツを効率的に作成できます。</p>
    `,
  },
];
