/**
 * KANAKAMAHALAKSHMI BYGANI — AI/ML STUDENT PORTFOLIO
 * Vanilla JavaScript Engine
 * Features: Mobile Nav, ScrollSpy, Reveal Animation, Achievement Filtering,
 * Case Study Modal, Achievement Modal, Resume Modal, Accessible Contact Validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initAchievementFilters();
  initProjectModals();
  initAchievementModals();
  initResumeModal();
  initContactForm();
});

/* ==========================================================================
   01 — MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (!menuToggle || !mainNav) return;

  function toggleMenu(isOpen) {
    const nextState = typeof isOpen === 'boolean' ? isOpen : !mainNav.classList.contains('is-open');
    mainNav.classList.toggle('is-open', nextState);
    menuToggle.setAttribute('aria-expanded', String(nextState));
    document.body.style.overflow = nextState && window.innerWidth <= 980 ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', () => toggleMenu());

  // Close nav on clicking any navigation link
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 980) {
        toggleMenu(false);
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });

  // Handle window resize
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

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   04 — ACHIEVEMENTS FILTER SYSTEM
   ========================================================================== */
function initAchievementFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const achieveCards = document.querySelectorAll('.achieve-card');
  const emptyFilterMsg = document.getElementById('empty-filter-msg');
  if (!filterTabs.length || !achieveCards.length) return;

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const filterValue = tab.getAttribute('data-filter');
      let visibleCount = 0;

      achieveCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (emptyFilterMsg) {
        emptyFilterMsg.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  });
}

/* ==========================================================================
   05 — PROJECT CASE STUDY DATA & MODAL
   ========================================================================== */
const projectDataStore = {
  'mental-health': {
    kicker: 'CASE STUDY 01 &bull; WEB PLATFORM',
    title: 'Mental Health and Wellbeing',
    overview: 'A web-based inspirational platform engineered to deliver calm, uplifting motivational quotes, emotional wellbeing resources, and supportive micro-affirmations.',
    problem: 'Modern internet environments often bombard users with intense information overload, visual agitation, and anxiety-inducing feeds. Individuals navigating stressful moments need a tranquil, distraction-free space where they can quickly access comforting affirmations and positive psychological grounding.',
    solution: 'Engineered a lightweight, client-side web application prioritizing serene color psychology, smooth UI transitions, and an interactive quote delivery engine. The interface avoids clutter and focuses solely on peaceful reassurance and positive reinforcement.',
    technologies: ['HTML5 (Semantic Layout)', 'CSS3 (Flexbox/Grid & Color Psychology)', 'JavaScript (Dynamic Quotation Generator)', 'Responsive Mobile Architecture'],
    developmentProcess: [
      'Researched empathetic visual palettes and tranquil typography.',
      'Designed a minimal, non-intrusive card layout with instant responsiveness.',
      'Constructed a curated client-side repository of meaningful encouragement affirmations.',
      'Tested accessibility across standard screen readers, keyboard focus, and varying viewport scales.'
    ],
    features: [
      'Interactive quote generator presenting uplifting messages on demand.',
      'Calming light visual theme tailored for reduced eye strain and tranquility.',
      'Zero third-party bloat, ensuring ultra-fast load times even on slow mobile connections.',
      'Fully responsive typography adapting smoothly from smartphone screens to large desktop monitors.'
    ],
    results: 'Delivered an accessible, empathetic web utility that demonstrates practical frontend proficiency and user-centered interface design.',
    challenges: 'Balancing visual minimalism with enough emotional warmth without introducing slow or heavy multimedia assets.',
    whatILearned: 'Deepened practical knowledge of accessible semantic HTML, responsive design without frameworks, and designing for mental ergonomics.',
    github: 'https://github.com/maha795',
    liveDemo: null
  },
  'hackathon-ai': {
    kicker: 'CASE STUDY 02 &bull; HACKATHON INNOVATION',
    title: 'AI Website & Agentic System Prototypes',
    overview: 'Rapidly architected prototypes developed in high-intensity 24-hour sprints at VEGACODE 2K25 and PRAKALP 2K26, organized by Ramachandra College of Engineering & AICTE.',
    problem: 'Conceptualizing, building, debugging, and pitching functional intelligent web solutions within strict 24-hour timeframes to solve real-world automation challenges.',
    solution: 'Collaborated in multidisciplinary teams to split frontend architecture, prompt engineering, agent workflow logic, and technical evaluation pitch decks into streamlined rapid milestones.',
    technologies: ['Agentic AI Concepts', 'Python', 'Web Integration', 'Git Collaboration', 'Rapid Prototyping'],
    developmentProcess: [
      'Sprint Hour 01–04: Problem deconstruction and solution scoping.',
      'Sprint Hour 05–14: Core algorithm formulation and UI scaffold implementation.',
      'Sprint Hour 15–20: System integration, end-to-end testing, and edge case fixes.',
      'Sprint Hour 21–24: Preparation of live demonstration and jury evaluation pitch.'
    ],
    features: [
      'AI-integrated website interface built during VEGACODE 2K25.',
      'Agentic autonomous workflow design explored in PRAKALP 2K26.',
      'Demonstrated working live prototype to AICTE & college evaluation panels.'
    ],
    results: 'Successfully completed both 24hr hackathon challenges, validating speed, resilience, and collaborative engineering under pressure.',
    challenges: 'Coordinating code merges and handling unexpected runtime bugs under strict 24-hour countdown conditions.',
    whatILearned: 'Mastered high-pressure team communication, task division, and practical trade-offs between feature depth and delivery stability.',
    github: 'https://github.com/maha795',
    liveDemo: null
  }
};

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const modalKicker = document.getElementById('project-modal-kicker');
  const modalTitle = document.getElementById('project-modal-title');
  const modalBody = document.getElementById('project-modal-body');
  const modalGithubLink = document.getElementById('modal-github-link');
  const closeBtn = document.getElementById('close-project-modal');
  const closeActionBtn = document.getElementById('modal-project-close-action');

  if (!modal || !modalTitle || !modalBody) return;

  function openProjectModal(projectId) {
    const data = projectDataStore[projectId];
    if (!data) return;

    modalKicker.innerHTML = data.kicker;
    modalTitle.textContent = data.title;

    let bodyHTML = `
      <div class="modal-section">
        <h4 class="modal-sec-heading">Project Overview</h4>
        <p>${escapeHTML(data.overview)}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Problem Statement</h4>
        <p>${escapeHTML(data.problem)}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Approach &amp; Solution</h4>
        <p>${escapeHTML(data.solution)}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Technologies Used</h4>
        <div class="tags-cloud" style="margin-top: 8px;">
          ${data.technologies.map(tech => `<span class="tag-chip">${escapeHTML(tech)}</span>`).join('')}
        </div>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Development Process</h4>
        <ul class="details-list" style="margin-top: 8px;">
          ${data.developmentProcess.map(step => `<li>${escapeHTML(step)}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Key Features</h4>
        <ul class="details-list" style="margin-top: 8px;">
          ${data.features.map(f => `<li>${escapeHTML(f)}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Results &amp; Impact</h4>
        <p>${escapeHTML(data.results)}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Challenges Overcome</h4>
        <p>${escapeHTML(data.challenges)}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">What I Learned</h4>
        <p>${escapeHTML(data.whatILearned)}</p>
      </div>
    `;

    modalBody.innerHTML = bodyHTML;

    if (modalGithubLink) {
      modalGithubLink.href = data.github || 'https://github.com/maha795';
    }

    openModal(modal);
  }

  document.querySelectorAll('.open-project-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pId = btn.getAttribute('data-project-id');
      openProjectModal(pId);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
  if (closeActionBtn) closeActionBtn.addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

/* ==========================================================================
   06 — ACHIEVEMENT DETAIL DATA & MODAL
   ========================================================================== */
const achievementDataStore = {
  'achieve-vegacode': {
    kicker: 'HACKATHON &bull; 24-HOUR SPRINT',
    title: 'VEGACODE 2K25 &mdash; 24hr Hackathon',
    organizer: 'Ramachandra College of Engineering (RCE) &amp; AICTE',
    date: '2025',
    location: 'Eluru / Jangareddigudem, Andhra Pradesh, India',
    category: 'Hackathon &amp; Technical Competition',
    description: 'Participated in the competitive 24-hour national hackathon VEGACODE 2K25, focused on creating innovative artificial intelligence solutions to address contemporary challenges.',
    contribution: 'Actively collaborated in frontend architecture and AI-assisted user interface modules, designing an accessible layout and ensuring complete responsiveness.',
    technology: ['Web Technologies', 'AI Integration', 'Git', 'Responsive Design'],
    result: 'Built and successfully presented a working AI-based website prototype to a panel of expert academic and technical judges within the 24-hour duration.'
  },
  'achieve-prakalp': {
    kicker: 'HACKATHON &bull; 24-HOUR SPRINT',
    title: 'PRAKALP 2K26 &mdash; 24hr Hackathon',
    organizer: 'Ramachandra College of Engineering (RCE) &amp; AICTE',
    date: '2026',
    location: 'Eluru / Jangareddigudem, Andhra Pradesh, India',
    category: 'Hackathon &amp; Technical Competition',
    description: 'Competitive 24-hour hackathon focused on the emerging field of Agentic AI, building autonomous reasoning workflows and modular agent tasks.',
    contribution: 'Collaborated on defining agent role decomposition, task loops, prompt chains, and presentation proofs-of-concept.',
    technology: ['Agentic AI', 'Python', 'Workflow Automation', 'Autonomous Systems'],
    result: 'Successfully prototyped an Agentic AI solution within the 24-hour hackathon marathon.'
  },
  'cert-ai-001': {
    kicker: 'WORKSHOP',
    title: 'Web Development with AI',
    organizer: 'BrainoVision &amp; AICTE',
    date: 'Verified Program',
    location: 'Online Training',
    category: 'Workshop',
    description: 'Specialized program on integrating modern artificial intelligence tools into web development workflows for enhanced productivity, code quality, and intelligent web interfaces.',
    contribution: 'Completed hands-on modules in frontend development, layout creation, and AI integration.',
    technology: ['HTML5', 'CSS3', 'JavaScript', 'AI Web Tools', 'AICTE Certification'],
    result: 'Awarded formal certificate of completion endorsed by BrainoVision and AICTE.'
  },
  'cert-ai-002': {
    kicker: 'WORKSHOP',
    title: 'Power BI - Office Master',
    organizer: 'Office Master',
    date: 'Verified Program',
    location: 'Virtual Masterclass',
    category: 'Workshop',
    description: 'Practical training on business intelligence reporting, data visualization dashboards, dynamic charts, and data cleaning using Microsoft Power BI.',
    contribution: 'Created interactive charts, visual dashboards, and KPI tracking sheets from raw tabular datasets.',
    technology: ['Power BI', 'Data Visualization', 'Business Intelligence', 'Excel Integration'],
    result: 'Mastered foundational data analytics workflows and executive dashboard creation.'
  },
  'cert-ai-003': {
    kicker: 'WORKSHOP',
    title: 'AI Tools Mastery',
    organizer: 'be10x',
    date: 'Verified Program',
    location: 'Virtual Workshop',
    category: 'Workshop',
    description: 'Intensive immersion into state-of-the-art generative AI tools, prompt engineering tactics, and automated productivity pipelines.',
    contribution: 'Applied AI tools to streamline documentation, data synthesis, and technical task planning.',
    technology: ['Prompt Engineering', 'Generative AI Tools', 'Workflow Automation'],
    result: 'Completed training and integrated modern AI tooling into daily learning and development.'
  },
  'cert-ai-004': {
    kicker: 'INDUSTRY CERTIFICATION',
    title: 'AI Foundations Associate',
    organizer: 'Oracle',
    date: 'Verified Industry Credential',
    location: 'Oracle University Online',
    category: 'Industry Certification',
    description: 'Rigorous industry curriculum exploring foundational concepts of artificial intelligence, machine learning pipelines, deep learning models, natural language processing, and AI ethics.',
    contribution: 'Studied core theoretical and architectural foundations of modern machine learning.',
    technology: ['Artificial Intelligence', 'Machine Learning Foundations', 'Deep Learning', 'Oracle AI'],
    result: 'Earned Oracle AI Foundations Associate credential.'
  },
  'cert-ai-005': {
    kicker: 'CERTIFICATION &bull; PROGRAMMING CORE',
    title: 'Python Programming Fundamentals',
    organizer: 'Aajhub',
    date: 'Verified Certification',
    location: 'Technical Training',
    category: 'Programming Certification',
    description: 'Thorough programming foundation covering Python syntax, data types, object-oriented concepts, exception handling, and algorithmic problem-solving.',
    contribution: 'Wrote structured Python scripts for data manipulation, mathematical operations, and clean modular code.',
    technology: ['Python', 'Object-Oriented Programming', 'Algorithms', 'Data Structures'],
    result: 'Certified in Python Programming Fundamentals by Aajhub.'
  },
  'cert-ai-006': {
    kicker: 'DATA SCIENCE MASTERY',
    title: 'Data Science Siemens Master',
    organizer: 'EduSkills',
    date: 'Verified Program',
    location: 'EduSkills Academy',
    category: 'Data Science Certification',
    description: 'Comprehensive curriculum focused on data science principles, exploratory data analysis, statistical modeling, and machine learning application frameworks in partnership with Siemens.',
    contribution: 'Executed analytical exercises on datasets, exploring data transformations and model evaluations.',
    technology: ['Data Science', 'Statistical Analysis', 'Python', 'Siemens &amp; EduSkills'],
    result: 'Completed the Siemens Data Science Master track via EduSkills.'
  },
  'cert-ai-007': {
    kicker: 'WORKSHOP',
    title: 'Generative AI with Data Science',
    organizer: 'Indian Institute of Technology (IIT)',
    date: 'Verified Academic Workshop',
    location: 'IIT Virtual Track',
    category: 'Workshop',
    description: 'Elite academic training on the mathematical, statistical, and empirical principles behind generative models, transformer architectures, and modern data science.',
    contribution: 'Explored generative workflows, prompt mechanics, and data science integration.',
    technology: ['Generative AI', 'Data Science', 'Transformer Concepts', 'IIT Faculty Curriculum'],
    result: 'Successfully completed the IIT Generative AI with Data Science program.'
  }
};

function initAchievementModals() {
  const modal = document.getElementById('achieve-modal');
  const modalKicker = document.getElementById('achieve-modal-kicker');
  const modalTitle = document.getElementById('achieve-modal-title');
  const modalBody = document.getElementById('achieve-modal-body');
  const closeBtn = document.getElementById('close-achieve-modal');
  const closeActionBtn = document.getElementById('modal-achieve-close-action');

  if (!modal || !modalTitle || !modalBody) return;

  function openAchieveModal(achieveId) {
    const data = achievementDataStore[achieveId];
    if (!data) return;

    modalKicker.innerHTML = data.kicker;
    modalTitle.innerHTML = data.title;

    let bodyHTML = `
      <div class="modal-section">
        <h4 class="modal-sec-heading">Organizer &amp; Context</h4>
        <p><strong>Organizer:</strong> ${data.organizer}</p>
        <p><strong>Date / Status:</strong> ${escapeHTML(data.date)} &bull; <strong>Location:</strong> ${escapeHTML(data.location)}</p>
        <p><strong>Category:</strong> ${data.category}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">About This Accomplishment</h4>
        <p>${escapeHTML(data.description)}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Project Contribution &amp; Role</h4>
        <p>${escapeHTML(data.contribution)}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Technologies &amp; Topics</h4>
        <div class="tags-cloud" style="margin-top: 8px;">
          ${data.technology.map(tech => `<span class="tag-chip">${tech}</span>`).join('')}
        </div>
      </div>

      <div class="modal-section">
        <h4 class="modal-sec-heading">Result &amp; Outcome</h4>
        <p>${escapeHTML(data.result)}</p>
      </div>
    `;

    modalBody.innerHTML = bodyHTML;
    openModal(modal);
  }

  document.querySelectorAll('.open-achieve-modal-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const aId = btn.getAttribute('data-achieve-id');
      openAchieveModal(aId);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
  if (closeActionBtn) closeActionBtn.addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

/* ==========================================================================
   07 — RESUME PREVIEW MODAL
   ========================================================================== */
function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const openBtnHeader = document.getElementById('open-resume-btn');
  const openBtnHero = document.getElementById('hero-resume-btn');
  const closeBtn = document.getElementById('close-resume-modal');
  const closeActionBtn = document.getElementById('modal-resume-close-action');

  if (!modal) return;

  function showResume(e) {
    if (e) e.preventDefault();
    openModal(modal);
  }

  if (openBtnHeader) openBtnHeader.addEventListener('click', showResume);
  document.querySelectorAll('a[href="#resume-modal"]').forEach((btn) => {
    btn.addEventListener('click', showResume);
  });
  if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
  if (closeActionBtn) closeActionBtn.addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

/* ==========================================================================
   SHARED MODAL UTILITIES (ACCESSIBILITY & SCROLL LOCK)
   ========================================================================== */
let activeModal = null;

function openModal(modalEl) {
  if (!modalEl) return;
  activeModal = modalEl;
  modalEl.style.display = 'flex';
  // Trigger reflow for CSS transition
  void modalEl.offsetWidth;
  modalEl.classList.add('is-active');
  document.body.style.overflow = 'hidden';

  const closeButton = modalEl.querySelector('.modal-close-btn');
  if (closeButton) closeButton.focus();
}

function closeModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.remove('is-active');
  setTimeout(() => {
    modalEl.style.display = 'none';
    if (activeModal === modalEl) {
      activeModal = null;
      document.body.style.overflow = '';
    }
  }, 250);
}

// Global ESC key listener for open modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeModal) {
    closeModal(activeModal);
  }
});

/* ==========================================================================
   08 — CONTACT FORM VALIDATION & HANDLING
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

    // Initiate simulated submission state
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

/**
 * Escapes HTML characters to prevent XSS injection
 */
function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
