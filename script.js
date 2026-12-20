// Gentle floating golden petals / sunlit motes for a Studio Ghibli atmosphere
(function () {
  const canvas = document.getElementById('petal-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = [
    'rgba(245, 200, 140, 0.45)',
    'rgba(232, 165, 158, 0.38)',
    'rgba(180, 210, 175, 0.42)',
    'rgba(255, 240, 205, 0.5)'
  ];

  const particles = Array.from({ length: 24 }, () => createParticle(true));

  function createParticle(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20,
      size: 3 + Math.random() * 5.5,
      speedY: 0.35 + Math.random() * 0.55,
      speedX: (Math.random() - 0.35) * 0.45,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.015,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.speedY;
      p.sway += p.swaySpeed;
      p.x += p.speedX + Math.sin(p.sway) * 0.35;
      p.rotation += p.rotSpeed;

      if (p.y > height + 20 || p.x > width + 30 || p.x < -30) {
        particles[i] = createParticle(false);
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animate);
  }

  animate();

  // Optional burst of petals on the finale page
  const sprinkleBtn = document.getElementById('sprinkle-btn');
  if (sprinkleBtn) {
    sprinkleBtn.addEventListener('click', () => {
      for (let i = 0; i < 14; i++) {
        const p = createParticle(true);
        p.y = height * 0.25 + Math.random() * (height * 0.4);
        p.size += 2;
        particles.push(p);
      }
      if (particles.length > 65) {
        particles.splice(0, particles.length - 65);
      }
      sprinkleBtn.textContent = 'More golden petals! ✨';
    });
  }
})();
