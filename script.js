// ===== PARTICLE NETWORK BACKGROUND =====
const canvas = document.createElement('canvas');
canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;';
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = Array.from({ length: 100 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 0.5,
  vy: (Math.random() - 0.5) * 0.5,
  r: Math.random() * 1.8 + 0.5,
  alpha: Math.random() * 0.5 + 0.1
}));

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(168,85,247,${p.alpha})`;
    ctx.fill();
  });
  particles.forEach((a, i) => {
    particles.slice(i + 1).forEach(b => {
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(168,85,247,${0.1 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();


// ===== CUSTOM CURSOR =====
const cursor = document.createElement('div');
const ring = document.createElement('div');
cursor.style.cssText = 'position:fixed;width:10px;height:10px;background:#a855f7;border-radius:50%;pointer-events:none;z-index:9999;mix-blend-mode:screen;transition:transform 0.1s;';
ring.style.cssText = 'position:fixed;width:34px;height:34px;border:1px solid rgba(168,85,247,0.5);border-radius:50%;pointer-events:none;z-index:9998;transition:width 0.2s,height 0.2s;';
document.body.append(cursor, ring);

let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx - 5 + 'px';
  cursor.style.top = my - 5 + 'px';
});
(function animateRing() {
  rx += (mx - rx - 17) * 0.12;
  ry += (my - ry - 17) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2.5)';
    ring.style.width = '60px';
    ring.style.height = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    ring.style.width = '34px';
    ring.style.height = '34px';
  });
});


// ===== 3D HERO FLOATING SHAPES =====
const heroSection = document.getElementById('hero');

const heroCanvas = document.createElement('canvas');
heroCanvas.style.cssText = `
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  z-index: 0;
  pointer-events: none;
`;
heroSection.style.position = 'relative';
heroSection.style.overflow = 'hidden';
heroSection.prepend(heroCanvas);

const hCtx = heroCanvas.getContext('2d');

function resizeHero() {
  heroCanvas.width = heroSection.offsetWidth;
  heroCanvas.height = heroSection.offsetHeight;
}
resizeHero();
window.addEventListener('resize', resizeHero);

// Make hero content sit above canvas
heroSection.querySelectorAll(':scope > *:not(canvas)').forEach(el => {
  el.style.position = 'relative';
  el.style.zIndex = '1';
});

const shapes = [
  { x: 0.8, y: 0.2, size: 120, speed: 0.4, phase: 0,    color: 'rgba(168,85,247,0.12)',  type: 'circle' },
  { x: 0.9, y: 0.6, size: 80,  speed: 0.6, phase: 1,    color: 'rgba(34,211,238,0.08)',   type: 'circle' },
  { x: 0.7, y: 0.8, size: 60,  speed: 0.3, phase: 2,    color: 'rgba(168,85,247,0.08)',  type: 'circle' },
  { x: 0.85,y: 0.4, size: 40,  speed: 0.8, phase: 0.5,  color: 'rgba(34,211,238,0.12)',  type: 'square' },
  { x: 0.75,y: 0.15,size: 50,  speed: 0.5, phase: 1.5,  color: 'rgba(168,85,247,0.1)',   type: 'square' },
  { x: 0.95,y: 0.85,size: 90,  speed: 0.25,phase: 3,    color: 'rgba(34,211,238,0.06)',  type: 'circle' },
  { x: 0.6, y: 0.05,size: 30,  speed: 1.0, phase: 0.8,  color: 'rgba(168,85,247,0.15)',  type: 'triangle' },
  { x: 0.92,y: 0.3, size: 25,  speed: 0.9, phase: 2.2,  color: 'rgba(34,211,238,0.15)',  type: 'triangle' },
];

let heroTime = 0;
function drawHeroShapes() {
  hCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
  heroTime += 0.008;

  shapes.forEach(s => {
    const x = s.x * heroCanvas.width;
    const floatY = (s.y * heroCanvas.height) + Math.sin(heroTime * s.speed + s.phase) * 25;
    const floatX = x + Math.cos(heroTime * s.speed * 0.7 + s.phase) * 12;
    const rotate = heroTime * s.speed * 0.5;
    const scale = 1 + Math.sin(heroTime * s.speed + s.phase) * 0.1;

    hCtx.save();
    hCtx.translate(floatX, floatY);
    hCtx.rotate(rotate);
    hCtx.scale(scale, scale);
    hCtx.fillStyle = s.color;
    hCtx.strokeStyle = s.color.replace(/[\d.]+\)$/, '0.3)');
    hCtx.lineWidth = 1;

    if (s.type === 'circle') {
      hCtx.beginPath();
      hCtx.arc(0, 0, s.size / 2, 0, Math.PI * 2);
      hCtx.fill();
      hCtx.stroke();
    } else if (s.type === 'square') {
      const half = s.size / 2;
      hCtx.beginPath();
      hCtx.rect(-half, -half, s.size, s.size);
      hCtx.fill();
      hCtx.stroke();
    } else if (s.type === 'triangle') {
      const h = s.size * 0.866;
      hCtx.beginPath();
      hCtx.moveTo(0, -s.size / 2);
      hCtx.lineTo(s.size / 2, h / 2);
      hCtx.lineTo(-s.size / 2, h / 2);
      hCtx.closePath();
      hCtx.fill();
      hCtx.stroke();
    }

    hCtx.restore();
  });

  requestAnimationFrame(drawHeroShapes);
}
drawHeroShapes();


// ===== 3D TILT ON CARDS =====
function apply3DTilt(selector, intensity = 15) {
  document.querySelectorAll(selector).forEach(card => {
    card.style.transition = 'transform 0.1s ease, box-shadow 0.1s ease';
    card.style.willChange = 'transform';
    card.style.transformStyle = 'preserve-3d';

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -intensity;
      const rotateY = ((x - centerX) / centerX) * intensity;

      card.style.transform = `
        perspective(800px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateZ(20px)
        scale(1.02)
      `;
      card.style.boxShadow = `
        ${-rotateY * 2}px ${rotateX * 2}px 40px rgba(168,85,247,0.2),
        0 20px 60px rgba(168,85,247,0.1)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0) scale(1)';
      card.style.boxShadow = 'none';
    });
  });
}

apply3DTilt('.project-card', 12);
apply3DTilt('.skill-feat-card', 18);
apply3DTilt('.stat-card', 20);
apply3DTilt('.cert-card', 20);
apply3DTilt('.blog-card', 10);
apply3DTilt('.project-mini', 15);
apply3DTilt('.research-card', 8);


// ===== PARALLAX SCROLLING =====
function applyParallax() {
  const scrollY = window.scrollY;

  // Hero parallax — name drifts up slower than scroll
  const heroName = document.querySelector('.hero-name');
  const heroSub = document.querySelector('.hero-sub');
  const heroBadges = document.querySelector('.hero-badges');
  const heroTag = document.querySelector('.hero-tag');

  if (heroName) heroName.style.transform = `translateY(${scrollY * 0.15}px)`;
  if (heroSub) heroSub.style.transform = `translateY(${scrollY * 0.1}px)`;
  if (heroBadges) heroBadges.style.transform = `translateY(${scrollY * 0.08}px)`;
  if (heroTag) heroTag.style.transform = `translateY(${scrollY * 0.05}px)`;

  // Section titles drift slightly
  document.querySelectorAll('.section-title').forEach(el => {
    const rect = el.getBoundingClientRect();
    const fromCenter = rect.top - window.innerHeight / 2;
    el.style.transform = `translateY(${fromCenter * 0.03}px)`;
  });
}

window.addEventListener('scroll', applyParallax, { passive: true });


// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(r => observer.observe(r));


// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? '#a855f7'
      : '';
  });
}, { passive: true });


// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('.btn-primary, .btn-secondary, .contact-link').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px) scale(1.05)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0,0) scale(1)';
  });
});


// ===== GLITCH EFFECT ON HERO NAME =====
const heroName = document.querySelector('.hero-name');
if (heroName) {
  setInterval(() => {
    heroName.style.textShadow = `
      ${Math.random() * 4 - 2}px 0 rgba(168,85,247,0.8),
      ${Math.random() * -4 + 2}px 0 rgba(34,211,238,0.8)
    `;
    setTimeout(() => {
      heroName.style.textShadow = 'none';
    }, 80);
  }, 4000);
}


// ===== 3D DEPTH ON SCROLL FOR SECTIONS =====
const sectionEls = document.querySelectorAll('section:not(#hero)');
const depthObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transform = 'perspective(1000px) rotateX(0deg) translateZ(0px)';
      entry.target.style.opacity = '1';
    } else {
      entry.target.style.transform = 'perspective(1000px) rotateX(2deg) translateZ(-30px)';
      entry.target.style.opacity = '0.95';
    }
  });
}, { threshold: 0.1 });

sectionEls.forEach(s => {
  s.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
  depthObserver.observe(s);
});


// ===== SKILL TAG WAVE ANIMATION =====
document.querySelectorAll('.skill-tags').forEach(container => {
  const tags = container.querySelectorAll('.skill-tag');
  tags.forEach((tag, i) => {
    tag.style.transitionDelay = `${i * 30}ms`;
    tag.style.transition = `all 0.2s ease ${i * 30}ms`;
  });

  container.addEventListener('mouseenter', () => {
    tags.forEach((tag, i) => {
      setTimeout(() => {
        tag.style.transform = 'translateY(-3px)';
        tag.style.borderColor = 'var(--purple)';
        tag.style.color = 'var(--purple)';
        tag.style.background = 'rgba(168,85,247,0.15)';
      }, i * 40);
    });
  });

  container.addEventListener('mouseleave', () => {
    tags.forEach(tag => {
      tag.style.transform = '';
      tag.style.borderColor = '';
      tag.style.color = '';
      tag.style.background = '';
    });
  });
});


// ===== TIMELINE DOT PULSE =====
document.querySelectorAll('.timeline-dot').forEach((dot, i) => {
  const pulse = document.createElement('div');
  pulse.style.cssText = `
    position: absolute;
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--purple);
    animation: pulse-ring ${1.5 + i * 0.2}s ease-out infinite;
    top: 0; left: 0;
  `;
  dot.style.position = 'relative';
  dot.appendChild(pulse);
});

// Add pulse keyframe dynamically
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
  @keyframes pulse-ring {
    0% { transform: scale(1); opacity: 0.8; }
    100% { transform: scale(3); opacity: 0; }
  }
`;
document.head.appendChild(pulseStyle);


// ===== COUNTER ANIMATION FOR STATS =====
function animateCounter(el, target, duration = 1500) {
  const isFloat = target % 1 !== 0;
  const isPlus = el.dataset.target && el.dataset.target.includes('+');
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = isFloat
      ? current.toFixed(2)
      : Math.floor(current) + (progress === 1 && isPlus ? '+' : '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEl = entry.target.querySelector('.stat-num');
      if (numEl && !numEl.dataset.animated) {
        numEl.dataset.animated = 'true';
        const raw = numEl.textContent.replace('+', '');
        const hasPlus = numEl.textContent.includes('+');
        const target = parseFloat(raw);
        if (!isNaN(target)) {
          numEl.dataset.target = numEl.textContent;
          animateCounter(numEl, target);
          if (hasPlus) setTimeout(() => {
            numEl.textContent = target + '+';
          }, 1600);
        }
      }
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => statObserver.observe(card));