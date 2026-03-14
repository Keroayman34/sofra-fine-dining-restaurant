// ========================================
// SOFRA - Main JavaScript
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  const dom = cacheDom();

  initNavigation(dom);
  initSmoothScroll(dom);
  initActiveSectionTracking(dom);
});

function cacheDom() {
  return {
    body: document.body,
    navbar: document.getElementById("navbar"),
    navbarToggle: document.getElementById("navbarToggle"),
    navbarMenu: document.getElementById("navbarMenu"),
    navbarBackdrop: document.getElementById("navbarBackdrop"),
    navLinks: Array.from(document.querySelectorAll(".nav-link")),
    navAnchors: Array.from(document.querySelectorAll('a[href^="#"]')),
    sections: Array.from(document.querySelectorAll("section[id]")),
  };
}

// ===== Navigation =====
function initNavigation(dom) {
  const { body, navbar, navbarToggle, navbarMenu, navbarBackdrop, navLinks } =
    dom;
  if (!navbar || !navbarToggle || !navbarMenu) return;

  const mobileMq = window.matchMedia("(max-width: 992px)");
  let isMenuOpen = false;

  const setMenuState = (open) => {
    isMenuOpen = open;
    navbarMenu.classList.toggle("active", open);
    navbarToggle.classList.toggle("active", open);
    navbarBackdrop?.classList.toggle("active", open);
    body.classList.toggle("nav-open", open);
    navbarToggle.setAttribute("aria-expanded", String(open));
  };

  const closeMenu = () => setMenuState(false);

  navbarToggle.addEventListener("click", () => {
    setMenuState(!isMenuOpen);
  });

  navbarBackdrop?.addEventListener("click", closeMenu);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileMq.matches) closeMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen) {
      closeMenu();
      navbarToggle.focus();
    }
  });

  mobileMq.addEventListener("change", (event) => {
    if (!event.matches && isMenuOpen) closeMenu();
  });

  let ticking = false;
  const handleScrollState = () => {
    if (ticking) return;

    ticking = true;
    requestAnimationFrame(() => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
      ticking = false;
    });
  };

  handleScrollState();
  window.addEventListener("scroll", handleScrollState, { passive: true });
}

// ===== Smooth Scroll =====
function initSmoothScroll(dom) {
  const { navAnchors, navbar } = dom;
  if (!navAnchors.length || !navbar) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  navAnchors.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        event.preventDefault();
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const top = target.offsetTop - navbar.offsetHeight;

      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  });
}

// ===== Active Link Tracking =====
function initActiveSectionTracking(dom) {
  const { navLinks, sections } = dom;
  if (!navLinks.length || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.getAttribute("id");
        if (!id) return;

        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", active);
          if (active) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      root: null,
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    },
  );

  sections.forEach((section) => observer.observe(section));
}
