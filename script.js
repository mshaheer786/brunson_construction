/* =============================================
   BRUNSON CONSTRUCTION, INC.
   script.js — Interactions & Animations
   ============================================= */

// ---- SCROLL PROGRESS BAR ----
const progressBar = document.getElementById('scroll-progress');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });

// ---- NAVBAR: scroll opacity + active link ----
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link highlighting
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateNavbar, { passive: true });

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksContainer.classList.toggle('open');
});

// Close on link click
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksContainer.classList.remove('open');
  });
});

// ---- STAT COUNTERS (IntersectionObserver) ----
const statNums = document.querySelectorAll('.stat-num');
let countersStarted = false;

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      statNums.forEach(animateCounter);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ---- SECTION REVEAL (IntersectionObserver) ----
const revealSections = document.querySelectorAll('.reveal-section');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      sectionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealSections.forEach(section => sectionObserver.observe(section));

// ---- PROCESS STEPS REVEAL ----
const processSteps = document.querySelectorAll('.process-step');
const processObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      processObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

processSteps.forEach(step => processObserver.observe(step));

// ---- SERVICE CARD EXPAND (toggle detail) ----
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
  // Fill the detail div from data attribute
  const detail = card.querySelector('.card-detail');
  if (detail && card.dataset.detail) {
    detail.textContent = card.dataset.detail;
  }

  card.addEventListener('click', () => {
    const isExpanded = card.classList.contains('expanded');
    // Collapse all others
    serviceCards.forEach(c => c.classList.remove('expanded'));
    // Toggle this one
    if (!isExpanded) card.classList.add('expanded');
  });
});

// ---- BACK TO TOP BUTTON ----
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

// ---- FORM SUBMIT ----
function handleSubmit() {
  const btn = document.getElementById('submit-btn');
  const success = document.getElementById('form-success');

  // Simple validation
  const fname = document.getElementById('fname').value.trim();
  const email = document.getElementById('email').value.trim();
  const projectType = document.getElementById('project-type').value;

  if (!fname || !email || !projectType) {
    btn.style.background = '#8A6A1A';
    btn.textContent = 'Please fill in required fields';
    setTimeout(() => {
      btn.style.background = '';
      btn.textContent = 'Send My Request →';
    }, 2500);
    return;
  }

  // Show loading
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.7';
  btn.disabled = true;

  setTimeout(() => {
    btn.style.display = 'none';
    success.style.display = 'block';
  }, 1000);
}

// ---- SMOOTH SCROLL for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- KEYBOARD ACCESSIBILITY: close menu on Escape ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('open');
    navLinksContainer.classList.remove('open');
  }
});

// ---- INIT ----
updateNavbar();
updateProgress();
