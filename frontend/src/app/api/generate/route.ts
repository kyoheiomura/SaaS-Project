import { NextRequest, NextResponse } from "next/server";
import type {
  GapAxisKey,
  RemediationContent,
  WireframeSection,
  Copywriting,
} from "@/types/analysis";

/**
 * POST /api/generate
 * 指定された軸に対する対策コンテンツ（ワイヤーフレーム・コピー・実装コード）を生成する。
 */
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { url, axisKey, competitorCount, userCount } = body as {
    url: string;
    axisKey: GapAxisKey;
    competitorCount: number;
    userCount: number;
  };

  if (!url || !axisKey) {
    return NextResponse.json(
      { error: "url と axisKey は必須です" },
      { status: 400 }
    );
  }

  // Simulate generation delay
  await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

  const content = generateContent(axisKey, url, competitorCount, userCount);

  return NextResponse.json(content);
}

// ────────────────────────────────────────────
// Content generation per axis
// ────────────────────────────────────────────

function generateContent(
  axisKey: GapAxisKey,
  url: string,
  competitorCount: number,
  userCount: number
): RemediationContent {
  const domain = extractDomain(url);
  const generators: Record<GapAxisKey, () => RemediationContent> = {
    templateGap: () => templateGapContent(domain, competitorCount),
    integrationGap: () => integrationGapContent(domain, competitorCount),
    comparisonGap: () => comparisonGapContent(domain, competitorCount),
    useCaseGap: () => useCaseGapContent(domain, competitorCount),
    alternativeGap: () => alternativeGapContent(domain, competitorCount),
  };

  return generators[axisKey]();
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

// ── Template Gap ──

function templateGapContent(
  domain: string,
  competitorCount: number
): RemediationContent {
  const wireframe: WireframeSection[] = [
    { name: "ヒーローセクション", description: "テンプレートギャラリーのメインビジュアル。検索バーとカテゴリフィルターを配置。", order: 1 },
    { name: "人気テンプレート一覧", description: "グリッドレイアウトで人気テンプレートをサムネイル付きで表示。各カードにプレビュー・使用数・評価を表示。", order: 2 },
    { name: "カテゴリ別ナビゲーション", description: "業種別・用途別のカテゴリでテンプレートを分類。サイドバーまたはタブで切り替え。", order: 3 },
    { name: "テンプレート詳細モーダル", description: "クリック時にフルプレビュー・使用方法・カスタマイズオプションを表示。", order: 4 },
    { name: "CTA セクション", description: "無料でテンプレートを使い始めるための登録導線。", order: 5 },
  ];

  const copywriting: Copywriting = {
    headline: `${competitorCount}以上のテンプレートで、すぐに始められる`,
    body: `${domain}は、あらゆる業種・用途に対応したプロ品質のテンプレートを提供します。デザインの知識は不要。選んでカスタマイズするだけで、数分でプロフェッショナルなページが完成します。競合は既にテンプレート戦略で集客に成功しています。`,
    cta: "無料でテンプレートを試す",
  };

  const code = `// Template Gallery Page Component
export default function TemplateGalleryPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ${competitorCount}以上のテンプレートで、すぐに始められる
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            業種別・用途別に最適化されたテンプレートを選ぶだけ
          </p>
          <div className="flex items-center max-w-xl mx-auto">
            <input
              type="text"
              placeholder="テンプレートを検索..."
              className="flex-1 px-4 py-3 border rounded-l-lg"
            />
            <button className="px-6 py-3 bg-blue-600 text-white rounded-r-lg">
              検索
            </button>
          </div>
        </div>
      </section>

      {/* Template Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">人気テンプレート</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-100" />
              <div className="p-4">
                <h3 className="font-semibold">テンプレート {i + 1}</h3>
                <p className="text-sm text-gray-500 mt-1">カテゴリ名</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">今すぐ無料で始める</h2>
        <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold">
          無料でテンプレートを試す
        </button>
      </section>
    </div>
  );
}`;

  return { wireframe, copywriting, code };
}

// ── Integration Gap ──

function integrationGapContent(
  domain: string,
  competitorCount: number
): RemediationContent {
  const wireframe: WireframeSection[] = [
    { name: "連携パートナーヒーロー", description: "「○○以上のツールと連携」をメインメッセージに。ロゴクラウドを表示。", order: 1 },
    { name: "連携カテゴリ一覧", description: "CRM・メール・決済・分析などカテゴリ別にツールを整理。", order: 2 },
    { name: "連携詳細ページ", description: "各ツールとの連携手順・メリット・ユースケースを解説。", order: 3 },
    { name: "APIドキュメントリンク", description: "開発者向けのAPI連携情報へのリンク。", order: 4 },
    { name: "連携リクエストフォーム", description: "希望する連携ツールのリクエストフォーム。", order: 5 },
  ];

  const copywriting: Copywriting = {
    headline: `${competitorCount}以上のツールと、ワンクリックで連携`,
    body: `${domain}は、お使いのツールスタックとシームレスに連携します。Salesforce、HubSpot、Slack、Stripe...あらゆるビジネスツールとの連携で、作業の自動化と効率化を実現。競合は連携エコシステムで顧客を囲い込んでいます。`,
    cta: "連携ツール一覧を見る",
  };

  const code = `// Integrations Page Component
export default function IntegrationsPage() {
  const categories = [
    { name: "CRM", tools: ["Salesforce", "HubSpot", "Pipedrive"] },
    { name: "メール", tools: ["Mailchimp", "SendGrid", "ConvertKit"] },
    { name: "決済", tools: ["Stripe", "PayPal", "Square"] },
    { name: "分析", tools: ["Google Analytics", "Mixpanel", "Amplitude"] },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">
          ${competitorCount}以上のツールと連携
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          お使いのツールとワンクリックで連携。作業を自動化しましょう。
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        {categories.map((cat) => (
          <div key={cat.name} className="mb-12">
            <h2 className="text-xl font-bold mb-4">{cat.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cat.tools.map((tool) => (
                <div key={tool} className="flex items-center gap-3 p-4 border rounded-lg">
                  <div className="h-10 w-10 bg-gray-100 rounded-lg" />
                  <div>
                    <div className="font-semibold">{tool}</div>
                    <div className="text-sm text-gray-500">連携可能</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}`;

  return { wireframe, copywriting, code };
}

// ── Comparison Gap ──

function comparisonGapContent(
  domain: string,
  competitorCount: number
): RemediationContent {
  const wireframe: WireframeSection[] = [
    { name: "比較ヒーローセクション", description: "「○○ vs 競合」の形式で明確な比較メッセージを提示。", order: 1 },
    { name: "機能比較表", description: "主要機能をチェックマーク形式で比較するテーブル。自社の優位性を強調。", order: 2 },
    { name: "価格比較", description: "プラン別の価格比較。コストパフォーマンスの優位性を訴求。", order: 3 },
    { name: "顧客の声セクション", description: "競合からの乗り換えユーザーの声を掲載。", order: 4 },
    { name: "乗り換えCTA", description: "簡単な移行手順と無料トライアルの案内。", order: 5 },
  ];

  const copywriting: Copywriting = {
    headline: `${domain} vs 競合サービス — 正直な比較`,
    body: `「どのサービスを選ぶべきか？」お客様が最も知りたい疑問に、正直にお答えします。機能・価格・サポート体制を透明に比較。${competitorCount}社の競合がこの戦略で検索上位を獲得しています。あなたも防衛ページを持たなければ、見込み客は競合の比較ページだけを見て判断します。`,
    cta: "無料で試して違いを体感する",
  };

  const code = `// Comparison Page Component
export default function ComparisonPage() {
  const features = [
    { name: "ドラッグ&ドロップ編集", us: true, them: true },
    { name: "AI自動生成", us: true, them: false },
    { name: "無制限プロジェクト", us: true, them: false },
    { name: "カスタムドメイン", us: true, them: true },
    { name: "優先サポート", us: true, them: false },
    { name: "API アクセス", us: true, them: true },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">
          正直な比較で、最適な選択を
        </h1>
        <p className="text-lg text-gray-600">
          機能・価格・サポートを透明に比較します
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left py-3">機能</th>
              <th className="py-3 text-center text-blue-600">自社</th>
              <th className="py-3 text-center text-gray-400">競合</th>
            </tr>
          </thead>
          <tbody>
            {features.map((f) => (
              <tr key={f.name} className="border-b">
                <td className="py-3">{f.name}</td>
                <td className="py-3 text-center">
                  {f.us ? "\\u2705" : "\\u274C"}
                </td>
                <td className="py-3 text-center">
                  {f.them ? "\\u2705" : "\\u274C"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="bg-blue-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">無料で試して違いを体感</h2>
        <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold">
          14日間無料トライアル
        </button>
      </section>
    </div>
  );
}`;

  return { wireframe, copywriting, code };
}

// ── Use Case Gap ──

function useCaseGapContent(
  domain: string,
  competitorCount: number
): RemediationContent {
  const wireframe: WireframeSection[] = [
    { name: "ユースケースヒーロー", description: "「○○の使い方」をメインコピーに。業種別アイコンを配置。", order: 1 },
    { name: "業種別ユースケース一覧", description: "SaaS・EC・教育・医療など業種別に活用事例をカード表示。", order: 2 },
    { name: "ユースケース詳細", description: "課題→解決→成果の3ステップで各ユースケースを解説。", order: 3 },
    { name: "導入事例セクション", description: "実際の導入企業の成功ストーリーを掲載。数値成果を強調。", order: 4 },
    { name: "業種別CTA", description: "「あなたの業種での活用方法を見る」で個別誘導。", order: 5 },
  ];

  const copywriting: Copywriting = {
    headline: `あらゆる業種で活躍 — ${competitorCount}以上の活用パターン`,
    body: `${domain}は、SaaS・EC・教育・医療・不動産など、多様な業種のビジネス課題を解決してきました。あなたの業種に最適化された活用方法を、具体的な成功事例とともにご紹介します。競合はユースケースページで業種別のロングテールキーワードを獲得しています。`,
    cta: "あなたの業種の活用事例を見る",
  };

  const code = `// Use Cases Page Component
export default function UseCasesPage() {
  const useCases = [
    { industry: "SaaS", icon: "\\u{1F4BB}", description: "顧客管理とオンボーディングを自動化" },
    { industry: "EC", icon: "\\u{1F6D2}", description: "商品ページの大量生成と最適化" },
    { industry: "教育", icon: "\\u{1F393}", description: "コース教材の作成と配信を効率化" },
    { industry: "医療", icon: "\\u{1F3E5}", description: "患者向けポータルの構築" },
    { industry: "不動産", icon: "\\u{1F3E0}", description: "物件紹介ページの自動生成" },
    { industry: "飲食", icon: "\\u{1F37D}", description: "メニュー・予約ページの管理" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">あらゆる業種で活躍</h1>
        <p className="text-lg text-gray-600">
          ${competitorCount}以上の活用パターンから最適な方法を
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {useCases.map((uc) => (
            <div key={uc.industry} className="p-6 border rounded-xl hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{uc.icon}</div>
              <h3 className="text-xl font-bold mb-2">{uc.industry}</h3>
              <p className="text-gray-600">{uc.description}</p>
              <a href="#" className="text-blue-600 text-sm mt-3 inline-block">
                詳しく見る →
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}`;

  return { wireframe, copywriting, code };
}

// ── Alternative Gap ──

function alternativeGapContent(
  domain: string,
  competitorCount: number
): RemediationContent {
  const wireframe: WireframeSection[] = [
    { name: "乗り換えヒーロー", description: "「○○からの乗り換えガイド」をメインコピーに。移行の簡単さを訴求。", order: 1 },
    { name: "競合別乗り換えガイド", description: "主要競合ごとに専用の移行手順ページを用意。", order: 2 },
    { name: "移行ステップ", description: "3ステップで完了する移行プロセスを図解。", order: 3 },
    { name: "移行サポート", description: "専任チームによる無料移行サポートの案内。", order: 4 },
    { name: "限定オファー", description: "乗り換えユーザー限定の割引・特典を提示。", order: 5 },
  ];

  const copywriting: Copywriting = {
    headline: `他社からの乗り換え、${domain}がサポートします`,
    body: `現在お使いのサービスに不満はありませんか？データ移行からセットアップまで、専任チームが無料でサポート。${competitorCount}社のユーザーが既に乗り換えに成功しています。競合はあなたのブランド名で「代替サービス」「乗り換え」キーワードを獲得しています。防衛が必要です。`,
    cta: "無料で移行相談する",
  };

  const code = `// Alternative/Switch Page Component
export default function SwitchPage() {
  const steps = [
    { step: 1, title: "データエクスポート", description: "現在のサービスからワンクリックでデータをエクスポート" },
    { step: 2, title: "自動インポート", description: "エクスポートしたデータを自動で読み込み・変換" },
    { step: 3, title: "確認 & 公開", description: "移行内容を確認して、即日公開可能" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-6 text-center bg-gradient-to-b from-green-50 to-white">
        <h1 className="text-4xl font-bold mb-4">
          乗り換えは、思っているより簡単です
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          3ステップで完了。専任チームが無料でサポートします。
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-8">
          {steps.map((s) => (
            <div key={s.step} className="flex items-start gap-6">
              <div className="flex-shrink-0 h-12 w-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                {s.step}
              </div>
              <div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="text-gray-600 mt-1">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-green-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">今すぐ無料で移行相談</h2>
        <button className="px-8 py-3 bg-white text-green-600 rounded-lg font-semibold">
          無料移行サポートを申し込む
        </button>
      </section>
    </div>
  );
}`;

  return { wireframe, copywriting, code };
}
