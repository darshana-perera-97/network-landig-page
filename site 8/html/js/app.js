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

  /** Lucide icon library: https://lucide.dev — requires lucide.min.js before this runs. */
  function initLucide() {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  function initLucideOnLoad() {
    window.addEventListener('load', function () {
      if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
      }
    });
  }

  function initFooterYear() {
    document.querySelectorAll('[data-footer-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  var SERVICE_DETAIL_ENTRIES = [
    {
      title: 'Networking',
      sections: [
        {
          type: 'p',
          text:
            'Element Networks have been designing, deploying, maintaining and supporting network infrastructure for a number of private and public sector industries.',
        },
        { type: 'h4', text: 'Local Area Networks (LAN)' },
        {
          type: 'p',
          text:
            'Small networks to very large enterprise and campus networks supporting high performance, high capacity, resilient connectivity for all applications, ensuring the integrity and security of the data carried.',
        },
        { type: 'h4', text: 'WiFi Networks (WLAN)' },
        {
          type: 'p',
          text:
            'Small to very large wireless networks, supporting a few remote users to thousands of users within a busy campus environment.',
        },
        { type: 'h4', text: 'Wide Area Networks (WAN)' },
        {
          type: 'p',
          text:
            'Traditionally the networks that interconnect offices, campuses, retail and more. Element Networks offer a range of cost-effective, secure solutions to maximise your connectivity—reducing cost, increasing performance and security—whether you need to link a couple of sites or a worldwide network.',
        },
      ],
    },
    {
      title: 'Assessment & planning',
      sections: [
        {
          type: 'p',
          text:
            'Element Networks specialise in comprehensive network assessment, design, and network implementation.',
        },
        {
          type: 'p',
          text:
            'At Element Networks we design, install, commission and support networks with our experienced and accredited professional services teams. Our ethos is to provide dedicated technical and after-sales support to our customers during and after a project implementation. We have a wide range of specialist service areas to meet customer requirements.',
        },
        { type: 'h4', text: 'Professional services' },
        {
          type: 'ul',
          items: [
            'Project planning and best-practice deployment strategies',
            'Design, implementation and commissioning',
            'WiFi and LAN surveys',
            'Network installation and configuration',
            'Network and security audits',
            'Project management',
            'Cyber security vulnerability risk assessments',
          ],
        },
      ],
    },
    {
      title: 'Network detection & response',
      sections: [
        {
          type: 'p',
          text:
            'Detect, investigate, and neutralise threats across your network before they cause damage. Element Networks delivers advanced visibility and response capabilities through partnerships with leading NDR vendors to strengthen threat detection, containment, and remediation.',
        },
      ],
    },
    {
      title: 'Cabling infrastructure',
      sections: [
        {
          type: 'p',
          text:
            'A reliable and high-performance network starts with the right infrastructure. Poorly planned or outdated cabling can cause connectivity issues, performance bottlenecks, and vulnerabilities, impacting overall IT efficiency. As organisations expand, move offices, or upgrade systems, they require structured cabling solutions that support both current and future needs.',
        },
        {
          type: 'p',
          text:
            'We cover all aspects of designing, implementing and supporting network infrastructure, from comprehensive site surveys and audits and recommendation plans to cabinet and access point installations, including comprehensive testing.',
        },
      ],
    },
    {
      title: 'Customized design',
      sections: [
        {
          type: 'p',
          text:
            "At Element Networks, we understand that one size doesn't fit all when it comes to network and security solutions. That's why we specialise in customised design solutions tailored to your unique needs and environments.",
        },
        {
          type: 'p',
          text:
            'Our expert team collaborates closely with clients to capture their requirements and translate them into secure, high-performing networks built for how you operate.',
        },
      ],
    },
    {
      title: 'Wireless networking',
      sections: [
        {
          type: 'p',
          text:
            "At Element Networks, we're at the forefront of wireless networking solutions, revolutionising connectivity for businesses of all sizes. Our expertise spans from designing robust Wi‑Fi infrastructures to implementing cutting-edge wireless technologies.",
        },
        {
          type: 'p',
          text:
            'Whether you require seamless indoor coverage or expansive outdoor connectivity, our team delivers tailored solutions that prioritise reliability, security, and performance. We specialise in optimising network architecture, mitigating interference, and maximising bandwidth utilisation to ensure uninterrupted connectivity. With Element Networks as your partner, you can embrace wireless networking with confidence, knowing your infrastructure is equipped to meet the demands of today and tomorrow's digital landscape.',
        },
      ],
    },
    {
      title: 'Network security',
      sections: [
        {
          type: 'p',
          text:
            'Element Networks delivers robust network security solutions that safeguard the integrity and confidentiality of data across enterprise networks.',
        },
        {
          type: 'p',
          text:
            'By collaborating with world-class vendors, we offer a suite of advanced technologies, including firewalls, intrusion detection and prevention systems (IDPS), and secure access controls, tailored to meet the unique needs of organisations. Our expertise enables businesses to implement layered defences that protect against unauthorised access, malware, and DDoS attacks while maintaining performance and compliance. With a focus on proactive threat detection and response, Element Networks ensures that organisations can maintain secure and resilient network infrastructures in an increasingly complex cyber landscape.',
        },
      ],
    },
  ];

  function renderServiceDetailSections(container, sections) {
    container.textContent = '';
    sections.forEach(function (s) {
      if (s.type === 'p') {
        var p = document.createElement('p');
        p.className = 'mb-3 text-[15px] leading-relaxed text-gray-600 last:mb-0';
        p.textContent = s.text;
        container.appendChild(p);
      } else if (s.type === 'h4') {
        var h = document.createElement('h4');
        h.className =
          'mb-2 text-sm font-bold text-gray-900 ' + (container.children.length ? 'mt-6' : 'mt-0');
        h.textContent = s.text;
        container.appendChild(h);
      } else if (s.type === 'ul') {
        var ul = document.createElement('ul');
        ul.className = 'mb-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-gray-600';
        s.items.forEach(function (item) {
          var li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        container.appendChild(ul);
      }
    });
  }

  function initServiceDetailModal() {
    var modal = document.getElementById('service-detail-modal');
    if (!modal) return;

    var backdrop = modal.querySelector('[data-sd-modal-backdrop]');
    var dialog = modal.querySelector('[data-sd-modal-dialog]');
    var titleEl = modal.querySelector('[data-sd-modal-title]');
    var bodyEl = modal.querySelector('[data-sd-modal-body]');
    var closeEls = modal.querySelectorAll('[data-sd-modal-close]');
    var triggers = document.querySelectorAll('[data-service-detail-index]');

    if (!backdrop || !dialog || !titleEl || !bodyEl) return;

    var lastFocus = null;

    function open(index) {
      var n = parseInt(index, 10);
      var entry = SERVICE_DETAIL_ENTRIES[n];
      if (!entry) return;

      lastFocus = document.activeElement;
      titleEl.textContent = entry.title;
      renderServiceDetailSections(bodyEl, entry.sections);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      dialog.focus();
      if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
      }
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
      lastFocus = null;
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        open(btn.getAttribute('data-service-detail-index'));
      });
    });

    /* Clicks outside the dialog panel (backdrop, modal padding, overlay) */
    modal.addEventListener('click', function (e) {
      if (!dialog.contains(e.target)) {
        close();
      }
    });

    closeEls.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        close();
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) {
        close();
      }
    });
  }

  function initHeroCarousel() {
    var root = document.querySelector('[data-hero-carousel]');
    if (!root) return;

    var slides = root.querySelectorAll('[data-carousel-slide]');
    var n = slides.length;
    if (!n) return;

    var current = 0;
    var intervalMs = parseInt(root.getAttribute('data-carousel-interval'), 10);
    if (isNaN(intervalMs) || intervalMs < 0) intervalMs = 5500;

    var timer = null;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function go(to) {
      current = ((to % n) + n) % n;
      slides.forEach(function (slide, i) {
        var on = i === current;
        slide.classList.toggle('opacity-100', on);
        slide.classList.toggle('opacity-0', !on);
        slide.classList.toggle('z-10', on);
        slide.classList.toggle('z-0', !on);
        slide.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
    }

    function nextSlide() {
      go(current + 1);
    }

    function startAutoplay() {
      if (reducedMotion || intervalMs === 0) return;
      stopAutoplay();
      timer = window.setInterval(nextSlide, intervalMs);
    }

    function stopAutoplay() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    root.addEventListener('mouseenter', stopAutoplay);
    root.addEventListener('mouseleave', startAutoplay);

    go(0);
    startAutoplay();
  }

  function initPageLoadAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    /* Section-level only: per-card opacity hid Lucide SVGs (nested opacity + IO timings). */
    var blocks = document.querySelectorAll('nav, main > section, footer');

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
        { rootMargin: '0px 0px -5% 0px', threshold: 0.01 }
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
  }

  initLucideOnLoad();

  document.addEventListener('DOMContentLoaded', function () {
    initLucide();
    initPageLoadAnimations();
    initNav();
    initScrollToTop();
    initContactForm();
    initImageFallback();
    initFooterYear();
    initHeroCarousel();
    initServiceDetailModal();
  });
})();
