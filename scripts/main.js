/* Christopher Somoye. Nav, work filter, case study sheet, screenshot lightbox, copy buttons. */

document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);

  // ---------------------------------------------------------------- nav

  const navToggle = $('navToggle');
  const nav = $('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'Close' : 'Menu';
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = 'Menu';
      });
    });
  }

  const navLinks = nav ? Array.from(nav.querySelectorAll('a')) : [];
  const bands = document.querySelectorAll('section[id]');

  if (navLinks.length && bands.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('current', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    bands.forEach((band) => spy.observe(band));
  }

  // ---------------------------------------------------------------- work filter

  const filters = document.querySelectorAll('.filter');
  const workItems = document.querySelectorAll('.work-item');

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const kind = button.dataset.filter;

      filters.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === button));
      });

      workItems.forEach((item) => {
        const kinds = item.dataset.kind || '';
        const show = kind === 'all' || kinds.split(' ').includes(kind);
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  // ---------------------------------------------------------------- case studies

  const CASES = {
    floodlens: {
      title: 'FloodLens',
      sub: 'Flood extent and exposed infrastructure, read off radar',
      shot: 'assets/images/geo_floodlens_01.png',
      facts: [
        ['Built for', 'UseOSM Data Sprint, 2026, open source'],
        ['Data', 'Sentinel-1 GRD, VV and VH, through Google Earth Engine'],
        ['Scene to map', 'Under 12 seconds'],
        ['Stack', 'Python, Streamlit, PostGIS, OpenStreetMap'],
      ],
      problem:
        'Optical satellites are useless during the storm that causes the flood. Sentinel-2 and Landsat see cloud, and by the time the sky clears the water has moved. Response teams need to know which roads are under water and which clinics are unreachable while the water is still high.',
      approach:
        'Synthetic aperture radar penetrates cloud, so the pipeline works from Sentinel-1 dual-polarisation backscatter pulled through Earth Engine. Speckle filtering first, then a slope mask from the elevation model to throw out radar shadow that looks like water, then Otsu thresholding to separate open water from land. The resulting mask is intersected with OpenStreetMap roads and amenities in PostGIS.',
      outcome:
        'A flood footprint in under twelve seconds, with submerged road length and the list of isolated health facilities attached to it, on a Streamlit dashboard that anyone on a response team can open in a browser.',
      links: [
        { text: 'Live app', url: 'https://floodlens.streamlit.app' },
        { text: 'Source on GitHub', url: 'https://github.com/chris-netizen/floodlens' },
        { text: 'Screenshot', gallery: ['assets/images/geo_floodlens_01.png'] },
      ],
    },

    skrind: {
      title: 'Skrind',
      sub: 'Diagnostic screening on the handset, for clinics without broadband',
      shot: 'assets/images/mobile_skrind_01.png',
      facts: [
        ['Model', 'Quantised TensorFlow Lite, running on device'],
        ['Inference', 'Under 300 ms on entry-level Android'],
        ['Accuracy', '91% in testing'],
        ['Storage', 'SQLCipher locally, FastAPI and Docker behind it'],
      ],
      problem:
        'The clinics this was built for have no specialist on site and no connection worth sending an image over. Round-tripping diagnostic photographs to a cloud model meant waiting, and it meant patient images leaving the building.',
      approach:
        'Flutter and Bloc on the front, with a quantised TensorFlow Lite vision model running on the phone’s own hardware. Patient records sit in an encrypted local store and sync to a FastAPI service in the background whenever a connection turns up. Nothing in the diagnostic path depends on the network.',
      outcome:
        '91% diagnostic accuracy in testing and under 300 ms per inference on entry-level hardware, with a result on screen before a cloud call would have finished its handshake.',
      links: [
        { text: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.project.skrind' },
        {
          text: '3 screens',
          gallery: [
            'assets/images/mobile_skrind_01.png',
            'assets/images/mobile_skrind_02.png',
            'assets/images/mobile_skrind_03.png',
          ],
        },
      ],
    },

    loci: {
      title: 'LOCI',
      sub: 'Census and asset mapping for Milsat Technologies',
      shot: 'assets/images/loci_milsat_01.png',
      facts: [
        ['My part', 'Co-built the location intelligence front end'],
        ['Maps', 'Mapbox and Google Maps'],
        ['Validation', 'PostGIS topology checks, run in the field'],
        ['GPS gate', '5 metres'],
      ],
      problem:
        'Census and asset teams were working from paper forms or consumer GPS apps. In dense urban sprawl and under tree canopy both fail quietly, so the error only shows up months later in the office as overlapping parcels and a boundary dispute.',
      approach:
        'A Flutter GIS client with cached Mapbox and Google Maps tiles, geometry snapping, and PostGIS topology validation that runs while the surveyor is still on the boundary. An invalid polygon is rejected at the point where it costs a minute, instead of at the point where it costs a site revisit. I co-built the front end.',
      outcome:
        'Field crews capture parcels that hold up to validation at the office, and the overlaps that used to surface months later as boundary disputes are caught on the spot.',
      links: [
        { text: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.milsat.loci' },
        {
          text: '3 screens',
          gallery: [
            'assets/images/loci_milsat_01.png',
            'assets/images/loci_milsat_02.png',
            'assets/images/loci_milsat_03.png',
          ],
        },
      ],
    },

    soole: {
      title: 'Soole',
      sub: 'Carpooling and navigation for Nigerian commuter corridors',
      shot: 'assets/images/mobile_soole_01.jpg',
      facts: [
        ['Platform', 'Flutter, iOS and Android'],
        ['Maps', 'Mapbox Mobile SDK, turn by turn'],
        ['Payments', 'Paystack wallet, 99.9% completion'],
        ['Local store', 'SQLite, written before the network'],
      ],
      problem:
        'Commuters on the long inter-city corridors were arranging lifts informally: no price they could predict, no record of who was driving, no way to see where the car actually was. Cell coverage on those roads drops out for stretches at a time.',
      approach:
        'Flutter with Clean Architecture and Riverpod. Mapbox for turn by turn and corridor matching, driver positions over a WebSocket, and a Paystack wallet for fares. Trip and route state is written to SQLite first and reconciled afterwards, so losing signal pauses the sync rather than the trip.',
      outcome:
        'Map panning holds 60fps while live coordinates stream in, and throttled GPS filtering kept the battery cost reasonable over hour-long trips.',
      links: [
        {
          text: 'Download the APK',
          url: 'https://drive.google.com/drive/folders/1zAkAOariN59Vz9ICpu6Y1cKxQY9SAYdm?usp=sharing',
        },
        {
          text: '4 screens',
          gallery: [
            'assets/images/mobile_soole_01.jpg',
            'assets/images/mobile_soole_02.jpg',
            'assets/images/mobile_soole_03.jpg',
            'assets/images/mobile_soole_04.jpg',
          ],
        },
      ],
    },

    datum: {
      title: 'Datum Converter',
      sub: 'Local grid to Minna UTM, offline, on a phone',
      shot: 'assets/images/mobile_datum_02.jpg',
      facts: [
        ['Transform', 'Bursa-Wolf, seven parameter'],
        ['Mode', 'Fully offline, batch capable'],
        ['Export', 'CSV, ready for GIS import'],
      ],
      problem:
        'Survey crews convert between the old local colony grids and the national Minna UTM datum constantly, and at ENGIS they were doing it by hand. An arithmetic slip in the field follows the coordinate all the way into the title document, where it becomes somebody’s boundary dispute.',
      approach:
        'A small Flutter utility implementing the seven parameter Bursa-Wolf transform, with batch conversion, range checks on the inputs, and CSV export. No network calls, because there is no network where it gets used.',
      outcome:
        'Adopted as the crews’ daily conversion tool, and hand transcription of transformed coordinates stopped.',
      links: [
        {
          text: 'Download the APK',
          url: 'https://drive.google.com/drive/folders/1P6Rt4p-xiBJGTcFwFuqAHoeY9zww61gY?usp=sharing',
        },
        {
          text: '3 screens',
          gallery: [
            'assets/images/mobile_datum_01.jpg',
            'assets/images/mobile_datum_02.jpg',
            'assets/images/mobile_datum_03.jpg',
          ],
        },
      ],
    },

    digitization: {
      title: 'Cadastral digitisation',
      sub: 'Enugu State land records, out of the cabinets and into PostGIS',
      shot: 'assets/images/geo_engis_01.jpg',
      facts: [
        ['Team', 'Two people on the technical side'],
        ['Source', 'Raw CAD survey plans, DWG'],
        ['Destination', 'PostGIS, under the state land allocation platform'],
        ['QA', 'Topology checks and ortho imagery in ArcGIS Pro'],
      ],
      problem:
        'The state land archive was paper in physical cabinets. A title search took weeks, and nothing stopped the same parcel being allocated twice, because nobody could see the neighbouring boundaries without pulling the files.',
      approach:
        'I owned the pipeline end to end, in a two-person technical team. Raw DWG survey plans come in, QGIS workstations connect straight to a central PostgreSQL and PostGIS database so digitised geometry lands in the authoritative store rather than in somebody’s local shapefile, and Python automation handles the repetitive ArcGIS Pro and QGIS steps. Boundaries are checked for topological consistency and against high-resolution imagery.',
      outcome:
        'A queryable spatial database in place of the cabinets. Overlaps surface at entry time instead of at dispute time, and title verification dropped from weeks to minutes.',
      links: [
        {
          text: '3 screens',
          gallery: [
            'assets/images/geo_engis_01.jpg',
            'assets/images/geo_engis_02.jpg',
            'assets/images/geo_engis_03.jpg',
          ],
        },
      ],
    },
  };

  const sheet = $('sheet');
  const sheetFoot = $('sheetFoot');
  const sheetFacts = $('sheetFacts');

  function openSheet(id) {
    const data = CASES[id];
    if (!data || !sheet) return;

    $('sheetTitle').textContent = data.title;
    $('sheetSub').textContent = data.sub;
    $('sheetProblem').textContent = data.problem;
    $('sheetApproach').textContent = data.approach;
    $('sheetOutcome').textContent = data.outcome;

    const shot = $('sheetShot');
    shot.src = data.shot;
    shot.alt = `${data.title} screenshot`;

    sheetFacts.replaceChildren();
    data.facts.forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'fact';
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      row.append(dt, dd);
      sheetFacts.append(row);
    });

    sheetFoot.replaceChildren();
    data.links.forEach((link) => {
      if (link.url) {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = link.text;
        sheetFoot.append(a);
      } else if (link.gallery) {
        const button = document.createElement('button');
        button.textContent = link.text;
        button.addEventListener('click', () => openLightbox(link.gallery, 0, data.title));
        sheetFoot.append(button);
      }
    });

    sheet.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSheet() {
    if (!sheet) return;
    sheet.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-case]').forEach((trigger) => {
    trigger.addEventListener('click', () => openSheet(trigger.dataset.case));
  });

  if ($('sheetClose')) $('sheetClose').addEventListener('click', closeSheet);

  if (sheet) {
    sheet.addEventListener('click', (event) => {
      if (event.target === sheet) closeSheet();
    });
  }

  // ---------------------------------------------------------------- lightbox

  const lightbox = $('lightbox');
  const lightboxImg = $('lightboxImg');
  const lightboxPrev = $('lightboxPrev');
  const lightboxNext = $('lightboxNext');

  let gallery = [];
  let index = 0;
  let galleryTitle = '';

  function paintLightbox() {
    if (!gallery.length) return;

    lightboxImg.style.opacity = '0';
    const next = new Image();
    next.src = gallery[index];
    next.decode?.().catch(() => {});
    window.setTimeout(() => {
      lightboxImg.src = gallery[index];
      lightboxImg.alt = `${galleryTitle}, screenshot ${index + 1}`;
      lightboxImg.style.opacity = '1';
    }, 120);

    $('lightboxTitle').textContent = galleryTitle;
    $('lightboxCount').textContent = `${index + 1} of ${gallery.length}`;

    const several = gallery.length > 1;
    lightboxPrev.hidden = !several;
    lightboxNext.hidden = !several;
  }

  function openLightbox(images, startAt, title) {
    if (!images || !images.length || !lightbox) return;
    gallery = images;
    index = startAt || 0;
    galleryTitle = title || 'Screenshots';
    paintLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = sheet && sheet.classList.contains('open') ? 'hidden' : '';
  }

  function step(by) {
    if (gallery.length < 2) return;
    index = (index + by + gallery.length) % gallery.length;
    paintLightbox();
  }

  document.querySelectorAll('[data-gallery]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      try {
        openLightbox(
          JSON.parse(trigger.dataset.gallery),
          0,
          trigger.dataset.galleryTitle || 'Screenshots'
        );
      } catch (error) {
        console.error('Could not read the gallery list on', trigger, error);
      }
    });
  });

  if ($('lightboxClose')) $('lightboxClose').addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', () => step(1));
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => step(-1));

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.classList.contains('lightbox-stage')) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (lightbox && lightbox.classList.contains('open')) {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
      return;
    }
    if (event.key === 'Escape' && sheet && sheet.classList.contains('open')) closeSheet();
  });

  // ---------------------------------------------------------------- copy buttons

  const toast = $('toast');
  let toastTimer;

  function say(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('.copy').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      const label = button.dataset.label || 'Value';

      try {
        await navigator.clipboard.writeText(value);
        say(`${label} copied`);
      } catch (error) {
        say(`Could not reach the clipboard. The ${label.toLowerCase()} is ${value}`);
      }
    });
  });

  // ---------------------------------------------------------------- hash landing

  // The web fonts swap in after first paint and the reflow drags the anchor out
  // of position, so a cold load on /#tools lands short. Re-aim once they settle.
  if (location.hash && document.fonts) {
    document.fonts.ready.then(() => {
      try {
        document.querySelector(location.hash)?.scrollIntoView();
      } catch (error) {
        /* a hash that is not a valid selector is not ours to handle */
      }
    });
  }
});
