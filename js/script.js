'use strict';

// 1. PAGE NAVIGATION (Tabs switching: About, Resume, Portfolio, Blog, Contact)
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

if (navigationLinks.length > 0 && pages.length > 0) {
  navigationLinks.forEach(link => {
    link.addEventListener("click", function () {
      const targetPage = this.textContent.trim().toLowerCase();

      // Activate corresponding page
      pages.forEach(page => {
        const pageName = page.dataset.page ? page.dataset.page.toLowerCase() : "";
        if (pageName === targetPage) {
          page.classList.add("active");
          window.scrollTo(0, 0);
        } else {
          page.classList.remove("active");
        }
      });

      // Update active nav button state
      navigationLinks.forEach(btn => {
        if (btn === this) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });
    });
  });
}

// 2. SIDEBAR TOGGLE FUNCTIONALITY FOR MOBILE / SPLIT SCREEN
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    sidebar.classList.toggle("active");
  });
}

// 3. PORTFOLIO FILTER FUNCTIONALITY
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");

const filterFunc = function (selectedValue) {
  filterItems.forEach(item => {
    const itemCat = item.dataset.category ? item.dataset.category.toLowerCase() : "";
    if (selectedValue === "all" || selectedValue === itemCat) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

// Filter buttons (desktop & tablets)
if (filterBtn.length > 0) {
  filterBtn.forEach(btn => {
    btn.addEventListener("click", function () {
      const selectedValue = this.textContent.trim().toLowerCase();
      if (selectValue) {
        selectValue.textContent = this.textContent.trim();
      }
      filterFunc(selectedValue);

      filterBtn.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
    });
  });
}

// Custom select dropdown (mobile)
if (select && selectItems.length > 0) {
  select.addEventListener("click", function () {
    this.classList.toggle("active");
  });

  selectItems.forEach(item => {
    item.addEventListener("click", function () {
      const selectedValue = this.textContent.trim().toLowerCase();
      if (selectValue) {
        selectValue.textContent = this.textContent.trim();
      }
      select.classList.remove("active");
      filterFunc(selectedValue);

      // sync with filterBtn active state
      filterBtn.forEach(btn => {
        if (btn.textContent.trim().toLowerCase() === selectedValue) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });
    });
  });
}

// 4. TESTIMONIALS MODAL (Safe check)
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

if (modalContainer && modalCloseBtn && overlay) {
  const testimonialsModalFunc = function () {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  };

  testimonialsItem.forEach(item => {
    item.addEventListener("click", function () {
      const avatar = this.querySelector("[data-testimonials-avatar]");
      const title = this.querySelector("[data-testimonials-title]");
      const text = this.querySelector("[data-testimonials-text]");

      if (modalImg && avatar) {
        modalImg.src = avatar.src;
        modalImg.alt = avatar.alt;
      }
      if (modalTitle && title) {
        modalTitle.innerHTML = title.innerHTML;
      }
      if (modalText && text) {
        modalText.innerHTML = text.innerHTML;
      }
      testimonialsModalFunc();
    });
  });

  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
  overlay.addEventListener("click", testimonialsModalFunc);
}

// 5. CONTACT FORM VALIDATION
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if (form && formInputs.length > 0 && formBtn) {
  formInputs.forEach(input => {
    input.addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  });
}
