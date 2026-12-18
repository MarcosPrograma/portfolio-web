import { PROJECTS, IMMERSIVE_WORKS, TOOL_GROUPS, PROCESS_STEPS, IDENTITY_CARD_CONFIG } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroEmoticons();
  initHeroCanvas();
  initTiltCard();
  initHeroIdentityCard();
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

  const emoticons = [';)', ':)', ':D', ':P', ':3', ':*', '8)'];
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

function initHeroIdentityCard() {
  const card = document.getElementById('identity-card');
  const fileLabel = document.getElementById('identity-filename');
  const statusLabel = document.getElementById('identity-status');
  const switchButtons = Array.from(document.querySelectorAll('.mode-switch-btn'));
  const devPanel = document.getElementById('dev-mode-panel');
  const designPanel = document.getElementById('design-mode-panel');
  const codeOutput = document.getElementById('dev-code-output');
  const chipsLayer = document.getElementById('design-chips-layer');
  const portraitFrame = document.getElementById('design-portrait-frame');
  const captionEl = document.getElementById('design-identity-caption');
  const localTimeEl = document.getElementById('design-local-time');

  if (!card || !switchButtons.length || !devPanel || !designPanel || !codeOutput || !chipsLayer) {
    return;
  }

  const fallbackConfig = {
    fileName: 'marquitos.js',
    statusLabel: 'ONLINE / RUNNING',
    designChips: [
      { id: 'ux-ui', label: 'UX/UI Design', category: 'pro', slot: 'top-left', step: 2 },
      { id: 'product', label: 'Product Design', category: 'pro', slot: 'top-right', step: 2 },
      { id: 'frontend', label: 'Front-end Development', category: 'pro', slot: 'mid-left', step: 3 },
      { id: 'interactive', label: 'Interactive Experiences', category: 'pro', slot: 'mid-right', step: 3 },
      { id: 'ar', label: 'Realidad Aumentada', category: 'pro', slot: 'bottom-left', step: 3 },
      { id: 'identity-role', label: 'Diseño Multimedial', category: 'identity', slot: 'top-center', step: 4 },
      { id: 'location-lp', label: 'La Plata, Argentina · GMT-3', category: 'identity', slot: 'bottom-center', step: 4 },
      { id: 'learning', label: 'Siempre aprendiendo', category: 'identity', slot: 'bottom-right', step: 4 },
      { id: 'boca', label: 'Boca Juniors', category: 'personal', slot: 'lower-left', step: 5 },
      { id: 'mate', label: 'Fundamentalista del Mate', category: 'personal', slot: 'lower-right', step: 5 },
      { id: 'rock', label: 'Rock Nacional', category: 'personal', slot: 'side-left', step: 5 },
      { id: 'books-games', label: 'Libros & Videojuegos', category: 'personal', slot: 'side-right', step: 5 }
    ],
    codeScript: [
      { type: 'comment', text: '// Inicializando perfil personal', delayAfter: 260 },
      { type: 'line', text: 'const marcos = {', delayAfter: 140 },
      { type: 'line', text: '  name: "Marcos Juárez Agüero",', delayAfter: 120 },
      { type: 'line', text: '  role: "Diseñador Multimedial",', delayAfter: 120 },
      { type: 'line', text: '  location: "La Plata, Buenos Aires, Argentina",', delayAfter: 120 },
      { type: 'line', text: '  coordinates: [-34.9214, -57.9544], // GMT-3', delayAfter: 140 },
      { type: 'line', text: '};', delayAfter: 420 },
      { type: 'blank', text: '', delayAfter: 160 },
      { type: 'comment', text: '// Dependencias personales', delayAfter: 240 },
      { type: 'line', text: 'import { BocaJuniors } from "./passions";', delayAfter: 130 },
      { type: 'line', text: 'import { Mate } from "./daily-routine";', delayAfter: 130 },
      { type: 'line', text: 'import { RockNacional, Wos } from "./favorites";', delayAfter: 420 },
      { type: 'blank', text: '', delayAfter: 160 },
      { type: 'comment', text: '// Profesional + creativo', delayAfter: 240 },
      { type: 'line', text: 'import { UX_UI, ProductDesign } from "./design";', delayAfter: 130 },
      { type: 'line', text: 'import { FrontEnd, ExperienciasInteractivas } from "./experiments";', delayAfter: 150 },
      { type: 'blank', text: '', delayAfter: 150 },
      { type: 'line', text: 'const interests = [', delayAfter: 120 },
      { type: 'line', text: '  "Arte Electrónico",', delayAfter: 110 },
      { type: 'line', text: '  "Sci-fi",', delayAfter: 110 },
      { type: 'line', text: '  "Videojuegos",', delayAfter: 110 },
      { type: 'line', text: '];', delayAfter: 360 },
      { type: 'blank', text: '', delayAfter: 140 },
      { type: 'line', text: 'export default marcos;', delayAfter: 3200 }
    ]
  };

  const config = typeof IDENTITY_CARD_CONFIG !== 'undefined' && IDENTITY_CARD_CONFIG
    ? IDENTITY_CARD_CONFIG
    : fallbackConfig;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const editorSurface = codeOutput.closest('.code-editor-surface');
  let activeMode = 'dev';
  let typeTimer = null;
  let designTimers = [];
  let clockTimer = null;

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function tokenizeJsLine(raw) {
    if (!raw) return [];
    if (raw.trim().startsWith('//')) {
      return [{ text: raw, cls: 'tok-comment' }];
    }

    const pattern = /(\b(?:const|let|import|from|export|default)\b|\b(?:marcos|interests|BocaJuniors|Mate|RockNacional|Wos|UX_UI|ProductDesign|FrontEnd|ExperienciasInteractivas)\b|\b(?:name|role|location|coordinates)(?=\s*:)|"[^"]*"|-?\d+(?:\.\d+)?)/g;
    const tokens = [];
    let lastIndex = 0;
    let match;

    while ((match = pattern.exec(raw)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ text: raw.slice(lastIndex, match.index), cls: '' });
      }

      const value = match[0];
      let cls = '';

      if (/^(const|let|import|from|export|default)$/.test(value)) {
        cls = 'tok-keyword';
      } else if (/^(marcos|interests|BocaJuniors|Mate|RockNacional|Wos|UX_UI|ProductDesign|FrontEnd|ExperienciasInteractivas)$/.test(value)) {
        cls = 'tok-variable';
      } else if (/^(name|role|location|coordinates)$/.test(value)) {
        cls = 'tok-property';
      } else if (/^"[^"]*"$/.test(value)) {
        cls = 'tok-string';
      } else if (/^-?\d+(?:\.\d+)?$/.test(value)) {
        cls = 'tok-number';
      }

      tokens.push({ text: value, cls });
      lastIndex = pattern.lastIndex;
    }

    if (lastIndex < raw.length) {
      tokens.push({ text: raw.slice(lastIndex), cls: '' });
    }

    return tokens;
  }

  function renderTokensUpTo(tokens, maxChars) {
    if (!tokens.length) return '';
    let remaining = maxChars;
    let html = '';

    for (const tok of tokens) {
      if (remaining <= 0) break;
      const sliceText = tok.text.slice(0, remaining);
      remaining -= sliceText.length;
      const safeText = escapeHtml(sliceText);
      html += tok.cls ? `<span class="${tok.cls}">${safeText}</span>` : safeText;
    }

    return html;
  }

  function followCursor() {
    if (!editorSurface) return;
    const cursorEl = editorSurface.querySelector('.code-cursor');
    if (!cursorEl) return;

    const surfaceRect = editorSurface.getBoundingClientRect();
    const cursorRect = cursorEl.getBoundingClientRect();
    const bottomPadding = 16;

    if (cursorRect.bottom > surfaceRect.bottom - bottomPadding) {
      editorSurface.scrollTop += cursorRect.bottom - (surfaceRect.bottom - bottomPadding);
    }
  }

  function clearDevSequence() {
    if (typeTimer) {
      clearTimeout(typeTimer);
      typeTimer = null;
    }
  }

  function clearDesignSequence() {
    designTimers.forEach(id => clearTimeout(id));
    designTimers = [];
  }

  function renderFullDevCode() {
    codeOutput.innerHTML = config.codeScript
      .map((entry, idx) => {
        const tokens = tokenizeJsLine(entry.text);
        return `
          <span class="code-line">
            <span class="code-line-num">${idx + 1}</span>
            <span class="code-line-content">${renderTokensUpTo(tokens, entry.text.length)}</span>
          </span>
        `;
      })
      .join('');
  }

  function startDevSequence() {
    clearDevSequence();

    if (prefersReducedMotion) {
      renderFullDevCode();
      return;
    }

    const script = config.codeScript;
    let lineIndex = 0;
    let charIndex = 0;
    const completedLines = [];

    function paintLines(currentTokens, currentChars) {
      const cursorHtml = `<span class="code-cursor" aria-hidden="true"></span>`;
      const rows = [];

      completedLines.forEach((tokens, i) => {
        const isLastCompleted = lineIndex >= script.length && i === completedLines.length - 1;
        rows.push(
          `<span class="code-line"><span class="code-line-num">${i + 1}</span><span class="code-line-content">${renderTokensUpTo(tokens, Infinity)}${isLastCompleted ? cursorHtml : ''}</span></span>`
        );
      });

      if (lineIndex < script.length) {
        rows.push(
          `<span class="code-line"><span class="code-line-num">${completedLines.length + 1}</span><span class="code-line-content">${renderTokensUpTo(currentTokens, currentChars)}${cursorHtml}</span></span>`
        );
      }

      codeOutput.innerHTML = rows.join('');
      followCursor();
    }

    function step() {
      if (activeMode !== 'dev') return;

      if (lineIndex >= script.length) {
        const lastDelay = script[script.length - 1]?.delayAfter ?? 3000;
        typeTimer = setTimeout(() => {
          if (activeMode !== 'dev') return;
          lineIndex = 0;
          charIndex = 0;
          completedLines.length = 0;
          codeOutput.innerHTML = '';
          if (editorSurface) editorSurface.scrollTop = 0;
          step();
        }, lastDelay);
        return;
      }

      const item = script[lineIndex];
      const fullLine = item.text;
      const lineTokens = tokenizeJsLine(fullLine);

      if (item.type === 'comment' || item.type === 'blank') {
        completedLines.push(lineTokens);
        lineIndex += 1;
        charIndex = 0;
        paintLines([], 0);
        typeTimer = setTimeout(step, item.delayAfter || 160);
        return;
      }

      charIndex += 1;
      paintLines(lineTokens, charIndex);

      if (charIndex < fullLine.length) {
        const typingSpeed = fullLine[charIndex - 1] === ' ' ? 14 : 22;
        typeTimer = setTimeout(step, typingSpeed);
      } else {
        completedLines.push(lineTokens);
        lineIndex += 1;
        charIndex = 0;
        typeTimer = setTimeout(step, item.delayAfter || 110);
      }
    }

    step();
  }

  function buildDesignChips() {
    chipsLayer.innerHTML = config.designChips
      .map(chip => `
        <span
          class="design-chip design-chip--${chip.category} chip-slot-${chip.slot}"
          data-chip-step="${chip.step}"
        >${escapeHtml(chip.label)}</span>
      `)
      .join('');
  }

  function updateLocalTime() {
    if (!localTimeEl) return;
    try {
      const now = new Date();
      localTimeEl.textContent = now.toLocaleTimeString('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }) + ' (GMT-3)';
    } catch {
      localTimeEl.textContent = 'GMT-3';
    }
  }

  function startDesignSequence() {
    clearDesignSequence();
    buildDesignChips();
    updateLocalTime();

    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(updateLocalTime, 1000);

    portraitFrame?.classList.remove('is-revealed');
    captionEl?.classList.remove('is-revealed');

    const chips = Array.from(chipsLayer.querySelectorAll('.design-chip'));

    if (prefersReducedMotion) {
      portraitFrame?.classList.add('is-revealed');
      captionEl?.classList.add('is-revealed');
      chips.forEach(c => c.classList.add('is-revealed'));
      return;
    }

    designTimers.push(setTimeout(() => {
      portraitFrame?.classList.add('is-revealed');
    }, 80));

    const stepDelays = {
      2: 420,
      3: 720,
      4: 1020,
      5: 1320
    };

    designTimers.push(setTimeout(() => {
      captionEl?.classList.add('is-revealed');
    }, 320));

    Object.entries(stepDelays).forEach(([stepNum, delay]) => {
      designTimers.push(setTimeout(() => {
        chips
          .filter(el => Number(el.dataset.chipStep) === Number(stepNum))
          .forEach(el => el.classList.add('is-revealed'));
      }, delay));
    });
  }

  function setMode(nextMode) {
    if (nextMode !== 'dev' && nextMode !== 'design') return;
    activeMode = nextMode;
    card.setAttribute('data-mode', nextMode);

    switchButtons.forEach(btn => {
      const isSelected = btn.dataset.mode === nextMode;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (nextMode === 'dev') {
      clearDesignSequence();
      card.removeAttribute('data-design-badge');
      if (fileLabel) fileLabel.textContent = config.fileName;
      if (statusLabel) {
        statusLabel.innerHTML = `<span class="identity-status-dot" aria-hidden="true"></span>${config.statusLabel}`;
      }

      designPanel.classList.remove('is-visible');
      setTimeout(() => {
        if (activeMode !== 'dev') return;
        designPanel.hidden = true;
        devPanel.hidden = false;
        requestAnimationFrame(() => {
          devPanel.classList.add('is-visible');
          startDevSequence();
        });
      }, 140);
    } else {
      clearDevSequence();
      card.setAttribute('data-design-badge', 'active');
      if (fileLabel) fileLabel.textContent = 'Marquitos';
      if (statusLabel) {
        statusLabel.innerHTML = `<span class="identity-status-dot" aria-hidden="true"></span>DESIGN MODE`;
      }

      devPanel.classList.remove('is-visible');
      setTimeout(() => {
        if (activeMode !== 'design') return;
        devPanel.hidden = true;
        designPanel.hidden = false;
        requestAnimationFrame(() => {
          designPanel.classList.add('is-visible');
          startDesignSequence();
        });
      }, 140);
    }
  }

  switchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      setMode(btn.dataset.mode);
    });
  });

  const switchGroup = card.querySelector('.mode-switch');
  switchGroup?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const targetMode = e.key === 'ArrowLeft' ? 'dev' : 'design';
      setMode(targetMode);
      const targetBtn = switchButtons.find(b => b.dataset.mode === targetMode);
      targetBtn?.focus();
    }
  });

  const heroVisual = card.closest('.hero-visual');
  if (heroVisual) heroVisual.classList.add('is-visible');

  devPanel.hidden = false;
  designPanel.hidden = true;
  devPanel.classList.add('is-visible');
  startDevSequence();
}

/* 5. RENDERIZADO Y FILTRADO DE PROYECTOS */
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const list = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(project => {
        if (Array.isArray(project.tags)) {
          return project.tags.includes(filter);
        }
        if (Array.isArray(project.category)) {
          return project.category.includes(filter);
        }
        return project.category === filter;
      });

  if (!list.length) {
    grid.innerHTML = `<p class="empty-state">No hay proyectos en esta categoría por el momento.</p>`;
    return;
  }

  grid.innerHTML = list.map(project => {
    const badgeHtml = project.category
      ? `<span class="project-category-badge">${project.category}</span>`
      : '';

    const mediaHtml = project.image
      ? `
        <div class="project-thumb">
          <img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async" />
          ${badgeHtml}
        </div>
      `
      : '';

    const descriptionText = project.summary ?? project.description ?? '';
    const roleHtml = project.role
      ? `<p class="project-role"><strong>Rol:</strong> ${project.role}</p>`
      : '';

    const toolList = Array.isArray(project.tools)
      ? project.tools
      : Array.isArray(project.tech)
        ? project.tech
        : [];

    const tagsHtml = toolList.length
      ? `
        <div class="project-tools">
          ${toolList.map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
        </div>
      `
      : '';
      
    const caseStudyLink = project.caseStudyUrl
      ? `<a href="${project.caseStudyUrl}" target="_blank" rel="noopener noreferrer" class="link-arrow">Ver Proyecto ↗</a>`
      : '';

    const demoHref = project.projectUrl || project.demoUrl;
    const demoLink = demoHref
      ? `<a href="${demoHref}" target="_blank" rel="noopener noreferrer" class="link-arrow">Explorar ↗</a>`
      : '';

    const linksHtml = (demoLink || caseStudyLink)
      ? `<div class="project-actions">${caseStudyLink}${demoLink}</div>`
      : '';

    return `
      <article class="project-card">
        ${mediaHtml}
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${descriptionText}</p>
          ${roleHtml}
          ${tagsHtml}
          ${linksHtml}
        </div>
      </article>
    `;
  }).join('');
}

function initProjectFilters() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  if (!filterButtons.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.dataset.filter || 'all';

      filterButtons.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      renderProjects(selectedFilter);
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