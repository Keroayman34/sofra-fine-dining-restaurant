// ========================================
// SOFRA - Scroll Animations
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
});

// ===== Scroll-Triggered Animations =====
function initScrollAnimations() {
  // Get all elements with animation classes
  const animatedElements = document.querySelectorAll(".animate-on-scroll");

  // Intersection Observer options
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1, // Trigger when 10% of element is visible
  };

  // Intersection Observer callback
  const observerCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add visible class to trigger animation
        entry.target.classList.add("visible");

        // Optional: Unobserve after animation (one-time animation)
        // observer.unobserve(entry.target);
      } else {
        // Optional: Remove visible class when element leaves viewport
        // This allows animations to replay when scrolling back up
        // Comment out the line below if you want one-time animations only
        // entry.target.classList.remove('visible');
      }
    });
  };

  // Create observer
  const observer = new IntersectionObserver(observerCallback, observerOptions);

  // Observe all animated elements
  animatedElements.forEach((element) => {
    observer.observe(element);
  });
}

// ===== Parallax Effect (Optional Enhancement) =====
function initParallax() {
  const parallaxElements = document.querySelectorAll(".parallax");

  if (parallaxElements.length === 0) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;

  const updateParallax = () => {
    parallaxElements.forEach((element) => {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.12;

      element.style.transform = `translateY(${rate}px)`;
    });
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateParallax);
    },
    { passive: true },
  );
}

// ===== Fade In on Scroll (Alternative Method) =====
function initFadeInScroll() {
  const fadeElements = document.querySelectorAll(".fade-in-section");

  const fadeInOnScroll = () => {
    fadeElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add("is-visible");
      } else {
        // Optional: Remove class to allow re-animation
        // element.classList.remove('is-visible');
      }
    });
  };

  // Initial check
  fadeInOnScroll();

  // Check on scroll with debounce for performance
  window.addEventListener("scroll", debounce(fadeInOnScroll, 10));
}

// ===== Staggered Animation Helper =====
function staggerAnimation(elements, delay = 100) {
  elements.forEach((element, index) => {
    element.style.transitionDelay = `${index * delay}ms`;
  });
}

// ===== Image Reveal Animation =====
function initImageReveal() {
  const imageRevealElements = document.querySelectorAll(".image-reveal");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.2,
  };

  const observerCallback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);

  imageRevealElements.forEach((element) => {
    observer.observe(element);
  });
}

// ===== Counter Animation (for stats, if needed) =====
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16); // 60fps

  const updateCounter = () => {
    start += increment;

    if (start < target) {
      element.textContent = Math.floor(start);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };

  updateCounter();
}

// ===== Utility: Debounce Function =====
function debounce(func, wait = 10) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Initialize optional animations
// Uncomment if you want to use these features
initParallax();
// initFadeInScroll();
// initImageReveal();
