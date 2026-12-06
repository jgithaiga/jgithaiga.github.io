(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll("[data-reveal]");

  // Only enable hide-for-reveal after this script runs successfully. If main.js
  // never loads, content stays visible (no .js class, no opacity: 0).
  if (reduceMotion || !("IntersectionObserver" in window)) {
    return;
  }

  document.documentElement.classList.add("js");
  // Flush so opacity:0 applies before is-visible, otherwise the entrance
  // transition can be skipped in the same frame.
  void document.documentElement.offsetHeight;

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
