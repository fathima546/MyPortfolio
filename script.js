// ==========================================================================
// 1. NAVBAR SCROLL EFFECT & ACTIVE LINK HIGHLIGHTING
// ==========================================================================
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  // Add a dark background to the navbar after scrolling down 40px
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Highlight the navigation link matching the section currently in view
  let currentSection = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// ==========================================================================
// 2. MOBILE NAVIGATION MENU TOGGLE
// ==========================================================================
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu automatically when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ==========================================================================
// 3. SCROLL REVEAL ANIMATION (Using IntersectionObserver)
// ==========================================================================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // Animate only once
      }
    });
  },
  {
    threshold: 0.15, // Trigger when 15% of the element is visible
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ==========================================================================
// 4. CONTACT FORM INTERACTION (Beginner-friendly front-end feedback)
// ==========================================================================
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevent page reload

  const name = document.getElementById("name").value.trim();
  formFeedback.textContent = `Thank you, ${name}! Your message has been recorded (demo form).`;
  contactForm.reset();
});

// ==========================================================================
// 5. AUTOMATIC FOOTER YEAR
// ==========================================================================
document.getElementById("year").textContent = new Date().getFullYear();
