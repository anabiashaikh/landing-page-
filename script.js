/**
 * NexDev Studio — Interactive JS
 * Theme toggle | Mobile nav | Scroll reveal | Counters | Lightbox | Form validation
 */

/* ── 1. THEME TOGGLE ─────────────────────────── */
const html = document.documentElement;
const themeBtn = document.getElementById('themeBtn');

// Initialize Theme
const currentTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', currentTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const newTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

/* ── 2. MOBILE NAVIGATION ────────────────────── */
const hbg = document.getElementById('hbg');
const navLinks = document.getElementById('navLinks');

if (hbg && navLinks) {
  hbg.addEventListener('click', () => {
    hbg.classList.toggle('open');
    navLinks.classList.toggle('active');
    
    // Accessibility
    const isOpen = hbg.classList.contains('open');
    hbg.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hbg.classList.remove('open');
      navLinks.classList.remove('active');
      hbg.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ── 3. SCROLL REVEAL ANIMATION ──────────────── */
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
  root: null,
  rootMargin: '0px 0px -50px 0px',
  threshold: 0.15
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Reveal only once
    }
  });
}, revealOptions);

revealElements.forEach(el => revealObserver.observe(el));

/* ── 4. COUNTER ANIMATION ────────────────────── */
const statItems = document.querySelectorAll('.stat-item h3');
let countersAnimated = false;

const counterObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersAnimated) {
    countersAnimated = true;
    
    statItems.forEach(item => {
      const target = +item.getAttribute('data-target');
      const duration = 2000; // ms
      const increment = target / (duration / 16); // 60fps
      
      let current = 0;
      const updateCounter = () => {
        current += increment;
        if (current < target) {
          item.innerText = Math.ceil(current);
          requestAnimationFrame(updateCounter);
        } else {
          item.innerText = target;
        }
      };
      
      updateCounter();
    });
  }
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) counterObserver.observe(aboutStats);

/* ── 5. PORTFOLIO LIGHTBOX ───────────────────── */
const portfolioCards = document.querySelectorAll('.portfolio-card');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  const card = portfolioCards[currentIndex];
  const img = card.querySelector('img').src;
  const title = card.getAttribute('data-title');
  const desc = card.getAttribute('data-desc');
  
  lbImg.src = img;
  lbCap.innerText = `${title} — ${desc}`;
  
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  currentIndex += direction;
  
  if (currentIndex < 0) currentIndex = portfolioCards.length - 1;
  if (currentIndex >= portfolioCards.length) currentIndex = 0;
  
  openLightbox(currentIndex);
}

if (lightbox) {
  portfolioCards.forEach((card, index) => {
    card.addEventListener('click', () => openLightbox(index));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => navigateLightbox(-1));
  lbNext.addEventListener('click', () => navigateLightbox(1));

  // Close on outside click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

/* ── 6. CONTACT FORM VALIDATION ──────────────── */
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');
const successMsg = document.getElementById('successMsg');

const isEmailValid = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const showError = (input, errorId, show) => {
  const errorEl = document.getElementById(errorId);
  if (show) {
    input.classList.add('invalid');
    errorEl.classList.add('visible');
  } else {
    input.classList.remove('invalid');
    errorEl.classList.remove('visible');
  }
};

if (contactForm) {
  // Clear errors on input (live validation instead of aggressive blur)
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) showError(nameInput, 'nameErr', false);
  });
  
  emailInput.addEventListener('input', () => {
    if (isEmailValid(emailInput.value.trim())) showError(emailInput, 'emailErr', false);
  });
  
  msgInput.addEventListener('input', () => {
    if (msgInput.value.trim().length >= 10) showError(msgInput, 'msgErr', false);
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'nameErr', true);
      isValid = false;
    }
    
    // Validate Email
    if (!isEmailValid(emailInput.value.trim())) {
      showError(emailInput, 'emailErr', true);
      isValid = false;
    }
    
    // Validate Message (min 10 chars)
    if (msgInput.value.trim().length < 10) {
      showError(msgInput, 'msgErr', true);
      isValid = false;
    }
    
    if (isValid) {
      // Simulate API call
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <span class="btn-arrow">→</span>';
      
      setTimeout(() => {
        contactForm.reset();
        submitBtn.style.display = 'none';
        successMsg.classList.add('visible');
        
        // Reset after 5 seconds
        setTimeout(() => {
          successMsg.classList.remove('visible');
          submitBtn.style.display = 'flex';
          submitBtn.disabled = false;
          submitBtn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
        }, 5000);
      }, 1500);
    }
  });
}

/* ── 7. FOOTER YEAR ──────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.innerText = new Date().getFullYear();
