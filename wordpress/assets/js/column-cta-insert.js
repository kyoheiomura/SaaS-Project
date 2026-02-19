/**
 * Column CTA Insert — Auto-insert a CTA block at the midpoint of article content
 *
 * Features:
 *  - Finds the midpoint of direct child block elements within .column-article-content
 *  - Inserts a CTA block after the midpoint element
 *  - Skips insertion if the article is too short (fewer than 6 blocks)
 *  - Skips insertion if a CTA already exists in the content
 *  - Uses a hidden template (.column-cta-inline-template) if present, otherwise
 *    creates the CTA dynamically
 *
 * Expects markup:
 *  <div class="column-article-content">
 *    <p>...</p>
 *    <h2>...</h2>
 *    <p>...</p>
 *    ...
 *  </div>
 *
 * Optional template (hidden in page):
 *  <div class="column-cta-inline-template" style="display:none;">
 *    <p>Custom CTA text</p>
 *    <a href="/pricing" class="column-cta-btn">Custom button text</a>
 *  </div>
 */

document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------------------------------------
     1. DOM References
     ----------------------------------------------------------------------- */
  const articleContent = document.querySelector(".column-article-content");
  if (!articleContent) return;

  /* -----------------------------------------------------------------------
     2. Guard — Don't insert if a CTA already exists in the content
     ----------------------------------------------------------------------- */
  const existingCta = articleContent.querySelector(".column-cta-inline");
  if (existingCta) return;

  /* -----------------------------------------------------------------------
     3. Gather direct child block elements
     ----------------------------------------------------------------------- */
  const blockSelectors =
    "p, h2, h3, h4, h5, h6, ul, ol, blockquote, figure, table, pre, div:not(.column-cta):not(.column-cta-inline)";
  const children = articleContent.querySelectorAll(`:scope > ${blockSelectors}`);

  /* -----------------------------------------------------------------------
     4. Guard — Don't insert if article is too short
     ----------------------------------------------------------------------- */
  const MIN_BLOCKS = 6;
  if (children.length < MIN_BLOCKS) return;

  /* -----------------------------------------------------------------------
     5. Calculate midpoint
     ----------------------------------------------------------------------- */
  const midpoint = Math.floor(children.length / 2);
  const insertAfter = children[midpoint];

  if (!insertAfter) return;

  /* -----------------------------------------------------------------------
     6. Build CTA element
     ----------------------------------------------------------------------- */
  let ctaElement;

  /* Check for a hidden template first */
  const template = document.querySelector(".column-cta-inline-template");

  if (template) {
    /* Clone template content into a proper CTA wrapper */
    ctaElement = document.createElement("div");
    ctaElement.className = "column-cta column-cta-inline";
    ctaElement.innerHTML = template.innerHTML;
  } else {
    /* Create CTA dynamically */
    ctaElement = document.createElement("div");
    ctaElement.className = "column-cta column-cta-inline";

    const ctaText = document.createElement("p");
    ctaText.textContent =
      "\u3042\u306A\u305F\u306ESaaS\u306E\u30B3\u30F3\u30C6\u30F3\u30C4\u7AF6\u4E89\u529B\u3092\u7121\u6599\u3067\u8A3A\u65AD\u3057\u307E\u305B\u3093\u304B\uFF1F";

    const ctaButton = document.createElement("a");
    ctaButton.href = "/";
    ctaButton.className = "column-cta-btn";
    ctaButton.textContent =
      "\u7121\u6599\u3067\u8A3A\u65AD\u3059\u308B";

    ctaElement.appendChild(ctaText);
    ctaElement.appendChild(ctaButton);
  }

  /* -----------------------------------------------------------------------
     7. Insert CTA after the midpoint element
     ----------------------------------------------------------------------- */
  insertAfter.after(ctaElement);
});
