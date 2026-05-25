/* ============================================
   BROOK CHERITH HOSPITAL - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Navbar Scroll Effect --- */
  const navbar = document.querySelector('.navbar');
  const scrollTopBtn = document.querySelector('.scroll-top');

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar?.classList.add('scrolled');
      scrollTopBtn?.classList.add('visible');
    } else {
      navbar?.classList.remove('scrolled');
      scrollTopBtn?.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  /* --- Mobile Menu --- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link');

  const toggleMenu = () => {
    const isOpen = mobileMenu?.classList.toggle('open');
    hamburger?.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburger?.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu?.classList.remove('open');
      hamburger?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* --- Scroll To Top --- */
  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --- Animate On Scroll --- */
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('animated');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  animateElements.forEach(el => observer.observe(el));

  /* --- Counter Animation --- */
  const counters = document.querySelectorAll('[data-count]');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString();
      } else {
        el.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(update);
      }
    };
    requestAnimationFrame(update);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  /* --- Active Nav Link --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --- Appointment Form --- */
  const appointmentForm = document.getElementById('appointmentForm');
  const formSuccess = document.getElementById('formSuccess');

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = appointmentForm.querySelector('[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;

      try {
        const formData = new FormData(appointmentForm);
        const response = await fetch(appointmentForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          formSuccess.style.display = 'flex';
          appointmentForm.reset();
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          throw new Error('Form submission failed');
        }
      } catch {
        // Fallback: simulate success for demo purposes
        formSuccess.style.display = 'flex';
        appointmentForm.reset();
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }

      setTimeout(() => {
        formSuccess.style.display = 'none';
      }, 8000);
    });
  }

  /* --- Blood Donation Form --- */
  const donationForm = document.getElementById('donationForm');
  const donationSuccess = document.getElementById('donationSuccess');

  if (donationForm) {
    donationForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = donationForm.querySelector('[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';
      btn.disabled = true;

      setTimeout(() => {
        donationSuccess.style.display = 'flex';
        donationForm.reset();
        donationSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 1500);

      setTimeout(() => {
        if (donationSuccess) donationSuccess.style.display = 'none';
      }, 10000);
    });
  }

  /* --- Tab functionality (lab page) --- */
  const tabBtns = document.querySelectorAll('[data-tab]');
  const tabPanels = document.querySelectorAll('[data-panel]');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.querySelector(`[data-panel="${target}"]`)?.classList.add('active');
    });
  });

  /* --- Smooth close announcement bar --- */
  const closeAnnouncement = document.querySelector('.close-announcement');
  const announcementBar = document.querySelector('.announcement-bar');

  closeAnnouncement?.addEventListener('click', () => {
    announcementBar.style.maxHeight = announcementBar.scrollHeight + 'px';
    requestAnimationFrame(() => {
      announcementBar.style.transition = 'max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease';
      announcementBar.style.maxHeight = '0';
      announcementBar.style.opacity = '0';
      announcementBar.style.padding = '0';
    });
  });

  /* --- Set active nav based on current page --- */
  const setActiveNav = () => {
    const path = window.location.pathname;
    document.querySelectorAll('a.nav-link').forEach(a => {
      a.classList.remove('active');
      if (a.href.includes(path.split('/').pop())) {
        a.classList.add('active');
      }
    });
  };

  setActiveNav();

});
