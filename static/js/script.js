/* ===================================================================
   AMPLIFY DIGITAL — Vanilla JS
   Intersection Observer reveal + scroll spy
   requestAnimationFrame counters
   FAQ accordion · Modal · Mobile menu · Form validation · Toast
   =================================================================== */

(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  const navToggle = $('#navToggle');
  const mobileMenu = $('#mobileMenu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    $$('.mobile-link', mobileMenu).forEach(a =>
      a.addEventListener('click', () => mobileMenu.classList.remove('open'))
    );
  }

  /* ---------- Smooth scroll for hash links (handles fixed navbar offset) ---------- */
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      const navH = $('#navbar')?.offsetHeight || 70;
      const top = target.getBoundingClientRect().top + window.scrollY - navH + 1;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- Scroll spy for nav ---------- */
  const navLinks = $$('.nav-link');
  const sections = navLinks
    .map(l => document.getElementById(l.dataset.target))
    .filter(Boolean);

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.target === id));
      }
    });
  }, { threshold: 0.4, rootMargin: '-100px 0px -50% 0px' });
  sections.forEach(s => spyObserver.observe(s));

  /* ---------- Counters (requestAnimationFrame, 60fps) ---------- */
  const formatCount = (n) => {
    if (n >= 1000) return n.toLocaleString();
    return String(n);
  };
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const value = Math.round(target * ease(t));
      el.textContent = formatCount(value) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = formatCount(target) + suffix;
    };
    requestAnimationFrame(tick);
  };
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  $$('.counter').forEach(el => countObserver.observe(el));

  /* ---------- FAQ accordion ---------- */
  $$('.faq-item').forEach(item => {
    const btn = $('.faq-q', item);
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      $$('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Toast ---------- */
  const toast = $('#toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4000);
  };

  /* ---------- Modal ---------- */
  const backdrop = $('#modalBackdrop');
  const openModal = () => {
    if (!backdrop) return;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => {
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
  };
  $$('[data-open-modal]').forEach(b => b.addEventListener('click', openModal));
  $$('[data-close-modal]').forEach(b => b.addEventListener('click', closeModal));
  backdrop?.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---------- Form validation ---------- */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validators = {
    name:    (v) => v.trim().length >= 1 || 'Name is required',
    email:   (v) => emailRe.test(v.trim()) || 'Invalid email address',
    subject: (v) => v.trim().length >= 1 || 'Subject is required',
    message: (v) => v.trim().length >= 1 || 'Message is required',
  };
  const validateForm = (form) => {
    let valid = true;
    $$('.field', form).forEach(field => {
      const input = $('input, textarea', field);
      if (!input) return;
      const fn = validators[input.name];
      if (!fn) return;
      const result = fn(input.value);
      const err = $('.err', field);
      if (result === true) { field.classList.remove('invalid'); if (err) err.textContent = ''; }
      else { field.classList.add('invalid'); if (err) err.textContent = result; valid = false; }
    });
    return valid;
  };
  const wireForm = (form, onSuccess) => {
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateForm(form)) return;
      const submit = $('button[type="submit"]', form);
      const orig = submit?.innerHTML;
      if (submit) { submit.disabled = true; submit.innerHTML = 'Sending...'; }
      setTimeout(() => {
        if (submit) { submit.disabled = false; submit.innerHTML = orig; }
        form.reset();
        $$('.field', form).forEach(f => f.classList.remove('invalid'));
        onSuccess?.();
      }, 1200);
    });
    $$('input, textarea', form).forEach(input => {
      input.addEventListener('input', () => {
        const field = input.closest('.field');
        if (field?.classList.contains('invalid')) {
          const fn = validators[input.name];
          if (fn && fn(input.value) === true) {
            field.classList.remove('invalid');
            const err = $('.err', field); if (err) err.textContent = '';
          }
        }
      });
    });
  };
  
  /* ---------- Navbar shadow on scroll ---------- */
  const nav = $('#navbar');
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 20) nav.style.boxShadow = '0 8px 32px -8px rgba(0,0,0,.5)';
    else nav.style.boxShadow = '';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Pricing Modals ---------- */
$$('[data-open-plan]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.dataset.openPlan;
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  });
});
$$('[data-close-pricing]').forEach(btn => {
  btn.addEventListener('click', () => {
    const backdrop = btn.closest('.pricing-backdrop');
    if (backdrop) {
      backdrop.hidden = true;
      document.body.style.overflow = '';
    }
  });
});
$$('.pricing-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) {
      backdrop.hidden = true;
      document.body.style.overflow = '';
    }
  });
});
/* ---------- Case Study Modals ---------- */
const csLinks = [
  { selector: '.case:nth-child(1) .srv-link', modal: 'cs1' },
  { selector: '.case:nth-child(2) .srv-link', modal: 'cs2' },
  { selector: '.case:nth-child(3) .srv-link', modal: 'cs3' },
  { selector: '.case:nth-child(4) .srv-link', modal: 'cs4' },
  { selector: '.case:nth-child(5) .srv-link', modal: 'cs5' },
  { selector: '.case:nth-child(6) .srv-link', modal: 'cs6' },
];
csLinks.forEach(({ selector, modal }) => {
  const link = document.querySelector(selector);
  const modalEl = document.getElementById(modal);
  if (!link || !modalEl) return;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});
document.querySelectorAll('.cs-close').forEach(btn => {
  btn.addEventListener('click', () => {
    const backdrop = btn.closest('.cs-backdrop');
    if (backdrop) { backdrop.hidden = true; document.body.style.overflow = ''; }
  });
});
document.querySelectorAll('.cs-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) { backdrop.hidden = true; document.body.style.overflow = ''; }
  });
});

/* ---------- Watch Demo Modal ---------- */
const demoModal    = document.getElementById('demoModal');
const demoClose    = document.getElementById('demoClose');
const openDemo     = document.getElementById('openDemo');
const slidesTrack  = document.getElementById('demoslidesTrack');
const dots         = document.querySelectorAll('.demo-dot');
const demoCounter  = document.getElementById('demoCurrentSlide');
const demoPrev     = document.getElementById('demoPrev');
const demoNext     = document.getElementById('demoNext');

let currentSlide = 0;
let demoTimer;
const totalSlides = 5;

function goToSlide(n) {
  currentSlide = (n + totalSlides) % totalSlides;
  slidesTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  if (demoCounter) demoCounter.textContent = currentSlide + 1;
}

function startAutoPlay() {
  demoTimer = setInterval(() => goToSlide(currentSlide + 1), 3500);
}

function stopAutoPlay() {
  clearInterval(demoTimer);
}

if (openDemo && demoModal) {
  openDemo.addEventListener('click', () => {
    demoModal.hidden = false;
    document.body.style.overflow = 'hidden';
    goToSlide(0);
    startAutoPlay();
  });
}

if (demoClose) {
  demoClose.addEventListener('click', () => {
    demoModal.hidden = true;
    document.body.style.overflow = '';
    stopAutoPlay();
  });
}

if (demoModal) {
  demoModal.addEventListener('click', (e) => {
    if (e.target === demoModal) {
      demoModal.hidden = true;
      document.body.style.overflow = '';
      stopAutoPlay();
    }
  });
}

if (demoNext) {
  demoNext.addEventListener('click', () => {
    stopAutoPlay();
    goToSlide(currentSlide + 1);
    startAutoPlay();
  });
}

if (demoPrev) {
  demoPrev.addEventListener('click', () => {
    stopAutoPlay();
    goToSlide(currentSlide - 1);
    startAutoPlay();
  });
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    stopAutoPlay();
    goToSlide(i);
    startAutoPlay();
  });
});

})();

