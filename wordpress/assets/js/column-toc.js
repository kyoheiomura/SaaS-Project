/**
 * Column TOC — Table of Contents generation and scroll tracking
 *
 * Features:
 *  - Auto-generate TOC from h2/h3 headings in .column-article-content
 *  - Populate both in-article (#column-toc) and sidebar (.column-toc-sidebar) TOC
 *  - Smooth scroll to heading with fixed-header offset (80px)
 *  - IntersectionObserver-based scroll tracking highlights the active heading in sidebar TOC
 *  - Hides TOC and shows empty message when no headings are found
 *
 * Expects markup:
 *  <nav class="column-toc" id="column-toc">
 *    <h2>Table of Contents</h2>
 *    <ol></ol>
 *    <p class="column-toc-empty">No headings found.</p>
 *  </nav>
 *
 *  <aside class="column-toc-sidebar">
 *    <h2>Table of Contents</h2>
 *    <ol></ol>
 *  </aside>
 */

document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------------------------------------
     1. DOM References
     ----------------------------------------------------------------------- */
  const articleContent = document.querySelector(".column-article-content");
  if (!articleContent) return;

  const tocInArticle = document.getElementById("column-toc");
  const tocSidebar = document.querySelector(".column-toc-sidebar");

  /* Lists to populate */
  const tocInArticleList = tocInArticle
    ? tocInArticle.querySelector("ol")
    : null;
  const tocSidebarList = tocSidebar ? tocSidebar.querySelector("ol") : null;

  /* Empty state message */
  const tocEmptyMsg = tocInArticle
    ? tocInArticle.querySelector(".column-toc-empty")
    : null;

  /* -----------------------------------------------------------------------
     2. Gather headings (h2, h3) from article content
     ----------------------------------------------------------------------- */
  const headings = articleContent.querySelectorAll("h2, h3");

  /* If no headings, hide TOC and show message */
  if (headings.length === 0) {
    if (tocInArticle) tocInArticle.style.display = "none";
    if (tocSidebar) tocSidebar.style.display = "none";
    if (tocEmptyMsg) tocEmptyMsg.style.display = "block";
    return;
  }

  /* -----------------------------------------------------------------------
     3. Helper — Slugify text for use as an id attribute
     ----------------------------------------------------------------------- */
  const slugify = (text) => {
    return text
      .toString()
      .trim()
      .toLowerCase()
      /* Transliterate common characters (basic) */
      .replace(/\s+/g, "-")
      .replace(/[^\w\u3000-\u9FFF\uF900-\uFAFF-]+/g, "") /* Keep CJK chars */
      .replace(/--+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  /* -----------------------------------------------------------------------
     4. Helper — Ensure heading has a unique id
     ----------------------------------------------------------------------- */
  const usedIds = new Set();

  const ensureId = (heading) => {
    if (heading.id && !usedIds.has(heading.id)) {
      usedIds.add(heading.id);
      return heading.id;
    }

    let base = slugify(heading.textContent);
    if (!base) base = "section";

    let id = base;
    let counter = 1;
    while (usedIds.has(id)) {
      id = `${base}-${counter}`;
      counter++;
    }

    heading.id = id;
    usedIds.add(id);
    return id;
  };

  /* -----------------------------------------------------------------------
     5. Build TOC items
     ----------------------------------------------------------------------- */

  /**
   * Create a list item with an anchor link for a heading.
   * @param {HTMLElement} heading  The h2 or h3 element
   * @param {string}      id      The heading's id attribute
   * @returns {HTMLLIElement}
   */
  const createTocItem = (heading, id) => {
    const li = document.createElement("li");
    const a = document.createElement("a");

    a.href = `#${id}`;
    a.textContent = heading.textContent;
    a.setAttribute("data-target", id);

    li.appendChild(a);
    return li;
  };

  /* -----------------------------------------------------------------------
     6. Populate in-article TOC (nested: h3 under parent h2)
     ----------------------------------------------------------------------- */
  const populateInArticleToc = (list) => {
    if (!list) return;

    let currentH2Item = null;
    let currentSubList = null;

    headings.forEach((heading) => {
      const id = ensureId(heading);
      const li = createTocItem(heading, id);

      if (heading.tagName === "H2") {
        list.appendChild(li);
        currentH2Item = li;
        currentSubList = null; /* Reset sub-list for next group */
      } else if (heading.tagName === "H3") {
        /* Nest h3 items inside an <ol> under the parent h2 <li> */
        if (currentH2Item) {
          if (!currentSubList) {
            currentSubList = document.createElement("ol");
            currentH2Item.appendChild(currentSubList);
          }
          currentSubList.appendChild(li);
        } else {
          /* h3 without a preceding h2 — add at top level */
          list.appendChild(li);
        }
      }
    });
  };

  /* -----------------------------------------------------------------------
     7. Populate sidebar TOC (flat list with class-based indentation)
     ----------------------------------------------------------------------- */
  const sidebarLinks = [];

  const populateSidebarToc = (list) => {
    if (!list) return;

    headings.forEach((heading) => {
      const id = heading.id; /* Already set in step 6 */
      const li = document.createElement("li");
      const a = document.createElement("a");

      a.href = `#${id}`;
      a.textContent = heading.textContent;
      a.setAttribute("data-target", id);

      if (heading.tagName === "H3") {
        li.classList.add("column-toc-h3");
      }

      li.appendChild(a);
      list.appendChild(li);
      sidebarLinks.push(a);
    });
  };

  /* Populate both TOCs */
  populateInArticleToc(tocInArticleList);
  populateSidebarToc(tocSidebarList);

  /* -----------------------------------------------------------------------
     8. Smooth scroll on TOC link click
     ----------------------------------------------------------------------- */
  const HEADER_OFFSET = 80;

  const handleTocClick = (e) => {
    const link = e.target.closest("a[data-target]");
    if (!link) return;

    e.preventDefault();

    const targetId = link.getAttribute("data-target");
    const target = document.getElementById(targetId);
    if (!target) return;

    const top =
      target.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;

    window.scrollTo({
      top: top,
      behavior: "smooth",
    });

    /* Update URL hash without jumping */
    window.history.pushState(null, "", `#${targetId}`);
  };

  if (tocInArticle) {
    tocInArticle.addEventListener("click", handleTocClick);
  }
  if (tocSidebar) {
    tocSidebar.addEventListener("click", handleTocClick);
  }

  /* -----------------------------------------------------------------------
     9. Scroll tracking — highlight active heading in sidebar TOC
     ----------------------------------------------------------------------- */
  if (sidebarLinks.length === 0 || !("IntersectionObserver" in window)) return;

  /**
   * We observe each heading and track which ones are currently visible.
   * The heading closest to the top of the viewport wins.
   */
  const headingStates = new Map();

  const clearActiveSidebarLink = () => {
    sidebarLinks.forEach((link) => link.classList.remove("active"));
  };

  const setActiveSidebarLink = (id) => {
    clearActiveSidebarLink();
    const match = sidebarLinks.find((link) => link.getAttribute("data-target") === id);
    if (match) {
      match.classList.add("active");
    }
  };

  const updateActiveHeading = () => {
    /* Find the heading closest to the top of the viewport among visible ones */
    let closestId = null;
    let closestTop = Infinity;

    headingStates.forEach((isIntersecting, id) => {
      if (!isIntersecting) return;
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      /* Prefer the one closest to (but below or at) the header offset line */
      const distance = Math.abs(top - HEADER_OFFSET);
      if (distance < closestTop) {
        closestTop = distance;
        closestId = id;
      }
    });

    /* Fallback: if none are intersecting, find the last heading above viewport */
    if (!closestId) {
      const allHeadingsArray = Array.from(headings);
      for (let i = allHeadingsArray.length - 1; i >= 0; i--) {
        const rect = allHeadingsArray[i].getBoundingClientRect();
        if (rect.top < HEADER_OFFSET + 20) {
          closestId = allHeadingsArray[i].id;
          break;
        }
      }
    }

    if (closestId) {
      setActiveSidebarLink(closestId);
    }
  };

  const observerOptions = {
    root: null,
    /* Extend the observation area a bit above and below */
    rootMargin: `-${HEADER_OFFSET}px 0px -40% 0px`,
    threshold: 0,
  };

  const headingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      headingStates.set(entry.target.id, entry.isIntersecting);
    });
    updateActiveHeading();
  }, observerOptions);

  headings.forEach((heading) => {
    headingObserver.observe(heading);
  });

  /* Also update on scroll for better accuracy */
  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(() => {
          updateActiveHeading();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );
});
