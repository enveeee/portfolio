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


// ===== GRID BACKGROUND (like Rohan but purple) =====
const gridCanvas = document.createElement('canvas');
gridCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:1;';
document.body.insertBefore(gridCanvas, document.body.firstChild);
const gCtx = gridCanvas.getContext('2d');

function resizeGrid() {
  gridCanvas.width = window.innerWidth;
  gridCanvas.height = window.innerHeight;
}
resizeGrid();
window.addEventListener('resize', resizeGrid);

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function drawGrid() {
  gCtx.clearRect(0, 0, gridCanvas.width, gridCanvas.height);

  const cellSize = 60;
  const cols = Math.ceil(gridCanvas.width / cellSize) + 1;
  const rows = Math.ceil(gridCanvas.height / cellSize) + 1;

  // Subtle moving offset based on mouse
  const offsetX = (mouseX / gridCanvas.width - 0.5) * 20;
  const offsetY = (mouseY / gridCanvas.height - 0.5) * 20;

  gCtx.strokeStyle = 'rgba(168,85,247,0.06)';
  gCtx.lineWidth = 1;

  for (let i = 0; i <= cols; i++) {
    const x = i * cellSize + (offsetX % cellSize);
    gCtx.beginPath();
    gCtx.moveTo(x, 0);
    gCtx.lineTo(x, gridCanvas.height);
    gCtx.stroke();
  }

  for (let j = 0; j <= rows; j++) {
    const y = j * cellSize + (offsetY % cellSize);
    gCtx.beginPath();
    gCtx.moveTo(0, y);
    gCtx.lineTo(gridCanvas.width, y);
    gCtx.stroke();
  }

  // Glowing dot at mouse position on grid
  const nearX = Math.round((mouseX - offsetX) / cellSize) * cellSize + (offsetX % cellSize);
  const nearY = Math.round((mouseY - offsetY) / cellSize) * cellSize + (offsetY % cellSize);
  const glowGrad = gCtx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 300);
  glowGrad.addColorStop(0, 'rgba(168,85,247,0.12)');
  glowGrad.addColorStop(0.5, 'rgba(168,85,247,0.04)');
  glowGrad.addColorStop(1, 'rgba(168,85,247,0)');
  gCtx.fillStyle = glowGrad;
  gCtx.fillRect(0, 0, gridCanvas.width, gridCanvas.height);

  // Highlight nearest grid intersection
  gCtx.beginPath();
  gCtx.arc(nearX, nearY, 3, 0, Math.PI * 2);
  gCtx.fillStyle = 'rgba(168,85,247,0.5)';
  gCtx.fill();

  requestAnimationFrame(drawGrid);
}
drawGrid();


// ===== FLOATING PARTICLES (subtle, few) =====
const pCanvas = document.createElement('canvas');
pCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;';
document.body.insertBefore(pCanvas, document.body.firstChild);
const pCtx = pCanvas.getContext('2d');

function resizeP() {
  pCanvas.width = window.innerWidth;
  pCanvas.height = window.innerHeight;
}
resizeP();
window.addEventListener('resize', resizeP);

const particles = Array.from({ length: 40 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.3,
  vy: (Math.random() - 0.5) * 0.3,
  r: Math.random() * 1.2 + 0.3,
  alpha: Math.random() * 0.3 + 0.05
}));

function drawParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = pCanvas.width;
    if (p.x > pCanvas.width) p.x = 0;
    if (p.y < 0) p.y = pCanvas.height;
    if (p.y > pCanvas.height) p.y = 0;
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(168,85,247,${p.alpha})`;
    pCtx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();


// ===== 3D TILT ON CARDS =====
function apply3DTilt(selector, intensity = 12) {
  document.querySelectorAll(selector).forEach(card => {
    card.style.willChange = 'transform';
    card.style.transformStyle = 'preserve-3d';

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -intensity;
      const rotateY = ((x - rect.width / 2) / rect.width) * intensity;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(16px) scale(1.02)`;
      card.style.boxShadow = `${-rotateY * 1.5}px ${rotateX * 1.5}px 40px rgba(168,85,247,0.18), 0 20px 60px rgba(168,85,247,0.08)`;
      card.style.transition = 'none';

      // Spotlight inside card
      card.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(168,85,247,0.07), rgba(255,255,255,0.02) 40%, transparent 70%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease, background 0.5s ease';
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0) scale(1)';
      card.style.boxShadow = '';
      card.style.background = '';
    });
  });
}

apply3DTilt('.project-card', 10);
apply3DTilt('.skill-feat-card', 16);
apply3DTilt('.stat-card', 18);
apply3DTilt('.cert-card', 18);
apply3DTilt('.blog-card', 8);
apply3DTilt('.project-mini', 14);
apply3DTilt('.research-card', 6);
apply3DTilt('.skill-category', 8);


// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('.btn-primary, .btn-secondary, .contact-link').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
    btn.style.transition = 'none';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0,0) scale(1)';
    btn.style.transition = 'transform 0.4s ease';
  });
});


// ===== TYPEWRITER ON HERO TAG =====
const heroTag = document.querySelector('.hero-tag');
if (heroTag) {
  const original = heroTag.textContent.trim();
  heroTag.textContent = '';
  heroTag.style.opacity = '1';
  heroTag.style.animation = 'none';
  heroTag.style.borderRight = '2px solid var(--purple)';
  heroTag.style.paddingRight = '4px';

  let i = 0;
  const typeInterval = setInterval(() => {
    heroTag.textContent = original.slice(0, i);
    i++;
    if (i > original.length) {
      clearInterval(typeInterval);
      setInterval(() => {
        heroTag.style.borderColor =
          heroTag.style.borderColor === 'transparent'
            ? 'var(--purple)'
            : 'transparent';
      }, 500);
    }
  }, 55);
}


// ===== MORPHING GRADIENT ON HERO NAME =====
const heroNameEl = document.querySelector('.hero-name .highlight');
if (heroNameEl) {
  let angle = 135;
  setInterval(() => {
    angle = (angle + 0.4) % 360;
    heroNameEl.style.backgroundImage = `linear-gradient(${angle}deg, #a855f7, #22d3ee, #a855f7)`;
    heroNameEl.style.webkitBackgroundClip = 'text';
    heroNameEl.style.backgroundClip = 'text';
  }, 30);
}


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
    a.style.color = a.getAttribute('href') === '#' + current ? '#a855f7' : '';
  });
}, { passive: true });


// ===== COUNTER ANIMATION FOR STATS =====
function animateCounter(el, target, hasPlus, duration = 1500) {
  let start = null;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    const isFloat = target % 1 !== 0;
    el.textContent = (isFloat ? current.toFixed(2) : Math.floor(current)) + (progress === 1 && hasPlus ? '+' : '');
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
        const raw = numEl.textContent.replace('+', '').trim();
        const hasPlus = numEl.textContent.includes('+');
        const target = parseFloat(raw);
        if (!isNaN(target)) animateCounter(numEl, target, hasPlus);
      }
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-card').forEach(card => statObserver.observe(card));


// ===== TIMELINE DOT PULSE =====
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
  @keyframes pulse-ring {
    0%   { transform: scale(1); opacity: 0.6; }
    100% { transform: scale(3.5); opacity: 0; }
  }
  .dot-pulse {
    position: absolute;
    width: 10px; height: 10px;
    border-radius: 50%;
    background: rgba(168,85,247,0.5);
    animation: pulse-ring 2s ease-out infinite;
    top: 0; left: 0;
    pointer-events: none;
  }
`;
document.head.appendChild(pulseStyle);

document.querySelectorAll('.timeline-dot').forEach((dot, i) => {
  dot.style.position = 'relative';
  const pulse = document.createElement('div');
  pulse.classList.add('dot-pulse');
  pulse.style.animationDelay = `${i * 0.3}s`;
  dot.appendChild(pulse);
});


// ===== SECTION LABEL SCRAMBLE =====
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
document.querySelectorAll('.section-label').forEach(label => {
  const original = label.textContent;
  let done = false;

  const scrambleObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !done) {
        done = true;
        let iteration = 0;
        const interval = setInterval(() => {
          label.textContent = original.split('').map((char, i) => {
            if (i < iteration) return original[i];
            if (char === ' ' || char === '/' || char === '.') return char;
            return letters[Math.floor(Math.random() * letters.length)];
          }).join('');
          iteration += 0.5;
          if (iteration >= original.length) {
            clearInterval(interval);
            label.textContent = original;
          }
        }, 35);
      }
    });
  }, { threshold: 0.5 });

  scrambleObserver.observe(label);
});


// ===== SHINE SWEEP ON CARDS =====
const shineStyle = document.createElement('style');
shineStyle.textContent = `
  .shine-wrap { position: relative; overflow: hidden; }
  .shine-wrap::after {
    content: '';
    position: absolute;
    top: -50%; left: -75%;
    width: 50%; height: 200%;
    background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0) 100%);
    transform: skewX(-20deg);
    pointer-events: none;
  }
  .shine-wrap:hover::after {
    left: 150%;
    transition: left 0.6s ease;
  }
`;
document.head.appendChild(shineStyle);
document.querySelectorAll('.project-card, .skill-feat-card, .stat-card, .cert-card, .blog-card, .project-mini, .research-card, .skill-category').forEach(el => el.classList.add('shine-wrap'));


// ===== SKILL TAG WAVE =====
document.querySelectorAll('.skill-tags').forEach(container => {
  const tags = container.querySelectorAll('.skill-tag');
  container.addEventListener('mouseenter', () => {
    tags.forEach((tag, i) => {
      setTimeout(() => {
        tag.style.transform = 'translateY(-3px)';
        tag.style.borderColor = 'var(--purple)';
        tag.style.color = 'var(--purple)';
        tag.style.background = 'rgba(168,85,247,0.15)';
      }, i * 35);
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


// ===== CLICK RIPPLE =====
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleOut {
    0%   { width: 0; height: 0; opacity: 0.8; }
    100% { width: 180px; height: 180px; opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

document.addEventListener('click', e => {
  const r = document.createElement('div');
  r.style.cssText = `
    position:fixed;left:${e.clientX}px;top:${e.clientY}px;
    width:0;height:0;border-radius:50%;
    border:1.5px solid rgba(168,85,247,0.7);
    transform:translate(-50%,-50%);
    pointer-events:none;z-index:9999;
    animation:rippleOut 0.7s ease-out forwards;
  `;
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 700);
});


// ===== PARALLAX ON HERO ONLY =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const name = document.querySelector('.hero-name');
  const sub = document.querySelector('.hero-sub');
  const badges = document.querySelector('.hero-badges');
  const tag = document.querySelector('.hero-tag');
  if (name) name.style.transform = `translateY(${scrollY * 0.12}px)`;
  if (sub) sub.style.transform = `translateY(${scrollY * 0.08}px)`;
  if (badges) badges.style.transform = `translateY(${scrollY * 0.06}px)`;
  if (tag) tag.style.transform = `translateY(${scrollY * 0.04}px)`;
}, { passive: true });


// ===== HERO FLOATING SHAPES =====
const heroSection = document.getElementById('hero');
const heroCanvas = document.createElement('canvas');
heroCanvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;';
heroSection.style.position = 'relative';
heroSection.style.overflow = 'hidden';
heroSection.prepend(heroCanvas);
heroSection.querySelectorAll(':scope > *:not(canvas)').forEach(el => {
  el.style.position = 'relative';
  el.style.zIndex = '1';
});

const hCtx = heroCanvas.getContext('2d');
function resizeHero() {
  heroCanvas.width = heroSection.offsetWidth;
  heroCanvas.height = heroSection.offsetHeight;
}
resizeHero();
window.addEventListener('resize', resizeHero);

const shapes = [
  { x: 0.82, y: 0.25, size: 110, speed: 0.35, phase: 0,   color: 'rgba(168,85,247,0.1)',  type: 'circle' },
  { x: 0.91, y: 0.65, size: 70,  speed: 0.55, phase: 1.2, color: 'rgba(34,211,238,0.07)', type: 'circle' },
  { x: 0.72, y: 0.82, size: 55,  speed: 0.28, phase: 2.1, color: 'rgba(168,85,247,0.07)', type: 'circle' },
  { x: 0.87, y: 0.42, size: 38,  speed: 0.75, phase: 0.4, color: 'rgba(34,211,238,0.1)',  type: 'square' },
  { x: 0.78, y: 0.12, size: 45,  speed: 0.45, phase: 1.8, color: 'rgba(168,85,247,0.09)', type: 'square' },
  { x: 0.63, y: 0.06, size: 28,  speed: 0.9,  phase: 0.9, color: 'rgba(168,85,247,0.12)', type: 'triangle' },
  { x: 0.94, y: 0.32, size: 22,  speed: 0.85, phase: 2.5, color: 'rgba(34,211,238,0.12)', type: 'triangle' },
];

let heroTime = 0;
function drawHero() {
  hCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
  heroTime += 0.007;
  shapes.forEach(s => {
    const bx = s.x * heroCanvas.width + Math.cos(heroTime * s.speed * 0.7 + s.phase) * 14;
    const by = (s.y * heroCanvas.height) + Math.sin(heroTime * s.speed + s.phase) * 22;
    const rot = heroTime * s.speed * 0.4;
    const sc = 1 + Math.sin(heroTime * s.speed + s.phase) * 0.08;

    hCtx.save();
    hCtx.translate(bx, by);
    hCtx.rotate(rot);
    hCtx.scale(sc, sc);
    hCtx.fillStyle = s.color;
    hCtx.strokeStyle = s.color.replace(/[\d.]+\)$/, '0.25)');
    hCtx.lineWidth = 1;

    if (s.type === 'circle') {
      hCtx.beginPath();
      hCtx.arc(0, 0, s.size / 2, 0, Math.PI * 2);
      hCtx.fill(); hCtx.stroke();
    } else if (s.type === 'square') {
      const h = s.size / 2;
      hCtx.beginPath();
      hCtx.rect(-h, -h, s.size, s.size);
      hCtx.fill(); hCtx.stroke();
    } else {
      const h = s.size * 0.866;
      hCtx.beginPath();
      hCtx.moveTo(0, -s.size / 2);
      hCtx.lineTo(s.size / 2, h / 2);
      hCtx.lineTo(-s.size / 2, h / 2);
      hCtx.closePath();
      hCtx.fill(); hCtx.stroke();
    }
    hCtx.restore();
  });
  requestAnimationFrame(drawHero);
}
drawHero();
// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) {
      note.style.color = '#f87171';
      note.textContent = '✗ Please fill in all required fields.';
      return;
    }

    // Opens email client with pre-filled message
    const subject = document.getElementById('formSubject').value || 'Message from Portfolio';
    const body = `Hi Sanskruti,\n\nMy name is ${name}.\n\n${message}\n\nBest,\n${name}`;
    window.location.href = `mailto:sanskrutivarade@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    note.style.color = '#22d3ee';
    note.textContent = '✓ Opening your email client...';
    form.reset();
  });
}


// ===== 3D TILT FOR NEW CARDS =====
apply3DTilt('.interview-card', 10);
apply3DTilt('.contact-info-item', 8);
apply3DTilt('.social-card', 15);