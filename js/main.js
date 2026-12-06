/* ==========================================================================
   Chathura Jayasekara - Portfolio Vanilla JavaScript
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initMobileNavigation();
  initScrollSpy();
  initSkillsFilter();
  initContactForm();
});

/**
 * Sets the current year automatically in the footer.
 */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Handles the mobile hamburger menu open/close state and keyboard Escape.
 */
function initMobileNavigation() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("primary-nav");
  if (!toggleBtn || !navMenu) return;

  const navLinks = navMenu.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    navMenu.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isCurrentlyOpen);
  });

  // Close menu when a navigation link is clicked on mobile
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Close menu when pressing Escape for keyboard accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

/**
 * Highlights the active navigation link based on which section is in view.
 */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".primary-nav .nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${activeId}`;
          link.classList.toggle("active", isMatch);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Filters skill cards when the user clicks a category button.
 */
function initSkillsFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  if (!filterButtons.length || !skillCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      skillCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/**
 * Validates the static contact form in the browser (no backend/database).
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();

    statusEl.className = "form-status";

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill in your name, email, and message.";
      statusEl.classList.add("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = "Please enter a valid email address.";
      statusEl.classList.add("error");
      return;
    }

    statusEl.textContent = `Thanks, ${name}! Your message is valid. Because this is a static site, please send it directly via LinkedIn.`;
    statusEl.classList.add("success");
    form.reset();
  });
}
