/* ═══════════════════════════════════════════════════════
   MAINCRAFTS Task 2 — main.js (shared across all pages)
═══════════════════════════════════════════════════════ */

/* ── Sticky Header ───────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });


/* ── Mobile Menu ─────────────────────────────────────── */
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on nav link click
navMenu?.querySelectorAll('.nav__link:not(.nav__link--dropdown)').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Mobile dropdown toggle
const dropdownItem = document.querySelector('.nav__item--dropdown');
const dropdownLink = dropdownItem?.querySelector('.nav__link--dropdown');
dropdownLink?.addEventListener('click', e => {
  if (navMenu.classList.contains('open')) {
    e.preventDefault();
    dropdownItem.classList.toggle('mobile-open');
  }
});


/* ── Scroll Reveal ───────────────────────────────────── */
document.querySelectorAll(
  '.feature-card, .service-card, .value-card, .contact-card, .timeline-item, .section__header, .about-story__content, .about-story__img, .contact-info, .contact-form-wrap'
).forEach((el, i) => {
  el.classList.add('reveal');
  const delay = i % 4;
  if (delay > 0) el.classList.add(`reveal-d${delay}`);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


/* ── Active Nav Link (highlight current page) ─────────── */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__link[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});


/* ── Contact Form Validation ─────────────────────────── */
function validateForm() {
  const form = document.forms['contactForm'];
  if (!form) return true;

  let isValid = true;

  // Fields to validate: [field name, error element id, label]
  const fields = [
    { name: 'name',    errorId: 'nameError',    label: 'Full name' },
    { name: 'email',   errorId: 'emailError',   label: 'Email address' },
    { name: 'message', errorId: 'messageError', label: 'Message' },
  ];

  fields.forEach(({ name, errorId, label }) => {
    const input = form[name];
    const errorEl = document.getElementById(errorId);
    const value = input.value.trim();

    input.classList.remove('is-error', 'is-success');
    if (errorEl) errorEl.classList.remove('show');

    if (!value) {
      input.classList.add('is-error');
      if (errorEl) {
        errorEl.textContent = `⚠ ${label} is required.`;
        errorEl.classList.add('show');
      }
      isValid = false;
    } else if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      input.classList.add('is-error');
      if (errorEl) {
        errorEl.textContent = '⚠ Please enter a valid email address.';
        errorEl.classList.add('show');
      }
      isValid = false;
    } else {
      input.classList.add('is-success');
    }
  });

  if (!isValid) {
    // Show simple alert as required by task spec, plus inline errors
    alert('Please fill in all required fields correctly before submitting.');
    return false;
  }

  // Success — show confirmation
  const formEl  = document.getElementById('contactFormEl');
  const success = document.getElementById('formSuccess');
  if (formEl && success) {
    formEl.style.display = 'none';
    success.classList.add('show');
  }

  return false; // prevent actual submission (no backend yet)
}

// Live validation — clear errors as user types
document.querySelectorAll('.form-control').forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('is-error');
    const errId = input.name + 'Error';
    const errEl = document.getElementById(errId);
    if (errEl) errEl.classList.remove('show');
  });
});


/* ── Smooth scroll (same-page anchors) ──────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 70);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
