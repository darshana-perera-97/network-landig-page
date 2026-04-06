function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
}

document.addEventListener("DOMContentLoaded", () => {
  // Default theme: match Next template (defaultTheme="dark")
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = stored || (prefersDark ? "dark" : "light");
  applyTheme(initialTheme);

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
      localStorage.setItem("theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  // Mobile navbar toggle
  const navbarToggler = document.getElementById("navbarToggler");
  const navbarCollapse = document.getElementById("navbarCollapse");
  const line1 = document.getElementById("navbarLine1");
  const line2 = document.getElementById("navbarLine2");
  const line3 = document.getElementById("navbarLine3");
  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener("click", () => {
      const isOpen = navbarCollapse.classList.contains("opacity-100");
      if (isOpen) {
        navbarCollapse.classList.remove("visible", "top-full", "opacity-100");
        navbarCollapse.classList.add("invisible", "top-[120%]", "opacity-0");
        if (line1 && line2 && line3) {
          line1.classList.remove("top-[7px]", "rotate-45");
          line2.classList.remove("opacity-0");
          line3.classList.remove("top-[-8px]", "-rotate-45");
        }
      } else {
        navbarCollapse.classList.remove("invisible", "top-[120%]", "opacity-0");
        navbarCollapse.classList.add("visible", "top-full", "opacity-100");
        if (line1 && line2 && line3) {
          line1.classList.add("top-[7px]", "rotate-45");
          line2.classList.add("opacity-0");
          line3.classList.add("top-[-8px]", "-rotate-45");
        }
      }
    });

    // Close the mobile menu after clicking a link
    navbarCollapse.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navbarCollapse.classList.remove("visible", "top-full", "opacity-100");
        navbarCollapse.classList.add("invisible", "top-[120%]", "opacity-0");
        if (line1 && line2 && line3) {
          line1.classList.remove("top-[7px]", "rotate-45");
          line2.classList.remove("opacity-0");
          line3.classList.remove("top-[-8px]", "-rotate-45");
        }
      });
    });
  }

  // Sticky header behavior (mirrors Header component logic)
  const header = document.getElementById("site-header");
  const logo = document.getElementById("header-logo");
  if (header && logo) {
    const logoImage = logo.querySelector("img");
    if (logoImage) {
      logoImage.style.transform = "scale(0.75)";
      logoImage.style.transformOrigin = "left center";
    }
    const setSticky = (sticky) => {
      header.classList.toggle("fixed", sticky);
      header.classList.toggle("absolute", !sticky);
      // Make navbar visibly darker and more opaque while scrolling.
      header.style.backgroundColor = sticky ? "rgba(10, 10, 10, 0.96)" : "transparent";

      header.classList.toggle("shadow-sticky", sticky);
      header.classList.toggle("dark:shadow-sticky-dark", sticky);
      header.classList.toggle("backdrop-blur-xs", sticky);

      header.classList.toggle("z-9999", sticky);

      // Logo padding changes when sticky
      logo.classList.toggle("py-5", sticky);
      logo.classList.toggle("py-8", !sticky);
      logo.classList.toggle("lg:py-2", sticky);
      logo.classList.toggle("lg:py-8", !sticky);
    };

    const onScroll = () => setSticky(window.scrollY >= 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Top navbar scroll progress indicator
  const navbarScrollIndicator = document.getElementById("navbar-scroll-indicator");
  if (navbarScrollIndicator) {
    const updateScrollProgress = () => {
      const maxScrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScrollable > 0 ? (window.scrollY / maxScrollable) * 100 : 0;
      navbarScrollIndicator.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
  }

  // Scroll-to-top button
  const scrollWrap = document.getElementById("scroll-to-top-wrap");
  const scrollBtn = document.getElementById("scroll-to-top");
  if (scrollWrap && scrollBtn) {
    const toggle = () => {
      const show = window.pageYOffset > 300;
      scrollWrap.classList.toggle("hidden", !show);
    };
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Contact form submit
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const statusWrap = document.getElementById("contact-status");
    const statusText = document.getElementById("contact-status-text");
    const submitBtn = document.getElementById("contact-submit");

    const setStatus = (type, message) => {
      if (!statusWrap || !statusText) return;
      statusWrap.classList.remove("hidden");
      statusText.textContent = message;
      statusText.className =
        "mb-6 rounded-xs px-4 py-3 text-sm font-medium " +
        (type === "success"
          ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
          : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300");
    };

    const clearStatus = () => {
      if (!statusWrap) return;
      statusWrap.classList.add("hidden");
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearStatus();

      const formData = new FormData(contactForm);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        topic: String(formData.get("topic") || "").trim(),
        message: String(formData.get("message") || "").trim(),
      };

      if (!payload.name || !payload.email || !payload.topic || !payload.message) {
        setStatus("error", "Please fill name, email, topic, and project details.");
        return;
      }

      try {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending...";
        }

        const response = await fetch("https://formsubmit.co/ajax/thisarumitd@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            topic: payload.topic,
            message: payload.message,
            _subject: `Inquiry Topic: ${payload.topic}`,
            _replyto: payload.email,
            _template: "table",
            _captcha: "false",
          }),
        });

        const result = await response.json().catch(() => ({}));
        const isSuccess = result?.success === true || result?.success === "true";

        if (!response.ok || !isSuccess) {
          throw new Error(
            result?.message ||
              "Failed to send inquiry. Please confirm FormSubmit activation email for thisarumitd@gmail.com."
          );
        }

        setStatus("success", "Inquiry sent successfully to thisarumitd@gmail.com.");
        contactForm.reset();
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to send inquiry. Please try again.";
        setStatus("error", msg);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Inquiry";
        }
      }
    });
  }

  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = `© ${new Date().getFullYear()} Element Network. All rights reserved.`;
});

