/* =========================
   MOBILE NAVIGATION
========================= */

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  toggle.setAttribute(
    "aria-expanded",
    isOpen
  );
});


document.querySelectorAll(".nav a").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    toggle.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


/* =========================
   QUOTE FORM
========================= */

const form = document.getElementById("quoteForm");
const success = document.querySelector(".form-success");


form.addEventListener("submit", event => {

  event.preventDefault();

  success.classList.add("show");

  form.reset();

});


/* =========================
   SCROLL REVEAL
========================= */

const revealItems = document.querySelectorAll(
  ".intro-grid, .occasion-card, .menu-item, .gallery-img, .contact-grid"
);


const observer = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


revealItems.forEach(item => {

  item.classList.add("reveal");

  observer.observe(item);

});


/* =========================
   MENU PLACEHOLDERS
========================= */

document.querySelectorAll(".menu-item").forEach(item => {

  item.addEventListener("click", event => {

    event.preventDefault();

  });

});