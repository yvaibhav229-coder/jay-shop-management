/* Jay Shop - beginner-friendly interactions (no frameworks) */

(() => {
  const heroTitle = document.getElementById("heroTitle");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const heroImage = document.getElementById("heroImage");
  const prevHero = document.getElementById("prevHero");
  const nextHero = document.getElementById("nextHero");

  const slides = [
    {
      title: "White Frost",
      subtitle: "Crisp style for the modern stride",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Forest Breeze",
      subtitle: "Clean comfort with a soft green edge",
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Urban Mist",
      subtitle: "Street-ready essentials for every day",
      image:
        "https://images.unsplash.com/photo-1528701800489-20be9c0f2a0a?auto=format&fit=crop&w=900&q=80",
    },
  ];

  let currentSlide = 0;

  function renderSlide(index) {
    const slide = slides[index];
    heroTitle.textContent = slide.title;
    heroSubtitle.textContent = slide.subtitle;
    heroImage.src = slide.image;
  }

  function showNextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide(currentSlide);
  }

  function showPrevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderSlide(currentSlide);
  }

  if (prevHero) prevHero.addEventListener("click", showPrevSlide);
  if (nextHero) nextHero.addEventListener("click", showNextSlide);

  // Add keyboard support for accessibility.
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") showNextSlide();
    if (e.key === "ArrowLeft") showPrevSlide();
  });

  // Cart counter
  const cartCountEl = document.getElementById("cartCount");
  const cartSummaryCountEl = document.getElementById("cartSummaryCount");
  const addButtons = Array.from(document.querySelectorAll(".add-to-cart"));

  let cartCount = 0;

  function updateCartUI() {
    if (cartCountEl) cartCountEl.textContent = String(cartCount);
    if (cartSummaryCountEl) cartSummaryCountEl.textContent = String(cartCount);
  }

  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      cartCount += 1;
      updateCartUI();
      // Small feedback without being annoying.
      btn.textContent = "Added!";
      setTimeout(() => {
        btn.textContent = "Add to Cart";
      }, 900);
    });
  });

  // Smooth scroll for nav links
  const navLinks = Array.from(document.querySelectorAll("[data-nav][href^='#']"));
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const target = targetId ? document.querySelector(targetId) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Search toggle + simple filter
  const searchBtn = document.getElementById("searchBtn");
  const searchBar = document.getElementById("searchBar");
  const searchInput = document.getElementById("searchInput");
  const searchClose = document.getElementById("searchClose");
  const productCards = Array.from(document.querySelectorAll(".product-card"));

  function openSearch() {
    if (!searchBar || !searchInput) return;
    searchBar.hidden = false;
    searchInput.focus();
  }

  function closeSearch() {
    if (!searchBar) return;
    searchBar.hidden = true;
    if (searchInput) searchInput.value = "";
    productCards.forEach((card) => (card.style.display = ""));
  }

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (searchClose) searchClose.addEventListener("click", closeSearch);

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      productCards.forEach((card) => {
        const name = (card.querySelector(".product-name")?.textContent || "").toLowerCase();
        const match = name.includes(q);
        card.style.display = match || q === "" ? "" : "none";
      });
    });
  }

  // Contact form demo
  const contactForm = document.getElementById("contactForm");
  const contactNote = document.getElementById("contactNote");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (contactNote) {
        contactNote.textContent = "Thanks! Your message is saved for this demo only.";
      }
      contactForm.reset();
    });
  }

  // Initialize
  renderSlide(currentSlide);
  updateCartUI();
})();

