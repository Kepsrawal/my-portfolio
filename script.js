// ============================================================
//  KALPESH RAWAL — PORTFOLIO JAVASCRIPT
//  File: script.js
//  Features:
//  1. Scroll reveal animation
//  2. Active nav link highlight
//  3. Navbar shadow on scroll
// ============================================================


// ────────────────────────────────────────
// 1. SCROLL REVEAL ANIMATION
//    Adds "reveal" class to elements so
//    CSS can animate them into view
// ────────────────────────────────────────

// Step 1 — select all elements we want to animate
const revealElements = document.querySelectorAll(
  '#about h2, #about .section-label, .about-text, .about-stats, ' +
  '#skills h2, #skills .section-label, .skills-list, ' +
  '#projects h2, #projects .section-label, .project-card, ' +
  'footer h2, footer .section-label, .contact-desc, .contact-email, .social-links'
);

// Step 2 — add the "reveal" class to hide them at start
revealElements.forEach(function(element) {
  element.classList.add('reveal');
});

// Step 3 — watch when elements enter the screen
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry, index) {
    if (entry.isIntersecting) {
      // small delay so each element animates one after another
      setTimeout(function() {
        entry.target.classList.add('visible');
      }, index * 100);
      // stop watching once visible
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

// Step 4 — tell the observer to watch each element
revealElements.forEach(function(element) {
  observer.observe(element);
});


// ────────────────────────────────────────
// 2. ACTIVE NAV LINK HIGHLIGHT
//    Highlights the correct nav link
//    based on which section you are in
// ────────────────────────────────────────

const sections = document.querySelectorAll('section, footer');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
  let current = '';

  // find which section is currently on screen
  sections.forEach(function(section) {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  // add "active" style to matching nav link
  navLinks.forEach(function(link) {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#f0f0f5';
    }
  });
});


// ────────────────────────────────────────
// 3. NAVBAR SHADOW ON SCROLL
//    Adds a subtle shadow to the navbar
//    when the user scrolls down
// ────────────────────────────────────────

const navbar = document.querySelector('nav');

window.addEventListener('scroll', function() {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});