// Theme Toggle
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;
const backToTopBtn = document.getElementById("backToTop");

// Load saved theme
document.addEventListener("DOMContentLoaded", () => {
  const theme = localStorage.getItem("theme");
  body.classList.add(theme || "light");

  // Animate cards on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".category-card, .feature-card").forEach(card => {
    observer.observe(card);
  });
});

// Toggle theme
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    body.classList.toggle("light");
    localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
    toggleBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
  });
}

// Scroll navbar + back to top
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
    backToTopBtn.style.display = "block";
  } else {
    navbar.classList.remove("scrolled");
    backToTopBtn.style.display = "none";
  }
});

// Back to top
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
