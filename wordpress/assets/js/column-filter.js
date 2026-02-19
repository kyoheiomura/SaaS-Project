/**
 * Column Filter — Category filter and scroll-in animations
 *
 * Features:
 *  - Filter article cards by category via pill buttons
 *  - Sync active filter with URL query parameter (?category=slug)
 *  - Apply category-specific color to the active button
 *  - Intersection Observer for fade-up animations on cards
 *
 * Expects markup:
 *  <button class="column-filter-btn" data-category="all" data-color="#10b981">All</button>
 *  <button class="column-filter-btn" data-category="seo-organic" data-color="#96CEB4">SEO</button>
 *  ...
 *  <article class="column-card column-animate" data-category="seo-organic">...</article>
 */

document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------------------------------------
     1. DOM References
     ----------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".column-filter-btn");
  const cards = document.querySelectorAll(".column-card");

  /* If no filter buttons exist on this page, skip filter logic */
  if (filterButtons.length === 0) return;

  /* -----------------------------------------------------------------------
     2. Helper — Reset all buttons to default style
     ----------------------------------------------------------------------- */
  const resetButtons = () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.style.borderColor = "";
      btn.style.backgroundColor = "";
      btn.style.color = "";
    });
  };

  /* -----------------------------------------------------------------------
     3. Helper — Apply active style with category color
     ----------------------------------------------------------------------- */
  const activateButton = (btn) => {
    const color = btn.getAttribute("data-color") || "#10b981";

    btn.classList.add("active");
    btn.style.borderColor = color;
    /* Subtle tint: overlay the category color at 15 % opacity */
    btn.style.backgroundColor = hexToRGBA(color, 0.15);
    btn.style.color = color;
  };

  /* -----------------------------------------------------------------------
     4. Helper — Convert hex color to rgba string
     ----------------------------------------------------------------------- */
  const hexToRGBA = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  /* -----------------------------------------------------------------------
     5. Filter cards by category
     ----------------------------------------------------------------------- */
  const filterCards = (category) => {
    cards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      const shouldShow = category === "all" || cardCategory === category;

      if (shouldShow) {
        card.style.display = "";
        /* Trigger re-animation */
        card.classList.remove("visible");
        requestAnimationFrame(() => {
          card.classList.add("visible");
        });
      } else {
        card.style.display = "none";
        card.classList.remove("visible");
      }
    });
  };

  /* -----------------------------------------------------------------------
     6. Update URL without reload
     ----------------------------------------------------------------------- */
  const updateURL = (category) => {
    const url = new URL(window.location);

    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }

    window.history.pushState({}, "", url);
  };

  /* -----------------------------------------------------------------------
     7. Click handler for filter buttons
     ----------------------------------------------------------------------- */
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-category");

      resetButtons();
      activateButton(btn);
      filterCards(category);
      updateURL(category);
    });
  });

  /* -----------------------------------------------------------------------
     8. Initialize from URL parameter on page load
     ----------------------------------------------------------------------- */
  const initFilterFromURL = () => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category") || "all";

    /* Find the matching button and activate it */
    let matched = false;
    filterButtons.forEach((btn) => {
      if (btn.getAttribute("data-category") === category) {
        resetButtons();
        activateButton(btn);
        filterCards(category);
        matched = true;
      }
    });

    /* Fallback: if no matching button, activate "all" */
    if (!matched) {
      const allBtn = document.querySelector(
        '.column-filter-btn[data-category="all"]'
      );
      if (allBtn) {
        activateButton(allBtn);
      }
    }
  };

  initFilterFromURL();

  /* -----------------------------------------------------------------------
     9. Intersection Observer for scroll-in animations
     ----------------------------------------------------------------------- */
  const animateElements = document.querySelectorAll(".column-animate");

  if (animateElements.length > 0 && "IntersectionObserver" in window) {
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -40px 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          /* Stagger animations slightly based on card index */
          const card = entry.target;
          const delay = Array.from(animateElements).indexOf(card) % 6;
          card.style.animationDelay = `${delay * 0.1}s`;

          card.classList.add("visible");
          observer.unobserve(card);
        }
      });
    }, observerOptions);

    animateElements.forEach((el) => {
      observer.observe(el);
    });
  }

  /* -----------------------------------------------------------------------
     10. Handle browser back/forward navigation
     ----------------------------------------------------------------------- */
  window.addEventListener("popstate", () => {
    initFilterFromURL();
  });
});
