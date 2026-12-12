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
  initKnightPreloader();
  initCrownParticleHologram();
  initSkillsBounce();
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
    let targetX = -300;
    let targetY = -300;
    let prevX = -300;
    let prevY = -300;
    let velocity = 0;
    let pointerActive = false;
    let lastPointerMove = 0;
    let initialized = false;

    // 7 staggered blobs for fluid mercury/liquid droplet stretch & trail
    const blobs = [
      { x: -300, y: -300, r: 0, baseR: 138, speed: 0.28 },
      { x: -300, y: -300, r: 0, baseR: 112, speed: 0.19 },
      { x: -300, y: -300, r: 0, baseR: 94,  speed: 0.14 },
      { x: -300, y: -300, r: 0, baseR: 78,  speed: 0.11 },
      { x: -300, y: -300, r: 0, baseR: 62,  speed: 0.085 },
      { x: -300, y: -300, r: 0, baseR: 48,  speed: 0.068 },
      { x: -300, y: -300, r: 0, baseR: 34,  speed: 0.052 }
    ];

    function syncMaskBox() {
      const rect = introCard.getBoundingClientRect();
      liquidMask.setAttribute('width', String(Math.ceil(rect.width)));
      liquidMask.setAttribute('height', String(Math.ceil(rect.height)));
    }
    syncMaskBox();
    window.addEventListener('resize', syncMaskBox);

    function setPointer(clientX, clientY) {
      if (prefersReducedMotion.matches) return;
      const rect = introCard.getBoundingClientRect();
      targetX = clamp(clientX - rect.left, 0, rect.width);
      targetY = clamp(clientY - rect.top, 0, rect.height);
      if (!initialized) {
        blobs.forEach((b) => { b.x = targetX; b.y = targetY; });
        prevX = targetX;
        prevY = targetY;
        initialized = true;
      }
      pointerActive = true;
      lastPointerMove = performance.now();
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
    let orbitAngle = 0;

    function animateLiquid(now) {
      if (prefersReducedMotion.matches) return;

      const preloaderActive = document.body.classList.contains('preloader-active');
      const rect = introCard.getBoundingClientRect();
      const inView = rect.bottom > -40 && rect.top < window.innerHeight + 40;

      if (!preloaderActive && inView) {
        timeTick += 0.045;
        const idleMs = now - lastPointerMove;
        const isUserDriving = pointerActive && idleMs < 1400;

        // Automatic fluid SPLASH sweep (One End -> Middle -> Other End, matching reference video!)
        // Uses the EXACT same 7 gooey liquid metaball droplets as the mouse pointer!
        let splashScale = 1;
        let splashActive = true;
        if (!isUserDriving) {
          const cycleSec = 8.8;
          const splashSec = 3.2; // fluid splash across screen, then ~1.25s calm rest
          const elapsed = now / 1000;
          const cycleIndex = Math.floor(elapsed / cycleSec);
          const inCycle = elapsed % cycleSec;

          if (inCycle < splashSec) {
            const p = clamp(inCycle / splashSec, 0, 1);
            // Smooth cubic S-curve: enters swiftly from edge, lingers lushly in the middle, splashes out the far end
            const eased = p < 0.5
              ? 4 * p * p * p
              : 1 - Math.pow(-2 * p + 2, 3) / 2;

            const leftToRight = (cycleIndex % 2 === 0);
            const xNorm = leftToRight ? (-0.12 + eased * 1.24) : (1.12 - eased * 1.24);

            // Alternate between visor/crown band and collar/armor band with a subtle organic arc across the middle
            const baseY = (cycleIndex % 2 === 0) ? 0.50 : 0.34;
            const arcDip = Math.sin(p * Math.PI) * (leftToRight ? -0.07 : 0.06);
            const yNorm = baseY + arcDip;

            targetX = rect.width * xNorm;
            targetY = rect.height * yNorm;

            // Swells into a wide liquid splash across the center, tapers cleanly as it enters/exits edges
            const envelope = Math.sin(p * Math.PI);
            splashScale = 0.16 + Math.pow(envelope, 0.72) * 0.44;

            if (!initialized) {
              blobs.forEach((b) => { b.x = targetX; b.y = targetY; });
              prevX = targetX;
              prevY = targetY;
              initialized = true;
            }
          } else {
            // Calm beat between splashes so PS + beating hologram crown shine cleanly
            splashActive = false;
            splashScale = 0;
            // Pre-position off the next entry edge while invisible so next splash sweeps in cleanly
            const nextLeftToRight = ((cycleIndex + 1) % 2 === 0);
            const nextX = rect.width * (nextLeftToRight ? -0.14 : 1.14);
            const nextY = rect.height * (nextLeftToRight ? 0.50 : 0.34);
            targetX = nextX;
            targetY = nextY;
            if (blobs[0].r < 2) {
              blobs.forEach((b) => { b.x = nextX; b.y = nextY; });
              prevX = nextX;
              prevY = nextY;
            }
          }
        }

        const dx = targetX - prevX;
        const dy = targetY - prevY;
        const speed = Math.hypot(dx, dy);
        velocity += (clamp(speed, 0, 62) - velocity) * 0.18;
        prevX = targetX;
        prevY = targetY;

        const isMobile = window.innerWidth <= 768;
        const scaleFactor = (isMobile ? 0.68 : 1) * (isUserDriving ? 1 : splashScale);

        for (let i = 0; i < blobs.length; i++) {
          const b = blobs[i];
          const leaderX = i === 0 ? targetX : blobs[i - 1].x;
          const leaderY = i === 0 ? targetY : blobs[i - 1].y;

          const activeWobble = isUserDriving || splashActive;
          const wobbleX = activeWobble ? Math.cos(timeTick * (1.2 + i * 0.2) + i * 1.4) * (12 + i * 3.5) : 0;
          const wobbleY = activeWobble ? Math.sin(timeTick * (1.4 + i * 0.16) + i * 1.1) * (12 + i * 3.5) : 0;

          b.x += (leaderX + wobbleX - b.x) * b.speed;
          b.y += (leaderY + wobbleY - b.y) * b.speed;

          const targetR = (b.baseR + (i === 0 ? velocity * 0.72 : velocity * 0.42)) * scaleFactor;
          b.r += (targetR - b.r) * (scaleFactor > 0 ? 0.2 : 0.24);

          const node = blobNodes[i];
          node.setAttribute('cx', b.x.toFixed(1));
          node.setAttribute('cy', b.y.toFixed(1));
          node.setAttribute('r', Math.max(0, b.r).toFixed(1));
        }
      }

      window.requestAnimationFrame(animateLiquid);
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

/* === KNIGHT PRELOADER JS START === */
function initKnightPreloader() {
  const preloader = document.getElementById('knight-preloader');
  const video = document.getElementById('knight-intro-video');
  const veilCanvas = document.getElementById('knight-veil-canvas');
  const sparkCanvas = document.getElementById('knight-spark-canvas');
  const skipBtn = document.getElementById('knight-skip-btn');
  const soundBtn = document.getElementById('knight-sound-btn');

  if (!preloader || !video || !veilCanvas || !sparkCanvas) {
    document.body.classList.remove('preloader-active');
    return;
  }

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    preloader.classList.add('is-done');
    preloader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('preloader-active');
    try { video.pause(); } catch (_) {}
    return;
  }

  const vctx = veilCanvas.getContext('2d');
  const sctx = sparkCanvas.getContext('2d');
  if (!vctx || !sctx) {
    preloader.classList.add('is-done');
    document.body.classList.remove('preloader-active');
    return;
  }

  const ARC_START = 2.22;
  const SLASH_IMPACT = 2.52;
  const ARC_END = 2.66;
  const OPEN_END = 3.50;
  const VID_ASPECT = 540 / 910;

  let slashed = false;
  let fading = false;
  let finished = false;
  let skipMode = false;
  let skipStart = 0;
  let rafId = null;
  let fallbackTimer = null;
  let cw = window.innerWidth;
  let ch = window.innerHeight;
  let drawRect = { x: 0, y: 0, w: 540, h: 910 };
  let maxOpenStroke = 2200;
  let arcPoints = [];
  let lastArcIdx = 0;
  const startWall = performance.now();

  function createSparkSprite(coreColor, midColor, isStar) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, coreColor);
    grad.addColorStop(0.35, midColor);
    grad.addColorStop(1, 'rgba(57, 255, 116, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);

    if (isStar) {
      g.fillStyle = '#F6FFD1';
      g.beginPath();
      g.moveTo(16, 3);
      g.quadraticCurveTo(16, 16, 29, 16);
      g.quadraticCurveTo(16, 16, 16, 29);
      g.quadraticCurveTo(16, 16, 3, 16);
      g.quadraticCurveTo(16, 16, 16, 3);
      g.fill();
    }
    return c;
  }

  const SPRITES = [
    createSparkSprite('#F7FFD4', 'rgba(209, 255, 0, 0.85)', true),
    createSparkSprite('#E0FFEC', 'rgba(57, 255, 116, 0.85)', true),
    createSparkSprite('#EEFFB8', 'rgba(130, 255, 70, 0.78)', false)
  ];

  function evalCubic(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const tt = t * t, uu = u * u;
    return (uu * u) * p0 + 3 * uu * t * p1 + 3 * u * tt * p2 + (tt * t) * p3;
  }

  function resizeCanvases() {
    cw = window.innerWidth;
    ch = window.innerHeight;
    maxOpenStroke = Math.hypot(cw, ch) * 1.48;

    veilCanvas.width = cw;
    veilCanvas.height = ch;
    sparkCanvas.width = cw;
    sparkCanvas.height = ch;

    // Fit knight cleanly full-height on desktop & full-width on narrow mobile
    let vh = ch * 1.02;
    let vw = vh * VID_ASPECT;
    if (cw / ch < 0.6) {
      vw = cw * 1.06;
      vh = vw / VID_ASPECT;
    }
    const vx = (cw - vw) * 0.5;
    const vy = (ch - vh) * 0.5;
    drawRect = { x: vx, y: vy, w: vw, h: vh };

    const x0 = vx + 0.04 * vw, y0 = vy + 0.115 * vh;
    const c1x = vx + 0.48 * vw, c1y = vy + 0.03 * vh;
    const c2x = vx + 0.98 * vw, c2y = vy + 0.12 * vh;
    const x1 = vx + 0.94 * vw, y1 = vy + 0.32 * vh;
    const c3x = vx + 0.90 * vw, c3y = vy + 0.50 * vh;
    const c4x = vx + 0.52 * vw, c4y = vy + 0.68 * vh;
    const x2 = vx + 0.02 * vw, y2 = vy + 0.79 * vh;

    arcPoints = [];
    const half = 32;
    for (let i = 0; i <= half; i++) {
      const f = i / half;
      arcPoints.push({
        x: evalCubic(x0, c1x, c2x, x1, f),
        y: evalCubic(y0, c1y, c2y, y1, f)
      });
    }
    for (let i = 1; i <= half; i++) {
      const f = i / half;
      arcPoints.push({
        x: evalCubic(x1, c3x, c4x, x2, f),
        y: evalCubic(y1, c3y, c4y, y2, f)
      });
    }
  }

  resizeCanvases();
  window.addEventListener('resize', resizeCanvases);

  const sparks = [];
  for (let i = 0; i < 24; i++) {
    sparks.push({
      x: Math.random() * cw,
      y: Math.random() * ch,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(0.35 + Math.random() * 0.75),
      size: 6 + Math.random() * 10,
      life: Math.random(),
      decay: 0.003 + Math.random() * 0.005,
      sprite: SPRITES[i % SPRITES.length],
      burst: false
    });
  }

  function spawnArcSparks(fromIdx, toIdx, count, spread, speedScale) {
    if (!arcPoints.length) return;
    const maxI = arcPoints.length - 1;
    for (let i = 0; i < count; i++) {
      const idx = Math.min(maxI, Math.max(0, Math.floor(fromIdx + Math.random() * Math.max(1, toIdx - fromIdx))));
      const pt = arcPoints[idx];
      const angle = Math.random() * Math.PI * 2;
      const speed = (1.6 + Math.random() * 6.5) * speedScale;
      sparks.push({
        x: pt.x + (Math.random() - 0.5) * spread,
        y: pt.y + (Math.random() - 0.5) * spread,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 10 + Math.random() * 18,
        life: 0.9 + Math.random() * 0.2,
        decay: 0.018 + Math.random() * 0.022,
        sprite: SPRITES[Math.floor(Math.random() * SPRITES.length)],
        burst: true
      });
    }
    if (sparks.length > 140) {
      sparks.splice(24, sparks.length - 140);
    }
  }

  function strokeCurve(ctx, endIdx) {
    if (endIdx < 1 || !arcPoints.length) return;
    ctx.beginPath();
    ctx.moveTo(arcPoints[0].x, arcPoints[0].y);
    for (let i = 1; i <= endIdx; i++) {
      ctx.lineTo(arcPoints[i].x, arcPoints[i].y);
    }
    ctx.stroke();
  }

  function triggerSlashImpact() {
    if (slashed) return;
    slashed = true;
    preloader.classList.add('is-slashing');
    document.body.classList.add('portfolio-jolt');
    spawnArcSparks(0, arcPoints.length - 1, 65, 34, 1.35);
    window.setTimeout(() => {
      document.body.classList.remove('portfolio-jolt');
    }, 460);
  }

  function finishPreloader() {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (fallbackTimer) clearTimeout(fallbackTimer);
    window.removeEventListener('resize', resizeCanvases);
    window.removeEventListener('keydown', handleKeySkip);
    try { video.pause(); } catch (_) {}
    document.body.classList.remove('preloader-active', 'portfolio-jolt');
    preloader.classList.add('is-done');
    preloader.setAttribute('aria-hidden', 'true');
  }

  function startSkip() {
    if (finished || skipMode) return;
    skipMode = true;
    skipStart = performance.now();
    if (!slashed) triggerSlashImpact();
  }

  function handleKeySkip(e) {
    if (finished) return;
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startSkip();
    }
  }
  window.addEventListener('keydown', handleKeySkip);
  if (skipBtn) skipBtn.addEventListener('click', startSkip);

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      soundBtn.setAttribute('aria-pressed', String(!video.muted));
      soundBtn.textContent = video.muted ? 'Sound' : 'Sound: On';
    });
  }

  video.addEventListener('ended', () => {
    if (!finished) finishPreloader();
  });
  video.addEventListener('error', () => {
    finishPreloader();
  });

  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }

  function tick() {
    if (finished) return;

    let t;
    if (skipMode) {
      const dt = (performance.now() - skipStart) / 1000;
      t = ARC_START + (dt / 0.48) * (OPEN_END - ARC_START + 0.12);
    } else {
      const elapsedWall = (performance.now() - startWall) / 1000;
      t = (video.currentTime > 0.02) ? video.currentTime : elapsedWall;
    }

    // 1. Paint unified full-screen black veil + knight video frame onto ONE canvas (zero 9:16 seam!)
    vctx.globalCompositeOperation = 'source-over';
    vctx.fillStyle = '#000000';
    vctx.fillRect(0, 0, cw, ch);

    if (video.readyState >= 2) {
      vctx.drawImage(video, drawRect.x, drawRect.y, drawRect.w, drawRect.h);
    }

    sctx.clearRect(0, 0, cw, ch);

    if (t >= ARC_START) {
      const arcProgress = Math.max(0, Math.min(1, (t - ARC_START) / (ARC_END - ARC_START)));
      const easedArc = 1 - Math.pow(1 - arcProgress, 2.1);
      const maxIdx = arcPoints.length - 1;
      const tipIdx = Math.min(maxIdx, Math.max(1, Math.floor(easedArc * maxIdx)));

      let cutWidth = 18 + easedArc * 24;
      let glowAlpha = 0.85 * Math.min(1, arcProgress * 3);
      let openProgress = 0;

      if (t >= ARC_END) {
        openProgress = Math.max(0, Math.min(1, (t - ARC_END) / (OPEN_END - ARC_END)));
        const easedOpen = openProgress < 0.5
          ? 4 * openProgress * openProgress * openProgress
          : 1 - Math.pow(-2 * openProgress + 2, 3) / 2;

        cutWidth = 42 + easedOpen * maxOpenStroke;
        glowAlpha = Math.max(0, 0.85 - openProgress * 1.35);

        if (openProgress < 0.5) {
          spawnArcSparks(0, maxIdx, 4, 36 + easedOpen * 220, 1.05);
        }
        if (openProgress > 0.25 && !fading) {
          fading = true;
          preloader.classList.add('is-fading');
          document.body.classList.remove('preloader-active');
        }
        if (openProgress >= 1) {
          finishPreloader();
          return;
        }
      } else if (tipIdx > lastArcIdx) {
        spawnArcSparks(lastArcIdx, tipIdx, 10, 22, 0.85);
        lastArcIdx = tipIdx;
      }

      // 2. Curved destination-out cuts through BOTH black veil AND knight together -> portfolio shines through cleanly!
      vctx.globalCompositeOperation = 'destination-out';
      vctx.lineCap = 'round';
      vctx.lineJoin = 'round';
      vctx.strokeStyle = '#000000';
      vctx.lineWidth = cutWidth;
      strokeCurve(vctx, tipIdx);

      // 3. Magical neon-green glowing energy aura along the curved slash
      if (glowAlpha > 0.02) {
        sctx.save();
        sctx.globalCompositeOperation = 'lighter';
        sctx.lineCap = 'round';
        sctx.lineJoin = 'round';

        sctx.strokeStyle = `rgba(57, 255, 116, ${(glowAlpha * 0.26).toFixed(3)})`;
        sctx.lineWidth = Math.min(72, 24 + openProgress * 44);
        strokeCurve(sctx, tipIdx);

        sctx.strokeStyle = `rgba(209, 255, 0, ${(glowAlpha * 0.65).toFixed(3)})`;
        sctx.lineWidth = Math.min(26, 10 + openProgress * 14);
        strokeCurve(sctx, tipIdx);

        sctx.strokeStyle = `rgba(244, 255, 200, ${(glowAlpha * 0.85).toFixed(3)})`;
        sctx.lineWidth = 3.5;
        strokeCurve(sctx, tipIdx);
        sctx.restore();
      }
    }

    if (t >= SLASH_IMPACT && !slashed) {
      triggerSlashImpact();
    }

    // 4. Pre-baked glowing neon-green star-sparks
    sctx.save();
    sctx.globalCompositeOperation = 'lighter';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.burst) {
        p.vx *= 0.955;
        p.vy = p.vy * 0.955 + 0.04;
        p.life -= p.decay;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
      } else {
        p.life -= p.decay;
        if (p.life <= 0 || p.y < -20) {
          p.x = Math.random() * cw;
          p.y = ch + 12;
          p.life = 0.55 + Math.random() * 0.45;
        }
      }
      sctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      const half = p.size * 0.5;
      sctx.drawImage(p.sprite, p.x - half, p.y - half, p.size, p.size);
    }
    sctx.restore();

    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  fallbackTimer = window.setTimeout(() => {
    if (!finished) finishPreloader();
  }, 5400);
}
/* === KNIGHT PRELOADER JS END === */

/* === CROWN PARTICLE HOLOGRAM START === */
function initCrownParticleHologram() {
  const canvas = document.getElementById('intro-crown-canvas');
  const sourceImg = document.getElementById('intro-crown-source');
  const introCard = document.getElementById('intro-blueprint-card');
  if (!canvas || !sourceImg || !introCard) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const CW = 600;
  const CH = 450;
  canvas.width = CW;
  canvas.height = CH;

  let particles = [];
  let built = false;

  function buildParticlesFromCrown() {
    if (built || !sourceImg.naturalWidth) return;
    built = true;

    const sw = 180;
    const sh = 135;
    const off = document.createElement('canvas');
    off.width = sw;
    off.height = sh;
    const octx = off.getContext('2d');
    if (!octx) return;

    octx.drawImage(sourceImg, 0, 0, sw, sh);
    let data;
    try {
      data = octx.getImageData(0, 0, sw, sh).data;
    } catch (_) {
      return;
    }

    const scaleX = CW / sw;
    const scaleY = CH / sh;
    particles = [];

    for (let y = 0; y < sh; y += 3) {
      for (let x = 0; x < sw; x += 3) {
        const idx = (y * sw + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
        const lum = Math.max(r, g, b);
        if (a < 60 || lum < 95) continue;
        // Keep ~260 crisp luminous accent sparkles right on the 3D crown's spires & filigree
        if (Math.random() < 0.62) continue;

        particles.push({
          tx: x * scaleX + (Math.random() - 0.5) * 3,
          ty: y * scaleY + (Math.random() - 0.5) * 3,
          size: lum > 185 ? 2.6 : 1.7,
          phase: Math.random() * Math.PI * 2,
          driftAmp: 3 + Math.random() * 6,
          color: (g > b + 15 || Math.random() < 0.45) ? '#D1FF00' : '#F5F5F0'
        });
      }
    }
  }

  function drawFrame(sec) {
    if (!particles.length) return;
    ctx.clearRect(0, 0, CW, CH);

    // Synced to the exact 3.6s top-to-bottom holographic beat sweep!
    const CYCLE = 3.6;
    const p = (sec % CYCLE) / CYCLE;
    const waveY = -40 + Math.min(1, p / 0.80) * (CH + 90);
    const waveActive = p < 0.86;

    ctx.save();
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      const distY = Math.abs(pt.ty - waveY);
      const waveHit = waveActive ? Math.exp(-Math.pow(distY / 58, 2)) : 0;

      // Faint ambient shimmer + bright particle spark burst as the top-to-bottom beat passes!
      const twinkle = 0.55 + 0.45 * Math.sin(sec * 4.8 + pt.phase);
      const alpha = (0.08 + waveHit * 0.82) * twinkle;
      if (alpha < 0.04) continue;

      const ox = Math.cos(sec * 2.2 + pt.phase) * (1.2 + waveHit * pt.driftAmp);
      const oy = Math.sin(sec * 2.5 + pt.phase) * 1.4 - waveHit * 4.5;

      ctx.globalAlpha = Math.min(0.95, alpha);
      ctx.fillStyle = pt.color;
      const sz = pt.size * (0.85 + waveHit * 0.55);
      ctx.fillRect(pt.tx + ox, pt.ty + oy, sz, sz);
    }
    ctx.restore();
  }

  if (sourceImg.complete && sourceImg.naturalWidth) {
    buildParticlesFromCrown();
  } else {
    sourceImg.addEventListener('load', buildParticlesFromCrown, { once: true });
  }

  const t0 = performance.now();
  function loop(now) {
    const preloaderActive = document.body.classList.contains('preloader-active');
    const rect = introCard.getBoundingClientRect();
    const inView = rect.bottom > -40 && rect.top < window.innerHeight + 40;
    if (!preloaderActive && inView && built) {
      drawFrame((now - t0) / 1000);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
/* === CROWN PARTICLE HOLOGRAM END === */

/* === SKILLS BOUNCE START === */
function initSkillsBounce() {
  const skillsSection = document.getElementById('skills');
  const groups = Array.from(document.querySelectorAll('#skills .skill-group'));
  if (!skillsSection || !groups.length) return;

  const activeRafs = new WeakMap();
  const closeTimers = new WeakMap();
  const hoveredGroups = new WeakSet();
  const AUTO_CLOSE_MS = 2800; // Auto-close ~2.8s after pills settle (or after mouse leaves)

  // Choreographed Google Labs-style apex tumble angles (alternating crisp rigid spins)
  const apexAngles = [62, -76, 20, -64, 84, -52, 48, -70, 32];
  const apexHeights = [64, 78, 58, 72, 82, 60, 74, 66, 56];
  const xDrifts = [-10, 8, -5, 11, -9, 6, -8, 10, -4];

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function clearAutoClose(group) {
    const tid = closeTimers.get(group);
    if (tid) {
      clearTimeout(tid);
      closeTimers.delete(group);
    }
  }

  function scheduleAutoClose(group, delayMs = AUTO_CLOSE_MS) {
    clearAutoClose(group);
    if (hoveredGroups.has(group)) return; // Don't close while user is actively hovering/reading
    const tid = window.setTimeout(() => {
      closeTimers.delete(group);
      if (!hoveredGroups.has(group) && group.classList.contains('is-open')) {
        setGroupOpen(group, false);
      }
    }, delayMs);
    closeTimers.set(group, tid);
  }

  function cancelGroupAnim(group) {
    const rafId = activeRafs.get(group);
    if (rafId) {
      cancelAnimationFrame(rafId);
      activeRafs.delete(group);
    }
    group.classList.remove('is-tossing');
  }

  function resetPills(group) {
    const pills = Array.from(group.querySelectorAll('.skill-pill'));
    pills.forEach((pill) => {
      pill.classList.remove('is-settled');
      pill.style.opacity = '0';
      pill.style.transform = '';
    });
  }

  function launchGoogleLabsToss(group) {
    cancelGroupAnim(group);
    const pills = Array.from(group.querySelectorAll('.skill-pill'));
    if (!pills.length) return;

    group.classList.add('is-tossing');

    // Real constant-gravity ballistic kinematics (ZERO squash/stretch, pure rigid body)
    const gravity = 1320; // px/s^2 for crisp weightless apex hang-time
    const hopDuration = 0.22; // crisp rigid micro-hop on landing

    const states = pills.map((pill, i) => {
      pill.classList.remove('is-settled');
      pill.style.opacity = '0';

      const pillWidth = pill.offsetWidth || 90;
      const widthScale = pillWidth > 140 ? 0.42 : pillWidth > 105 ? 0.68 : 1.0;

      const y0 = 58 + (i % 3) * 9;
      const yApex = -(apexHeights[i % apexHeights.length] * (0.62 + 0.38 * widthScale));
      const hUp = y0 - yApex;
      const hDown = -yApex;
      const v0 = -Math.sqrt(2 * gravity * hUp);
      const tApex = Math.sqrt((2 * hUp) / gravity);
      const tFall = Math.sqrt((2 * hDown) / gravity);
      const tLand = tApex + tFall;

      const apexAngle = apexAngles[i % apexAngles.length] * widthScale;
      const launchAngle = apexAngle * 1.48;
      const impactTilt = Math.sign(apexAngle || 1) * 4.0;

      return {
        pill,
        delay: 0.04 + i * 0.055,
        y0,
        v0,
        tApex,
        tLand,
        x0: xDrifts[i % xDrifts.length],
        launchAngle,
        apexAngle,
        impactTilt,
        done: false
      };
    });

    const startTime = performance.now();

    function step(now) {
      const elapsed = (now - startTime) / 1000;
      let allDone = true;

      for (let i = 0; i < states.length; i++) {
        const s = states[i];
        if (s.done) continue;

        const t = elapsed - s.delay;
        if (t < 0) {
          allDone = false;
          continue;
        }

        if (t < s.tLand) {
          allDone = false;
          const y = s.y0 + s.v0 * t + 0.5 * gravity * t * t;
          const progress = t / s.tLand;
          const x = s.x0 * (1 - easeOutCubic(progress));

          let rot;
          if (t < s.tApex) {
            const pUp = t / s.tApex;
            rot = s.launchAngle + (s.apexAngle - s.launchAngle) * easeOutCubic(pUp);
          } else {
            const pDown = (t - s.tApex) / (s.tLand - s.tApex);
            rot = s.apexAngle + (s.impactTilt - s.apexAngle) * easeInOutQuad(pDown);
          }

          const alpha = Math.min(1, t / 0.085);
          s.pill.style.opacity = alpha.toFixed(3);
          s.pill.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        } else if (t < s.tLand + hopDuration) {
          allDone = false;
          const pHop = (t - s.tLand) / hopDuration;
          const hopY = -6 * Math.sin(pHop * Math.PI) * (1 - pHop * 0.35);
          const rot = s.impactTilt * (1 - easeOutCubic(pHop));
          s.pill.style.opacity = '1';
          s.pill.style.transform = `translate3d(0px, ${hopY.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        } else {
          s.done = true;
          s.pill.style.opacity = '1';
          s.pill.style.transform = '';
          s.pill.classList.add('is-settled');
        }
      }

      if (!allDone) {
        activeRafs.set(group, requestAnimationFrame(step));
      } else {
        activeRafs.delete(group);
        group.classList.remove('is-tossing');
        // Start auto-close countdown once pills have cleanly landed
        scheduleAutoClose(group, AUTO_CLOSE_MS);
      }
    }

    activeRafs.set(group, requestAnimationFrame(step));
  }

  const resetTimers = new WeakMap();

  function setGroupOpen(group, open) {
    const btn = group.querySelector('.skill-group-header');
    clearAutoClose(group);
    const pendingReset = resetTimers.get(group);
    if (pendingReset) {
      clearTimeout(pendingReset);
      resetTimers.delete(group);
    }

    if (open) {
      if (!group.classList.contains('is-open')) {
        group.classList.add('is-open');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        launchGoogleLabsToss(group);
      }
    } else {
      cancelGroupAnim(group);
      group.classList.remove('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      // Let .skill-pills fade and tuck smoothly with the 440ms drawer collapse before resetting inline styles
      const rid = window.setTimeout(() => {
        resetTimers.delete(group);
        if (!group.classList.contains('is-open')) {
          resetPills(group);
        }
      }, 450);
      resetTimers.set(group, rid);
    }
  }

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    groups.forEach((group) => {
      const btn = group.querySelector('.skill-group-header');
      group.classList.add('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      group.querySelectorAll('.skill-pill').forEach((p) => {
        p.style.opacity = '1';
        p.classList.add('is-settled');
      });
    });
    return;
  }

  // Hover opens any closed card & pauses auto-close while reading; mouseleave starts 2.5s close timer
  groups.forEach((group) => {
    const btn = group.querySelector('.skill-group-header');

    group.addEventListener('mouseenter', () => {
      hoveredGroups.add(group);
      clearAutoClose(group);
      if (!group.classList.contains('is-open')) {
        setGroupOpen(group, true);
      }
    });

    group.addEventListener('mouseleave', () => {
      hoveredGroups.delete(group);
      if (group.classList.contains('is-open') && !group.classList.contains('is-tossing')) {
        scheduleAutoClose(group, 2500);
      }
    });

    if (btn) {
      btn.addEventListener('click', () => {
        setGroupOpen(group, !group.classList.contains('is-open'));
      });
    }
  });

  // Scroll trigger: starts closed, cascades open when scrolled into view, then auto-closes after ~2.8s
  let cascadeTimers = [];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cascadeTimers.forEach((id) => clearTimeout(id));
            cascadeTimers = [];
            groups.forEach((group, idx) => {
              const id = window.setTimeout(() => setGroupOpen(group, true), idx * 140);
              cascadeTimers.push(id);
            });
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.9 || entry.boundingClientRect.bottom < 0) {
            cascadeTimers.forEach((id) => clearTimeout(id));
            cascadeTimers = [];
            groups.forEach((group) => setGroupOpen(group, false));
          }
        });
      },
      { threshold: 0.22 }
    );
    observer.observe(skillsSection);
  }
}
/* === SKILLS BOUNCE END === */
