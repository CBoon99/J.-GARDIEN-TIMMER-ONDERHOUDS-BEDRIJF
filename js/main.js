/* ============================================================
   J. Gardien — main.js
   Handles: NL/EN (path-aware), scroll reveals, nav behaviour,
   hero parallax, before/after slider. Vanilla JS, no deps.
   ============================================================ */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const META = {
    nl: {
      title: 'J. Gardien — Maatwerk timmerwerk & luxe badkamers',
      description: 'Timmer & onderhoudsbedrijf. Maatwerk timmerwerk, luxe badkamers en renovatie. Niet geproduceerd. Gemaakt.',
    },
    en: {
      title: 'J. Gardien — Bespoke carpentry & luxury bathrooms',
      description: 'Carpentry & maintenance. Bespoke joinery, luxury bathrooms and renovation. Not manufactured. Made.',
    },
  };

  /* ----------------------------------------------------------
     1 · LANGUAGE (NL default, EN at /en path)
     Only English overrides live here. Anything not listed
     keeps its original (Dutch) text from the HTML.
     ---------------------------------------------------------- */
  const EN = {
    navWork: 'Work', navProcess: 'Process', navMaker: 'About', navContact: 'Contact',
    navCta: 'Request a quote',

    heroTitle: 'Bespoke carpentry and luxury bathrooms.',
    heroTagline: 'Not manufactured. Made.',
    heroCta: 'See the work',

    philLabel: 'Philosophy',
    philText: "Every project starts with wood, stone and a drawing. What's left is something that lasts.",

    specLabel: 'Specialisms', specTitle: 'Craftsmanship in every detail',
    spec1Title: 'Luxury bathrooms',
    spec1Desc: 'From travertine to bespoke cabinetry — bathrooms that feel like a quiet suite.',
    spec2Title: 'Bespoke carpentry',
    spec2Desc: 'Cabinets, doors, staircases and interior joinery. Exactly to drawing, finished by hand.',
    spec3Title: 'Renovation & contracting',
    spec3Desc: 'Complete renovations with a single point of contact. From strip-out to handover, careful and clean.',
    spec4Title: 'Maintenance',
    spec4Desc: "Periodic maintenance and repair — so what's built keeps its value.",

    workLabel: 'Selected work', workTitle: 'Projects that last',
    workIntro: 'A selection of recent work. Every project unique, every detail considered.',
    baBefore: 'Before', baAfter: 'After', baCaption: 'Bathroom renovation — [PROJECT NAME]',
    work1Title: 'Marble bathroom', work1Loc: 'Amsterdam — [AREA]',
    work1Line: 'Travertine, brass and bespoke oak cabinetry.',
    work2Title: 'Bespoke kitchen', work2Loc: 'Haarlem — [AREA]',
    work2Line: 'Walnut fronts, integrated appliances.',
    work3Title: 'Luxury bedroom suite', work3Loc: 'Utrecht — [AREA]',
    work3Line: 'Built-in wardrobes and oak wall panelling.',
    work4Title: 'Home renovation', work4Loc: 'Noord-Holland — [AREA]',
    work4Line: 'Full renovation, character retained.',

    procLabel: 'Process', procTitle: 'From idea to handover',
    proc1Title: 'Consultation', proc1Desc: "We discuss your wishes, the property and what's possible. Honest, no sales talk.",
    proc2Title: 'Design', proc2Desc: "Materials, measurements and details are set. You know exactly what you'll get.",
    proc3Title: 'Craft', proc3Desc: 'Carried out in-house. Clean, punctual and with respect for your home.',
    proc4Title: 'Handover', proc4Desc: 'Everything checked, finished and handed over. With a guarantee on the work.',

    matLabel: 'Materials', matTitle: 'Materials that make the difference',
    matIntro: 'The right materials shape how a space feels — and how long it lasts.',
    matOak: 'Oak', matWalnut: 'Walnut', matTravertine: 'Travertine',
    matMarble: 'Marble', matBrass: 'Brushed brass', matSteel: 'Oiled steel',

    makerLabel: 'The maker',
    makerQuote: "I'm Joey Gardien. I build it like it's my own home.",
    makerBody: "For years I've worked on projects where precision and finish make the difference. No subcontractors you've never met — you deal with the person doing the work.",

    trustLabel: 'Trust', trustTitle: 'What clients say',
    test1: '"[TESTIMONIAL TBC]"',
    test1Author: '[NAME], [LOCATION]',
    test2: '"[TESTIMONIAL TBC]"',
    test2Author: '[NAME], [LOCATION]',
    test3: '"[TESTIMONIAL TBC]"',
    test3Author: '[NAME], [LOCATION]',
    badge1Val: '[XX]+', badge1Label: "Years' experience",
    badge2Val: 'Guarantee', badge2Label: 'On all work',
    badge3Val: 'KvK [NUMBER]', badge3Label: 'Registered',

    areaLabel: 'Service area', areaTitle: 'Where I work',
    areaIntro: 'Based in [TOWN]. Active in and around:',
    area1: 'North Holland',
    area6: '[REGION]',

    contactLabel: 'Contact', contactTitle: "Let's discuss your project",
    contactIntro: "Tell me briefly about your plans. I'll respond within two working days.",
    formName: 'Name', formEmail: 'Email', formPhone: 'Phone',
    formType: 'Project type', formTypePlaceholder: 'Choose an option',
    formTypeBath: 'Luxury bathroom', formTypeJoinery: 'Bespoke carpentry',
    formTypeReno: 'Renovation & contracting', formTypeMaint: 'Maintenance', formTypeOther: 'Other',
    formMessage: 'Message', formSubmit: 'Request a quote',

    footerTagline: 'Not manufactured. Made.',
    footerCopy: '© 2026 J. Gardien Carpentry & Maintenance',
    footerKvk: 'KvK [NUMBER] · VAT [NUMBER]',

    thankTitle: 'Thank you for your message',
    thankBody: "I'll be in touch as soon as possible.",
    thankBack: 'Back to home',
  };

  const nodes = document.querySelectorAll('[data-i18n]');
  nodes.forEach((el) => { el.dataset.nlText = el.textContent; });

  function pathIsEN() {
    return /^\/en(\/|$)/.test(window.location.pathname);
  }

  function applyLang(lang) {
    const en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'nl';

    nodes.forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = en && EN[key] != null ? EN[key] : el.dataset.nlText;
    });

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === (en ? 'en' : 'nl'));
    });

    const meta = META[en ? 'en' : 'nl'];
    const title = document.querySelector('title');
    const desc = document.querySelector('meta[name="description"]');
    if (title) title.textContent = meta.title;
    if (desc) desc.setAttribute('content', meta.description);

    const form = document.getElementById('contact-form');
    if (form) form.action = en ? '/en/bedankt' : '/bedankt.html';

    const thankBack = document.querySelector('a[data-i18n="thankBack"]');
    if (thankBack) thankBack.href = en ? '/en/' : '/';
  }

  applyLang(pathIsEN() ? 'en' : 'nl');

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      const onBedankt = /bedankt/.test(window.location.pathname);
      const base = onBedankt ? 'bedankt.html' : '';
      const url = lang === 'en' ? `/en/${base}` : `/${base}`;
      history.pushState({ lang }, '', url);
      applyLang(lang);
    });
  });
  window.addEventListener('popstate', () => applyLang(pathIsEN() ? 'en' : 'nl'));

  /* ----------------------------------------------------------
     2 · SCROLL REVEALS
     ---------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  /* ----------------------------------------------------------
     3 · NAV + 4 · HERO PARALLAX (single throttled scroll loop)
     ---------------------------------------------------------- */
  const nav = document.querySelector('.nav');
  const heroImg = document.querySelector('.hero__bg img');
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (nav) {
      if (y < 10) {
        nav.classList.add('is-at-top');
        nav.classList.remove('is-visible');
      } else {
        nav.classList.remove('is-at-top');
        nav.classList.toggle('is-visible', y < lastY);
      }
    }
    if (heroImg && !reduced && y < window.innerHeight) {
      heroImg.style.transform = `translateY(${y * 0.15}px)`;
    }
    lastY = y;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ----------------------------------------------------------
     5 · BEFORE / AFTER SLIDER (pointer events)
     ---------------------------------------------------------- */
  const slider = document.querySelector('.ba-slider');
  if (slider) {
    const after = slider.querySelector('.ba-slider__after-wrap');
    const handle = slider.querySelector('.ba-slider__handle');
    let dragging = false;

    const setPos = (clientX) => {
      const r = slider.getBoundingClientRect();
      let p = ((clientX - r.left) / r.width) * 100;
      p = Math.max(0, Math.min(100, p));
      after.style.width = `${p}%`;
      handle.style.left = `${p}%`;
    };

    slider.addEventListener('pointerdown', (e) => {
      dragging = true;
      slider.setPointerCapture(e.pointerId);
      setPos(e.clientX);
    });
    slider.addEventListener('pointermove', (e) => { if (dragging) setPos(e.clientX); });
    slider.addEventListener('pointerup', () => { dragging = false; });
    slider.addEventListener('pointercancel', () => { dragging = false; });
  }
})();
