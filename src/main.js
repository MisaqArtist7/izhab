document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Equipment inquiry file upload label
  const fileInput = document.getElementById("tech-upload");
  const fileListLabel = document.getElementById("upload-file-list");
  if (fileInput && fileListLabel) {
    fileInput.addEventListener("change", () => {
      const files = Array.from(fileInput.files || []);
      if (files.length === 0) {
        fileListLabel.textContent = "PDF, PNG, JPG, DWG, DXF or specification sheets";
      } else {
        fileListLabel.textContent = files.map((file) => file.name).join(", ");
      }
    });
  }

  // Equipment inquiry form submission feedback
  const inquiryForm = document.getElementById("equipment-inquiry-form");
  const successBanner = document.getElementById("inquiry-success");
  if (inquiryForm && successBanner) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      successBanner.classList.remove("hidden");
      inquiryForm.reset();
      if (fileListLabel) {
        fileListLabel.textContent = "PDF, PNG, JPG, DWG, DXF or specification sheets";
      }
    });
  }

  // Animation on Scroll (IntersectionObserver)
  initScrollAnimations();
});

function initScrollAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  // Automatically tag key sections, cards, images, and forms if not manually tagged
  const sections = document.querySelectorAll("main section");
  sections.forEach((section, sectionIndex) => {
    // Hero section (first section): subtle fade-up on its inner content block
    if (sectionIndex === 0) {
      const heroContent = section.querySelector(".relative");
      if (heroContent && !heroContent.hasAttribute("data-aos")) {
        heroContent.setAttribute("data-aos", "fade-up");
      }
      return;
    }

    // Section heading blocks
    const headingWrap = section.querySelector("h2")?.closest("div");
    if (headingWrap && !headingWrap.hasAttribute("data-aos")) {
      headingWrap.setAttribute("data-aos", "fade-up");
    }

    // Cards & grid items with staggered delays
    const grids = section.querySelectorAll(".grid");
    grids.forEach((grid) => {
      const children = Array.from(grid.children);
      children.forEach((child, idx) => {
        if (!child.hasAttribute("data-aos")) {
          const isImageOnly = child.tagName === "IMG" || (child.querySelector("img") && !child.querySelector("h2, h3, form"));
          child.setAttribute("data-aos", isImageOnly ? "zoom-in" : "fade-up");
          child.style.transitionDelay = `${Math.min((idx % 4) * 90, 270)}ms`;
        }
      });
    });

    // Closing CTA banners without a grid
    const directContainer = section.querySelector(":scope > .relative");
    if (directContainer && !directContainer.querySelector(".grid") && !directContainer.hasAttribute("data-aos")) {
      directContainer.setAttribute("data-aos", "fade-up");
    }
  });

  // Footer columns
  const footerCols = document.querySelectorAll("footer .grid > div");
  footerCols.forEach((col, idx) => {
    if (!col.hasAttribute("data-aos")) {
      col.setAttribute("data-aos", "fade-up");
      col.style.transitionDelay = `${idx * 80}ms`;
    }
  });

  const animatedElements = document.querySelectorAll("[data-aos]");
  if (!animatedElements.length) return;

  document.documentElement.classList.add("js-aos");

  if (!("IntersectionObserver" in window)) {
    animatedElements.forEach((el) => el.classList.add("aos-animate"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-animate");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  animatedElements.forEach((el) => observer.observe(el));
}
