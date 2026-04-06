(function () {
  'use strict';

  function initNav() {
    var toggle = document.querySelector('[data-mobile-nav-toggle]');
    var panel = document.querySelector('[data-mobile-nav-panel]');
    var openWrap = document.querySelector('[data-mobile-nav-open]');
    var closeWrap = document.querySelector('[data-mobile-nav-close]');
    if (!toggle || !panel) return;

    function setOpen(open) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (openWrap) openWrap.hidden = open;
      if (closeWrap) closeWrap.hidden = !open;
    }

    setOpen(false);

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    panel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
  }

  function initScrollToTop() {
    var btn = document.querySelector('[data-scroll-top]');
    if (!btn) return;

    function update() {
      btn.hidden = window.scrollY <= 300;
    }

    window.addEventListener('scroll', update, { passive: true });
    update();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initContactForm() {
    var form = document.querySelector('[data-contact-form]');
    if (!form) return;

    var notice = document.querySelector('[data-contact-notice]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (notice) {
        notice.hidden = false;
        window.setTimeout(function () {
          notice.hidden = true;
          form.reset();
        }, 3000);
      }
    });
  }

  function initHeroImageCarousel() {
    var root = document.querySelector('[data-hero-carousel]');
    if (!root) return;
    var img = root.querySelector('[data-hero-carousel-img]');
    if (!img) return;
    var raw = root.getAttribute('data-hero-images');
    var sources;
    try {
      sources = raw ? JSON.parse(raw) : [];
    } catch (e) {
      return;
    }
    if (!sources.length) return;

    sources.forEach(function (src) {
      if (src === img.getAttribute('src')) return;
      var preload = new Image();
      preload.src = src;
    });

    if (sources.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var intervalMs = parseInt(root.getAttribute('data-hero-carousel-interval'), 10);
    if (!intervalMs || intervalMs < 1000) {
      intervalMs = 5000;
    }

    var index = 0;
    window.setInterval(function () {
      index = (index + 1) % sources.length;
      img.src = sources[index];
    }, intervalMs);
  }

  function initImageFallback() {
    var ERROR_SRC =
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

    document.querySelectorAll('img[data-img-fallback]').forEach(function (img) {
      img.addEventListener('error', function onErr() {
        img.removeEventListener('error', onErr);
        img.src = ERROR_SRC;
        img.alt = 'Error loading image';
      });
    });
  }

  function initLucide() {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  function initFooterYear() {
    document.querySelectorAll('[data-footer-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function initPageLoadAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var allBlocks = document.querySelectorAll('nav, main > section, footer');
    var blocks = Array.prototype.filter.call(allBlocks, function (el) {
      return !el.hasAttribute('data-no-scroll-reveal');
    });
    var cards = document.querySelectorAll(
      'main section .rounded-xl.border, main section .rounded-xl.border-gray-100, main section .rounded-xl.border-gray-200'
    );

    function activate(el) {
      el.classList.add('page-load-animate-active');
    }

    function runWithObserver(nodes) {
      if (!nodes.length) return;
      if (!('IntersectionObserver' in window)) {
        nodes.forEach(function (el) {
          activate(el);
        });
        return;
      }

      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            activate(entry.target);
            obs.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.02 }
      );

      nodes.forEach(function (el) {
        obs.observe(el);
      });
    }

    blocks.forEach(function (el, index) {
      el.classList.add('page-load-animate');
      el.style.setProperty('--page-load-delay', Math.min(index * 0.055, 0.42) + 's');
    });
    runWithObserver(blocks);

    var cardIndex = 0;
    cards.forEach(function (el) {
      if (el.closest('nav')) return;
      el.classList.add('page-load-animate-child');
      el.style.setProperty('--child-reveal-delay', Math.min(cardIndex * 0.035, 0.28) + 's');
      cardIndex += 1;
    });
    runWithObserver(cards);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPageLoadAnimations();
    initHeroImageCarousel();
    initNav();
    initScrollToTop();
    initContactForm();
    initImageFallback();
    initFooterYear();
    initLucide();
  });
})();
