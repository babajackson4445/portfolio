/* ═══════════════════════════════════════════
   script.js — Sarvesh Mishra Portfolio
   Loader · AOS · Navbar · Skills · Form
═══════════════════════════════════════════ */

/* ── FUTURISTIC LOADER ──────────────────── */
(function () {
  document.body.classList.add('loading');

  const loader    = document.getElementById('loader');
  const bar       = document.getElementById('loaderBar');
  const pct       = document.getElementById('loaderPct');
  const statusEl  = document.getElementById('loaderStatus');

  const steps = [
    { p: 15,  s: 'Initializing'   },
    { p: 35,  s: 'Loading Assets' },
    { p: 58,  s: 'Building UI'    },
    { p: 78,  s: 'Rendering'      },
    { p: 92,  s: 'Finalizing'     },
    { p: 100, s: 'Ready'          },
  ];

  let idx = 0;

  function tick() {
    if (idx >= steps.length) return;
    const { p, s } = steps[idx++];
    bar.style.width   = p + '%';
    pct.textContent   = p + '%';
    statusEl.textContent = s;

    if (p < 100) {
      setTimeout(tick, 320 + Math.random() * 200);
    } else {
      setTimeout(() => {
        loader.classList.add('hide');
        document.body.classList.remove('loading');
        // kick off AOS after loader hides
        setTimeout(revealOnScroll, 100);
      }, 500);
    }
  }

  // start after a tiny paint delay
  setTimeout(tick, 180);
})();

/* ── NAVBAR SCROLL ──────────────────────── */
const navbar       = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', onScroll, { passive: true });

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 60);
  scrollTopBtn.classList.toggle('visible', y > 500);
  revealOnScroll();
  animateSkillBars();
  setActiveLink();
}

/* ── HAMBURGER ──────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  })
);

/* click outside closes menu */
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  }
});

/* ── SCROLL-TO-TOP ──────────────────────── */
scrollTopBtn.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

/* ── ACTIVE NAV LINK ────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navAnchor = document.querySelectorAll('.nav-links a');

function setActiveLink() {
  const pos = window.scrollY + 130;
  sections.forEach(sec => {
    if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
      navAnchor.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + sec.id) a.classList.add('active');
      });
    }
  });
}

/* ── AOS: ANIMATE ON SCROLL ─────────────── */
function revealOnScroll() {
  document.querySelectorAll('[data-aos]:not(.aos-animate)').forEach(el => {
    const rect  = el.getBoundingClientRect();
    const delay = parseInt(el.getAttribute('data-aos-delay') || '0');
    if (rect.top < window.innerHeight - 60) {
      setTimeout(() => el.classList.add('aos-animate'), delay);
    }
  });
}

/* ── SKILL BAR ANIMATION ────────────────── */
let skillBarsDone = false;

function animateSkillBars() {
  if (skillBarsDone) return;
  const sec = document.getElementById('skills');
  if (!sec) return;
  if (sec.getBoundingClientRect().top < window.innerHeight - 60) {
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      bar.style.width = bar.getAttribute('data-width') + '%';
    });
    skillBarsDone = true;
  }
}

/* ── CONTACT FORM ───────────────────────── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = contactForm.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp; Sending...';
    btn.disabled  = true;
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.disabled  = false;
      formSuccess.classList.add('show');
      contactForm.reset();
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1500);
  });
}

/* ── CARD HOVER TILT (desktop only) ─────── */
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.about-card, .milestone-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const x  = (e.clientX - r.left - r.width  / 2) / r.width;
      const y  = (e.clientY - r.top  - r.height / 2) / r.height;
      card.style.transform = `translateY(-6px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ── SMOOTH ANCHOR SCROLL ───────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
