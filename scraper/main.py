"""
Steal Their Growth — メインエントリーポイント
URL入力 → 競合特定 → 5軸分析 → JSON出力
"""

import asyncio
import json
import logging
import sys
from datetime import datetime

from analyzers.five_axis import FiveAxisResult, analyze_gap
from hunters.competitor_finder import (
    HuntResult,
    discover_competitors,
    extract_domain,
)
from hunters.site_crawler import CrawlResult, crawl_site

# ロギング設定
logging.basicConfig(
    level=logging.INFO,
    format="[%(name)s] %(message)s",
    stream=sys.stderr,
)
logger = logging.getLogger("main")


async def run_analysis(target_url: str) -> dict:
    """
    メイン分析パイプライン。
    1. ターゲットURLからドメイン抽出
    2. 競合ドメインの自動特定 (SaaS知識ベース)
    3. 自社 & 競合サイトのクロール
    4. 5軸ギャップ分析
    5. 結果をJSON形式で返す
    """
    target_domain = extract_domain(target_url)

    # Step 1: 自社サイトのクロール
    logger.info(f"クロール開始: {target_domain}")
    user_crawl: CrawlResult = await crawl_site(target_domain, max_pages=200)

    user_pages = [
        {"url": p.url, "title": p.title}
        for p in user_crawl.pages
    ]
    logger.info(f"自社ページ数: {len(user_pages)}")

    # Step 2: 競合の自動特定
    logger.info("競合特定を開始...")
    hunt_result: HuntResult = await discover_competitors(target_domain)
    competitor_domains = [c.domain for c in hunt_result.competitors]
    logger.info(f"特定された競合: {competitor_domains}")

    # Step 3: 各競合のクロールと分析
    analyses: dict[str, dict] = {}
    total_lost_mrr = 0
    competitors_info: list[dict] = []

    for comp in hunt_result.competitors:
        comp_domain = comp.domain
        logger.info(f"競合クロール: {comp_domain}")
        try:
            comp_crawl: CrawlResult = await crawl_site(
                comp_domain, max_pages=200
            )
            comp_pages = [
                {"url": p.url, "title": p.title}
                for p in comp_crawl.pages
            ]
            logger.info(f"  {comp_domain}: {len(comp_pages)} ページ取得")

            result: FiveAxisResult = analyze_gap(user_pages, comp_pages)
            total_lost_mrr += result.total_lost_mrr

            analyses[comp_domain] = {
                "template_gap": _gap_to_dict(result.template_gap),
                "integration_gap": _gap_to_dict(result.integration_gap),
                "comparison_gap": _gap_to_dict(result.comparison_gap),
                "use_case_gap": _gap_to_dict(result.use_case_gap),
                "alternative_gap": _gap_to_dict(result.alternative_gap),
            }

            competitors_info.append({
                "domain": comp_domain,
                "name": comp.name,
                "serp_presence": comp.serp_presence,
            })
        except Exception as e:
            logger.warning(f"競合 {comp_domain} の分析に失敗: {e}")

    return {
        "target_url": target_url,
        "target_domain": target_domain,
        "competitors": competitors_info,
        "analyses": analyses,
        "total_lost_mrr": max(total_lost_mrr, 100_000),
        "analyzed_at": datetime.now().isoformat(),
    }


def _gap_to_dict(gap) -> dict:
    return {
        "user_count": gap.user_count,
        "competitor_count": gap.competitor_count,
        "lost_mrr": gap.lost_mrr,
        "detected_urls": gap.detected_urls,
    }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python main.py <target_url>", file=sys.stderr)
        sys.exit(1)

    target_url = sys.argv[1]
    result = asyncio.run(run_analysis(target_url))
    print(json.dumps(result, ensure_ascii=False, indent=2))
