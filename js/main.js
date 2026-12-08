/* =====================================================
   SOFTVISIONXR — UI Interactions (Vanilla JS)
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Reliable book-a-call navigation ---------- */
  document.querySelectorAll('[data-book-call]').forEach(link => {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      window.location.assign('./contact.html?inquiry=call#projectInquiryForm');
    });
  });

  /* ---------- Book-a-call inquiry setup ---------- */
  const queryParams = new URLSearchParams(window.location.search);
  if (queryParams.get('inquiry') === 'call') {
    const callDate = document.getElementById('callDate');
    if (callDate) {
      const firstAvailableDate = new Date();
      firstAvailableDate.setDate(firstAvailableDate.getDate() + 1);
      const localDate = new Date(firstAvailableDate.getTime() - firstAvailableDate.getTimezoneOffset() * 60000)
        .toISOString()
        .split('T')[0];
      callDate.min = localDate;
    }

    setTimeout(() => {
      const form = document.getElementById('projectInquiryForm');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const fullName = document.getElementById('fullName');
        if (fullName) fullName.focus({ preventScroll: true });
      }
    }, 300);
  }

  /* ---------- Sticky navbar on scroll ---------- */
  const navbar = document.querySelector('.navbar-nexora');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  /* ---------- Mobile menu toggle animation ---------- */
  const toggler = document.querySelector('.navbar-toggler-custom');
  const navCollapse = document.getElementById('mainNav');

  if (toggler && navCollapse) {
    navCollapse.addEventListener('show.bs.collapse', () => toggler.classList.add('active'));
    navCollapse.addEventListener('hide.bs.collapse', () => toggler.classList.remove('active'));

    // Close menu on link click (mobile)
    navCollapse.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 90;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Scroll reveal (lightweight IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 0.08}s`;
      observer.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Back to top button ---------- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Bootstrap form validation UI ---------- */
  document.querySelectorAll('.needs-validation').forEach(form => {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        e.preventDefault();
        if (form.id === 'projectInquiryForm') {
          const body = [
            'Name: ' + (document.getElementById('fullName')?.value || ''),
            'Email: ' + (document.getElementById('workEmail')?.value || ''),
            'Phone / WhatsApp: ' + (document.getElementById('phone')?.value || ''),
            'Company: ' + (document.getElementById('companyName')?.value || ''),
            'Budget: ' + (document.getElementById('budget')?.value || ''),
            'Timeline: ' + (document.getElementById('timeline')?.value || ''),
            'Service: ' + (document.getElementById('service')?.value || ''),
            'Preferred call date: ' + (document.getElementById('callDate')?.value || ''),
            'Preferred call time (IST): ' + (document.getElementById('callTime')?.value || ''),
            '',
            'Project details:',
            document.getElementById('message')?.value || ''
          ].join('\n');
          const whatsappUrl = 'https://wa.me/918108362962?text=' +
            encodeURIComponent('New SOFTVISIONXR project inquiry\n\n' + body);
          window.location.assign(whatsappUrl);
          return;
        }
        let status = form.nextElementSibling;
        if (!status || !status.classList.contains('form-status')) {
          status = document.createElement('p');
          status.className = 'form-status text-slate small mt-2';
          status.setAttribute('role', 'status');
          form.insertAdjacentElement('afterend', status);
        }
        status.textContent = 'This form is not connected yet. Please email ';
        const emailLink = document.createElement('a');
        emailLink.href = 'mailto:info@softvisionxr.com';
        emailLink.textContent = 'info@softvisionxr.com';
        status.append(emailLink, ' for assistance.');
      }
      form.classList.add('was-validated');
    }, false);
  });

  /* ---------- Set active nav link based on current page ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nexora .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

});
