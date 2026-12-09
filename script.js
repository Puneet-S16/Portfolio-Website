/* ==========================================================================
   Puneet Singh — Portfolio Scroll 3D Engine & Interactivity
   Zero external dependencies · Respects prefers-reduced-motion
   ========================================================================== */

const PROJECTS = {
  rescuebite: {
    name: 'RescueBite',
    year: '2024–25',
    summary:
      'Full-stack food rescue platform connecting food donors with volunteers using priority-based matching to reduce food wastage.',
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'Leaflet', 'JavaScript'],
    repoUrl: 'https://github.com/Puneet-S16/RescueBite',
    liveUrl: 'https://puneet-s16.github.io/RescueBite/',
    liveNote: '',
    images: [
      {
        src: './assets/images/rescuebite-desktop-home.webp',
        label: 'Desktop — Home',
        alt: 'RescueBite live desktop landing page showing Surplus Food hero, quick action buttons, and impact stat cards.',
        caption: 'Live site screenshot (Desktop 1440×900) — Landing page'
      },
      {
        src: './assets/images/rescuebite-desktop-donate.webp',
        label: 'Desktop — Donate Food',
        alt: 'RescueBite live desktop Donate Surplus Food form with food type, quantity, expiry time, and location fields.',
        caption: 'Live site screenshot (Desktop 1440×900) — Donate Surplus Food form'
      },
      {
        src: './assets/images/rescuebite-desktop-volunteer.webp',
        label: 'Desktop — Volunteer',
        alt: 'RescueBite live desktop Volunteer Details onboarding form for delivery coordination.',
        caption: 'Live site screenshot (Desktop 1440×900) — Volunteer Details form'
      },
      {
        src: './assets/images/rescuebite-mobile-home.webp',
        label: 'Mobile — Home',
        alt: 'RescueBite live mobile landing page showing stacked navigation and food rescue actions.',
        caption: 'Live site screenshot (Mobile 390×844) — Landing page'
      }
    ]
  },
  orbitguard: {
    name: 'OrbitGuard',
    year: '2024–25',
    summary:
      'Real-time satellite collision prediction using Celestrak TLE data, 24-hour orbital ephemeris APIs, and 3D Earth visualization.',
    stack: ['Python', 'FastAPI', 'Skyfield', 'React', 'Vite', 'CesiumJS'],
    repoUrl: 'https://github.com/Puneet-S16/OrbitGuard',
    liveUrl: '',
    liveNote: 'Live demo backend is currently offline; UI previews illustrate the README specification.',
    images: [
      {
        src: './assets/images/orbitguard-desktop.webp',
        label: 'Desktop — UI Preview',
        alt: 'OrbitGuard desktop interface preview showing a 3D Earth globe with satellite orbital paths, NORAD ID inputs, and collision risk assessment.',
        caption: 'UI preview (Desktop) — 3D orbital trajectories & collision risk analyzer'
      },
      {
        src: './assets/images/orbitguard-mobile.webp',
        label: 'Mobile — UI Preview',
        alt: 'OrbitGuard mobile interface preview showing a 3D Earth globe and stacked collision warning cards.',
        caption: 'UI preview (Mobile) — Orbital tracking & collision warning view'
      }
    ]
  },
  recommender: {
    name: 'Conversational Recommender System',
    year: '2025',
    summary:
      'Multi-stage e-commerce recommender combining collaborative filtering, FAISS vector retrieval, XGBoost re-ranking, and natural-language chat via Ollama.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'Ollama', 'LangChain', 'FAISS', 'XGBoost'],
    repoUrl: 'https://github.com/Puneet-S16/Conversational-Recommender-System',
    liveUrl: '',
    liveNote: 'Local FastAPI + Streamlit project (no hosted URL); UI previews illustrate the README specification.',
    images: [
      {
        src: './assets/images/recommender-desktop.webp',
        label: 'Desktop — UI Preview',
        alt: 'Conversational Recommender System desktop preview showing hybrid retrieval settings sidebar and ranked product recommendation chat.',
        caption: 'UI preview (Desktop) — Streamlit + FastAPI hybrid retrieval dashboard'
      },
      {
        src: './assets/images/recommender-mobile.webp',
        label: 'Mobile — UI Preview',
        alt: 'Conversational Recommender System mobile preview showing natural-language query and ranked product match cards.',
        caption: 'UI preview (Mobile) — Conversational product recommendation flow'
      }
    ]
  }
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function initPortfolio() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!prefersReducedMotion.matches) {
    document.documentElement.classList.add('js-enhanced');
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('is-open', !expanded);
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
      });
    });
  }

  /* ------------------------------------------------------------------------
     1b. Full-Page Liquid Metaball Reveal Engine (7 Spring-Coupled Blobs)
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector('.site-header');
  const footerEl = document.getElementById('contact');
  const introStage = document.getElementById('intro-stage');
  const introCard = document.getElementById('intro-blueprint-card');
  const liquidMask = document.getElementById('liquid-reveal-mask');
  const blobNodes = Array.from(document.querySelectorAll('.liquid-blob'));

  if (introCard && liquidMask && blobNodes.length) {
    let pointerActive = false;
    let targetX = -300;
    let targetY = -300;
    let prevX = -300;
    let prevY = -300;
    let velocity = 0;

    // 7 staggered blobs for fluid mercury/liquid stretch & trail
    const baseRadii = [118, 96, 80, 68, 56, 46, 36];
    const followSpeeds = [0.24, 0.17, 0.13, 0.10, 0.08, 0.065, 0.05];
    const blobs = blobNodes.map((_, i) => ({
      x: -300,
      y: -300,
      r: 0,
      baseR: baseRadii[i] || 40,
      speed: followSpeeds[i] || 0.08
    }));

    function syncMaskSize() {
      const rect = introCard.getBoundingClientRect();
      liquidMask.setAttribute('width', String(Math.ceil(rect.width)));
      liquidMask.setAttribute('height', String(Math.ceil(rect.height)));
    }
    syncMaskSize();
    window.addEventListener('resize', syncMaskSize, { passive: true });

    function setPointer(clientX, clientY) {
      if (prefersReducedMotion.matches) return;
      const rect = introCard.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (!pointerActive) {
        blobs.forEach((b) => { b.x = x; b.y = y; });
        prevX = x;
        prevY = y;
      }
      targetX = x;
      targetY = y;
      pointerActive = true;
    }

    introCard.addEventListener('pointermove', (e) => setPointer(e.clientX, e.clientY));
    introCard.addEventListener('pointerdown', (e) => setPointer(e.clientX, e.clientY));
    introCard.addEventListener('pointerleave', () => { pointerActive = false; });

    introCard.addEventListener('focus', () => {
      if (prefersReducedMotion.matches) return;
      const rect = introCard.getBoundingClientRect();
      setPointer(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5);
    });
    introCard.addEventListener('blur', () => { pointerActive = false; });

    let timeTick = 0;
    function animateLiquid() {
      timeTick += 0.045;
      const dx = targetX - prevX;
      const dy = targetY - prevY;
      const speed = Math.hypot(dx, dy);
      velocity += (clamp(speed, 0, 55) - velocity) * 0.16;
      prevX = targetX;
      prevY = targetY;

      const isMobile = window.innerWidth <= 768;
      const scaleFactor = isMobile ? 0.68 : 1;

      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];
        const leaderX = i === 0 ? targetX : blobs[i - 1].x;
        const leaderY = i === 0 ? targetY : blobs[i - 1].y;

        // Organic fluid wobble so the silhouette feels liquid even when pausing
        const wobbleX = pointerActive ? Math.cos(timeTick * (1.1 + i * 0.18) + i * 1.4) * (10 + i * 3) : 0;
        const wobbleY = pointerActive ? Math.sin(timeTick * (1.3 + i * 0.15) + i * 1.1) * (10 + i * 3) : 0;

        b.x += (leaderX + wobbleX - b.x) * b.speed;
        b.y += (leaderY + wobbleY - b.y) * b.speed;

        const targetR = pointerActive
          ? (b.baseR + (i === 0 ? velocity * 0.65 : velocity * 0.35)) * scaleFactor
          : 0;
        b.r += (targetR - b.r) * (pointerActive ? 0.18 : 0.14);

        const node = blobNodes[i];
        node.setAttribute('cx', b.x.toFixed(1));
        node.setAttribute('cy', b.y.toFixed(1));
        node.setAttribute('r', Math.max(0, b.r).toFixed(1));
      }

      if (!prefersReducedMotion.matches) {
        window.requestAnimationFrame(animateLiquid);
      }
    }

    if (!prefersReducedMotion.matches) {
      window.requestAnimationFrame(animateLiquid);
    }
  }

  /* ------------------------------------------------------------------------
     2. Interactive Hero Spotlight Reveal Mask + 3D Tilt (Video 00:00 - 00:08)
     ------------------------------------------------------------------------ */
  const heroPlate = document.getElementById('hero-plate');
  if (heroPlate) {
    heroPlate.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion.matches) return;
      const rect = heroPlate.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -10;
      const ry = ((x / rect.width) - 0.5) * 12;

      heroPlate.style.setProperty('--mx', `${x.toFixed(1)}px`);
      heroPlate.style.setProperty('--my', `${y.toFixed(1)}px`);
      heroPlate.classList.add('is-hovering');
      heroPlate.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    heroPlate.addEventListener('pointerleave', () => {
      heroPlate.classList.remove('is-hovering');
      heroPlate.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive 3D Perspective Tilt on Project Gallery Cards
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion.matches) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  /* ------------------------------------------------------------------------
     4. Neon-Lime Block Wipe Reveals on Scroll (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const wipeEls = Array.from(document.querySelectorAll('.lime-wipe'));
  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    wipeEls.forEach((el) => observer.observe(el));
  } else {
    wipeEls.forEach((el) => el.classList.add('is-revealed'));
  }

  /* ------------------------------------------------------------------------
     5. Scroll-Driven 3D Engine (Hero Recession, Opposite Marquees,
        Signature Stroke Draw, and Depth Parallax Cards)
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const heroSection = document.getElementById('hero-section');
  const heroStage = document.getElementById('hero-stage');
  const kineticBand = document.getElementById('kinetic-band');
  const marqueeLeft = document.getElementById('marquee-left');
  const marqueeRight = document.getElementById('marquee-right');
  const sigPath = document.getElementById('scroll-signature-path');
  const parallaxCards = Array.from(document.querySelectorAll('[data-parallax-speed]'));

  let sigLength = 0;
  if (sigPath && typeof sigPath.getTotalLength === 'function') {
    sigLength = sigPath.getTotalLength();
    sigPath.style.strokeDasharray = `${sigLength}`;
    sigPath.style.strokeDashoffset = prefersReducedMotion.matches ? '0' : `${sigLength}`;
  }

  let ticking = false;

  function updateScrollEffects() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const totalProgress = clamp(scrollY / docHeight, 0, 1);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${totalProgress.toFixed(4)})`;
    }

    if (prefersReducedMotion.matches) {
      if (sigPath) sigPath.style.strokeDashoffset = '0';
      return;
    }

    // Smart 3-zone header: hidden on opening PS stage, visible through dashboard, hides just before footer
    if (siteHeader && introStage) {
      const pastIntro = scrollY > introStage.offsetHeight * 0.52;
      let nearFooter = false;
      if (footerEl) {
        nearFooter = footerEl.getBoundingClientRect().top < window.innerHeight * 0.85;
      }
      siteHeader.classList.toggle('is-visible', pastIntro && !nearFooter);
    }

    // Full-page opening blueprint card rounds corners and shrinks into thin 3D plane on scroll
    if (introStage && introCard) {
      const iRect = introStage.getBoundingClientRect();
      const iProg = clamp(-iRect.top / Math.max(1, iRect.height * 0.85), 0, 1);
      const scaleX = 1 - iProg * 0.22;
      const scaleY = 1 - iProg * 0.44;
      const rotX = iProg * 14;
      const ty = iProg * 48;
      const op = 1 - iProg * 0.84;
      const radiusPx = Math.min(24, iProg * 48);
      introCard.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg)`;
      introCard.style.opacity = op.toFixed(3);
      introCard.style.borderRadius = `${radiusPx.toFixed(1)}px`;
    }

    // Hero 3D zoom-out & tilt on scroll (Video 00:08 - 00:09)
    if (heroSection && heroStage) {
      const hRect = heroSection.getBoundingClientRect();
      const progress = clamp(-hRect.top / Math.max(1, hRect.height), 0, 1);
      const scale = 1 - progress * 0.08;
      const rotX = progress * 6;
      const ty = progress * 24;
      heroStage.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg)`;
    }

    // Kinetic band opposite marquees + scroll-drawn SVG signature (Video 00:09 - 00:11)
    if (kineticBand) {
      const kRect = kineticBand.getBoundingClientRect();
      const vh = window.innerHeight;
      const kProgress = clamp((vh - kRect.top) / (vh + kRect.height), 0, 1);
      const shift = (kProgress - 0.5) * 260;

      if (marqueeLeft) {
        marqueeLeft.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0, 0)`;
      }
      if (marqueeRight) {
        marqueeRight.style.transform = `translate3d(${(shift - 120).toFixed(1)}px, 0, 0)`;
      }
      if (sigPath && sigLength > 0) {
        const drawProgress = clamp((kProgress - 0.12) / 0.52, 0, 1);
        sigPath.style.strokeDashoffset = `${(sigLength * (1 - drawProgress)).toFixed(1)}`;
      }
    }

    // 3D depth parallax on Experience & Skills cards (Video 00:13 - 00:16)
    const vh = window.innerHeight;
    const isNarrow = window.innerWidth <= 768;
    parallaxCards.forEach((el) => {
      if (isNarrow) {
        el.style.transform = 'none';
        return;
      }
      const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0;
      const rect = el.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
      const ty = clamp(centerOffset * speed * 42, -32, 32);
      const rx = clamp(centerOffset * speed * -3.5, -4, 4);
      el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg)`;
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollEffects);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     5b. Certifications Fanned Arc Carousel (Click, Buttons, Touch Swipe, Zoom)
     ------------------------------------------------------------------------ */
  const certCards = Array.from(document.querySelectorAll('.cert-arc-card'));
  const certPrev = document.getElementById('cert-prev');
  const certNext = document.getElementById('cert-next');
  const certCounter = document.getElementById('cert-counter');
  const certStage = document.getElementById('cert-stage');
  let activeCertIndex = 1; // Start with card 2 centered so both left & right fanned neighbors are immediately visible

  function renderCertCarousel(index) {
    const total = certCards.length;
    if (!total) return;
    activeCertIndex = ((index % total) + total) % total;

    certCards.forEach((card, i) => {
      let diff = i - activeCertIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      if (diff === 0) {
        card.setAttribute('data-offset', '0');
        card.setAttribute('aria-hidden', 'false');
      } else if (diff === -1) {
        card.setAttribute('data-offset', '-1');
        card.setAttribute('aria-hidden', 'false');
      } else if (diff === 1) {
        card.setAttribute('data-offset', '1');
        card.setAttribute('aria-hidden', 'false');
      } else if (diff === -2) {
        card.setAttribute('data-offset', '-2');
        card.setAttribute('aria-hidden', 'true');
      } else if (diff === 2) {
        card.setAttribute('data-offset', '2');
        card.setAttribute('aria-hidden', 'true');
      } else if (diff < -2) {
        card.setAttribute('data-offset', 'hidden-left');
        card.setAttribute('aria-hidden', 'true');
      } else {
        card.setAttribute('data-offset', 'hidden-right');
        card.setAttribute('aria-hidden', 'true');
      }
    });

    if (certCounter) {
      const curr = String(activeCertIndex + 1).padStart(2, '0');
      const tot = String(total).padStart(2, '0');
      certCounter.textContent = `${curr} / ${tot}`;
    }
  }

  if (certPrev) certPrev.addEventListener('click', () => renderCertCarousel(activeCertIndex - 1));
  if (certNext) certNext.addEventListener('click', () => renderCertCarousel(activeCertIndex + 1));

  certCards.forEach((card, idx) => {
    card.addEventListener('click', (e) => {
      if (card.getAttribute('data-offset') !== '0') {
        e.preventDefault();
        renderCertCarousel(idx);
      }
    });
  });

  if (certStage) {
    let touchStartX = 0;
    certStage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    certStage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 42) {
        renderCertCarousel(dx < 0 ? activeCertIndex + 1 : activeCertIndex - 1);
      }
    }, { passive: true });
  }

  renderCertCarousel(activeCertIndex);

  /* ------------------------------------------------------------------------
     6. 3D Stacked Showcase Deck (Video 00:21 - 00:22)
     ------------------------------------------------------------------------ */
  const deckCards = Array.from(document.querySelectorAll('.deck-card'));
  const deckDots = Array.from(document.querySelectorAll('.deck-dot'));
  const deckPrev = document.getElementById('deck-prev');
  const deckNext = document.getElementById('deck-next');
  let activeDeckIndex = 0;

  function renderDeck(index) {
    if (!deckCards.length) return;
    activeDeckIndex = (index + deckCards.length) % deckCards.length;

    deckCards.forEach((card, i) => {
      const diff = (i - activeDeckIndex + deckCards.length) % deckCards.length;
      if (diff === 0) {
        card.setAttribute('data-pos', '0');
        card.setAttribute('aria-hidden', 'false');
      } else if (diff === 1) {
        card.setAttribute('data-pos', '1');
        card.setAttribute('aria-hidden', 'true');
      } else if (diff === 2) {
        card.setAttribute('data-pos', '2');
        card.setAttribute('aria-hidden', 'true');
      } else {
        card.setAttribute('data-pos', 'prev');
        card.setAttribute('aria-hidden', 'true');
      }
    });

    deckDots.forEach((dot, i) => {
      dot.setAttribute('aria-selected', String(i === activeDeckIndex));
    });
  }

  if (deckPrev) deckPrev.addEventListener('click', () => renderDeck(activeDeckIndex - 1));
  if (deckNext) deckNext.addEventListener('click', () => renderDeck(activeDeckIndex + 1));

  deckDots.forEach((dot, i) => {
    dot.addEventListener('click', () => renderDeck(i));
  });

  deckCards.forEach((card) => {
    card.addEventListener('click', () => {
      if (card.getAttribute('data-pos') === '0') {
        const projKey = card.getAttribute('data-open-project');
        if (projKey) openProjectModal(projKey, card);
      } else {
        renderDeck(activeDeckIndex + 1);
      }
    });
  });

  renderDeck(0);

  /* ------------------------------------------------------------------------
     6b. Staggered Kinetic Letter-Roll on Footer Links & CTA (Video 00:02-09)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion.matches) {
    document.querySelectorAll('.kinetic-link').forEach((el) => {
      const text = el.textContent.trim();
      if (!text) return;
      if (!el.getAttribute('aria-label')) {
        el.setAttribute('aria-label', text);
      }
      el.innerHTML = '';
      Array.from(text).forEach((ch, idx) => {
        const slot = document.createElement('span');
        slot.className = 'k-char';
        slot.setAttribute('aria-hidden', 'true');
        slot.style.setProperty('--i', String(idx));

        const displayCh = ch === ' ' ? '\u00A0' : ch;
        const top = document.createElement('span');
        top.className = 'k-char-top';
        top.textContent = displayCh;

        const bot = document.createElement('span');
        bot.className = 'k-char-bot';
        bot.textContent = displayCh;

        slot.appendChild(top);
        slot.appendChild(bot);
        el.appendChild(slot);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Accessible Project Screenshot Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalYear = document.getElementById('modal-year');
  const modalImg = document.getElementById('modal-image');
  const modalCaption = document.getElementById('modal-caption');
  const modalThumbs = document.getElementById('modal-thumbs');
  const modalSummary = document.getElementById('modal-summary');
  const modalNote = document.getElementById('modal-note');
  const modalStack = document.getElementById('modal-stack');
  const modalActions = document.getElementById('modal-actions');
  const closeBtn = document.getElementById('modal-close');

  if (!modal) return;

  let activeProjectKey = null;
  let activeImageIndex = 0;
  let lastFocusedTrigger = null;

  function renderSlide(project, index) {
    activeImageIndex = index;
    const item = project.images[index];
    modalImg.src = item.src;
    modalImg.alt = item.alt;
    modalCaption.textContent = item.caption;

    modalThumbs.querySelectorAll('.thumb-btn').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === index));
    });
  }

  function openProjectModal(projectKey, triggerEl) {
    const project = PROJECTS[projectKey];
    if (!project) return;

    activeProjectKey = projectKey;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalTitle.textContent = project.name;
    modalYear.textContent = project.year;
    modalSummary.textContent = project.summary;

    if (project.liveNote) {
      modalNote.textContent = project.liveNote;
      modalNote.hidden = false;
    } else {
      modalNote.textContent = '';
      modalNote.hidden = true;
    }

    modalStack.innerHTML = '';
    project.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'project-tag label-text';
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalThumbs.innerHTML = '';
    project.images.forEach((img, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'thumb-btn label-text';
      btn.textContent = img.label;
      btn.setAttribute('aria-pressed', String(idx === 0));
      btn.addEventListener('click', () => renderSlide(project, idx));
      modalThumbs.appendChild(btn);
    });

    modalActions.innerHTML = '';
    if (project.liveUrl) {
      const liveLink = document.createElement('a');
      liveLink.className = 'btn-primary';
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.textContent = 'Live Demo ↗';
      modalActions.appendChild(liveLink);
    }

    const repoLink = document.createElement('a');
    repoLink.className = project.liveUrl ? 'btn-outline' : 'btn-primary';
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.textContent = 'GitHub Repo ↗';
    modalActions.appendChild(repoLink);

    renderSlide(project, 0);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeProjectModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    activeProjectKey = null;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-project]').forEach((card) => {
    card.addEventListener('click', () => {
      openProjectModal(card.getAttribute('data-project'), card);
    });
  });


  document.querySelectorAll('[data-cert-zoom]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.cert-arc-card');
      if (card && card.getAttribute('data-offset') !== '0') return;
      e.stopPropagation();
      const src = btn.getAttribute('data-cert-zoom');
      const title = btn.getAttribute('data-cert-title') || 'Certificate';
      const verifyHref = card ? card.querySelector('.cert-verify-link')?.getAttribute('href') : '';

      activeProjectKey = null;
      lastFocusedTrigger = btn;
      modalTitle.textContent = title.split(' — ')[0];
      modalYear.textContent = title.split(' — ')[1] || 'Verified Credential';
      modalImg.src = src;
      modalImg.alt = title;
      modalCaption.textContent = 'Official Coursera Course Certificate';
      modalSummary.textContent = card ? (card.querySelector('.cert-card-desc')?.textContent || '') : '';
      modalNote.hidden = true;
      modalStack.innerHTML = '';
      modalThumbs.innerHTML = '';
      modalActions.innerHTML = '';
      if (verifyHref) {
        const a = document.createElement('a');
        a.className = 'btn-primary';
        a.href = verifyHref;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'Verify on Coursera ↗';
        modalActions.appendChild(a);
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener('click', closeProjectModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') {
      closeProjectModal();
      return;
    }
    if (!activeProjectKey) return;
    const project = PROJECTS[activeProjectKey];
    if (event.key === 'ArrowRight') {
      renderSlide(project, (activeImageIndex + 1) % project.images.length);
    } else if (event.key === 'ArrowLeft') {
      renderSlide(project, (activeImageIndex - 1 + project.images.length) % project.images.length);
    }
  });
}

document.addEventListener('DOMContentLoaded', initPortfolio);
