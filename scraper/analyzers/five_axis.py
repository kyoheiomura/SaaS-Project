"""
5軸ギャップ分析 (The 5-Axis Diagnostics)
競合サイトをクロールし、5つの成長ベクトルでページを分類・カウントする。
"""

import re
from dataclasses import dataclass, field
from enum import Enum


class GapAxis(Enum):
    TEMPLATE = "template_gap"
    INTEGRATION = "integration_gap"
    COMPARISON = "comparison_gap"
    USE_CASE = "use_case_gap"
    ALTERNATIVE = "alternative_gap"


# 各軸の検出パターン
AXIS_PATTERNS: dict[GapAxis, dict[str, list[str]]] = {
    GapAxis.TEMPLATE: {
        "url_patterns": ["/templates/", "/template/", "/format/", "/sample/", "/download/"],
        "title_patterns": ["template", "テンプレート", "format", "sample", "download", "ダウンロード"],
    },
    GapAxis.INTEGRATION: {
        "url_patterns": ["/integrations/", "/integration/", "/connect/", "/partner/", "/apps/"],
        "title_patterns": ["integration", "連携", "connect", "partner", "パートナー"],
    },
    GapAxis.COMPARISON: {
        "url_patterns": ["/vs/", "/vs-", "/compare/", "/comparison/"],
        "title_patterns": ["vs", "compare", "comparison", "review", "違い", "比較"],
    },
    GapAxis.USE_CASE: {
        "url_patterns": ["/use-case/", "/solutions/", "/for-"],
        "title_patterns": ["use case", "solutions", "向け", "業種", "ユースケース"],
    },
    GapAxis.ALTERNATIVE: {
        "url_patterns": ["/alternative", "/alternatives-to", "/switch-from"],
        "title_patterns": ["alternative", "代替", "乗り換え", "switch from", "移行"],
    },
}

# 機会損失額の推定: 1ページあたりの月間推定損失額 (円)
LOST_MRR_PER_PAGE = 50_000
# 最低損失額 (0円にならないようにする)
MINIMUM_LOST_MRR = 100_000


@dataclass
class GapAxisScore:
    user_count: int = 0
    competitor_count: int = 0
    lost_mrr: int = 0
    detected_urls: list[str] = field(default_factory=list)


@dataclass
class FiveAxisResult:
    template_gap: GapAxisScore = field(default_factory=GapAxisScore)
    integration_gap: GapAxisScore = field(default_factory=GapAxisScore)
    comparison_gap: GapAxisScore = field(default_factory=GapAxisScore)
    use_case_gap: GapAxisScore = field(default_factory=GapAxisScore)
    alternative_gap: GapAxisScore = field(default_factory=GapAxisScore)

    @property
    def total_lost_mrr(self) -> int:
        total = sum(
            getattr(self, axis.value).lost_mrr for axis in GapAxis
        )
        return max(total, MINIMUM_LOST_MRR)


def classify_page(url: str, title: str) -> list[GapAxis]:
    """URLとタイトルから、ページがどの軸に属するかを判定する。"""
    matched_axes: list[GapAxis] = []
    url_lower = url.lower()
    title_lower = title.lower()

    for axis, patterns in AXIS_PATTERNS.items():
        url_match = any(p in url_lower for p in patterns["url_patterns"])
        title_match = any(p in title_lower for p in patterns["title_patterns"])
        if url_match or title_match:
            matched_axes.append(axis)

    return matched_axes


def analyze_gap(
    user_pages: list[dict],
    competitor_pages: list[dict],
) -> FiveAxisResult:
    """
    自社と競合のページリストを受け取り、5軸ギャップを分析する。

    各ページは {"url": str, "title": str} の形式。
    """
    result = FiveAxisResult()

    # 自社ページの分類
    for page in user_pages:
        axes = classify_page(page["url"], page["title"])
        for axis in axes:
            score: GapAxisScore = getattr(result, axis.value)
            score.user_count += 1

    # 競合ページの分類
    for page in competitor_pages:
        axes = classify_page(page["url"], page["title"])
        for axis in axes:
            score = getattr(result, axis.value)
            score.competitor_count += 1
            score.detected_urls.append(page["url"])

    # 機会損失額の計算
    for axis in GapAxis:
        score = getattr(result, axis.value)
        gap = max(0, score.competitor_count - score.user_count)
        score.lost_mrr = gap * LOST_MRR_PER_PAGE

    return result
