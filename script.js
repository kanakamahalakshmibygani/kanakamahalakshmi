/**
 * KANAKAMAHALAKSHMI BYGANI — AI/ML STUDENT PORTFOLIO
 * Vanilla JavaScript Engine
 * Features: Mobile Nav, ScrollSpy, Reveal Animation, Accessible Contact Validation.
 */

// Always start at the top Welcome page on open or refresh
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
});

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  initTypewriter();
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initContactForm();
});

/* ==========================================================================
   00 — HERO WELCOME TYPEWRITER ANIMATION (LETTER BY LETTER)
   ========================================================================== */
function initTypewriter() {
  const splashEl = document.getElementById('welcome-splash');
  const greetingEl = document.getElementById('typewriter-greeting');
  const nameEl = document.getElementById('typewriter-name');
  if (!greetingEl || !nameEl) {
    document.body.classList.remove('splash-active');
    return;
  }

  const greetingText = greetingEl.getAttribute('data-text') || 'Hello, my name is';
  const nameText = nameEl.getAttribute('data-text') || 'Kanakamahalakshmi Bygani';

  greetingEl.textContent = '';
  nameEl.textContent = '';

  function typeText(el, text, speed, onDone) {
    let idx = 0;
    el.classList.add('typewriter-cursor');

    function nextChar() {
      if (idx < text.length) {
        el.textContent += text.charAt(idx);
        idx++;
        setTimeout(nextChar, speed);
      } else {
        el.classList.remove('typewriter-cursor');
        if (typeof onDone === 'function') onDone();
      }
    }

    nextChar();
  }

  // Type greeting then name, then automatically open the main website
  setTimeout(() => {
    typeText(greetingEl, greetingText, 45, () => {
      setTimeout(() => {
        typeText(nameEl, nameText, 48, () => {
          setTimeout(() => {
            if (splashEl) {
              splashEl.classList.add('is-hidden');
              setTimeout(() => {
                splashEl.style.display = 'none';
              }, 600);
            }
            document.body.classList.remove('splash-active');
          }, 650);
        });
      }, 180);
    });
  }, 120);
}

/* ==========================================================================
   01 — MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (!menuToggle || !mainNav) return;

  let openScrollY = 0;

  function toggleMenu(isOpen) {
    const nextState = typeof isOpen === 'boolean' ? isOpen : !mainNav.classList.contains('is-open');
    mainNav.classList.toggle('is-open', nextState);
    menuToggle.setAttribute('aria-expanded', String(nextState));
    if (nextState) {
      openScrollY = window.scrollY;
    }
  }

  menuToggle.addEventListener('click', () => toggleMenu());

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 980) {
        toggleMenu(false);
      }
    });
  });

  // Automatically hide mobile menu when scrolling
  window.addEventListener('scroll', () => {
    if (
      window.innerWidth <= 980 &&
      mainNav.classList.contains('is-open') &&
      Math.abs(window.scrollY - openScrollY) > 10
    ) {
      toggleMenu(false);
    }
  }, { passive: true });

  // Close mobile menu when tapping outside the header
  document.addEventListener('click', (e) => {
    if (
      window.innerWidth <= 980 &&
      mainNav.classList.contains('is-open') &&
      !mainNav.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      toggleMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && mainNav.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });
}

/* ==========================================================================
   02 — SCROLLSPY (ACTIVE NAV HIGHLIGHTING)
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -65% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          if (href === `#${activeId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   03 — SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  // Animate on both scroll down and scroll up
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   04 — CONTACT FORM VALIDATION & HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formStatus = document.getElementById('form-status');
  if (!form || !submitBtn || !formStatus) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');

  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
  }

  function clearErrors() {
    if (errorName) errorName.textContent = '';
    if (errorEmail) errorEmail.textContent = '';
    if (errorMessage) errorMessage.textContent = '';
    formStatus.style.display = 'none';
    formStatus.className = 'form-status';
    formStatus.textContent = '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    let isValid = true;
    const nameVal = nameInput ? nameInput.value.trim() : '';
    const emailVal = emailInput ? emailInput.value.trim() : '';
    const messageVal = messageInput ? messageInput.value.trim() : '';

    if (!nameVal || nameVal.length < 2) {
      if (errorName) errorName.textContent = 'Please provide your full name (at least 2 characters).';
      isValid = false;
    }

    if (!emailVal || !validateEmail(emailVal)) {
      if (errorEmail) errorEmail.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!messageVal || messageVal.length < 10) {
      if (errorMessage) errorMessage.textContent = 'Please provide a message with at least 10 characters.';
      isValid = false;
    }

    if (!isValid) {
      formStatus.style.display = 'block';
      formStatus.classList.add('error');
      formStatus.textContent = 'Please correct the highlighted fields before sending.';
      return;
    }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;

      formStatus.style.display = 'block';
      formStatus.classList.add('success');
      formStatus.textContent = `Thank you, ${nameVal}! Your inquiry has been received. Kanakamahalakshmi will get back to you shortly.`;

      form.reset();

      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 7000);
    }, 1200);
  });
}
