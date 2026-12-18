document.addEventListener('DOMContentLoaded', function () {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const backToTop = document.getElementById('back-to-top');
  const glow = document.getElementById('cursor-glow');

  /* Mobile menu */
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* Scroll state + back to top */
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (backToTop) backToTop.classList.toggle('visible', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Reveal on scroll */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (item, index) {
      item.style.transitionDelay = (index % 3) * 70 + 'ms';
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* Active nav link */
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && navLinks.length) {
    const navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* Cursor glow (desktop only) */
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    let x = 0, y = 0, raf = null;
    function paint() {
      glow.style.transform = 'translate(' + x + 'px, ' + y + 'px) translate(-50%, -50%)';
      raf = null;
    }
    window.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      glow.classList.add('active');
      if (!raf) raf = window.requestAnimationFrame(paint);
    }, { passive: true });
    document.addEventListener('mouseleave', function () { glow.classList.remove('active'); });
  }

  /* Footer year */
  const year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();

  /* Contact form -> email draft */
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  if (form && note) {
    const recipient = 'nwancho637@gmail.com';

    function setError(field, invalid) {
      field.classList.toggle('has-error', invalid);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.elements['name'];
      const email = form.elements['email'];
      const service = form.elements['service'];
      const message = form.elements['message'];

      const nameInvalid = !name.value.trim();
      const emailInvalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const messageInvalid = !message.value.trim();

      setError(name, nameInvalid);
      setError(email, emailInvalid);
      setError(message, messageInvalid);

      if (nameInvalid || emailInvalid || messageInvalid) {
        note.className = 'form-note show';
        note.textContent = 'Please fill in your name, a valid email and a message.';
        (nameInvalid ? name : emailInvalid ? email : message).focus();
        return;
      }

      const subject = 'Portfolio enquiry — ' + service.value;
      const body = [
        'Name: ' + name.value.trim(),
        'Email: ' + email.value.trim(),
        'Service: ' + service.value,
        '',
        'Message:',
        message.value.trim()
      ].join('\n');

      const mailto = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      note.className = 'form-note show success';
      note.textContent = 'Opening your email app — your message is ready to send.';
      window.location.href = mailto;
    });

    form.querySelectorAll('.form-input').forEach(function (field) {
      field.addEventListener('input', function () { setError(field, false); });
    });
  }
});
