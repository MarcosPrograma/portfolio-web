import { PROJECTS, IMMERSIVE_WORKS, TOOL_GROUPS, PROCESS_STEPS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroEmoticons();
  initHeroCanvas();
  initTiltCard();
  initSeaLionWeather()
  renderProjects('all');
  initProjectFilters();
  renderImmersive();
  renderSkills();
  initProcessTimeline();
  initDirectContact();
  initScrollReveal();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

function getToolSvg(iconKey) {
  const icons = {
    figma: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 3h4v6H8a3 3 0 0 1 0-6Zm4 0h4a3 3 0 0 1 0 6h-4V3Zm-4 6h4v6H8a3 3 0 0 1 0-6Zm4 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-4 6h4v3a3 3 0 1 1-6 0v-3h2Z"/></svg>`,
    adobe: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M13.966 4H21v16l-7.034-16ZM10.034 4H3v16L10.034 4ZM12 9.4 16.2 20h-2.7l-1.2-3.2H9.3L12 9.4Z"/></svg>`,
    html: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 3h16l-1.8 15.5L12 21l-6.2-2.5L4 3Z"/><path d="M8 8h8l-.3 3.5H9.5l.2 2.5H15l-.4 3.5L12 18.5l-2.6-1-.2-2"/></svg>`,
    css: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 3h16l-1.8 15.5L12 21l-6.2-2.5L4 3Z"/><path d="M15.5 8H8.5l.3 3h6.4l-.4 5-2.7 1-2.7-1-.2-2"/></svg>`,
    js: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 11v5a2 2 0 0 1-3 1.7M16.5 11.5a2 2 0 0 0-3 1.5c0 2 3 1.5 3 3.5a2 2 0 0 1-3.2 1.6"/></svg>`,
    bootstrap: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 8h4.5a2.5 2.5 0 0 1 0 5H9V8Zm0 5h5a2.5 2.5 0 0 1 0 5H9v-5Z"/></svg>`,
    tailwind: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12c1.2-2.8 3.2-4 6-4 4.2 0 4.7 3.2 7.5 3.2 1.5 0 2.7-.7 3.5-2-1.2 2.8-3.2 4-6 4-4.2 0-4.7-3.2-7.5-3.2-1.5 0-2.7.7-3.5 2Zm-2 5c1.2-2.8 3.2-4 6-4 4.2 0 4.7 3.2 7.5 3.2 1.5 0 2.7-.7 3.5-2-1.2 2.8-3.2 4-6 4-4.2 0-4.7-3.2-7.5-3.2-1.5 0-2.7.7-3.5 2Z"/></svg>`,
    threejs: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 3 21 19 3 19"/><polygon points="12 9 16.5 17 7.5 17"/></svg>`,
    react: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/></svg>`,
    git: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 3 12l9 9 9-9-9-9Z"/><circle cx="12" cy="8.5" r="1.5"/><circle cx="12" cy="15.5" r="1.5"/><circle cx="15.5" cy="12" r="1.5"/><path d="M12 10v4M12 12h2"/></svg>`,
    github: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>`,
    arduino: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="12" r="4.5"/><circle cx="16" cy="12" r="4.5"/><path d="M6.2 12h3.6M8 10.2v3.6M14.2 12h3.6"/></svg>`,
    esp32: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
    unity: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="M12 12 4 7.5M12 12l8-4.5M12 12v9"/></svg>`,
    processing: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 5h6a5 5 0 0 1 0 10H7V5Zm0 10v4"/></svg>`,
    csharp: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 8.5a4.5 4.5 0 1 0 0 7"/><path d="M16.5 9v6M19 9v6M15 11h5M15 13h5"/></svg>`,
    arcore: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3Z"/><circle cx="12" cy="12" r="2.5"/></svg>`
  };

  return icons[iconKey] || `<span class="tool-fallback">${iconKey.toUpperCase()}</span>`;
}

/* EMOTICONOS DINÁMICOS EN EL HERO */
function initHeroEmoticons() {
  const el = document.getElementById('hero-emoticon');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const emoticons = [';)', ':)', ':D', ':P', ':3', ':*','8)'];
  let index = 0;

  setInterval(() => {
    el.classList.add('is-swapping');
    setTimeout(() => {
      index = (index + 1) % emoticons.length;
      el.textContent = emoticons[index];
      el.classList.remove('is-swapping');
    }, 180);
  }, 2200);
}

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

function initSeaLionWeather() {
  const card = document.getElementById('tilt-card');
  const select = document.getElementById('weather-city-select');
  const ambientLayer = document.getElementById('weather-ambient-layer');
  const cityLabel = document.getElementById('weather-city-label');
  const tempEl = document.getElementById('weather-temp');
  const conditionEl = document.getElementById('weather-condition');
  const messageEl = document.getElementById('weather-message');

  if (!card || !select || !ambientLayer || !cityLabel || !tempEl || !conditionEl || !messageEl) return;

  const CITIES = {
    bsas: { label: 'Buenos Aires, AR', lat: -34.6037, lon: -58.3816 },
    tokyo: { label: 'Tokio, JP', lat: 35.6762, lon: 139.6503 },
    reykjavik: { label: 'Reykjavik, IS', lat: 64.1466, lon: -21.9426 },
    nyc: { label: 'Nueva York, US', lat: 40.7128, lon: -74.006 },
    madrid: { label: 'Madrid, ES', lat: 40.4168, lon: -3.7038 }
  };

const WEATHER_STATES = {
    sunny: {
      label: 'Soleado · Tiempo bueno',
      message: 'Prepará el mate para ir a pasear ;)',
      svg: `
        <circle cx="212" cy="36" r="16" fill="#38BDF8" opacity="0.92" />
        <g stroke="#38BDF8" stroke-width="2" stroke-linecap="round" opacity="0.85">
          <line x1="212" y1="12" x2="212" y2="16" />
          <line x1="212" y1="56" x2="212" y2="60" />
          <line x1="188" y1="36" x2="192" y2="36" />
          <line x1="232" y1="36" x2="236" y2="36" />
          <line x1="195" y1="19" x2="198" y2="22" />
          <line x1="226" y1="50" x2="229" y2="53" />
          <line x1="229" y1="19" x2="226" y2="22" />
          <line x1="198" y1="50" x2="195" y2="53" />
        </g>
      `
    },
    rain: {
      label: 'Lluvia',
      message: 'Pensá un outfit que combine con tu paraguas :)',
      svg: `
        <g stroke="#F472B6" stroke-width="2.2" stroke-linecap="round" opacity="0.9">
          <line x1="110" y1="24" x2="104" y2="38" />
          <line x1="142" y1="18" x2="136" y2="32" />
          <line x1="174" y1="26" x2="168" y2="40" />
          <line x1="204" y1="20" x2="198" y2="34" />
        </g>
      `
    },
    cloudy: {
      label: 'Inestabilidad · Nublado',
      message: "Ta helao', llevate un abrigo y guantes",
      svg: `
        <path d="M176 42 H218 A11 11 0 0 0 218 20 A14 14 0 0 0 191 17 A10 10 0 0 0 176 42 Z" fill="#A855F7" opacity="0.72" />
      `
    },
    severe: {
      label: 'Fenómeno · Inestabilidad',
      message: 'Mejor quedarse en casa, mirando una película, leyendo o jugando videojuegos.',
      svg: `
        <path d="M174 38 H222 A11 11 0 0 0 222 16 A14 14 0 0 0 195 13 A10 10 0 0 0 174 38 Z" fill="#9333EA" opacity="0.85" />
        <polyline points="198,38 191,52 201,52 194,66" fill="none" stroke="#E9D5FF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      `
    }
  };

  function mapWmoCodeToState(code) {
    if (code === 0 || code === 1) return 'sunny';
    if (code === 2 || code === 3 || code === 45 || code === 48) return 'cloudy';
    if (code >= 95) return 'severe';
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return 'severe';
    return 'cloudy';
  }

  function applyWeatherState(cityKey, tempText, stateKey) {
    const city = CITIES[cityKey] || CITIES.bsas;
    const state = WEATHER_STATES[stateKey] || WEATHER_STATES.cloudy;

    card.setAttribute('data-weather', stateKey);
    cityLabel.textContent = city.label;
    tempEl.textContent = tempText;
    conditionEl.textContent = state.label;
    messageEl.textContent = state.message;
    ambientLayer.innerHTML = state.svg;
  }

  async function loadCityWeather(cityKey) {
    const city = CITIES[cityKey] || CITIES.bsas;
    conditionEl.textContent = 'Actualizando...';

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,weather_code&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Error de red');
      const data = await res.json();
      const temp = Math.round(data.current?.temperature_2m);
      const code = data.current?.weather_code;
      const stateKey = mapWmoCodeToState(code);

      applyWeatherState(cityKey, `${temp}°C`, stateKey);
    } catch {
      // Fallback elegante si no hay conexión o se bloquea la API
      const fallbackByCity = {
        bsas: { temp: '24°C', state: 'sunny' },
        tokyo: { temp: '14°C', state: 'cloudy' },
        reykjavik: { temp: '3°C', state: 'rain' },
        nyc: { temp: '6°C', state: 'cloudy' },
        madrid: { temp: '12°C', state: 'sunny' }
      };
      const fb = fallbackByCity[cityKey] || fallbackByCity.bsas;
      applyWeatherState(cityKey, fb.temp, fb.state);
    }
  }

  select.addEventListener('change', () => {
    loadCityWeather(select.value);
  });

  loadCityWeather(select.value);
}

/* 5. RENDERIZADO Y FILTRADO DE PROYECTOS */
function renderProjects(filter) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(filter));

  grid.innerHTML = filtered.map(project => {
    const actions = [
      project.caseStudyUrl
        ? `<a href="${project.caseStudyUrl}" target="_blank" rel="noopener noreferrer" class="link-arrow">Ver caso de estudio ↗</a>`
        : '',
      project.projectUrl
        ? `<a href="${project.projectUrl}" target="_blank" rel="noopener noreferrer" class="link-arrow">Explorar proyecto ↗</a>`
        : ''
    ].filter(Boolean).join('');

    return `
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
            ${actions}
          </div>
        </div>
      </article>
    `;
  }).join('');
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

/* 6. SECCIÓN ESPECIAL: EXPERIENCIAS INMERSIVAS */
function renderImmersive() {
  const container = document.getElementById('immersive-grid');
  if (!container) return;

  container.innerHTML = IMMERSIVE_WORKS.map(item => {
    const mediaBlock = item.youtubeId
      ? `
        <div class="immersive-media immersive-media--video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.youtubeId)}"
            title="Video de ${item.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
      `
      : item.image
        ? `
          <div class="immersive-media">
            <img src="${item.image}" alt="Registro visual de ${item.title}" loading="lazy" decoding="async" />
          </div>
        `
        : '';

    return `
      <article class="immersive-card">
        <div>
          ${mediaBlock}
          <div class="immersive-type">${item.type}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
        <div class="project-tools" style="margin-bottom: 0;">
          ${item.tech.map(t => `<span class="tool-tag">${t}</span>`).join('')}
        </div>
      </article>
    `;
  }).join('');
}

/* 7. HABILIDADES */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = TOOL_GROUPS.map(group => `
    <article class="tool-group-card">
      <header class="tool-group-header">
        <h3 class="tool-group-title">${group.title}</h3>
        <p class="tool-group-desc">${group.description}</p>
      </header>
      <ul class="tool-logo-grid" aria-label="Herramientas de ${group.title}">
        ${group.tools.map(tool => `
          <li class="tool-logo-item" title="${tool.name}" aria-label="${tool.name}">
            ${getToolSvg(tool.icon)}
            <span class="sr-only">${tool.name}</span>
          </li>
        `).join('')}
      </ul>
    </article>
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

/* CONTACTO */
function initDirectContact() {
  const copyBtn = document.getElementById('copy-email-btn');
  const copyIcon = document.getElementById('copy-icon');
  const checkIcon = document.getElementById('check-icon');
  const label = document.getElementById('copy-btn-label');
  const status = document.getElementById('copy-email-status');
  if (!copyBtn || !status) return;

  let resetTimer;

  copyBtn.addEventListener('click', async () => {
    const email = 'marcoseja01@gmail.com';
    clearTimeout(resetTimer);

    try {
      await navigator.clipboard.writeText(email);
      copyBtn.classList.add('is-copied');
      copyIcon?.classList.add('is-hidden');
      checkIcon?.classList.remove('is-hidden');
      if (label) label.textContent = 'Copiado';
      status.textContent = `Dirección copiada: ${email}`;
    } catch {
      status.textContent = `Escríbeme directamente a ${email}`;
    }

    resetTimer = setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      copyIcon?.classList.remove('is-hidden');
      checkIcon?.classList.add('is-hidden');
      if (label) label.textContent = 'Copiar dirección';
      status.textContent = '';
    }, 2600);
  });
}