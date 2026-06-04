export function initRevealAnimations() {
  const elements = Array.from(document.querySelectorAll('.fade-in-up'));

  if (!elements.length) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    elements.forEach((element) => element.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const delayIndex = entry.target.style.getPropertyValue('--delay-index') || '0';
        entry.target.style.setProperty('--stagger-delay', `${Number(delayIndex) * 150}ms`);
        entry.target.classList.add('visible');
        instance.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -8% 0px',
    }
  );

  elements.forEach((element) => observer.observe(element));
}
