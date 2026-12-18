document.addEventListener('DOMContentLoaded', function () {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const backToTop = document.getElementById('back-to-top');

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

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 16);
    if (backToTop) backToTop.classList.toggle('visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && navLinks.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (section) { observer.observe(section); });
  }

  const year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  if (form && note) {
    const recipient = 'nwancho637@gmail.com';
    const fields = form.querySelectorAll('.form-field input, .form-field textarea');

    function setError(field, invalid) {
      field.classList.toggle('has-error', invalid);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.elements.name;
      const email = form.elements.email;
      const service = form.elements.service;
      const message = form.elements.message;

      const nameInvalid = !name.value.trim();
      const emailInvalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const messageInvalid = !message.value.trim();

      setError(name, nameInvalid);
      setError(email, emailInvalid);
      setError(message, messageInvalid);

      if (nameInvalid || emailInvalid || messageInvalid) {
        note.className = 'form-note show';
        note.textContent = 'Add your name, a valid email and a short message.';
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

      note.className = 'form-note show success';
      note.textContent = 'Opening your email app with the message ready.';
      window.location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });

    fields.forEach(function (field) {
      field.addEventListener('input', function () { setError(field, false); });
    });
  }
});
