/* =============================================
   WEOSS RECORDS — script.js
   ============================================= */

// ---- SCROLL REVEAL ----
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

reveals.forEach(el => revealObserver.observe(el));


// ---- ACTIVE NAV LINK ON SCROLL ----
const navLinks = document.querySelectorAll('.nav-links a');

const sectionIds = ['lancamentos', 'artistas', 'historia', 'contato'];

function updateActiveNav() {
  let current = '';

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.scrollY >= el.offsetTop - 220) {
      current = id;
    }
  });

  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (href === '#' + current) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();


// ---- SMOOTH SCROLL FOR NAV LINKS ----
navLinks.forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
