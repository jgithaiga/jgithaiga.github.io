(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12,
    }
  );

  // Hero always reveals on load (stagger still comes from CSS delays). Also
  // reveal anything already in the viewport; the bottom rootMargin can leave
  // near-fold elements stuck invisible until the user scrolls.
  const alreadyOnScreen = (el) => {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight && rect.bottom >= 0;
  };

  reveals.forEach((el) => {
    if (el.closest(".hero") || alreadyOnScreen(el)) {
      el.classList.add("is-visible");
      return;
    }
    observer.observe(el);
  });
})();
