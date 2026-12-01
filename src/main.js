document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.classList.toggle("hidden");
    });
  }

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
});
