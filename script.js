// Shared by all pages: every block checks that its elements exist first.

// Menu script start
const menu = document.querySelector("#menu-bar");
const navbar = document.querySelector(".navbar");

if (menu && navbar) {
  menu.onclick = () => {
    menu.classList.toggle("fa-times");
    navbar.classList.toggle("active");
  };
}
// Menu script end

// Light gallery script start (only on the home page)
const gallery = document.querySelector(".gallery");
if (gallery && typeof lightGallery === "function") {
  lightGallery(gallery);
}
// Light gallery script end

// Loader script start
const loaderContainer = document.querySelector(".loader-container");
if (loaderContainer) {
  window.addEventListener("load", () => loaderContainer.classList.add("active"));
}
// Loader script end

// Contact form script start
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const status = document.querySelector("#form-status");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const name = contactForm.elements.name.value.trim();
    // Demo site: there is no server yet. Connect Formspree or a Telegram bot to really send it.
    status.textContent = `Mulțumim, ${name}! Te vom contacta în curând.`;
    contactForm.reset();
  });
}
// Contact form script end
