"""
@Hunter Agent - 競合自動特定モジュール
ターゲットサイトのコンテンツからキーワードを抽出し、
SaaS知識ベース + ヒューリスティクスで競合候補を特定する。
"""

import logging
import re
from dataclasses import dataclass, field
from urllib.parse import urlparse

import httpx
from bs4 import BeautifulSoup

logger = logging.getLogger(__name__)

USER_AGENT = "StealTheirGrowth/1.0"
HTTPX_TIMEOUT = 15.0


@dataclass
class Competitor:
    domain: str
    name: str
    serp_presence: int = 0


@dataclass
class HuntResult:
    target_domain: str
    keywords: list[str] = field(default_factory=list)
    competitors: list[Competitor] = field(default_factory=list)


def extract_domain(url: str) -> str:
    """URLからドメインを抽出する。"""
    parsed = urlparse(url)
    domain = parsed.netloc or parsed.path
    domain = domain.replace("www.", "")
    return domain


def extract_keywords_from_html(html: str) -> list[str]:
    """HTMLからターゲットキーワード候補を抽出する。"""
    soup = BeautifulSoup(html, "lxml")

    keywords: list[str] = []

    # title タグ
    title = soup.find("title")
    if title and title.string:
        keywords.append(title.string.strip())

    # meta description
    meta_desc = soup.find("meta", attrs={"name": "description"})
    if meta_desc and meta_desc.get("content"):
        keywords.append(str(meta_desc["content"]).strip())

    # meta keywords
    meta_kw = soup.find("meta", attrs={"name": "keywords"})
    if meta_kw and meta_kw.get("content"):
        for kw in str(meta_kw["content"]).split(","):
            kw = kw.strip()
            if kw:
                keywords.append(kw)

    # h1 タグ
    for h1 in soup.find_all("h1"):
        text = h1.get_text(strip=True)
        if text:
            keywords.append(text)

    # h2 タグ (first 5)
    for h2 in soup.find_all("h2")[:5]:
        text = h2.get_text(strip=True)
        if text:
            keywords.append(text)

    return keywords


def identify_competitors_from_serp(
    serp_html: str, target_domain: str
) -> list[Competitor]:
    """SERP結果HTMLから競合ドメインを特定する。"""
    soup = BeautifulSoup(serp_html, "lxml")
    domain_counts: dict[str, int] = {}

    for link in soup.find_all("a", href=True):
        href = str(link["href"])
        if not href.startswith("http"):
            continue
        domain = extract_domain(href)
        if domain and domain != target_domain and not _is_noise_domain(domain):
            domain_counts[domain] = domain_counts.get(domain, 0) + 1

    competitors = [
        Competitor(domain=domain, name=domain.split(".")[0], serp_presence=count)
        for domain, count in sorted(
            domain_counts.items(), key=lambda x: x[1], reverse=True
        )
    ]
    return competitors[:10]


def _is_noise_domain(domain: str) -> bool:
    """検索エンジンや広告など、競合として無意味なドメインを除外する。"""
    noise_patterns = [
        r"google\.",
        r"bing\.",
        r"yahoo\.",
        r"youtube\.",
        r"wikipedia\.",
        r"amazon\.",
        r"facebook\.",
        r"twitter\.",
        r"linkedin\.",
        r"github\.",
        r"instagram\.",
        r"tiktok\.",
        r"reddit\.",
    ]
    return any(re.search(p, domain) for p in noise_patterns)


# ---------------------------------------------------------------------------
# SaaS知識ベース: カテゴリ別の競合マッピング
# ---------------------------------------------------------------------------

# Each entry: category keywords -> list of known SaaS domains in that space
SAAS_KNOWLEDGE_BASE: dict[str, list[dict[str, str]]] = {
    # Project Management
    "project management|task management|kanban|agile|sprint|scrum|プロジェクト管理|タスク管理": [
        {"domain": "asana.com", "name": "Asana"},
        {"domain": "monday.com", "name": "Monday.com"},
        {"domain": "trello.com", "name": "Trello"},
        {"domain": "clickup.com", "name": "ClickUp"},
        {"domain": "notion.so", "name": "Notion"},
        {"domain": "linear.app", "name": "Linear"},
        {"domain": "basecamp.com", "name": "Basecamp"},
        {"domain": "wrike.com", "name": "Wrike"},
    ],
    # CRM & Sales
    "crm|sales|customer relationship|営業|顧客管理|lead management|pipeline": [
        {"domain": "salesforce.com", "name": "Salesforce"},
        {"domain": "hubspot.com", "name": "HubSpot"},
        {"domain": "pipedrive.com", "name": "Pipedrive"},
        {"domain": "zoho.com", "name": "Zoho"},
        {"domain": "close.com", "name": "Close"},
        {"domain": "freshsales.io", "name": "Freshsales"},
    ],
    # Marketing Automation
    "marketing automation|email marketing|campaign|メール配信|マーケティング|newsletter": [
        {"domain": "mailchimp.com", "name": "Mailchimp"},
        {"domain": "hubspot.com", "name": "HubSpot"},
        {"domain": "activecampaign.com", "name": "ActiveCampaign"},
        {"domain": "convertkit.com", "name": "ConvertKit"},
        {"domain": "sendinblue.com", "name": "Brevo"},
        {"domain": "drip.com", "name": "Drip"},
    ],
    # Communication & Collaboration
    "communication|messaging|chat|team collaboration|チャット|コミュニケーション|ビデオ会議": [
        {"domain": "slack.com", "name": "Slack"},
        {"domain": "teams.microsoft.com", "name": "Microsoft Teams"},
        {"domain": "discord.com", "name": "Discord"},
        {"domain": "zoom.us", "name": "Zoom"},
        {"domain": "gather.town", "name": "Gather"},
    ],
    # Design & Creative
    "design|prototype|ui|ux|デザイン|プロトタイプ|wireframe|figma|graphic": [
        {"domain": "figma.com", "name": "Figma"},
        {"domain": "canva.com", "name": "Canva"},
        {"domain": "sketch.com", "name": "Sketch"},
        {"domain": "adobe.com", "name": "Adobe"},
        {"domain": "framer.com", "name": "Framer"},
        {"domain": "webflow.com", "name": "Webflow"},
    ],
    # Analytics
    "analytics|tracking|データ分析|アクセス解析|dashboard|metrics|conversion": [
        {"domain": "amplitude.com", "name": "Amplitude"},
        {"domain": "mixpanel.com", "name": "Mixpanel"},
        {"domain": "hotjar.com", "name": "Hotjar"},
        {"domain": "plausible.io", "name": "Plausible"},
        {"domain": "posthog.com", "name": "PostHog"},
        {"domain": "heap.io", "name": "Heap"},
    ],
    # Customer Support
    "support|helpdesk|ticket|customer service|カスタマーサポート|問い合わせ|ヘルプデスク": [
        {"domain": "zendesk.com", "name": "Zendesk"},
        {"domain": "intercom.com", "name": "Intercom"},
        {"domain": "freshdesk.com", "name": "Freshdesk"},
        {"domain": "helpscout.com", "name": "Help Scout"},
        {"domain": "crisp.chat", "name": "Crisp"},
    ],
    # E-commerce
    "ecommerce|e-commerce|online store|ネットショップ|ec|通販|shopping cart|決済": [
        {"domain": "shopify.com", "name": "Shopify"},
        {"domain": "bigcommerce.com", "name": "BigCommerce"},
        {"domain": "woocommerce.com", "name": "WooCommerce"},
        {"domain": "squarespace.com", "name": "Squarespace"},
        {"domain": "stores.jp", "name": "STORES"},
        {"domain": "base.shop", "name": "BASE"},
    ],
    # HR & Recruitment
    "hr|human resources|recruitment|hiring|人事|採用|求人|talent": [
        {"domain": "greenhouse.io", "name": "Greenhouse"},
        {"domain": "lever.co", "name": "Lever"},
        {"domain": "bamboohr.com", "name": "BambooHR"},
        {"domain": "workday.com", "name": "Workday"},
        {"domain": "rippling.com", "name": "Rippling"},
    ],
    # Accounting & Finance
    "accounting|invoice|billing|会計|請求|経理|fintech|payment|決済": [
        {"domain": "stripe.com", "name": "Stripe"},
        {"domain": "quickbooks.intuit.com", "name": "QuickBooks"},
        {"domain": "xero.com", "name": "Xero"},
        {"domain": "freee.co.jp", "name": "freee"},
        {"domain": "moneyforward.com", "name": "MoneyForward"},
    ],
    # Website Builder / CMS
    "website builder|cms|landing page|ホームページ作成|ウェブサイト|ブログ|blog": [
        {"domain": "wordpress.com", "name": "WordPress"},
        {"domain": "wix.com", "name": "Wix"},
        {"domain": "squarespace.com", "name": "Squarespace"},
        {"domain": "webflow.com", "name": "Webflow"},
        {"domain": "ghost.org", "name": "Ghost"},
    ],
    # Developer Tools
    "developer|api|sdk|devtools|開発|ci cd|deployment|hosting|infrastructure": [
        {"domain": "vercel.com", "name": "Vercel"},
        {"domain": "netlify.com", "name": "Netlify"},
        {"domain": "heroku.com", "name": "Heroku"},
        {"domain": "render.com", "name": "Render"},
        {"domain": "railway.app", "name": "Railway"},
        {"domain": "fly.io", "name": "Fly.io"},
    ],
    # Document & Knowledge Base
    "document|wiki|knowledge base|ドキュメント|ナレッジ|社内wiki|documentation": [
        {"domain": "notion.so", "name": "Notion"},
        {"domain": "confluence.atlassian.com", "name": "Confluence"},
        {"domain": "gitbook.com", "name": "GitBook"},
        {"domain": "slite.com", "name": "Slite"},
        {"domain": "coda.io", "name": "Coda"},
    ],
    # Form & Survey
    "form|survey|questionnaire|フォーム|アンケート|feedback": [
        {"domain": "typeform.com", "name": "Typeform"},
        {"domain": "surveymonkey.com", "name": "SurveyMonkey"},
        {"domain": "jotform.com", "name": "Jotform"},
        {"domain": "tally.so", "name": "Tally"},
        {"domain": "google.com/forms", "name": "Google Forms"},
    ],
    # Video & Webinar
    "video|webinar|recording|screen|動画|ウェビナー|録画|streaming": [
        {"domain": "loom.com", "name": "Loom"},
        {"domain": "zoom.us", "name": "Zoom"},
        {"domain": "vimeo.com", "name": "Vimeo"},
        {"domain": "streamyard.com", "name": "StreamYard"},
        {"domain": "mmhmm.app", "name": "mmhmm"},
    ],
    # Scheduling
    "scheduling|calendar|booking|appointment|予約|スケジュール|日程調整": [
        {"domain": "calendly.com", "name": "Calendly"},
        {"domain": "cal.com", "name": "Cal.com"},
        {"domain": "acuityscheduling.com", "name": "Acuity"},
        {"domain": "savvycal.com", "name": "SavvyCal"},
    ],
}


async def discover_competitors(
    target_domain: str, target_html: str | None = None
) -> HuntResult:
    """
    ターゲットドメインの競合を特定する。

    1. ターゲットサイトのHTMLからキーワードを抽出
    2. SaaS知識ベースでカテゴリマッチング
    3. マッチした競合候補を返す (自分自身は除外)
    """
    result = HuntResult(target_domain=target_domain)

    # Fetch the target site's homepage if HTML not provided
    if target_html is None:
        target_html = await _fetch_homepage(target_domain)

    if not target_html:
        logger.warning(f"Could not fetch homepage for {target_domain}")
        return result

    # Extract keywords from the page
    keywords = extract_keywords_from_html(target_html)
    result.keywords = keywords

    # Build a single text blob for matching
    text_blob = " ".join(keywords).lower()

    # Also add the domain itself as a signal
    domain_name = target_domain.split(".")[0].lower()
    text_blob += f" {domain_name}"

    # Score each category
    category_scores: list[tuple[str, int, list[dict[str, str]]]] = []

    for category_pattern, competitors in SAAS_KNOWLEDGE_BASE.items():
        category_keywords = category_pattern.split("|")
        score = 0
        for kw in category_keywords:
            if kw.lower() in text_blob:
                score += 1

        if score > 0:
            category_scores.append((category_pattern, score, competitors))

    # Sort by score descending
    category_scores.sort(key=lambda x: x[1], reverse=True)

    # Collect competitors from top matching categories
    seen_domains: set[str] = set()
    matched_competitors: list[Competitor] = []

    for _pattern, score, competitors in category_scores:
        for comp in competitors:
            comp_domain = comp["domain"]
            # Skip the target itself
            if comp_domain == target_domain or comp_domain in seen_domains:
                continue
            # Skip if the target domain is part of the competitor domain or vice versa
            if target_domain in comp_domain or comp_domain.split(".")[0] in target_domain:
                continue
            seen_domains.add(comp_domain)
            matched_competitors.append(
                Competitor(
                    domain=comp_domain,
                    name=comp["name"],
                    serp_presence=score * 10,  # Rough heuristic score
                )
            )

    # Limit to top 5 competitors
    result.competitors = matched_competitors[:5]

    logger.info(
        f"Discovered {len(result.competitors)} competitors for {target_domain}: "
        f"{[c.domain for c in result.competitors]}"
    )

    return result


async def _fetch_homepage(domain: str) -> str | None:
    """ドメインのホームページHTMLを取得する。"""
    try:
        async with httpx.AsyncClient(
            follow_redirects=True,
            timeout=HTTPX_TIMEOUT,
            headers={"User-Agent": USER_AGENT},
        ) as client:
            resp = await client.get(f"https://{domain}")
            if resp.status_code == 200:
                return resp.text
    except Exception as e:
        logger.warning(f"Failed to fetch homepage for {domain}: {e}")
    return None
