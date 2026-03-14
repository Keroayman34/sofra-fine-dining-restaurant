// ========================================
// SOFRA - UI Interactions
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  initFAQAccordion();
  initTestimonialSlider();
});

// ===== FAQ Accordion =====
function initFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  if (!faqItems.length) return;

  const setItemState = (item, active) => {
    item.classList.toggle("active", active);
    const trigger = item.querySelector(".faq-question");
    if (trigger) {
      trigger.setAttribute("aria-expanded", String(active));
    }
  };

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;

    question.addEventListener("click", () => {
      const wasActive = item.classList.contains("active");

      faqItems.forEach((otherItem) => {
        setItemState(otherItem, false);
      });

      if (!wasActive) {
        setItemState(item, true);
      }
    });
  });
}

// ===== Testimonial Slider =====
function initTestimonialSlider() {
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (!track || !prevBtn || !nextBtn) return;

  const slides = track.querySelectorAll(".testimonial-slide");
  let currentIndex = 0;
  const totalSlides = slides.length;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const updateSlider = () => {
    const offset = -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
  };

  const goToNext = () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
  };

  const goToPrev = () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  };

  nextBtn.addEventListener("click", goToNext);
  prevBtn.addEventListener("click", goToPrev);

  let autoPlayInterval = null;
  let autoPlayResumeTimeout = null;

  const startAutoPlay = () => {
    if (prefersReducedMotion || autoPlayInterval) return;
    autoPlayInterval = setInterval(() => {
      goToNext();
    }, 5000);
  };

  const stopAutoPlay = () => {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
  };

  const restartAutoPlayWithDelay = () => {
    stopAutoPlay();
    clearTimeout(autoPlayResumeTimeout);
    autoPlayResumeTimeout = setTimeout(startAutoPlay, 10000);
  };

  startAutoPlay();

  track.addEventListener("mouseenter", stopAutoPlay);
  track.addEventListener("mouseleave", startAutoPlay);

  prevBtn.addEventListener("click", restartAutoPlayWithDelay);
  nextBtn.addEventListener("click", restartAutoPlayWithDelay);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });

  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  track.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;

    if (touchEndX < touchStartX - swipeThreshold) {
      goToNext();
      restartAutoPlayWithDelay();
    }

    if (touchEndX > touchStartX + swipeThreshold) {
      goToPrev();
      restartAutoPlayWithDelay();
    }
  }
}

// ===== Hover Effects (Handled by CSS) =====
// The CSS .card:hover handles the lift effect more efficiently.

// ===== Form Validation (if needed for reservation form) =====
function initFormValidation() {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form fields
      const inputs = form.querySelectorAll("input, textarea, select");
      let isValid = true;

      // Basic validation
      inputs.forEach((input) => {
        if (input.hasAttribute("required") && !input.value.trim()) {
          isValid = false;
          input.classList.add("error");

          // Show error message
          const errorMsg = input.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains("error-message")) {
            errorMsg.style.display = "block";
          }
        } else {
          input.classList.remove("error");

          // Hide error message
          const errorMsg = input.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains("error-message")) {
            errorMsg.style.display = "none";
          }
        }
      });

      // If valid, submit form
      if (isValid) {
        // Handle form submission
        console.log("Form submitted successfully");
        // You can add AJAX submission here
      }
    });
  });
}

// ===== Modal/Popup (if needed) =====
function initModal() {
  const modalTriggers = document.querySelectorAll("[data-modal-trigger]");
  const modals = document.querySelectorAll(".modal");

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute("data-modal-trigger");
      const modal = document.getElementById(modalId);

      if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  modals.forEach((modal) => {
    const closeBtn = modal.querySelector(".modal-close");
    const modalBackdrop = modal.querySelector(".modal-backdrop");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
      });
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", () => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
      });
    }
  });

  // Close modal on ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modals.forEach((modal) => {
        modal.classList.remove("active");
      });
      document.body.style.overflow = "";
    }
  });
}

// ===== Loading Animation =====
function showLoading() {
  const loader = document.createElement("div");
  loader.className = "loader";
  loader.innerHTML = '<div class="spinner"></div>';
  document.body.appendChild(loader);
}

function hideLoading() {
  const loader = document.querySelector(".loader");
  if (loader) {
    loader.remove();
  }
}

// Initialize optional features
// Uncomment if needed
// initHoverEffects();
// initFormValidation();
// initModal();
