/* -------------------------------------------------------
   ADITHYAN C — VANILLA JAVASCRIPT
   Small interactions are kept separate from the HTML.
-------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const resumeButton = document.getElementById("resumeButton");
  const typingText = document.getElementById("typingText");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const modal = document.getElementById("certificateModal");

  // Mobile navigation: open/close and close after selecting a link.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Smooth scrolling is also enabled in CSS. This handles older browsers.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Theme toggle. The choice is kept for the current browser session.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const darkOn = document.body.classList.contains("dark-theme");
    themeToggle.setAttribute("aria-label", darkOn ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.textContent = darkOn ? "☼" : "◐";
  });

  // Resume action: opens the browser print dialog, where Save as PDF is available.
  resumeButton.addEventListener("click", () => window.print());

  // Simple typing animation for the hero role.
  const phrases = ["Future developer", "Curious problem-solver", "Always learning"];
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typePhrase() {
    if (!typingText) return;
    const phrase = phrases[phraseIndex];
    typingText.textContent = phrase.substring(0, characterIndex);
    if (!deleting && characterIndex < phrase.length) {
      characterIndex++;
      setTimeout(typePhrase, 85);
    } else if (!deleting) {
      deleting = true;
      setTimeout(typePhrase, 1300);
    } else if (characterIndex > 0) {
      characterIndex--;
      setTimeout(typePhrase, 40);
    } else {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typePhrase, 250);
    }
  }
  typePhrase();

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Highlight the navigation link for the section currently on screen.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((item) => {
            item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Show the back-to-top control after the user scrolls down.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Certificate preview modal: displays the editable details from each card.
  document.querySelectorAll(".certificate-preview").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("modalTitle").textContent = button.dataset.title;
      document.getElementById("modalOrg").textContent = `Issuing organisation: ${button.dataset.org}`;
      document.getElementById("modalDate").textContent = `Completion date: ${button.dataset.date}`;
      modal.hidden = false;
      document.querySelector(".modal-close").focus();
    });
  });

  function closeModal() {
    modal.hidden = true;
  }
  modal.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Front-end form validation only. No message is sent to a server.
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("success");

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      formStatus.textContent = "Please enter your name (at least 2 characters).";
      document.getElementById("name").focus();
    } else if (!emailPattern.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      document.getElementById("email").focus();
    } else if (subject.length < 2) {
      formStatus.textContent = "Please add a short subject.";
      document.getElementById("subject").focus();
    } else if (message.length < 10) {
      formStatus.textContent = "Your message should be at least 10 characters.";
      document.getElementById("message").focus();
    } else {
      formStatus.textContent = "Looks good! This demo does not send messages. Connect a backend to receive it.";
      formStatus.classList.add("success");
    }
  });

  // Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
});
