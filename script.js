const header = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('primaryNav');

// Sticky header shadow after initial scroll offset.
function onScroll() {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 8);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function closeMenu() {
  if (!nav || !menuToggle) return;
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.setAttribute('aria-hidden', 'true');
}

// Mobile navigation: toggle, close on selection, outside click, and Escape.
if (menuToggle && nav) {
  nav.setAttribute('aria-hidden', window.innerWidth <= 900 ? 'true' : 'false');

  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    nav.setAttribute('aria-hidden', open ? 'false' : 'true');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        closeMenu();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  document.addEventListener('click', (event) => {
    if (window.innerWidth > 900) return;
    if (!nav.classList.contains('open')) return;
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      closeMenu();
      nav.setAttribute('aria-hidden', 'false');
    } else if (!nav.classList.contains('open')) {
      nav.setAttribute('aria-hidden', 'true');
    }
  });
}

const heroTrack = document.getElementById('heroTrack');
const heroSlides = heroTrack ? Array.from(heroTrack.children) : [];
const thumbs = Array.from(document.querySelectorAll('#heroThumbs .thumb'));
const heroCarousel = document.getElementById('heroCarousel');
const heroButtons = Array.from(document.querySelectorAll('[data-carousel="hero"]'));
let heroIndex = 0;

// Sync current hero slide, thumb state, and control availability.
function updateHero() {
  if (!heroTrack || heroSlides.length === 0) return;

  heroIndex = Math.max(0, Math.min(heroIndex, heroSlides.length - 1));
  heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;

  thumbs.forEach((thumb, idx) => {
    thumb.classList.toggle('active', idx === heroIndex);
    thumb.setAttribute('aria-current', idx === heroIndex ? 'true' : 'false');
  });

  const controlsDisabled = heroSlides.length <= 1;
  heroButtons.forEach((btn) => {
    btn.disabled = controlsDisabled;
  });
}

if (heroTrack && heroSlides.length > 0) {
  // Carousel arrow controls.
  heroButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (heroSlides.length <= 1) return;
      const next = btn.classList.contains('next');
      heroIndex = next
        ? (heroIndex + 1) % heroSlides.length
        : (heroIndex - 1 + heroSlides.length) % heroSlides.length;
      updateHero();
    });
  });

  thumbs.forEach((thumb, idx) => {
    thumb.dataset.index = String(idx);
    thumb.addEventListener('click', () => {
      const thumbIndex = Number(thumb.dataset.index);
      if (Number.isNaN(thumbIndex)) return;
      heroIndex = heroSlides.length > 0 ? thumbIndex % heroSlides.length : 0;
      updateHero();
    });
  });

  let startX = 0;
  if (heroCarousel) {
    // Swipe support for touch devices.
    heroCarousel.addEventListener('touchstart', (event) => {
      startX = event.touches[0].clientX;
    }, { passive: true });

    heroCarousel.addEventListener('touchend', (event) => {
      if (heroSlides.length <= 1) return;
      const diff = event.changedTouches[0].clientX - startX;
      if (Math.abs(diff) < 40) return;

      heroIndex = diff < 0
        ? (heroIndex + 1) % heroSlides.length
        : (heroIndex - 1 + heroSlides.length) % heroSlides.length;
      updateHero();
    }, { passive: true });
  }

  updateHero();
}

const processData = [
  {
    tab: 'Raw Material',
    title: 'High-Grade Raw Material Selection',
    desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains roundness and wall-thickness uniformity.',
    bullets: ['PE100 grade material', 'Optimal molecular weight distribution'],
    image: './assets/feature-1.webp'
  },
  {
    tab: 'Extrusion',
    title: 'Precision Extrusion Control',
    desc: 'Computerized temperature and pressure controls maintain uniform melt flow and output consistency.',
    bullets: ['Automated barrel temperature zones', 'Continuous output calibration'],
    image: './assets/hero-image.webp'
  },
  {
    tab: 'Cooling',
    title: 'Controlled Cooling System',
    desc: 'Multi-stage cooling gradually stabilizes pipe geometry to avoid stress and deformation.',
    bullets: ['Stage-wise temperature reduction', 'Surface finish protection'],
    image: './assets/industry-industrial.webp'
  },
  {
    tab: 'Sizing',
    title: 'Accurate Sizing and Calibration',
    desc: 'Vacuum calibration ensures dimensional tolerance and circularity as per standards.',
    bullets: ['High-accuracy calibration sleeves', 'Continuous diameter checks'],
    image: './assets/industry-gas.webp'
  },
  {
    tab: 'Quality',
    title: 'Comprehensive Quality Testing',
    desc: 'Each production batch undergoes pressure, dimensional, and visual quality verification.',
    bullets: ['Hydrostatic pressure testing', 'Wall thickness inspection'],
    image: './assets/feature-2.webp'
  },
  {
    tab: 'Packaging',
    title: 'Safe Marking and Packaging',
    desc: 'Products are marked and packaged for traceability, transport safety, and easy site handling.',
    bullets: ['Permanent batch coding', 'Damage-resistant packaging'],
    image: './assets/portfolio-installation.webp'
  }
];

const tabsWrap = document.getElementById('processTabs');
const processTitle = document.getElementById('processTitle');
const processDesc = document.getElementById('processDesc');
const processBullets = document.getElementById('processBullets');
const processImage = document.getElementById('processImage');
const processPrev = document.getElementById('processPrev');
const processNext = document.getElementById('processNext');
let processIndex = 0;

// Render active process tab details and selected state.
function renderProcess() {
  if (!tabsWrap || !processTitle || !processDesc || !processBullets || !processImage) return;

  const item = processData[processIndex];
  processTitle.textContent = item.title;
  processDesc.textContent = item.desc;
  processImage.src = item.image;
  processBullets.innerHTML = item.bullets.map((bullet) => `<li>${bullet}</li>`).join('');

  Array.from(tabsWrap.querySelectorAll('.tab-btn')).forEach((btn, idx) => {
    btn.classList.toggle('active', idx === processIndex);
    btn.setAttribute('aria-pressed', idx === processIndex ? 'true' : 'false');
  });
}

if (tabsWrap) {
  // Initialize process tabs from data config.
  processData.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.className = `tab-btn${idx === 0 ? ' active' : ''}`;
    btn.type = 'button';
    btn.textContent = item.tab;
    btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => {
      processIndex = idx;
      renderProcess();
    });
    tabsWrap.appendChild(btn);
  });

  renderProcess();
}

if (processPrev && processNext) {
  // Adjacent step controls.
  processPrev.addEventListener('click', () => {
    processIndex = (processIndex - 1 + processData.length) % processData.length;
    renderProcess();
  });

  processNext.addEventListener('click', () => {
    processIndex = (processIndex + 1) % processData.length;
    renderProcess();
  });
}

const industryGrid = document.getElementById('industryGrid');
const industryPrev = document.getElementById('industryPrev');
const industryNext = document.getElementById('industryNext');

if (industryGrid && industryPrev && industryNext) {
  // Horizontal card row navigation.
  industryPrev.addEventListener('click', () => {
    industryGrid.scrollBy({ left: -420, behavior: 'smooth' });
  });

  industryNext.addEventListener('click', () => {
    industryGrid.scrollBy({ left: 420, behavior: 'smooth' });
  });
}

const brochureTriggers = Array.from(document.querySelectorAll('.brochure-trigger'));
const brochureModalBackdrop = document.getElementById('brochureModalBackdrop');
const brochureModalClose = document.getElementById('brochureModalClose');
const brochureModalForm = document.getElementById('brochureModalForm');
const brochureEmailInput = document.getElementById('brochureEmail');
const brochureSubmitBtn = document.getElementById('brochureSubmitBtn');
let lastFocusedElement = null;

// Enable brochure CTA only after a valid email is entered.
function setBrochureSubmitState() {
  if (!brochureEmailInput || !brochureSubmitBtn) return;
  const isValid = brochureEmailInput.validity.valid && brochureEmailInput.value.trim().length > 0;
  brochureSubmitBtn.disabled = !isValid;
}

function openBrochureModal() {
  if (!brochureModalBackdrop) return;
  lastFocusedElement = document.activeElement;
  brochureModalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  setBrochureSubmitState();
  if (brochureEmailInput) {
    brochureEmailInput.focus();
  }
}

// Restore interaction state when modal closes.
function closeBrochureModal() {
  if (!brochureModalBackdrop) return;
  brochureModalBackdrop.hidden = true;
  document.body.style.overflow = '';
  if (brochureModalForm) brochureModalForm.reset();
  setBrochureSubmitState();
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

brochureTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openBrochureModal();
  });
});

if (brochureModalClose) {
  brochureModalClose.addEventListener('click', closeBrochureModal);
}

if (brochureModalBackdrop) {
  brochureModalBackdrop.addEventListener('click', (event) => {
    if (event.target === brochureModalBackdrop) {
      closeBrochureModal();
    }
  });
}

if (brochureEmailInput) {
  brochureEmailInput.addEventListener('input', setBrochureSubmitState);
}

if (brochureModalForm) {
  // Stub submit flow: close after basic validation.
  brochureModalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!brochureEmailInput || !brochureEmailInput.validity.valid) return;
    closeBrochureModal();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && brochureModalBackdrop && !brochureModalBackdrop.hidden) {
    closeBrochureModal();
  }
});

const callTriggers = Array.from(document.querySelectorAll('.call-trigger'));
const callModalBackdrop = document.getElementById('callModalBackdrop');
const callModalClose = document.getElementById('callModalClose');
const callModalForm = document.getElementById('callModalForm');
const callFullName = document.getElementById('callFullName');

// Call-back modal open helper.
function openCallModal() {
  if (!callModalBackdrop) return;
  lastFocusedElement = document.activeElement;
  callModalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  if (callFullName) {
    callFullName.focus();
  }
}

function closeCallModal() {
  if (!callModalBackdrop) return;
  callModalBackdrop.hidden = true;
  document.body.style.overflow = '';
  if (callModalForm) callModalForm.reset();
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

callTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openCallModal();
  });
});

if (callModalClose) {
  callModalClose.addEventListener('click', closeCallModal);
}

if (callModalBackdrop) {
  callModalBackdrop.addEventListener('click', (event) => {
    if (event.target === callModalBackdrop) {
      closeCallModal();
    }
  });
}

if (callModalForm) {
  // Stub submit flow: close modal after form submit.
  callModalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    closeCallModal();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && callModalBackdrop && !callModalBackdrop.hidden) {
    closeCallModal();
  }
});
