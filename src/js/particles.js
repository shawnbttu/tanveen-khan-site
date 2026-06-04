export function initParticles() {
  const canvas = document.getElementById('particle-canvas');

  if (!canvas) {
    return;
  }

  const context = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!context || prefersReducedMotion) {
    canvas.remove();
    return;
  }

  let particles = [];
  let animationFrame = null;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const createParticle = () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2.2 + 0.8,
    alpha: Math.random() * 0.22 + 0.05,
    speedX: (Math.random() - 0.5) * 0.18,
    speedY: Math.random() * 0.18 + 0.04,
  });

  const resetParticles = () => {
    const particleCount = Math.min(40, Math.max(24, Math.floor(window.innerWidth / 40)));
    particles = Array.from({ length: particleCount }, createParticle);
  };

  const draw = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.y > canvas.height + 20) {
        particle.y = -20;
        particle.x = Math.random() * canvas.width;
      }

      if (particle.x < -20) {
        particle.x = canvas.width + 20;
      } else if (particle.x > canvas.width + 20) {
        particle.x = -20;
      }

      context.beginPath();
      context.fillStyle = `rgba(249, 115, 22, ${particle.alpha})`;
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    });

    animationFrame = window.requestAnimationFrame(draw);
  };

  resize();
  resetParticles();
  draw();

  window.addEventListener('resize', () => {
    resize();
    resetParticles();
  });

  window.addEventListener('beforeunload', () => {
    if (animationFrame) {
      window.cancelAnimationFrame(animationFrame);
    }
  });
}
