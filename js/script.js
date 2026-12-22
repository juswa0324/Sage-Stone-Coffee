document.addEventListener("DOMContentLoaded", function () {
  console.log("Sage & Stone Coffee website loaded.");

  // ==========================
  // MOBILE NAVIGATION
  // ==========================

  const navLinks = document.querySelectorAll(
    ".navbar-collapse .nav-link, .navbar-collapse .nav-cta a",
  );

  const navbarCollapse = document.querySelector("#mainNavbar");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth < 992) {
        const bsCollapse =
          bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

        bsCollapse.hide();
      }
    });
  });

  // ==========================
  // ACTIVE NAVIGATION
  // ==========================

  const sections = document.querySelectorAll("section[id]");

  const navigationLinks = document.querySelectorAll(
    ".navbar-collapse .nav-link",
  );

  function updateActiveNavigation() {
    let currentSection = "";

    const scrollPosition =
      window.scrollY + document.querySelector(".navbar").offsetHeight + 80;

    sections.forEach(function (section) {
      if (scrollPosition >= section.offsetTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navigationLinks.forEach(function (link) {
      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + currentSection) {
        link.classList.add("active");
      }
    });
  }

  // Update when scrolling
  window.addEventListener("scroll", updateActiveNavigation);

  // Update when page loads
  updateActiveNavigation();

  // ==========================
  // CONTACT FORM
  // ==========================

  const contactForm = document.querySelector("#contactForm");
  const formFeedback = document.querySelector("#formFeedback");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      formFeedback.textContent =
        "Thank you! Your message form has been completed successfully. Actual message delivery is not yet connected.";

      formFeedback.style.color = "#3e4938";

      contactForm.reset();
    });
  }

  // ==========================
  // FOOTER FUNCTIONALITY
  // ==========================

  // Automatic copyright year
  const currentYear = document.querySelector("#currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Smooth scrolling
  const backToTop = document.querySelector(".back-to-top");

  if (backToTop) {
    backToTop.addEventListener("click", function (event) {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
});
