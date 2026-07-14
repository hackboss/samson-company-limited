// ============================================================
// SAMSON COMPANY LIMITED — Main JavaScript
// ============================================================

(function () {
  'use strict';

  // ---- Header scroll behavior ----
  const header = document.getElementById('header');
  const topbar = document.querySelector('.topbar');
  
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 60) {
      header.classList.remove('transparent');
      header.classList.add('scrolled');
    } else {
      // Only transparent on index.html (has hero)
      if (document.querySelector('.hero')) {
        header.classList.add('transparent');
        header.classList.remove('scrolled');
      }
    }
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run on page load

  // Sub-pages don't have .hero so start scrolled
  if (!document.querySelector('.hero')) {
    if (header) {
      header.classList.remove('transparent');
      header.classList.add('scrolled');
    }
  }

  // ---- Mobile nav toggle ----
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });
  }

  // ---- Scroll Reveal Animation ----
  function initReveal() {
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    if (!revealEls.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---- Animated counter ----
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const spanEl = el.querySelector('span');
          const suffix = spanEl ? spanEl.textContent : '';
          const target = parseInt(el.textContent.replace(/[^0-9]/g, ''));
          let current = 0;
          const step = Math.ceil(target / 50);
          const timer = setInterval(function () {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.innerHTML = current + '<span>' + suffix + '</span>';
          }, 30);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  // ---- Portfolio filter ----
  function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-item');

    if (!filterBtns.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        const filter = this.dataset.filter;

        items.forEach(function (item) {
          if (filter === 'all' || item.dataset.cat === filter) {
            item.style.display = '';
            setTimeout(function () { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(function () { item.style.display = 'none'; }, 350);
          }
        });
      });
    });
  }

  // ---- Contact form submission ----
  function initContactForm() {
    const form = document.getElementById('enquiryForm');
    const modal = document.getElementById('successModal');

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      const btn = form.querySelector('.btn-submit');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Simulate async submission
      setTimeout(function () {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
        if (modal) {
          modal.classList.add('open');
        }
      }, 1200);
    });

    // Close modal on overlay click
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) {
          modal.classList.remove('open');
        }
      });
    }
  }

  // ---- Smooth scrolling for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ---- Active nav link highlighting ----
  function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && (href === currentPage || (currentPage === '' && href === 'index.html'))) {
        link.classList.add('active');
      }
    });
  }

  // ---- Topbar offset for header ----
  function adjustHeaderTop() {
    const topbar = document.querySelector('.topbar');
    if (topbar && header) {
      // Header comes right below topbar
      const tbHeight = topbar.offsetHeight;
      header.style.top = '0';
      // We'll just let header be at 0 since topbar scrolls away
    }
  }

  // ---- Init all ----
  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    animateCounters();
    initPortfolioFilter();
    initContactForm();
    setActiveNav();
    adjustHeaderTop();
  });

  // Also init reveal on load in case DOMContentLoaded already fired
  if (document.readyState !== 'loading') {
    initReveal();
    animateCounters();
    initPortfolioFilter();
    initContactForm();
    setActiveNav();
  }

})();
