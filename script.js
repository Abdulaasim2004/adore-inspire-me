document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const closeMenu = document.getElementById("closeMenu");
  const sideMenu = document.getElementById("sideMenu");
  const overlay = document.getElementById("siteOverlay");
  const drawerLinks = document.querySelectorAll(".drawer-links a, .drawer-cta");
  const backTop = document.getElementById("backTop");

  const whatsappNumber = "910000000000"; // Replace with real client WhatsApp number.

  const openMenu = () => {
    body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    sideMenu.setAttribute("aria-hidden", "false");
  };

  const closeSideMenu = () => {
    body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    sideMenu.setAttribute("aria-hidden", "true");
  };

  menuToggle?.addEventListener("click", () => {
    body.classList.contains("menu-open") ? closeSideMenu() : openMenu();
  });

  closeMenu?.addEventListener("click", closeSideMenu);
  overlay?.addEventListener("click", closeSideMenu);
  drawerLinks.forEach((link) => link.addEventListener("click", closeSideMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSideMenu();
      closeLightbox();
    }
  });

  const handleScroll = () => {
    const isScrolled = window.scrollY > 60;
    header?.classList.toggle("scrolled", isScrolled);
    backTop?.classList.toggle("show", window.scrollY > 500);
    updateActiveNav();
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Scroll reveal animation
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));

  // Active desktop navigation
  const navLinks = document.querySelectorAll(".desktop-nav a");
  const sections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPosition = window.scrollY + 160;

    sections.forEach((section) => {
      const link = document.querySelector(`.desktop-nav a[href="#${section.id}"]`);
      if (!link) return;

      const isActive = scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight;
      link.classList.toggle("active", isActive);
    });
  }

  // Gallery filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      galleryItems.forEach((item) => {
        const shouldShow = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hide", !shouldShow);
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");
      if (!image || !lightboxImage || !lightboxTitle || !lightbox) return;

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightboxTitle.textContent = item.dataset.title || image.alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      body.classList.add("lightbox-open");
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    body.classList.remove("lightbox-open");
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  // Review slider
  const reviews = document.querySelectorAll(".review-card");
  const prevReview = document.getElementById("prevReview");
  const nextReview = document.getElementById("nextReview");
  let reviewIndex = 0;
  let reviewTimer;

  const showReview = (index) => {
    reviews.forEach((review, i) => review.classList.toggle("active", i === index));
  };

  const goToReview = (direction) => {
    if (!reviews.length) return;
    reviewIndex = (reviewIndex + direction + reviews.length) % reviews.length;
    showReview(reviewIndex);
  };

  const startReviewTimer = () => {
    clearInterval(reviewTimer);
    reviewTimer = setInterval(() => goToReview(1), 5000);
  };

  prevReview?.addEventListener("click", () => {
    goToReview(-1);
    startReviewTimer();
  });

  nextReview?.addEventListener("click", () => {
    goToReview(1);
    startReviewTimer();
  });

  startReviewTimer();

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const button = item.querySelector("button");
    button?.addEventListener("click", () => {
      faqItems.forEach((other) => {
        if (other !== item) other.classList.remove("active");
      });
      item.classList.toggle("active");
    });
  });

  // Booking form -> WhatsApp
  const bookingForm = document.getElementById("bookingForm");
  const formStatus = document.getElementById("formStatus");

  const setError = (field, hasError) => {
    field.classList.toggle("error", hasError);
  };

  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = {
      name: document.getElementById("name"),
      phone: document.getElementById("phone"),
      occasion: document.getElementById("occasion"),
      eventDate: document.getElementById("eventDate"),
      budget: document.getElementById("budget"),
      message: document.getElementById("message"),
    };

    let isValid = true;

    Object.values(fields).forEach((field) => {
      const empty = !field.value.trim();
      setError(field, empty);
      if (empty) isValid = false;
    });

    const phoneClean = fields.phone.value.replace(/\D/g, "");
    if (phoneClean.length < 10) {
      setError(fields.phone, true);
      isValid = false;
    }

    if (!isValid) {
      formStatus.textContent = "Fill all fields correctly before sending.";
      formStatus.style.color = "#c82333";
      return;
    }

    const enquiryMessage = `Hello Adore Inspire Me,

I want to enquire about a custom dress.

Name: ${fields.name.value.trim()}
Mobile: ${fields.phone.value.trim()}
Occasion: ${fields.occasion.value}
Event Date: ${fields.eventDate.value}
Budget: ${fields.budget.value}

Style Requirement:
${fields.message.value.trim()}

Please share consultation availability.`;

    const text = encodeURIComponent(enquiryMessage);

    formStatus.textContent = "Opening WhatsApp enquiry...";
    formStatus.style.color = "#16833a";
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
    bookingForm.reset();
  });

  // Remove error state while typing
  document.querySelectorAll(".booking-form input, .booking-form select, .booking-form textarea").forEach((field) => {
    field.addEventListener("input", () => setError(field, false));
  });

  // Dynamic year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
