// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ================================
// Scroll Triggered Animations
// ================================
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      // Optional: unobserve after animating once
      // observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Elements to animate on scroll
const animatedElements = document.querySelectorAll(
  '.card, .project-card, .section-header, .contact-card, .skill'
);

animatedElements.forEach(el => {
  el.classList.add('hidden'); // start hidden
  observer.observe(el);
});