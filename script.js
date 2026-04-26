/* =============================================================
   VIDHI VARTAN — Interactions
   ============================================================= */

(() => {
  'use strict';

  /* Footer year */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Sticky nav */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Reveal on scroll (progressive enhancement) */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !prefersReduced) {
    const els = document.querySelectorAll(
      '.sec-head, .problem-card, .solution, .svc, .vmcard, .proc, .tcard, .cform, .contact-info li'
    );
    els.forEach(el => el.classList.add('reveal'));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
          entry.target.classList.add('reveal--in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => io.observe(el));
  }

  /* Contact form */
  const form = document.getElementById('contactForm');
  if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#cName').value.trim();
      const email = form.querySelector('#cEmail').value.trim();
      const message = form.querySelector('#cMessage').value.trim();
      const phone = form.querySelector('#cPhone').value.trim();

      if (!name || !email || !message) {
        status.textContent = '✗ Please complete name, email and message.';
        status.style.color = '#ff8a7a';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = '✗ Please enter a valid email address.';
        status.style.color = '#ff8a7a';
        return;
      }

      const subject = encodeURIComponent(`Enquiry from ${name} — Vidhi Vartan`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '—'}\n\nMessage:\n${message}`
      );
      window.location.href =
        `mailto:official.vidhivartan@gmail.com?subject=${subject}&body=${body}`;

      status.textContent = '✓ Opening your email client…';
      status.style.color = '';
      form.reset();
      setTimeout(() => { status.textContent = ''; }, 5000);
    });
  }

  /* Smooth scroll with fixed-nav offset */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navHeight = nav.offsetHeight + 12;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
