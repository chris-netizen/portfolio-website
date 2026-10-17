/* ==========================================================================
   Christopher Somoye Portfolio - Modern Interactions & Features
   Elevated with Figma Portfolio Design Best Practices
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Ambient Background Canvas (Theme-Adaptive Constellation)
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('ambient-canvas');
  let updateParticleColors = null;

  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 24000), 55);

    function getThemeParticleColor() {
      const theme = document.documentElement.getAttribute('data-theme') || 'cyber';
      if (theme === 'emerald') {
        return Math.random() > 0.5 ? 'rgba(52, 211, 153, ' : 'rgba(16, 185, 129, ';
      } else if (theme === 'violet') {
        return Math.random() > 0.5 ? 'rgba(192, 132, 252, ' : 'rgba(244, 114, 182, ';
      } else if (theme === 'light') {
        return Math.random() > 0.5 ? 'rgba(2, 132, 199, ' : 'rgba(5, 150, 105, ';
      }
      return Math.random() > 0.5 ? 'rgba(56, 189, 248, ' : 'rgba(16, 185, 129, ';
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 1.5 + 0.8;
        this.color = getThemeParticleColor();
        this.baseAlpha = Math.random() * 0.35 + 0.15;
      }

      refreshColor() {
        this.color = getThemeParticleColor();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.baseAlpha + ')';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    updateParticleColors = () => {
      particles.forEach((p) => p.refreshColor());
    };

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.14;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }

  // --------------------------------------------------------------------------
  // 2. Interactive Theme Switcher (Inspired by Spencer Gabor)
  // --------------------------------------------------------------------------
  const themeSwatches = document.querySelectorAll('.theme-swatch-btn');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'cyber';

  function applyTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('portfolio-theme', themeName);

    themeSwatches.forEach((btn) => {
      if (btn.getAttribute('data-set-theme') === themeName) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    if (updateParticleColors) {
      updateParticleColors();
    }
  }

  // Apply saved theme on start
  applyTheme(savedTheme);

  themeSwatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-set-theme');
      applyTheme(theme);
      showToast(`Palette switched to ${theme.toUpperCase()}`);
    });
  });

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Toggle
  // --------------------------------------------------------------------------
  const navToggleBtn = document.getElementById('navToggleBtn');
  const navLinks = document.getElementById('navLinks');

  if (navToggleBtn && navLinks) {
    navToggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('mobile-open');
      navToggleBtn.setAttribute('aria-expanded', isOpen);
      navToggleBtn.innerHTML = isOpen ? '✕' : '☰';
    });

    // Close when clicking any nav link
    navLinks.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        navToggleBtn.setAttribute('aria-expanded', 'false');
        navToggleBtn.innerHTML = '☰';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. Active Nav Link on Scroll
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id], header[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach((item) => {
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((sec) => sectionObserver.observe(sec));

  // --------------------------------------------------------------------------
  // 5. Card Spotlight Cursor Follower (Jan Blunár & Bruno Simon Inspired)
  // --------------------------------------------------------------------------
  const spotlightCards = document.querySelectorAll('.spotlight-card, .project-card, .expertise-card, .bento-card');

  spotlightCards.forEach((card) => {
    card.classList.add('spotlight-card');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // --------------------------------------------------------------------------
  // 6. Live GMT+1 Local Clock for Bento Grid
  // --------------------------------------------------------------------------
  const bentoClock = document.getElementById('bentoClock');

  function updateClock() {
    if (!bentoClock) return;
    try {
      const now = new Date();
      // Format time in West Africa Time (Lagos, UTC+1)
      const options = {
        timeZone: 'Africa/Lagos',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      bentoClock.textContent = new Intl.DateTimeFormat([], options).format(now) + ' WAT';
    } catch (e) {
      // Fallback
      const d = new Date();
      const utc1 = new Date(d.getTime() + 3600000);
      bentoClock.textContent = utc1.toTimeString().split(' ')[0] + ' WAT';
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  // --------------------------------------------------------------------------
  // 7. Project Category Filtering & Bento Filter Chips
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  function applyProjectFilter(filter) {
    filterBtns.forEach((b) => {
      if (b.getAttribute('data-filter') === filter) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    projectCards.forEach((card) => {
      const categories = card.getAttribute('data-category') || '';
      if (filter === 'all' || categories.includes(filter)) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 20);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 200);
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      applyProjectFilter(filter);
    });
  });

  // Bento Chip Quick Filters
  document.querySelectorAll('.bento-chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.getAttribute('data-filter') || 'all';
      applyProjectFilter(filter);
      const projSec = document.getElementById('projects');
      if (projSec) {
        projSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 8. Comprehensive Case Study Drawer System (Simon Pan & Bradley Ziffer)
  // --------------------------------------------------------------------------
  const CASE_STUDIES = {
    floodlens: {
      badge: 'Sentinel-1 SAR • Disaster Intelligence',
      title: 'FloodLens: Satellite SAR Flood & Impact Intelligence',
      subtitle: 'Emergency Disaster Intelligence for Map<>kathon 2026',
      previewImg: 'assets/images/geo_floodlens_01.png',
      metrics: [
        { val: '< 12s', label: 'SAR Processing Speed' },
        { val: '100%', label: 'Cloud-Penetrating Radar' },
        { val: 'OSM + GEE', label: 'Spatial Intersection Engine' },
        { val: 'Live', label: 'Road Submergence Alert' },
      ],
      challenge:
        'During severe flash floods and tropical storms, dense cloud cover and torrential rainfall blind conventional optical satellites (Sentinel-2, Landsat). First responders, disaster mitigation agencies, and emergency planners are left without reliable situational awareness regarding submerged transit arteries, blocked supply lines, and cut-off clinics.',
      solution:
        'Architected a cloud-native geospatial analytics engine ingesting European Space Agency Sentinel-1 Synthetic Aperture Radar (SAR) dual-polarization (VV/VH) backscatter datasets via Google Earth Engine. Applied speckle filtering, digital elevation slope masking, and automated Otsu bimodal thresholding to isolate open water surfaces, intersected directly with OpenStreetMap road networks using PostGIS spatial indexing.',
      impact:
        'Generates actionable flood footprint maps within 12 seconds with automated calculations of inundated road kilometers and isolated healthcare facilities, accessible directly via a responsive Streamlit dashboard.',
      tags: ['Sentinel-1 SAR', 'Google Earth Engine', 'OpenStreetMap', 'PostGIS', 'Python / Streamlit', 'Disaster GeoAI'],
      actions: [
        { text: 'Launch Live Web App ↗', url: 'https://floodlens.streamlit.app', primary: true },
        { text: 'Inspect Screenshots', gallery: ['assets/images/geo_floodlens_01.png'] },
      ],
    },
    soole: {
      badge: 'Mobile Engineering • Real-Time Routing',
      title: 'Soole: Real-Time Carpooling & Smart Mobility Platform',
      subtitle: 'Connecting inter-state & intra-city commuters with verified drivers',
      previewImg: 'assets/images/mobile_soole_01.jpg',
      metrics: [
        { val: '60 FPS', label: 'Smooth Map Rendering' },
        { val: '99.9%', label: 'Wallet Success Rate' },
        { val: 'Offline-First', label: 'SQLite Route Persistence' },
        { val: '4 Screens', label: 'Production Workflows' },
      ],
      challenge:
        'Commuters navigating congested highway corridors in Nigeria experienced unpredictable transit costs, unsafe informal carpooling, and lack of real-time route visibility. Developing a mobile platform required low battery footprint and guaranteed offline persistence across patchy cellular coverage.',
      solution:
        'Engineered a production Flutter application utilizing Clean Architecture and Riverpod state management. Embedded the Mapbox Mobile SDK with turn-by-turn navigation, geofenced corridor matching, real-time WebSocket driver updates, and in-app Paystack wallet top-ups with cryptographic verification.',
      impact:
        'Delivered 60fps smooth map panning with thousands of live coordinate updates, reduced battery drain via throttled GPS filtering, and established a trusted digital commuter network.',
      tags: ['Flutter', 'Dart', 'Riverpod', 'Mapbox Mobile SDK', 'WebSockets', 'SQLite', 'Paystack Gateway'],
      actions: [
        {
          text: 'Download APK (Drive) ↗',
          url: 'https://drive.google.com/drive/folders/1zAkAOariN59Vz9ICpu6Y1cKxQY9SAYdm?usp=sharing',
          primary: true,
        },
        {
          text: 'View Screenshots (4)',
          gallery: [
            'assets/images/mobile_soole_01.jpg',
            'assets/images/mobile_soole_02.jpg',
            'assets/images/mobile_soole_03.jpg',
            'assets/images/mobile_soole_04.jpg',
          ],
        },
      ],
    },
    skrind: {
      badge: 'Edge AI • Medical Diagnostics',
      title: 'Skrind: On-Device Computer Vision Diagnostic Assistant',
      subtitle: 'Clinical AI triage engineered for low-connectivity environments',
      previewImg: 'assets/images/mobile_skrind_01.png',
      metrics: [
        { val: '90%', label: 'Diagnostic Precision' },
        { val: '< 300ms', label: 'On-Device Inference' },
        { val: '0 Cloud', label: 'Offline Hardware Triage' },
        { val: 'HIPAA', label: 'Encrypted Local Storage' },
      ],
      challenge:
        'Remote and underserved healthcare centers in rural areas frequently lack specialist medical doctors and stable broadband access. Transmitting high-resolution patient diagnostic images to distant cloud servers caused unacceptable delays and compromised data privacy.',
      solution:
        'Architected a mobile application using Flutter and Bloc pattern with embedded TensorFlow Lite quantized vision models executing directly on-device hardware (NPU/GPU). Implemented an offline-first patient registry with SQLCipher local encryption and automated background synchronization to a secure FastAPI Docker microservice when connection resumes.',
      impact:
        'Achieved 90% diagnostic classification accuracy directly on entry-level Android devices in under 300ms, completely eradicating cloud latency and enabling instant medical decision support in remote clinics.',
      tags: ['TensorFlow Lite', 'Flutter / Bloc', 'Computer Vision', 'FastAPI', 'Docker', 'SQLCipher', 'HIPAA Ready'],
      actions: [
        {
          text: 'Play Store Listing ↗',
          url: 'https://play.google.com/store/apps/details?id=com.project.skrind',
          primary: true,
        },
        {
          text: 'View Screenshots (3)',
          gallery: [
            'assets/images/mobile_skrind_01.png',
            'assets/images/mobile_skrind_02.png',
            'assets/images/mobile_skrind_03.png',
          ],
        },
      ],
    },
    loci: {
      badge: 'Geospatial Mobile • Location Intelligence',
      title: 'LOCI: High-Precision Spatial Census & Asset Mapping',
      subtitle: 'Milsat Technologies commercial mapping infrastructure',
      previewImg: 'assets/images/loci_milsat_01.png',
      metrics: [
        { val: '+40%', label: 'Location Accuracy Gain' },
        { val: '+50%', label: 'Commercial Revenue Growth' },
        { val: '5m Filter', label: 'GPS Snapping Precision' },
        { val: '1000s', label: 'Parcels Digitized' },
      ],
      challenge:
        'National field surveyors and census teams previously relied on error-prone paper forms or rudimentary GPS tools that failed in high-density urban sprawl and remote forested zones, resulting in boundary disputes and overlapping geometry.',
      solution:
        'Built a custom Flutter mobile GIS tool integrating Mapbox vector tile caching, automated geometry snapping, and rigid topological verification algorithms. Added real-time PostGIS polygon validation that alerts field surveyors immediately if surveyed parcel boundaries violate topological consistency.',
      impact:
        'Improved spatial capture precision by 40% in previously unmapped sectors, directly fueling a 50% revenue growth for commercial mapping contracts at Milsat Technologies.',
      tags: ['Flutter', 'Dart', 'Mapbox GL', 'PostGIS', 'Topological QA', 'Spatial Database'],
      actions: [
        {
          text: 'Play Store Listing ↗',
          url: 'https://play.google.com/store/apps/details?id=com.milsat.loci',
          primary: true,
        },
        {
          text: 'View Screenshots (3)',
          gallery: [
            'assets/images/loci_milsat_01.png',
            'assets/images/loci_milsat_02.png',
            'assets/images/loci_milsat_03.png',
          ],
        },
      ],
    },
    digitization: {
      badge: 'Enterprise GIS • PostGIS Infrastructure',
      title: 'State-Wide Cadastral Survey Digitization & Spatial QA',
      subtitle: 'Enugu State Geospatial Information System (ENGIS)',
      previewImg: 'assets/images/geo_engis_01.jpg',
      metrics: [
        { val: '100s', label: 'Cadastral Plans Migrated' },
        { val: '0 Overlaps', label: 'PostGIS Topology QA' },
        { val: 'Sub-Meter', label: 'Satellite Ortho-rectification' },
        { val: 'Central', label: 'Authoritative Spatial DB' },
      ],
      challenge:
        'State land administration archives contained decades of fragile paper survey plans stored in physical cabinets, leading to slow title deed searches, fraudulent double-allocation of parcels, and boundary conflicts.',
      solution:
        'Spearheaded the enterprise migration pipeline connecting desktop QGIS workstations directly to an authoritative PostgreSQL/PostGIS spatial database. Implemented automated topological boundary verification and overlayed georeferenced cadastral boundaries against high-resolution multispectral satellite imagery in ArcGIS Pro.',
      impact:
        'Transformed physical cadastral archives into a searchable, queryable digital spatial data infrastructure, reducing title verification time from weeks to minutes.',
      tags: ['PostGIS', 'PostgreSQL', 'QGIS', 'ArcGIS Pro', 'Satellite Georeferencing', 'Cadastral QA'],
      actions: [
        {
          text: 'Inspect Screenshots (3)',
          gallery: [
            'assets/images/geo_engis_01.jpg',
            'assets/images/geo_engis_02.jpg',
            'assets/images/geo_engis_03.jpg',
          ],
          primary: true,
        },
      ],
    },
    datum: {
      badge: 'Mobile Spatial Utility • Field Geodesy',
      title: 'Datum Converter: High-Precision Coordinate Transformation',
      subtitle: 'Automating Local-to-Minna UTM Geodetic Calculations',
      previewImg: 'assets/images/mobile_datum_02.jpg',
      metrics: [
        { val: '0 Errors', label: 'Manual Math Eradicated' },
        { val: '100% Offline', label: 'Field Ready Calculation' },
        { val: 'Instant', label: 'Coordinate Transformation' },
        { val: 'CSV / GIS', label: 'Export Compatibility' },
      ],
      challenge:
        'Field survey crews across Nigeria frequently needed to convert geographic coordinates between historical Local Colony datum grids and the national Minna UTM datum, leading to transcription and manual calculation errors under demanding outdoor field conditions.',
      solution:
        'Designed and deployed an intuitive offline Flutter mobile utility that implements rigorous Bursa-Wolf 7-parameter geodetic transformations. Features automated error-checking, batch conversion capabilities, and immediate coordinate verification.',
      impact:
        'Adopted across field teams as the daily standard conversion tool, completely eradicating coordinate transcription errors in the field.',
      tags: ['Flutter', 'Dart', 'Geodesy', 'Minna Datum', 'Coordinate Systems', 'Offline Engine'],
      actions: [
        {
          text: 'Download APK (Drive) ↗',
          url: 'https://drive.google.com/drive/folders/1P6Rt4p-xiBJGTcFwFuqAHoeY9zww61gY?usp=sharing',
          primary: true,
        },
        {
          text: 'View Screenshots (3)',
          gallery: [
            'assets/images/mobile_datum_01.jpg',
            'assets/images/mobile_datum_02.jpg',
            'assets/images/mobile_datum_03.jpg',
          ],
        },
      ],
    },
  };

  const caseStudyModal = document.getElementById('caseStudyModal');
  const csCloseBtn = document.getElementById('csCloseBtn');

  function openCaseStudy(studyId) {
    const data = CASE_STUDIES[studyId];
    if (!data || !caseStudyModal) return;

    document.getElementById('csBadge').textContent = data.badge;
    document.getElementById('csTitle').textContent = data.title;
    document.getElementById('csSubtitle').textContent = data.subtitle;
    document.getElementById('csPreviewImg').src = data.previewImg;
    document.getElementById('csChallenge').textContent = data.challenge;
    document.getElementById('csSolution').textContent = data.solution;
    document.getElementById('csImpact').textContent = data.impact;

    // Populate Metrics
    const metricsContainer = document.getElementById('csMetrics');
    metricsContainer.innerHTML = '';
    data.metrics.forEach((m) => {
      const card = document.createElement('div');
      card.className = 'cs-metric-card';
      card.innerHTML = `<span class="cs-metric-val">${m.val}</span><span class="cs-metric-label">${m.label}</span>`;
      metricsContainer.appendChild(card);
    });

    // Populate Tags
    const tagsContainer = document.getElementById('csTags');
    tagsContainer.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag-pill';
      span.textContent = tag;
      tagsContainer.appendChild(span);
    });

    // Populate Actions
    const actionsContainer = document.getElementById('csActions');
    actionsContainer.innerHTML = '';
    data.actions.forEach((act) => {
      if (act.url) {
        const link = document.createElement('a');
        link.href = act.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = act.primary ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-secondary';
        link.textContent = act.text;
        actionsContainer.appendChild(link);
      } else if (act.gallery) {
        const btn = document.createElement('button');
        btn.className = 'btn btn-sm btn-secondary';
        btn.textContent = act.text;
        btn.addEventListener('click', () => {
          openLightbox(act.gallery, 0, data.title);
        });
        actionsContainer.appendChild(btn);
      }
    });

    caseStudyModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseStudy() {
    if (!caseStudyModal) return;
    caseStudyModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  if (csCloseBtn) csCloseBtn.addEventListener('click', closeCaseStudy);
  if (caseStudyModal) {
    caseStudyModal.addEventListener('click', (e) => {
      if (e.target === caseStudyModal) closeCaseStudy();
    });
  }

  // Trigger Case Study from buttons with data-casestudy attribute
  document.querySelectorAll('[data-casestudy]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const studyId = btn.getAttribute('data-casestudy');
      openCaseStudy(studyId);
    });
  });

  // --------------------------------------------------------------------------
  // 9. Project Screenshot Lightbox
  // --------------------------------------------------------------------------
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGallery = [];
  let currentIndex = 0;
  let currentProjectTitle = '';

  function openLightbox(images, startIndex, title) {
    if (!images || images.length === 0) return;
    currentGallery = images;
    currentIndex = startIndex;
    currentProjectTitle = title || 'Project Gallery';

    updateLightboxView();
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function updateLightboxView() {
    if (currentGallery.length === 0) return;
    const imgPath = currentGallery[currentIndex];

    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = imgPath;
      lightboxImg.style.opacity = '1';
    }, 150);

    lightboxTitle.textContent = currentProjectTitle;
    lightboxCounter.textContent = `${currentIndex + 1} of ${currentGallery.length}`;

    if (currentGallery.length <= 1) {
      lightboxPrev.style.display = 'none';
      lightboxNext.style.display = 'none';
    } else {
      lightboxPrev.style.display = 'flex';
      lightboxNext.style.display = 'flex';
    }
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function showNextImage() {
    if (currentGallery.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateLightboxView();
  }

  function showPrevImage() {
    if (currentGallery.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    updateLightboxView();
  }

  document.querySelectorAll('[data-gallery]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      try {
        const raw = trigger.getAttribute('data-gallery');
        const images = JSON.parse(raw);
        const title = trigger.getAttribute('data-gallery-title') || 'Project Screenshots';
        openLightbox(images, 0, title);
      } catch (err) {
        console.error('Failed to parse gallery images:', err);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Keyboard navigation for modals
  document.addEventListener('keydown', (e) => {
    if (lightboxModal && lightboxModal.classList.contains('active')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNextImage();
      if (e.key === 'ArrowLeft') showPrevImage();
    }
    if (caseStudyModal && caseStudyModal.classList.contains('active')) {
      if (e.key === 'Escape') closeCaseStudy();
    }
  });

  // --------------------------------------------------------------------------
  // 10. Copy Contact Info with Toast Feedback
  // --------------------------------------------------------------------------
  const toastNotice = document.getElementById('toastNotice');
  const toastText = document.getElementById('toastText');
  let toastTimeout;

  function showToast(message) {
    if (!toastNotice) return;
    if (toastText) toastText.textContent = message;
    toastNotice.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 2400);
  }

  document.querySelectorAll('.copy-contact-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const copyVal = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-label') || 'Item';

      try {
        await navigator.clipboard.writeText(copyVal);
        showToast(`✓ Copied ${label} to clipboard!`);
      } catch (err) {
        const temp = document.createElement('textarea');
        temp.value = copyVal;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(`✓ Copied ${label} to clipboard!`);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 11. Back to Top Button
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
