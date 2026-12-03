/**
 * ============================================================================
 * LIZAN ABDUL SALAM — PORTFOLIO INTERACTION & DATA ENGINE
 * Pure Vanilla JavaScript (ES6+) — No external frameworks or build tools
 * ============================================================================
 */

/* ============================================================================
   1. EDITABLE PORTFOLIO CONFIGURATION
   Update this object to change personal details, skills, projects, milestones,
   certifications, activities, or your contact form backend endpoint.
============================================================================ */
const PORTFOLIO_DATA = {
  personal: {
    name: 'Lizan Abdul Salam',
    brand: 'LIZAN',
    email: 'contact.lizan@gmail.com',
    location: 'Kerala, India',
    // Optional profile photo path, e.g. 'assets/images/profile/lizan.jpg'
    // Leave empty '' to display the minimal architectural monogram frame.
    profileImage: '',
    // [EDITABLE — CONFIRM BEFORE DISPLAYING]
    // Enter your confirmed graduation year (e.g. '2028' or '2029').
    // Leave empty '' until confirmed.
    expectedGraduation: '',
    typingRoles: [
      'Applied AI & Data Analytics Student',
      'Exploring Machine Learning & Software',
      'Building Foundations in Python & SQL',
    ],
  },

  socials: {
    github: 'https://github.com/lizanabd',
    linkedin: 'https://www.linkedin.com/in/lizanabdulsalam/',
    leetcode: 'https://leetcode.com/u/lizanabdulsalam/',
  },

  // Optional Form Backend Endpoint (e.g., Formspree: 'https://formspree.io/f/your-id')
  // Leave empty '' to run local validation and display clear setup instructions.
  contactEndpoint: '',

  // Verified & Currently Learning Skills ONLY
  // status options: 'Familiar' | 'Learning'
  skills: [
    {
      category: 'Programming',
      items: [
        {
          name: 'Python',
          status: 'Learning',
          note: 'Core language for logic, scripting, and Applied AI fundamentals.',
        },
        {
          name: 'SQL',
          status: 'Learning',
          note: 'Querying, structuring, and working with relational datasets.',
        },
      ],
    },
    {
      category: 'Web Development',
      items: [
        {
          name: 'HTML',
          status: 'Familiar',
          note: 'Semantic document architecture and accessible page structure.',
        },
        {
          name: 'CSS',
          status: 'Familiar',
          note: 'Responsive layouts, typography, motion, and modern UI styling.',
        },
        {
          name: 'JavaScript',
          status: 'Learning',
          note: 'Interactive browser behavior, DOM logic, and client-side features.',
        },
      ],
    },
    {
      category: 'Database',
      items: [
        {
          name: 'MySQL',
          status: 'Learning',
          note: 'Relational schema design, tables, and structured data management.',
        },
      ],
    },
    {
      category: 'Development Tools',
      items: [
        {
          name: 'Git',
          status: 'Learning',
          note: 'Version control workflows for tracking experiments and revisions.',
        },
        {
          name: 'GitHub',
          status: 'Familiar',
          note: 'Code hosting, documentation, and sharing personal repositories.',
        },
        {
          name: 'VS Code',
          status: 'Familiar',
          note: 'Primary code editor for Python, SQL, and web development.',
        },
      ],
    },
  ],

  // Education & Learning Timeline
  // Add future milestones, completed courses, projects, or internships as new objects.
  journey: [
    {
      period: 'Current · First Year',
      category: 'Undergraduate Education',
      title: 'BCA – Applied AI and Data Analytics',
      institution: 'Jain University, Kochi — School of Future Technology',
      description:
        'Building core foundations in computer science, programming logic, relational databases, and applied artificial intelligence concepts while exploring how to turn technical knowledge into practical digital tools.',
      tags: ['Applied AI', 'Data Analytics', 'Python', 'SQL', 'Web Foundations'],
      showGraduationPlaceholder: true,
    },
  ],

  // Projects — Keep empty [] until real projects are ready for public display.
  // Schema for each future project:
  // {
  //   title: 'Project Name',
  //   shortDescription: 'One-sentence summary of what it solves.',
  //   detailedDescription: 'Expanded technical context and what you learned.',
  //   technologies: ['Python', 'HTML', 'CSS', 'JavaScript'],
  //   thumbnail: 'assets/projects/project-cover.jpg',
  //   githubUrl: 'https://github.com/lizanabd/repo-name',
  //   liveUrl: 'https://your-demo-link.com',
  //   status: 'Completed', // e.g., 'In Progress' | 'Completed' | 'Experiment'
  //   date: 'Month Year'
  // }
  projects: [],

  // Achievements — Keep empty [] until verified milestones exist.
  // Schema for each future achievement:
  // {
  //   title: 'Achievement Title',
  //   category: 'Academic / Competition / Community',
  //   date: 'Month Year',
  //   description: 'Short factual description of the milestone.',
  //   proofImage: 'assets/certificates/proof.jpg', // optional
  //   verificationUrl: 'https://...' // optional
  // }
  achievements: [],

  // Certifications — Keep empty [] until verified certificates exist.
  // Schema for each future certification:
  // {
  //   name: 'Certificate Name',
  //   issuer: 'Issuing Organization',
  //   date: 'Month Year',
  //   image: 'assets/certificates/cert-file.jpg',
  //   verificationUrl: 'https://...'
  // }
  certifications: [],

  // Learning & Extracurricular Activities
  // Section stays automatically hidden while this array is empty [].
  // Schema:
  // {
  //   title: 'Workshop or Event Name',
  //   type: 'Workshop / Seminar / Hackathon / Volunteering',
  //   date: 'Month Year',
  //   description: 'Brief summary of participation or key takeaway.'
  // }
  activities: [],
};

/* ============================================================================
   UTILITIES
============================================================================ */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function padTwo(num) {
  return String(num).padStart(2, '0');
}

/* ============================================================================
   2. INITIAL PRELOADER SEQUENCE
============================================================================ */

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  const percentEl = document.getElementById('preloader-percent');

  if (!preloader) {
    document.body.classList.add('is-ready');
    return;
  }

  if (prefersReducedMotion) {
    preloader.remove();
    document.body.classList.add('is-ready');
    return;
  }

  let progress = 0;
  const duration = 680; // Fast, refined transition without artificial delay
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const ratio = Math.min(elapsed / duration, 1);
    // Smooth ease-out progression
    const eased = 1 - Math.pow(1 - ratio, 3);
    progress = Math.round(eased * 100);

    if (bar) bar.style.width = `${progress}%`;
    if (percentEl) percentEl.textContent = `${padTwo(progress)}%`;

    if (ratio < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        preloader.classList.add('is-done');
        document.body.classList.add('is-ready');
        setTimeout(() => preloader.remove(), 700);
      }, 120);
    }
  }

  requestAnimationFrame(tick);
}

/* ============================================================================
   3. DYNAMIC CONTENT HYDRATION
============================================================================ */

function renderProfileImage() {
  const path = PORTFOLIO_DATA.personal.profileImage.trim();
  const container = document.getElementById('profile-inner');
  if (!path || !container) return;

  const img = new Image();
  img.alt = `${PORTFOLIO_DATA.personal.name} portrait`;
  img.loading = 'lazy';
  img.onload = () => {
    container.innerHTML = '';
    container.appendChild(img);
  };
  img.src = path;
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skills
    .map((group) => {
      const tilesMarkup = group.items
        .map((skill) => {
          const statusKey = skill.status.toLowerCase() === 'familiar' ? 'familiar' : 'learning';
          return `
            <article class="skill-tile" data-spotlight>
              <div class="skill-tile-top">
                <h4 class="skill-name">${escapeHTML(skill.name)}</h4>
                <span class="skill-status skill-status-${statusKey}">${escapeHTML(skill.status)}</span>
              </div>
              <p class="skill-note">${escapeHTML(skill.note)}</p>
            </article>
          `;
        })
        .join('');

      return `
        <div class="skill-group" data-reveal>
          <div class="skill-group-header">
            <h3 class="skill-group-title">${escapeHTML(group.category)}</h3>
            <span class="skill-group-count">${padTwo(group.items.length)} ITEMS</span>
          </div>
          <div class="skill-tiles">${tilesMarkup}</div>
        </div>
      `;
    })
    .join('');
}

function renderJourney() {
  const container = document.getElementById('journey-list');
  if (!container) return;

  const gradYear = PORTFOLIO_DATA.personal.expectedGraduation.trim();

  container.innerHTML = PORTFOLIO_DATA.journey
    .map((entry, idx) => {
      const gradMeta =
        entry.showGraduationPlaceholder && gradYear
          ? `<span class="mono-label">Expected Graduation: ${escapeHTML(gradYear)}</span>`
          : '';

      const tagsMarkup =
        entry.tags && entry.tags.length
          ? `<div class="timeline-tags">${entry.tags
              .map((tag) => `<span class="tag-chip">${escapeHTML(tag)}</span>`)
              .join('')}</div>`
          : '';

      return `
        <article class="timeline-entry" data-reveal style="--reveal-delay: ${idx * 0.1}s">
          <span class="timeline-marker" aria-hidden="true"></span>
          <div class="timeline-meta">
            <span class="timeline-badge">${escapeHTML(entry.period)}</span>
            <span class="mono-label">${escapeHTML(entry.category)}</span>
            ${gradMeta}
          </div>
          <h3 class="timeline-title">${escapeHTML(entry.title)}</h3>
          <p class="timeline-subtitle">${escapeHTML(entry.institution)}</p>
          <p class="timeline-desc">${escapeHTML(entry.description)}</p>
          ${tagsMarkup}
        </article>
      `;
    })
    .join('');
}

function renderProjects() {
  const container = document.getElementById('projects-container');
  const counter = document.getElementById('projects-counter');
  if (!container) return;

  const projects = PORTFOLIO_DATA.projects;
  if (counter) {
    counter.textContent = `${padTwo(projects.length)} PUBLISHED`;
  }

  // Deliberate Empty State when no verified projects exist
  if (!projects.length) {
    container.innerHTML = `
      <div class="empty-showcase" data-reveal>
        <div class="empty-showcase-copy">
          <span class="empty-pill mono-label">WORKBENCH ACTIVE</span>
          <h3 class="empty-heading">Ideas become interesting when you start building them.</h3>
          <p class="empty-text">
            I'm continuously experimenting, learning and developing. Projects will appear here as they take shape.
          </p>
          <a
            href="${escapeHTML(PORTFOLIO_DATA.socials.github)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-secondary"
          >
            <span>Follow Progress on GitHub</span>
            <svg class="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M6 14L14 6M8 6h6v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
        <div class="empty-showcase-visual" aria-hidden="true">
          <div class="blueprint-frame">
            <div class="blueprint-ring"></div>
            <div class="blueprint-core">
              <span class="mono-label">STAGE</span>
              <strong style="font-family: var(--font-display); font-size: 1.05rem;">00 / ∞</strong>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Editorial Project Showcases for Future Entries
  const itemsMarkup = projects
    .map((proj, index) => {
      const techTags = (proj.technologies || [])
        .map((t) => `<span class="tag-chip">${escapeHTML(t)}</span>`)
        .join('');

      const githubBtn = proj.githubUrl
        ? `<a href="${escapeHTML(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Source Code</a>`
        : '';

      const liveBtn = proj.liveUrl
        ? `<a href="${escapeHTML(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo</a>`
        : '';

      return `
        <article class="project-showcase" data-reveal style="--reveal-delay: ${index * 0.08}s">
          <div class="project-media" data-tilt>
            <div class="project-browser-frame">
              <div class="browser-bar" aria-hidden="true">
                <span class="browser-dot"></span>
                <span class="browser-dot"></span>
                <span class="browser-dot"></span>
              </div>
              <div class="project-image-box">
                <img src="${escapeHTML(proj.thumbnail)}" alt="${escapeHTML(proj.title)} preview" loading="lazy" />
              </div>
            </div>
          </div>

          <div class="project-details">
            <div class="project-details-meta">
              <span class="timeline-badge">${escapeHTML(proj.status || 'Project')}</span>
              <span class="mono-label">${escapeHTML(proj.date || '')}</span>
            </div>
            <h3 class="project-title">${escapeHTML(proj.title)}</h3>
            <p class="project-short-desc">${escapeHTML(proj.shortDescription)}</p>
            ${proj.detailedDescription ? `<p class="project-long-desc">${escapeHTML(proj.detailedDescription)}</p>` : ''}
            <div class="project-tech-list">${techTags}</div>
            <div class="project-links">${liveBtn}${githubBtn}</div>
          </div>
        </article>
      `;
    })
    .join('');

  container.innerHTML = `<div class="projects-showcase-list">${itemsMarkup}</div>`;
}

function renderAchievements() {
  const container = document.getElementById('achievements-container');
  const counter = document.getElementById('achievements-counter');
  if (!container) return;

  const list = PORTFOLIO_DATA.achievements;
  if (counter) counter.textContent = `${padTwo(list.length)} RECORDED`;

  if (!list.length) {
    container.innerHTML = `
      <div class="compact-empty-state">
        <div class="compact-empty-copy">
          <div class="compact-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M12 3l2.4 5.2L20 9l-4 4 1 5.8L12 16l-5 2.8 1-5.8-4-4 5.6-.8L12 3z" stroke-linejoin="round" />
            </svg>
          </div>
          <p class="compact-empty-text">
            Every milestone starts with a first step. This space will grow with the journey.
          </p>
        </div>
        <span class="mono-label">ARCHIVE READY</span>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="records-grid">${list
    .map((item, idx) => {
      const verifyLink = item.verificationUrl
        ? `<a href="${escapeHTML(item.verificationUrl)}" target="_blank" rel="noopener noreferrer" class="cert-preview-trigger">Verify</a>`
        : '';

      const proofBtn = item.proofImage
        ? `<button type="button" class="cert-preview-trigger" data-open-achievement="${idx}">View Proof</button>`
        : '';

      return `
        <article class="record-card" data-tilt>
          <div>
            <span class="mono-label">${escapeHTML(item.category || 'Milestone')}</span>
            <h4 class="record-card-title">${escapeHTML(item.title)}</h4>
            <p class="record-card-desc">${escapeHTML(item.description)}</p>
          </div>
          <div class="record-card-footer">
            <span class="mono-label">${escapeHTML(item.date || '')}</span>
            <div style="display:flex; gap:1rem;">${proofBtn}${verifyLink}</div>
          </div>
        </article>
      `;
    })
    .join('')}</div>`;
}

function renderCertifications() {
  const container = document.getElementById('certifications-container');
  const counter = document.getElementById('certifications-counter');
  if (!container) return;

  const list = PORTFOLIO_DATA.certifications;
  if (counter) counter.textContent = `${padTwo(list.length)} RECORDED`;

  if (!list.length) {
    container.innerHTML = `
      <div class="compact-empty-state">
        <div class="compact-empty-copy">
          <div class="compact-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <rect x="4" y="5" width="16" height="14" rx="2" />
              <path d="M8 10h8M8 14h5" stroke-linecap="round" />
            </svg>
          </div>
          <p class="compact-empty-text">
            Verified technical certifications and completed coursework credentials will be archived here with interactive preview support.
          </p>
        </div>
        <span class="mono-label">MODAL PREVIEW READY</span>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="records-grid">${list
    .map(
      (cert, idx) => `
        <article class="record-card" data-tilt>
          <div>
            <span class="mono-label">${escapeHTML(cert.issuer)}</span>
            <h4 class="record-card-title">${escapeHTML(cert.name)}</h4>
          </div>
          <div class="record-card-footer">
            <span class="mono-label">${escapeHTML(cert.date)}</span>
            <button type="button" class="cert-preview-trigger" data-open-cert="${idx}">
              Preview Certificate
            </button>
          </div>
        </article>
      `
    )
    .join('')}</div>`;
}

function renderActivities() {
  const section = document.getElementById('activities');
  const container = document.getElementById('activities-container');
  if (!section || !container) return;

  const list = PORTFOLIO_DATA.activities;
  if (!list.length) {
    section.hidden = true;
    return;
  }

  section.hidden = false;
  container.innerHTML = list
    .map(
      (item) => `
        <article class="record-card" data-reveal>
          <div>
            <span class="mono-label">${escapeHTML(item.type)}</span>
            <h4 class="record-card-title">${escapeHTML(item.title)}</h4>
            <p class="record-card-desc">${escapeHTML(item.description)}</p>
          </div>
          <div class="record-card-footer">
            <span class="mono-label">${escapeHTML(item.date)}</span>
          </div>
        </article>
      `
    )
    .join('');
}

function initDynamicContent() {
  renderProfileImage();
  renderSkills();
  renderJourney();
  renderProjects();
  renderAchievements();
  renderCertifications();
  renderActivities();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ============================================================================
   4. NAVIGATION, MOBILE DRAWER & ACTIVE SECTION TRACKING
============================================================================ */

function initNavigation() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('mobile-close-btn');
  const backdrop = document.getElementById('mobile-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function openDrawer() {
    if (!drawer || !menuToggle) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    if (!drawer || !menuToggle) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  mobileLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // Scroll glass state + progress hairline
  let ticking = false;
  function updateOnScroll() {
    const scrollTop = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 32);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    updateTimelineLine();
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // Active Navigation Spy via IntersectionObserver
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((sec) => {
    if (!sec.hidden) navObserver.observe(sec);
  });
}

function updateTimelineLine() {
  const rail = document.querySelector('.timeline-wrapper');
  const progress = document.getElementById('timeline-progress');
  if (!rail || !progress) return;

  const rect = rail.getBoundingClientRect();
  const viewH = window.innerHeight;
  const start = viewH * 0.78;
  const pct = Math.max(0, Math.min(((start - rect.top) / rect.height) * 100, 100));
  progress.style.height = `${pct}%`;
}

/* ============================================================================
   5. HERO TYPING EFFECT
============================================================================ */

function initTypingEffect() {
  const target = document.getElementById('hero-typing-text');
  const phrases = PORTFOLIO_DATA.personal.typingRoles;
  if (!target || !phrases.length || prefersReducedMotion) return;

  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let deleting = false;

  function loop() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      charIdx += 1;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(loop, 2400);
        return;
      }
      setTimeout(loop, 48);
    } else {
      charIdx -= 1;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(loop, 360);
        return;
      }
      setTimeout(loop, 26);
    }
  }

  setTimeout(() => {
    deleting = true;
    loop();
  }, 2600);
}

/* ============================================================================
   6. HERO PARTICLE CANVAS (PERFORMANCE-OPTIMIZED)
============================================================================ */

function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const hero = document.getElementById('home');
  if (!canvas || !hero || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];
  let isVisible = true;
  let animId = null;

  const mouse = { x: null, y: null };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.offsetWidth;
    height = hero.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fewer particles on mobile for smooth battery & frame rate
    const count = width < 768 ? 24 : 52;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.7,
    }));
  }

  function draw() {
    if (!isVisible) return;
    ctx.clearRect(0, 0, width, height);

    const maxDist = width < 768 ? 95 : 135;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(184, 199, 255, 0.45)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(120, 149, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      if (mouse.x !== null && isFinePointer) {
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 140) {
          const alpha = (1 - md / 140) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(draw);
  }

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  hero.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Pause rendering when hero scrolls out of view
  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
    if (isVisible) {
      cancelAnimationFrame(animId);
      draw();
    } else {
      cancelAnimationFrame(animId);
    }
  });
  observer.observe(hero);

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* ============================================================================
   7. MOUSE-RESPONSIVE 3D HERO STAGE
============================================================================ */

function initHero3DScene() {
  const hero = document.getElementById('home');
  const pivot = document.getElementById('hero-scene-pivot');
  if (!hero || !pivot || !isFinePointer || prefersReducedMotion) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetY = nx * 24;
    targetX = -ny * 20;
  });

  hero.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
  });

  function animatePivot() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    pivot.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
    requestAnimationFrame(animatePivot);
  }

  requestAnimationFrame(animatePivot);
}

/* ============================================================================
   8. SCROLL REVEALS, 3D CARD TILT & MAGNETIC BUTTONS
============================================================================ */

function initScrollReveals() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function initInteractiveSurfaces() {
  if (!isFinePointer || prefersReducedMotion) return;

  // 3D Card Tilt
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-2px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Subtle Spotlight Glow on Skill Tiles
  document.querySelectorAll('[data-spotlight]').forEach((tile) => {
    tile.addEventListener('mousemove', (e) => {
      const rect = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      tile.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Magnetic Buttons
  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ============================================================================
   9. CUSTOM DESKTOP CURSOR
============================================================================ */

function initCustomCursor() {
  if (!isFinePointer || prefersReducedMotion) return;

  const cursor = document.getElementById('custom-cursor');
  const dot = cursor?.querySelector('.cursor-dot');
  const ring = cursor?.querySelector('.cursor-ring');
  if (!cursor || !dot || !ring) return;

  let mx = -100;
  let my = -100;
  let rx = -100;
  let ry = -100;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.classList.add('is-visible');
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
  });

  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, input, textarea, [data-tilt]');
    cursor.classList.toggle('is-hover', Boolean(interactive));
  });

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* ============================================================================
   10. CERTIFICATE & PROOF PREVIEW MODAL
============================================================================ */

function initCertificateModal() {
  const modal = document.getElementById('certificate-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const issuerEl = document.getElementById('modal-cert-issuer');
  const titleEl = document.getElementById('modal-cert-title');
  const dateEl = document.getElementById('modal-cert-date');
  const imgWrap = document.getElementById('modal-image-wrap');
  const linkEl = document.getElementById('modal-cert-link');

  if (!modal) return;

  let lastFocusedElement = null;

  function openModal({ title, issuer, date, image, verificationUrl }) {
    lastFocusedElement = document.activeElement;
    if (issuerEl) issuerEl.textContent = issuer || 'CREDENTIAL';
    if (titleEl) titleEl.textContent = title || 'Preview';
    if (dateEl) dateEl.textContent = date || '';

    if (imgWrap) {
      imgWrap.innerHTML = image
        ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(title)}" />`
        : `<p class="mono-label" style="padding:2rem;">No preview image attached.</p>`;
    }

    if (linkEl) {
      if (verificationUrl) {
        linkEl.href = verificationUrl;
        linkEl.hidden = false;
      } else {
        linkEl.hidden = true;
      }
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    closeBtn?.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const certBtn = e.target.closest('[data-open-cert]');
    if (certBtn) {
      const cert = PORTFOLIO_DATA.certifications[Number(certBtn.dataset.openCert)];
      if (cert) {
        openModal({
          title: cert.name,
          issuer: cert.issuer,
          date: cert.date,
          image: cert.image,
          verificationUrl: cert.verificationUrl,
        });
      }
    }

    const achBtn = e.target.closest('[data-open-achievement]');
    if (achBtn) {
      const item = PORTFOLIO_DATA.achievements[Number(achBtn.dataset.openAchievement)];
      if (item) {
        openModal({
          title: item.title,
          issuer: item.category || 'Achievement',
          date: item.date,
          image: item.proofImage,
          verificationUrl: item.verificationUrl,
        });
      }
    }
  });

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* ============================================================================
   11. CONTACT FORM VALIDATION & COPY EMAIL
============================================================================ */

function initContactSection() {
  // Copy Email Button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
        copyLabel.textContent = 'Copied to clipboard';
        setTimeout(() => {
          copyLabel.textContent = 'Copy email address';
        }, 2200);
      } catch {
        copyLabel.textContent = PORTFOLIO_DATA.personal.email;
      }
    });
  }

  // Contact Form
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit');
  if (!form || !statusBox) return;

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('error-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('error-email'),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('error-subject'),
      validate: (v) => (v.trim().length >= 3 ? '' : 'Please add a brief subject line.'),
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('error-message'),
      validate: (v) =>
        v.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).',
    },
  };

  Object.values(fields).forEach(({ input, error, validate }) => {
    input?.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        const msg = validate(input.value);
        error.textContent = msg;
        input.classList.toggle('is-invalid', Boolean(msg));
      }
    });
  });

  function showStatus(type, html) {
    statusBox.className = `form-status is-${type}`;
    statusBox.innerHTML = html;
    statusBox.hidden = false;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;

    Object.values(fields).forEach(({ input, error, validate }) => {
      const msg = validate(input.value);
      error.textContent = msg;
      input.classList.toggle('is-invalid', Boolean(msg));
      if (msg) isValid = false;
    });

    if (!isValid) {
      showStatus('error', 'Please review the highlighted fields before submitting.');
      return;
    }

    const endpoint = PORTFOLIO_DATA.contactEndpoint.trim();

    // Honest behavior when no backend is configured
    if (!endpoint) {
      const subjectEncoded = encodeURIComponent(fields.subject.input.value.trim());
      const bodyEncoded = encodeURIComponent(
        `Hi Lizan,

${fields.message.input.value.trim()}

— ${fields.name.input.value.trim()} (${fields.email.input.value.trim()})`
      );
      const mailtoHref = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

      showStatus(
        'info',
        `<strong>Form validated successfully.</strong> Direct submission requires a configured backend or form service (such as Formspree or Web3Forms) in <code>js/script.js</code>. Until then, you can <a href="${mailtoHref}">open this message in your email app</a> to send it directly.`
      );
      return;
    }

    // Real submission when backend endpoint is configured
    try {
      submitBtn.disabled = true;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.input.value.trim(),
          email: fields.email.input.value.trim(),
          subject: fields.subject.input.value.trim(),
          message: fields.message.input.value.trim(),
        }),
      });

      if (!response.ok) throw new Error('Request failed');

      form.reset();
      showStatus('success', 'Thank you—your message has been delivered successfully.');
    } catch {
      showStatus(
        'error',
        `Something went wrong while sending your message. Please email directly at <a href="mailto:${PORTFOLIO_DATA.personal.email}">${PORTFOLIO_DATA.personal.email}</a>.`
      );
    } finally {
      submitBtn.disabled = false;
    }
  });
}

/* ============================================================================
   12. BACK TO TOP
============================================================================ */

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* ============================================================================
   INITIALIZE APPLICATION
============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initDynamicContent();
  initPreloader();
  initNavigation();
  initTypingEffect();
  initHeroCanvas();
  initHero3DScene();
  initScrollReveals();
  initInteractiveSurfaces();
  initCustomCursor();
  initCertificateModal();
  initContactSection();
  initBackToTop();
});
