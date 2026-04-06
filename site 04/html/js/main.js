(function () {
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.hidden = !open;
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    var isOpen = !menu.hidden;
    setOpen(!isOpen);
  });

  menu.querySelectorAll("a[href]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 767px)").matches) {
        setOpen(false);
      }
    });
  });

  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setOpen(false);
    }
  });
})();

(function () {
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (status) {
      status.textContent =
        "Thanks — your message is recorded for demo purposes. Connect a backend or form service to deliver it.";
      status.classList.remove("hidden");
    }
    form.reset();
  });
})();

(function () {
  var btn = document.getElementById("scroll-to-form");
  var target = document.getElementById("contact-form");
  if (!btn || !target) return;

  btn.addEventListener("click", function () {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    var first = target.querySelector("input, textarea, select");
    if (first) first.focus();
  });
})();

(function () {
  var el = document.querySelector(".js-video-reveal");
  if (!el) return;

  var reduce =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    el.classList.add("is-visible");
    return;
  }

  var obs = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  obs.observe(el);
})();
