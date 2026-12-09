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
  const getFormStatus = (form) => {
    let status = form.querySelector('.form-status');
    if (!status) {
      status = document.createElement('p');
      status.className = 'form-status text-slate small mt-2';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      form.insertAdjacentElement('afterend', status);
    }
    return status;
  };

  document.querySelectorAll('.needs-validation').forEach(form => {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      form.classList.add('was-validated');

      if (!form.checkValidity()) {
        e.stopPropagation();
        return;
      }

      if (form.id === 'projectInquiryForm' || form.dataset.emailSubject) {
        const isInquiry = form.id === 'projectInquiryForm';
        const status = getFormStatus(form);
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonContent = submitButton.innerHTML;
        status.textContent = isInquiry ? 'Sending your inquiry...' : 'Sending your subscription...';
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        try {
          const formValues = Object.fromEntries(new FormData(form).entries());
          formValues._subject = formValues._subject || form.dataset.emailSubject || 'Website form submission';
          formValues._template = formValues._template || 'table';
          const response = await fetch(form.action, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(formValues)
          });
          const result = await response.json();
          const succeeded = result.success === true || result.success === 'true' || result.ok === true;

          if (!response.ok || !succeeded) {
            const message = result.error?.message || result.message || 'The email service did not accept the inquiry.';
            throw new Error(message);
          }

          status.textContent = result.message || (isInquiry
            ? 'Your inquiry has been sent. We will get back to you soon.'
            : 'Thanks! Your subscription request has been sent to our team.');
          form.reset();
          form.classList.remove('was-validated');
        } catch (error) {
          console.error('Email form submission failed:', error);
          status.textContent = isInquiry
            ? 'We could not send your inquiry. Please email '
            : 'We could not submit your subscription. Please email ';
          const emailLink = document.createElement('a');
          emailLink.href = 'mailto:info@softvisionxr.com';
          emailLink.textContent = 'info@softvisionxr.com';
          status.append(emailLink, ' directly.');
        } finally {
          submitButton.disabled = false;
          submitButton.innerHTML = originalButtonContent;
        }
        return;
      }

      const status = getFormStatus(form);
      status.textContent = 'This form is not connected yet. Please email ';
      const emailLink = document.createElement('a');
      emailLink.href = 'mailto:info@softvisionxr.com';
      emailLink.textContent = 'info@softvisionxr.com';
      status.append(emailLink, ' for assistance.');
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
