const mobileButton = document.getElementById("mobile-menu-btn");
const mobilePanel = document.getElementById("mobile-menu");

if (mobileButton && mobilePanel) {
  mobileButton.addEventListener("click", () => {
    mobilePanel.classList.toggle("hidden");
  });
}

const categoryButtons = document.querySelectorAll("[data-category-btn]");
const projectCards = document.querySelectorAll("[data-project-category]");

if (categoryButtons.length && projectCards.length) {
  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.getAttribute("data-category-btn");

      categoryButtons.forEach((btn) => {
        btn.classList.remove("bg-[#c0ff6b]", "text-black");
        btn.classList.add("bg-[#656565]/20", "text-[#d5d5d5]");
      });

      button.classList.add("bg-[#c0ff6b]", "text-black");
      button.classList.remove("bg-[#656565]/20", "text-[#d5d5d5]");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-project-category");
        const shouldShow = selected === "All" || selected === category;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    contactForm.reset();
  });
}

const revealTargets = document.querySelectorAll("section, article, .card-fade");
if (revealTargets.length) {
  revealTargets.forEach((node, index) => {
    if (!node.hasAttribute("data-reveal")) {
      node.setAttribute("data-reveal", "");
    }
    node.style.transitionDelay = `${Math.min(index * 40, 260)}ms`;
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((node) => observer.observe(node));
}
