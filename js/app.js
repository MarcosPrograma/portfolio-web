import { PROJECTS, IMMERSIVE_WORKS, SKILLS, PROCESS_STEPS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroCanvas();
  initTiltCard();
  renderProjects('all');
  initProjectFilters();
  renderImmersive();
  renderSkills();
  initProcessTimeline();
  initScrollReveal();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* 1. TEMA CLARO / OSCURO CON PERSISTENCIA */
function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('mja-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');

  root.setAttribute('data-theme', initial);

  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('mja-theme', next);
  });
}

/* 2. NAVEGACIÓN MÓVIL Y SCROLLSPY */
function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  const links = document.querySelectorAll('.nav-link');

  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu?.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu?.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 140;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (scrollY >= top && scrollY < top + height) {
        links.forEach(l => l.classList.remove('active'));
        activeLink?.classList.add('active');
      }
    });
  }, { passive: true });
}

/* 3. CANVAS INTERACTIVO SUTIL EN EL HERO */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = canvas.parentElement.offsetHeight);
  const mouse = { x: width / 2, y: height / 2 };

  const nodes = Array.from({ length: 28 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 2 + 1.2
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const strokeBase = isDark ? '56, 189, 248' : '2, 132, 199';

    nodes.forEach((n, i) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${strokeBase}, 0.45)`;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const dx = n.x - nodes[j].x;
        const dy = n.y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(${strokeBase}, ${0.14 * (1 - dist / 140)})`;
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (mDist < 170) {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${strokeBase}, ${0.22 * (1 - mDist / 170)})`;
        ctx.stroke();
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
}

/* 4. MICROINTERACCIÓN 3D EN TARJETA HERO */
function initTiltCard() {
  const card = document.getElementById('tilt-card');
  if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  });
}

/* 5. RENDERIZADO Y FILTRADO DE PROYECTOS */
function renderProjects(filter) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(filter));

  grid.innerHTML = filtered.map(project => `
    <article class="project-card">
      <div class="project-thumb">
        <img src="${project.image}" alt="Vista previa de ${project.title}" loading="lazy" decoding="async" />
        <span class="project-category-badge">${project.category}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.summary}</p>
        <p class="project-role"><strong>Rol:</strong> ${project.role}</p>
        <div class="project-tools">
          ${project.tools.map(t => `<span class="tool-tag">${t}</span>`).join('')}
        </div>
        <div class="project-actions">
          <button class="link-arrow" data-case-id="${project.id}">Ver caso de estudio →</button>
          <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="link-arrow">Explorar proyecto ↗</a>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-case-id]').forEach(btn => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.caseId));
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });
}

function openProjectModal(id) {
  const project = PROJECTS.find(p => p.id === id);
  const modal = document.getElementById('project-modal');
  const body = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close');
  if (!project || !modal || !body) return;

  body.innerHTML = `
    <span class="section-eyebrow">${project.category}</span>
    <h2 id="modal-title" style="font-family: var(--font-display); margin-bottom: 14px;">${project.title}</h2>
    <p style="color: var(--text-secondary); margin-bottom: 18px;">${project.summary}</p>
    <div style="display: grid; gap: 14px; margin-bottom: 22px;">
      <div class="highlight-box">
        <h3>Desafío UX / Técnico</h3>
        <p>${project.problem}</p>
      </div>
      <div class="highlight-box">
        <h3>Solución Implementada</h3>
        <p>${project.solution}</p>
      </div>
    </div>
    <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Abrir enlace externo ↗</a>
  `;

  modal.showModal();
  closeBtn?.addEventListener('click', () => modal.close(), { once: true });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  }, { once: true });
}

/* 6. SECCIÓN ESPECIAL: EXPERIENCIAS INMERSIVAS */
function renderImmersive() {
  const container = document.getElementById('immersive-grid');
  if (!container) return;

  container.innerHTML = IMMERSIVE_WORKS.map(item => `
    <article class="immersive-card">
      <div>
        <div class="immersive-type">${item.type}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
      <div class="project-tools" style="margin-bottom: 0;">
        ${item.tech.map(t => `<span class="tool-tag" style="background:#1A2029; color:#E2E8F0; border-color:rgba(56,189,248,0.25);">${t}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

/* 7. HABILIDADES */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = SKILLS.map(skill => `
    <div class="skill-item">
      <div class="skill-top">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-domain">${skill.domain}</span>
      </div>
      <div class="skill-bar" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100" aria-label="Nivel de dominio en ${skill.name}">
        <div class="skill-fill" style="width: ${skill.level}%"></div>
      </div>
    </div>
  `).join('');
}

/* 8. METODOLOGÍA INTERACTIVA */
function initProcessTimeline() {
  const stepsContainer = document.querySelector('.process-steps');
  const panel = document.getElementById('process-panel');
  if (!stepsContainer || !panel) return;

  stepsContainer.innerHTML = PROCESS_STEPS.map((step, idx) => `
    <button class="step-btn ${idx === 0 ? 'active' : ''}" role="tab" aria-selected="${idx === 0}" data-step-index="${idx}">
      <span class="step-num">FASE ${step.number}</span>
      <span class="step-label">${step.title}</span>
    </button>
  `).join('');

  const updatePanel = (index) => {
    const step = PROCESS_STEPS[index];
    panel.innerHTML = `
      <span class="section-eyebrow">Etapa ${step.number} · ${step.title}</span>
      <h3 style="font-family: var(--font-display); font-size: 1.45rem; margin-bottom: 10px;">${step.summary}</h3>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 12px;">Herramientas:</p>
      <ul style="padding-left: 20px; color: var(--text-secondary); display: grid; gap: 6px;">
        ${step.deliverables.map(d => `<li>${d}</li>`).join('')}
      </ul>
    `;
  };

  updatePanel(0);

  stepsContainer.querySelectorAll('.step-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stepsContainer.querySelectorAll('.step-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      updatePanel(Number(btn.dataset.stepIndex));
    });
  });
}

/* 9. ANIMACIÓN AL HACER SCROLL (INTERSECTION OBSERVER) */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
}