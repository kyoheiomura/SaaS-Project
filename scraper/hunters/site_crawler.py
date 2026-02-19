"""
@Hunter Agent - サイトクローラー
sitemap.xml を優先し、フォールバックとして httpx / Playwright でクロールする。
"""

import logging
from dataclasses import dataclass, field
from urllib.parse import urljoin, urlparse

import httpx
from bs4 import BeautifulSoup

from hunters.sitemap_parser import fetch_sitemap

logger = logging.getLogger(__name__)

USER_AGENT = "StealTheirGrowth/1.0"
HTTPX_TIMEOUT = 15.0


@dataclass
class CrawledPage:
    url: str
    title: str
    status_code: int = 200


@dataclass
class CrawlResult:
    domain: str
    pages: list[CrawledPage] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)


async def crawl_site(
    domain: str,
    max_pages: int = 500,
    use_playwright: bool = True,
) -> CrawlResult:
    """
    指定ドメインのサイトをクロールし、ページ一覧を返す。
    1. まず sitemap.xml を試す (最速)
    2. フォールバック: httpx で軽量クロール
    3. 最終手段: Playwright で動的サイト対応
    """
    # Step 1: Try sitemap first
    logger.info(f"[Crawler] Trying sitemap for {domain}...")
    sitemap_result = await fetch_sitemap(domain, max_urls=max_pages)

    if sitemap_result.found and sitemap_result.urls:
        logger.info(
            f"[Crawler] Sitemap found for {domain}, "
            f"fetching titles for {len(sitemap_result.urls)} URLs..."
        )
        result = await _build_pages_from_sitemap(
            domain, sitemap_result.urls, max_pages
        )
        if result.pages:
            return result

    # Step 2: httpx crawl (lightweight, no JS rendering)
    logger.info(f"[Crawler] Falling back to httpx crawl for {domain}...")
    result = await _crawl_with_httpx(domain, max_pages)
    if result.pages:
        return result

    # Step 3: Playwright (heavy, JS-rendered pages)
    if use_playwright:
        logger.info(f"[Crawler] Falling back to Playwright crawl for {domain}...")
        try:
            result = await _crawl_with_playwright(domain, max_pages)
            return result
        except Exception as e:
            logger.warning(f"[Crawler] Playwright failed: {e}")
            return CrawlResult(domain=domain, errors=[str(e)])

    return CrawlResult(domain=domain)


async def _build_pages_from_sitemap(
    domain: str, urls: list[str], max_pages: int
) -> CrawlResult:
    """
    サイトマップURLリストからページ情報を構築する。
    各URLにHEADリクエストを送り、実際にタイトルを取得するのは
    コストが高いため、URLパスからタイトルを推定する。
    """
    result = CrawlResult(domain=domain)

    for url in urls[:max_pages]:
        # Infer title from URL path instead of fetching each page
        title = _infer_title_from_url(url)
        result.pages.append(CrawledPage(url=url, title=title, status_code=200))

    return result


async def _crawl_with_httpx(domain: str, max_pages: int) -> CrawlResult:
    """httpx + BeautifulSoup による軽量クロール。JSレンダリング不要なサイト向け。"""
    result = CrawlResult(domain=domain)
    visited: set[str] = set()
    queue: list[str] = [f"https://{domain}"]

    async with httpx.AsyncClient(
        follow_redirects=True,
        timeout=HTTPX_TIMEOUT,
        headers={"User-Agent": USER_AGENT},
    ) as client:
        while queue and len(result.pages) < max_pages:
            url = queue.pop(0)
            if url in visited:
                continue
            visited.add(url)

            try:
                resp = await client.get(url)
                content_type = resp.headers.get("content-type", "")
                if "text/html" not in content_type:
                    continue

                soup = BeautifulSoup(resp.text, "lxml")
                title_tag = soup.find("title")
                title = title_tag.get_text(strip=True) if title_tag else ""

                result.pages.append(
                    CrawledPage(url=url, title=title, status_code=resp.status_code)
                )

                # Collect internal links
                for link_tag in soup.find_all("a", href=True):
                    href = urljoin(url, str(link_tag["href"]))
                    parsed = urlparse(href)
                    # Strip fragments and query params for dedup
                    clean_url = f"{parsed.scheme}://{parsed.netloc}{parsed.path}"
                    if parsed.netloc == domain and clean_url not in visited:
                        queue.append(clean_url)

            except Exception as e:
                result.errors.append(f"Error crawling {url}: {e}")
                logger.debug(f"httpx crawl error for {url}: {e}")

    return result


async def _crawl_with_playwright(domain: str, max_pages: int) -> CrawlResult:
    """Playwrightによる動的サイト対応クローリング。"""
    from playwright.async_api import async_playwright

    result = CrawlResult(domain=domain)
    visited: set[str] = set()
    queue: list[str] = [f"https://{domain}"]

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        while queue and len(result.pages) < max_pages:
            url = queue.pop(0)
            if url in visited:
                continue
            visited.add(url)

            try:
                response = await page.goto(url, wait_until="networkidle", timeout=15000)
                if response is None:
                    continue

                title = await page.title()
                result.pages.append(
                    CrawledPage(
                        url=url,
                        title=title,
                        status_code=response.status,
                    )
                )

                # 内部リンクを収集
                links = await page.eval_on_selector_all(
                    "a[href]",
                    "elements => elements.map(e => e.href)"
                )
                for link in links:
                    parsed = urlparse(link)
                    if parsed.netloc == domain and link not in visited:
                        queue.append(link)

            except Exception as e:
                result.errors.append(f"Error crawling {url}: {str(e)}")

        await browser.close()

    return result


def _infer_title_from_url(url: str) -> str:
    """URLパスからページタイトルを推定する。"""
    parsed = urlparse(url)
    path = parsed.path.strip("/")
    if not path:
        return "Home"
    # Take the last segment, replace hyphens/underscores with spaces
    segment = path.split("/")[-1]
    segment = segment.replace("-", " ").replace("_", " ")
    # Remove common file extensions
    for ext in [".html", ".htm", ".php", ".asp", ".aspx"]:
        segment = segment.removesuffix(ext)
    return segment.title() if segment else "Home"
