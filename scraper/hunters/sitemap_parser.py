"""
@Hunter Agent - Sitemap Parser
sitemap.xml / sitemap index をパースしてURL一覧を抽出する。
"""

import logging
import xml.etree.ElementTree as ET
from dataclasses import dataclass, field

import httpx

logger = logging.getLogger(__name__)

SITEMAP_PATHS = [
    "/sitemap.xml",
    "/sitemap_index.xml",
    "/sitemap/sitemap.xml",
]

# XML namespaces used in sitemaps
SITEMAP_NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}

REQUEST_TIMEOUT = 15.0
USER_AGENT = "StealTheirGrowth/1.0"


@dataclass
class SitemapResult:
    domain: str
    urls: list[str] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)
    found: bool = False


async def fetch_sitemap(domain: str, max_urls: int = 2000) -> SitemapResult:
    """
    ドメインの sitemap.xml を取得・パースし、URL一覧を返す。
    sitemap index にも対応。見つからない場合は found=False で返す。
    """
    result = SitemapResult(domain=domain)

    async with httpx.AsyncClient(
        follow_redirects=True,
        timeout=REQUEST_TIMEOUT,
        headers={"User-Agent": USER_AGENT},
    ) as client:
        for sitemap_path in SITEMAP_PATHS:
            url = f"https://{domain}{sitemap_path}"
            try:
                resp = await client.get(url)
                if resp.status_code != 200:
                    continue

                content_type = resp.headers.get("content-type", "")
                body = resp.text

                # Basic check: must look like XML
                if "<urlset" not in body and "<sitemapindex" not in body:
                    continue

                result.found = True
                urls = _parse_sitemap_xml(body)

                # If it's a sitemap index, fetch each child sitemap
                if not urls:
                    child_sitemaps = _parse_sitemap_index(body)
                    for child_url in child_sitemaps:
                        if len(result.urls) >= max_urls:
                            break
                        try:
                            child_resp = await client.get(child_url)
                            if child_resp.status_code == 200:
                                child_urls = _parse_sitemap_xml(child_resp.text)
                                urls.extend(child_urls)
                        except Exception as e:
                            result.errors.append(
                                f"Error fetching child sitemap {child_url}: {e}"
                            )

                result.urls = urls[:max_urls]
                logger.info(
                    f"Sitemap found for {domain}: {len(result.urls)} URLs extracted"
                )
                return result

            except Exception as e:
                result.errors.append(f"Error fetching {url}: {e}")

    logger.info(f"No sitemap found for {domain}")
    return result


def _parse_sitemap_xml(xml_text: str) -> list[str]:
    """<urlset> 形式のサイトマップXMLからURL一覧を抽出する。"""
    urls: list[str] = []
    try:
        root = ET.fromstring(xml_text)
        # Try with namespace
        for url_elem in root.findall("sm:url/sm:loc", SITEMAP_NS):
            if url_elem.text:
                urls.append(url_elem.text.strip())
        # Try without namespace (some sitemaps omit it)
        if not urls:
            for url_elem in root.iter():
                if url_elem.tag.endswith("loc") and url_elem.text:
                    urls.append(url_elem.text.strip())
    except ET.ParseError as e:
        logger.warning(f"Failed to parse sitemap XML: {e}")
    return urls


def _parse_sitemap_index(xml_text: str) -> list[str]:
    """<sitemapindex> 形式から子サイトマップURLを抽出する。"""
    sitemaps: list[str] = []
    try:
        root = ET.fromstring(xml_text)
        for loc_elem in root.findall("sm:sitemap/sm:loc", SITEMAP_NS):
            if loc_elem.text:
                sitemaps.append(loc_elem.text.strip())
        if not sitemaps:
            for elem in root.iter():
                if elem.tag.endswith("loc") and elem.text:
                    sitemaps.append(elem.text.strip())
    except ET.ParseError as e:
        logger.warning(f"Failed to parse sitemap index: {e}")
    return sitemaps
