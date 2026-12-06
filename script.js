
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. INITIALIZE LUCIDE ICONS
  // =====================================

  function initializeIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  initializeIcons();


  // =====================================
  // 2. MOBILE NAVIGATION
  // =====================================

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  function closeMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML = '<i data-lucide="menu"></i>';

    initializeIcons();
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

      initializeIcons();

    });

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", closeMenu);

    });

    document.addEventListener("click", event => {

      if (!event.target.closest(".nav")) {
        if (navLinks.classList.contains("open")) {
          closeMenu();
        }
      }

    });

    document.addEventListener("keydown", event => {

      if (event.key === "Escape" &&
          navLinks.classList.contains("open")) {

        closeMenu();
        menuToggle.focus();

      }

    });

    window.addEventListener("resize", () => {

      if (window.innerWidth > 800 &&
          navLinks.classList.contains("open")) {
        closeMenu();
      }

    });

  }


  // =====================================
  // 3. SMOOTH SCROLLING
  // =====================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const href = link.getAttribute("href");

      if (!href || href === "#") return;

      const target = document.getElementById(href.slice(1));

      if (target) {

        event.preventDefault();

        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        target.scrollIntoView({

          behavior: reduceMotion ? "auto" : "smooth",
          block: "start"

        });

        if (window.location.hash !== href) {
          history.pushState(null, "", href);
        }

      }

    });

  });


  // =====================================
  // 4. PROJECT CATEGORY FILTERS
  // =====================================

  const filterButtons =
    document.querySelectorAll(".filter-btn");

  const projectCards =
    document.querySelectorAll(".project-card");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedCategory = button.dataset.filter;

      filterButtons.forEach(item => {

        item.classList.remove("active");

        item.setAttribute("aria-pressed", "false");

      });

      button.classList.add("active");

      button.setAttribute("aria-pressed", "true");

      projectCards.forEach(card => {

        const cardCategory = card.dataset.category;

        const shouldShow =
          selectedCategory === "all" ||
          selectedCategory === cardCategory;

        card.hidden = !shouldShow;

      });

    });

  });


  // =====================================
  // 5. PROFILE PHOTOGRAPH FALLBACK
  // =====================================

  const profilePhoto =
    document.querySelector(".profile-photo");

  if (profilePhoto) {

    function showPhoto() {

      if (profilePhoto.naturalWidth > 0) {

        profilePhoto.classList.add("loaded");

      }

    }

    function hidePhoto() {

      profilePhoto.classList.remove("loaded");

    }

    profilePhoto.addEventListener("load", showPhoto);

    profilePhoto.addEventListener("error", hidePhoto);

    if (profilePhoto.complete) {

      if (profilePhoto.naturalWidth > 0) {
        showPhoto();
      } else {
        hidePhoto();
      }

    }

  }


  // =====================================
  // 6. OPTIONAL COMPETITION DOCUMENTS
  // =====================================

  const optionalAssets =
    document.querySelectorAll(".optional-asset");

  async function checkAsset(link) {

    const assetPath = link.getAttribute("href");

    if (!assetPath) return;

    try {

      const response = await fetch(assetPath, {
        method: "HEAD",
        cache: "no-cache"
      });

      if (response.status === 404 ||
          response.status === 410) {

        const placeholder =
          document.createElement("span");

        placeholder.className = "asset-pending";

        placeholder.textContent =
          link.textContent.trim() + " — Coming soon";

        link.replaceWith(placeholder);

      }

    } catch (error) {

      // Leave the original link available if the
      // browser cannot verify the file.

    }

  }

  optionalAssets.forEach(checkAsset);


  // =====================================
  // 7. ACTIVE NAVIGATION SECTION
  // =====================================

  const navigationAnchors =
    document.querySelectorAll('.nav-links a[href^="#"]');

  const sections = Array.from(navigationAnchors)

    .map(link => {

      const href = link.getAttribute("href");

      return document.getElementById(href.slice(1));

    })

    .filter(Boolean);

  function updateActiveSection() {

    let currentSection = "";

    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {

      if (section.offsetTop <= scrollPosition) {

        currentSection = section.id;

      }

    });

    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 10;

    if (nearBottom) {

      currentSection = "contact";

    }

    navigationAnchors.forEach(link => {

      const isActive =
        link.getAttribute("href") === "#" + currentSection;

      link.classList.toggle("active", isActive);

      if (isActive) {

        link.setAttribute("aria-current", "location");

      } else {

        link.removeAttribute("aria-current");

      }

    });

  }

  window.addEventListener(
    "scroll",
    updateActiveSection,
    { passive: true }
  );

  updateActiveSection();


  // =====================================
  // 8. AUTOMATIC COPYRIGHT YEAR
  // =====================================

  const yearElement = document.getElementById("year");

  if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

  }

});
