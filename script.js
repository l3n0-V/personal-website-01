const root = document.documentElement;
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLabel = document.querySelector("[data-theme-label]");
const themeKey = "leon-portfolio-theme";

function setTheme(theme) {
  root.dataset.theme = theme;
  themeLabel.textContent = theme === "light" ? "Dark mode" : "Light mode";
  themeToggle.firstElementChild.textContent = theme === "light" ? "☾" : "☼";
}

try {
  setTheme(localStorage.getItem(themeKey) === "light" ? "light" : "dark");
} catch {
  setTheme("dark");
}

themeToggle.hidden = false;
themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  setTheme(nextTheme);

  try {
    localStorage.setItem(themeKey, nextTheme);
  } catch {
    // The current page still works when browser storage is unavailable.
  }
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const status = document.querySelector("#form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Your message passed validation. This was a demo submission.";
  });

  contactForm.addEventListener("input", () => {
    status.textContent = "";
  });

  document.querySelector("#contact-fields").disabled = false;
}

document.querySelectorAll("[data-slideshow]").forEach((slideshow) => {
  const slides = slideshow.querySelectorAll("[data-slide]");
  const dots = slideshow.querySelectorAll("[data-slide-dot]");
  const status = slideshow.querySelector("[data-slide-status]");
  let currentSlide = 0;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, position) => {
      slide.hidden = position !== currentSlide;
      dots[position].setAttribute("aria-current", String(position === currentSlide));
    });

    status.textContent = `Photo ${currentSlide + 1} of ${slides.length}`;
  }

  slideshow.querySelector("[data-slide-prev]").addEventListener("click", () => {
    showSlide(currentSlide - 1);
  });
  slideshow.querySelector("[data-slide-next]").addEventListener("click", () => {
    showSlide(currentSlide + 1);
  });
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });
  slideshow.querySelector("[data-slideshow-controls]").hidden = false;
});
