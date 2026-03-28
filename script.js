const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const forms = document.querySelectorAll(".quote-form");

forms.forEach((form) => {
  form.addEventListener("submit", () => {
    sessionStorage.setItem("leadSource", window.location.pathname);
  });
});
