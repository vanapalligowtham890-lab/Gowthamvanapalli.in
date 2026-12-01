/**
 * GOWTHAM VANAPALLI — FULL INTERACTIVE PORTFOLIO ENGINE
 * Powered by Three.js & GSAP
 * Replicating the interactive WebGL stage, curved strip carousel,
 * guided virtual-cursor walkthrough, smart reply detector, and dot-matrix composer.
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. PROJECT DATABASE & GUIDED TOUR SCRIPTS
  // =========================================================================
  const PROJECTS = [
    {
      slug: 'samvad-ai',
      title: 'Samvad AI',
      category: 'voice',
      categoryLabel: 'Voice AI & Architecture',
      year: '2026—2027',
      client: 'Aditya University',
      work: 'Voice Calling Platform',
      role: 'System Architect & Blue Hat Lead',
      stack: 'Gnani Prisma, Timbre, Gemini 2.5, Next.js 15, SQLite WAL',
      headline: '<span class="case__dim">Autonomous multilingual voice</span> platform built for human trust.',
      about: 'Voice conversations are the primary bridge between universities and Indian families. Samvad AI integrates sovereign Indian speech engines—Gnani Prisma STT and Gnani Timbre TTS—with Google Gemini 2.5 reasoning and SQLite SHA-256 hash caching. Deployed for the Aditya University Parent Admissions Desk, it conducts empathetic multi-turn consultations in natural Telugu with gender-accurate honorifics, instant 0ms cached playback, and automated WhatsApp follow-up slips.',
      coverImg: 'assets/cases/samvad-ai-photo.jpg',
      detailImg: 'assets/cases/samvad-ai-photo.jpg',
      repoUrl: 'https://github.com/vanapalligowtham890-lab/samdav-ai-.git',
      repoLabel: 'github.com/samdav-ai-',
      talkSteps: [
        { duration: 3600, targetIdx: 0, nx: 0.22, ny: 0.26, rx: 140, ry: 55, text: 'Welcome to Samvad AI — our sovereign multilingual voice calling platform designed for Indian families.' },
        { duration: 3800, targetIdx: 0, nx: 0.68, ny: 0.35, rx: 210, ry: 75, text: 'Here you can see the real-time 24kHz Telugu code-mixed waveform driving natural 400ms turn-taking pauses.' },
        { duration: 3800, targetIdx: 0, nx: 0.18, ny: 0.58, rx: 130, ry: 110, text: 'Our SHA-256 SQLite WAL cache achieves 0ms audio replay and 100% elimination of duplicate API billing.' },
        { duration: 4000, targetIdx: 1, nx: 0.50, ny: 0.45, rx: 280, ry: 140, text: 'The four-stage pipeline connects Gnani Prisma STT, Gemini 2.5 guardrails, Timbre TTS, and automated WhatsApp slips.' }
      ]
    },
    {
      slug: 'bhasha-setu',
      title: 'Bhasha Setu',
      category: 'voice',
      categoryLabel: 'Voice AI & Indic NLP',
      year: '2026',
      client: 'Bharat Multilingual Initiative',
      work: 'Real-Time Speech Bridge',
      role: 'Lead Developer & NLP Architect',
      stack: 'Indic FastConformer, WebSockets, Python, FastAPI',
      headline: '<span class="case__dim">Real-time speech translation</span> across 12+ Indic languages.',
      about: 'Bhasha Setu eliminates language barriers across India by enabling low-latency, two-way voice communication across regional dialects. Built over full-duplex WebSockets with streaming PCM audio pipelines, it preserves native honorifics and conversational context under 300ms roundtrip latency.',
      coverImg: 'assets/cases/bhasha-setu-photo.jpg',
      detailImg: 'assets/cases/bhasha-setu-photo.jpg',
      repoUrl: 'https://github.com/vanapalligowtham890-lab',
      repoLabel: 'github.com/vanapalligowtham890-lab',
      talkSteps: [
        { duration: 3600, targetIdx: 0, nx: 0.24, ny: 0.26, rx: 150, ry: 55, text: 'Bhasha Setu bridges Telugu, Hindi, and English speakers in real time using sovereign speech models.' },
        { duration: 3800, targetIdx: 0, nx: 0.68, ny: 0.60, rx: 220, ry: 95, text: 'Notice the live semantic frame stream—preserving cultural honorifics with zero echo across duplex WebSockets.' },
        { duration: 3800, targetIdx: 1, nx: 0.50, ny: 0.55, rx: 270, ry: 130, text: 'Designed specifically for low-bandwidth edge connections so rural citizens experience instant voice clarity.' }
      ]
    },
    {
      slug: 'admissions-crm',
      title: 'Admissions CRM',
      category: 'fullstack',
      categoryLabel: 'Full-Stack Systems',
      year: '2026',
      client: 'University Administration',
      work: 'Telephony Lead Matrix',
      role: 'Full-Stack Architect',
      stack: 'Next.js 15, TypeScript, Tailwind CSS, SQLite WAL',
      headline: '<span class="case__dim">High-throughput CRM intelligence</span> turning calls into qualified leads.',
      about: 'Engineered with Next.js 15 App Router and SQLite in Write-Ahead Log mode, this platform ingests automated phone consultations, scores parental priorities, verifies strict privacy boundaries with synthetic data, and dispatches instant counseling slips via WhatsApp.',
      coverImg: 'assets/cases/admissions-crm-photo.jpg',
      detailImg: 'assets/cases/admissions-crm-photo.jpg',
      repoUrl: 'https://github.com/vanapalligowtham890-lab',
      repoLabel: 'github.com/vanapalligowtham890-lab',
      talkSteps: [
        { duration: 3600, targetIdx: 0, nx: 0.25, ny: 0.30, rx: 165, ry: 60, text: 'Admissions CRM handles peak post-EAPCET seasons of 5,000+ inquiries without human counselor burnout.' },
        { duration: 3800, targetIdx: 0, nx: 0.68, ny: 0.55, rx: 220, ry: 110, text: 'Every conversation transcript is audited automatically for empathy, honorific accuracy, and branch interest.' },
        { duration: 3600, targetIdx: 1, nx: 0.50, ny: 0.50, rx: 270, ry: 130, text: 'Built with TypeScript and Next.js 15 Server Actions backed by ultra-fast local SQLite WAL storage.' }
      ]
    },
    {
      slug: 'co2-analytics',
      title: 'Climate & CO2 ML',
      category: 'datascience',
      categoryLabel: 'Data Science & ML',
      year: '2025',
      client: 'Environmental Study',
      work: 'Forecasting & BI Suite',
      role: 'Data Scientist & Modeler',
      stack: 'Python, Pandas, Scikit-Learn, Power BI',
      headline: '<span class="case__dim">Multi-decade carbon analytics</span> across 190+ nations.',
      about: 'A multivariate statistical modeling and time-series forecasting pipeline analyzing five decades of global emissions data. Decomposes industrial, energy, and transport trajectories and delivers executive Power BI dashboards evaluating Paris Agreement policy compliance with 98.2% R² accuracy.',
      coverImg: 'assets/cases/co2-analytics-photo.jpg',
      detailImg: 'assets/cases/co2-analytics-photo.jpg',
      repoUrl: 'https://github.com/vanapalligowtham890-lab',
      repoLabel: 'github.com/vanapalligowtham890-lab',
      talkSteps: [
        { duration: 3600, targetIdx: 0, nx: 0.22, ny: 0.56, rx: 140, ry: 110, text: 'This study models over 50 years of emissions data across 190+ nations with 98.2% regression precision.' },
        { duration: 3800, targetIdx: 1, nx: 0.50, ny: 0.48, rx: 270, ry: 130, text: 'Our Scikit-Learn pipeline isolates energy, manufacturing, and mobility inflection points for policy teams.' }
      ]
    },
    {
      slug: 'lead-matrix',
      title: 'Lead Matrix Pro',
      category: 'fullstack',
      categoryLabel: 'AI Automation & Systems',
      year: '2026',
      client: 'Enterprise Outreach',
      work: 'Automation Pipeline',
      role: 'System Architect',
      stack: 'Python Asyncio, LLM Extraction, SHA-256 Dedupe',
      headline: '<span class="case__dim">Autonomous B2B lead discovery</span> with zero duplicate overhead.',
      about: 'High-throughput asynchronous enrichment engine combining concurrent prospect scraping, LLM-driven Ideal Customer Profile scoring, and deterministic SHA-256 + fuzzy deduplication to scale enterprise outreach 10x.',
      coverImg: 'assets/cases/lead-matrix-photo.jpg',
      detailImg: 'assets/cases/lead-matrix-photo.jpg',
      repoUrl: 'https://github.com/vanapalligowtham890-lab',
      repoLabel: 'github.com/vanapalligowtham890-lab',
      talkSteps: [
        { duration: 3600, targetIdx: 0, nx: 0.68, ny: 0.58, rx: 220, ry: 100, text: 'Lead Matrix Pro executes 12 concurrent enrichment channels with cryptographic SHA-256 deduplication.' },
        { duration: 3800, targetIdx: 1, nx: 0.50, ny: 0.50, rx: 270, ry: 130, text: 'LLM parsing transforms raw corporate profiles into verified, CRM-ready opportunities.' }
      ]
    },
    {
      slug: 'cad-engineering',
      title: 'Spatial CAD',
      category: 'datascience',
      categoryLabel: 'Engineering & AutoCAD',
      year: '2025',
      client: 'Engineering Systems Lab',
      work: 'Geometric Projections',
      role: 'CAD Designer & Modeler',
      stack: 'AutoCAD, Spatial Geometry, Orthographic Planes',
      headline: '<span class="case__dim">First-principles lamina</span> and auxiliary plane projections.',
      about: 'Precision engineering drawings solving multi-plane lamina inclinations, apparent vs true geometric shapes, and orthographic boundary projections adhering strictly to ISO/BIS technical standards.',
      coverImg: 'assets/cases/cad-engineering-photo.jpg',
      detailImg: 'assets/cases/cad-engineering-photo.jpg',
      repoUrl: 'https://github.com/vanapalligowtham890-lab',
      repoLabel: 'github.com/vanapalligowtham890-lab',
      talkSteps: [
        { duration: 3600, targetIdx: 0, nx: 0.68, ny: 0.56, rx: 210, ry: 100, text: 'Every projection starts from exact auxiliary reference planes and true inclination locus math.' },
        { duration: 3600, targetIdx: 1, nx: 0.50, ny: 0.50, rx: 270, ry: 130, text: 'Precision spatial reasoning directly informs how I architect 3D interfaces and data pipelines today.' }
      ]
    }
  ];

  // =========================================================================
  // 1B. 24-LANGUAGE NAMASTE BLACK CANVAS INTRO CURTAIN + TYPED STORY CURTAIN
  // =========================================================================
  const GREETINGS_24 = [
    { word: 'నమస్తే', lang: 'Telugu' },
    { word: 'नमस्ते', lang: 'Hindi' },
    { word: 'Hello', lang: 'English' },
    { word: 'வணக்கம்', lang: 'Tamil' },
    { word: 'ನಮಸ್ಕಾರ', lang: 'Kannada' },
    { word: 'നമസ്കാരം', lang: 'Malayalam' },
    { word: 'নমস্কার', lang: 'Bengali' },
    { word: 'नमस्कार', lang: 'Marathi' },
    { word: 'નમસ્તે', lang: 'Gujarati' },
    { word: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', lang: 'Punjabi' },
    { word: 'ନମସ୍କାର', lang: 'Odia' },
    { word: 'नमस्ते', lang: 'Sanskrit' },
    { word: 'Bonjour', lang: 'French' },
    { word: 'Hola', lang: 'Spanish' },
    { word: 'Ciao', lang: 'Italian' },
    { word: 'Hallo', lang: 'German' },
    { word: 'Olá', lang: 'Portuguese' },
    { word: 'こんにちは', lang: 'Japanese' },
    { word: '안녕하세요', lang: 'Korean' },
    { word: '你好', lang: 'Mandarin' },
    { word: 'مرحبا', lang: 'Arabic' },
    { word: 'Привет', lang: 'Russian' },
    { word: 'สวัสดี', lang: 'Thai' },
    { word: 'Namaste', lang: 'Namaste' }
  ];

  function playLanguageIntro(onFinish) {
    const curtain = $('#intro-curtain');
    const wordEl = $('#intro-greeting');
    const langEl = $('#intro-lang');

    if (!curtain || !wordEl) {
      onFinish?.();
      return;
    }

    let idx = 0;
    let timer = null;
    let fadeTimer = null;
    let finished = false;
    let currentAnim = null;

    const complete = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearTimeout(fadeTimer);
      curtain.classList.add($('#story-curtain') ? 'is-to-story' : 'is-leaving');
      onFinish?.();
      setTimeout(() => curtain.remove(), 800);
    };

    const step = () => {
      if (finished) return;
      const item = GREETINGS_24[idx];
      const total = GREETINGS_24.length;
      const isLast = idx === total - 1;

      wordEl.textContent = item.word;
      if (langEl) langEl.textContent = isLast ? 'Namaste' : item.lang;

      let delay = 150;
      if (idx === 0) delay = 520;
      else if (idx < 3) delay = 220;
      else if (isLast) delay = 1150;
      else if (idx >= total - 3) delay = 185 + (idx - (total - 3)) * 50;
      else {
        const t = (idx - 3) / (total - 6);
        delay = Math.round(170 - Math.sin(t * Math.PI) * 45);
      }

      currentAnim?.cancel();
      const inDur = Math.min(150, Math.floor(delay * 0.55));
      currentAnim = wordEl.animate(
        [
          { opacity: 0.15, transform: 'translateY(8px) scale(0.985)', filter: 'blur(5px)' },
          { opacity: 1, transform: 'translateY(0px) scale(1)', filter: 'blur(0px)' }
        ],
        { duration: inDur, easing: 'cubic-bezier(0.25, 1, 0.5, 1)', fill: 'forwards' }
      );

      if (isLast) {
        const centerEl = $('.intro-curtain__center', curtain) || wordEl;
        setTimeout(() => {
          if (finished) return;
          centerEl.animate(
            [
              { transform: 'scale(1)', opacity: 1, filter: 'blur(0px)' },
              { transform: 'scale(1.16)', opacity: 1, filter: 'blur(0px)', offset: 0.28 },
              { transform: 'scale(3.4)', opacity: 0, filter: 'blur(12px)' }
            ],
            { duration: 950, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
          );
        }, 180);
        timer = setTimeout(complete, delay);
        return;
      }

      const outStart = Math.max(inDur, delay - 65);
      fadeTimer = setTimeout(() => {
        if (finished) return;
        wordEl.animate(
          [
            { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
            { opacity: 0.15, transform: 'translateY(-6px)', filter: 'blur(4px)' }
          ],
          { duration: 65, easing: 'ease-in', fill: 'forwards' }
        );
      }, outStart);

      idx++;
      timer = setTimeout(step, delay);
    };

    step();
  }

  const STORY_BEATS = [
    {
      chapter: '01 / MY STORY',
      parts: [
        { t: 'My story — I’m ', accent: false },
        { t: 'Gowtham Vanapalli.', accent: true }
      ],
      sub: 'Architecting intelligent interfaces & AI systems from India.',
      hold: 1050
    },
    {
      chapter: '02 / CRAFT',
      parts: [
        { t: 'I build ', accent: false },
        { t: 'Full-Stack', accent: true },
        { t: ' platforms & ', accent: false },
        { t: 'Autonomous AI.', accent: true }
      ],
      sub: 'Next.js 15, Python orchestrators, and neural speech pipelines.',
      hold: 1050
    },
    {
      chapter: '03 / IMPACT',
      parts: [
        { t: 'From ', accent: false },
        { t: 'Samvad AI', accent: true },
        { t: ' at ', accent: false },
        { t: '0ms', accent: true },
        { t: ' to interactive systems.', accent: false }
      ],
      sub: 'Watch the silver halftone portrait emerge.',
      hold: 900
    }
  ];

  function playStoryIntro(onFinish) {
    const curtain = $('#story-curtain');
    const chapterEl = $('#story-chapter');
    const lineEl = $('#story-line');
    const subEl = $('#story-sub');
    const barEl = $('#story-bar');

    if (!curtain || !lineEl) {
      onFinish?.();
      return;
    }

    let beatIdx = 0;
    let timer = null;
    let typeTimer = null;
    let finished = false;

    const complete = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearTimeout(typeTimer);
      curtain.classList.add('is-leaving');
      onFinish?.();
      setTimeout(() => curtain.remove(), 1150);
    };

    const cursorEl = document.createElement('span');
    cursorEl.className = 'story-cursor is-blinking';
    cursorEl.setAttribute('aria-hidden', 'true');

    const typeBeat = () => {
      if (finished) return;
      const beat = STORY_BEATS[beatIdx];
      if (chapterEl) {
        chapterEl.textContent = beat.chapter;
        chapterEl.classList.add('is-on');
      }
      if (barEl) {
        barEl.style.width = `${Math.round(((beatIdx + 1) / STORY_BEATS.length) * 100)}%`;
      }
      if (subEl) {
        subEl.textContent = '';
        subEl.style.opacity = '0';
      }

      const chars = [];
      beat.parts.forEach((p) => {
        for (const ch of p.t) {
          chars.push({ ch, accent: p.accent });
        }
      });

      lineEl.innerHTML = '';
      lineEl.appendChild(cursorEl);
      cursorEl.classList.add('is-blinking');

      let activeSpan = null;
      let prevAccent = null;
      let cIdx = 0;

      const finishTypingBeat = () => {
        if (finished) return;
        cursorEl.classList.add('is-blinking');
        if (subEl) {
          subEl.textContent = beat.sub;
          subEl.animate(
            [
              { opacity: 0, transform: 'translateY(0.8rem)', filter: 'blur(6px)' },
              { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' }
            ],
            { duration: 460, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
          );
        }

        if (beatIdx === STORY_BEATS.length - 1) {
          timer = setTimeout(complete, beat.hold + 220);
          return;
        }

        timer = setTimeout(() => {
          if (finished) return;
          lineEl.animate(
            [
              { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
              { opacity: 0, transform: 'translateY(-1.2rem)', filter: 'blur(8px)' }
            ],
            { duration: 260, easing: 'ease-in', fill: 'forwards' }
          );
          subEl?.animate(
            [
              { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
              { opacity: 0, transform: 'translateY(-0.6rem)', filter: 'blur(5px)' }
            ],
            { duration: 220, easing: 'ease-in', fill: 'forwards' }
          );
          timer = setTimeout(() => {
            lineEl.getAnimations?.().forEach((a) => a.cancel());
            lineEl.style.opacity = '';
            beatIdx++;
            typeBeat();
          }, 280);
        }, beat.hold);
      };

      const stepChar = () => {
        if (finished) return;
        cursorEl.classList.remove('is-blinking');
        if (cIdx >= chars.length) {
          finishTypingBeat();
          return;
        }

        const item = chars[cIdx++];
        if (!activeSpan || prevAccent !== item.accent) {
          activeSpan = document.createElement('span');
          activeSpan.className = item.accent ? 'story-word is-accent' : 'story-word';
          lineEl.insertBefore(activeSpan, cursorEl);
          prevAccent = item.accent;
        }
        activeSpan.textContent += item.ch;

        const isPunct = item.ch === ',' || item.ch === '.' || item.ch === '—';
        const pace = isPunct ? 105 : 32;
        typeTimer = setTimeout(stepChar, pace);
      };

      const preDelay = beatIdx === 0 ? 1040 : 170;
      typeTimer = setTimeout(stepChar, preDelay);
    };

    typeBeat();
  }

  // Procedural tileable 128x128 blue-noise grain texture (zero grid artifacts, silver-halide distribution)
  function createBlueNoiseTexture() {
    const N = 128;
    const data = new Uint8Array(N * N * 4);
    const vals = new Float32Array(N * N);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        // Interleaved gradient noise + multi-tap blue-noise high-pass mix (clean organic film crystal spectrum)
        const ign1 = ((52.9829189 * ((0.06711056 * x + 0.00583715 * y) % 1)) % 1);
        const ign2 = ((52.9829189 * ((0.06711056 * ((x + 37) % N) + 0.00583715 * ((y + 71) % N)) % 1)) % 1);
        const rnd = (ign1 * 0.65 + (1 - ign2) * 0.35 + Math.random() * 0.25) % 1;
        vals[y * N + x] = rnd;
      }
    }
    for (let i = 0; i < N * N; i++) {
      const v = Math.max(0, Math.min(255, Math.round(vals[i] * 255)));
      data[i * 4] = v;
      data[i * 4 + 1] = v;
      data[i * 4 + 2] = v;
      data[i * 4 + 3] = 255;
    }
    const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    return tex;
  }

  // =========================================================================
  // 2. GLOBAL STATE & DOM HELPERS
  // =========================================================================
  const state = {
    screen: 'hero',
    filter: 'all',
    view: 'strip',
    caseSlug: 'samvad-ai',
    filtered: [...PROJECTS],
    mouse: { x: 0, y: 0, tx: 0, ty: 0 }
  };

  const html = document.documentElement;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const THEME_PALETTES = {
    studio: {
      bgColor: [0.851, 0.800, 0.706],
      faceFill: '#1d1915',
      baseRgb: '29, 25, 21',
      accentRgb: '181, 64, 30',
      dotAlpha: 0.16
    },
    dark: {
      bgColor: [0.094, 0.082, 0.075],
      faceFill: '#f0e8da',
      baseRgb: '240, 232, 218',
      accentRgb: '241, 218, 117',
      dotAlpha: 0.20
    },
    blueprint: {
      bgColor: [0.063, 0.106, 0.149],
      faceFill: '#efe8d8',
      baseRgb: '239, 232, 216',
      accentRgb: '224, 141, 79',
      dotAlpha: 0.22
    }
  };
  const getThemePalette = (t = html.getAttribute('data-theme')) => THEME_PALETTES[t] || THEME_PALETTES.studio;

  // Inject staggered dot scanlines under nav links
  function initScanlines() {
    $$('[data-scan]').forEach((el) => {
      const scan = document.createElement('span');
      scan.className = 'scan';
      scan.setAttribute('aria-hidden', 'true');
      const count = 14;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('i');
        dot.style.setProperty('--d', `${i * 22}ms`);
        scan.appendChild(dot);
      }
      el.appendChild(scan);
    });
  }

  // Reveal [data-goo] elements smoothly
  function revealGoo(container, delayStep = 0.07) {
    const els = $$('[data-goo]', container);
    els.forEach((el, idx) => {
      el.classList.remove('is-in');
      el.style.transitionDelay = `${idx * delayStep}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => el.classList.add('is-in'));
      });
    });
  }

  // =========================================================================
  // 3. 3D WEBGL DEPTH STAGE (SIZE-MODULATED NANO-DOTS -> BRIGHT PHOTO -> RECEDE -> ABOUT)
  // =========================================================================
  class Stage3D {
    constructor(container) {
      this.container = container;
      this.ok = false;
      this.photoOpacity = 0;       // 0 = pure nano-dot portrait, 1 = crisp bright photo
      this.targetPhotoOpacity = 0;
      this.dotsScatter = 0;        // 0 = crisp nano-dots forming image, 1 = dots dispersed/disappeared
      this.sceneMix = 0;           // 0 = hero room, 1 = about portrait
      this.targetSceneMix = 0;
      this.recede = 0;             // 0..1 Hero -> Portfolio depth pull-back & bokeh
      this.handoff = 0;            // 0..1 Hero -> About cinematic camera push-in
      this.aboutScrollNorm = 0;
      this.time = 0;

      // Real-time interactive physics state (velocity wake + click shockwave)
      this.pointerVel = { x: 0, y: 0 };
      this.lastMouse = { x: 0, y: 0 };
      this.impulse = 0;
      this.rippleOrigin = { x: 0.5, y: 0.5 };
      this.rippleTime = 9.0;
      this.rippleStrength = 0;

      if (typeof THREE === 'undefined') {
        this.fallbackCSS();
        return;
      }

      try {
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.setClearColor(0x080707, 1);
        container.appendChild(this.renderer.domElement);

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(22, window.innerWidth / window.innerHeight, 0.1, 50);
        this.camera.position.set(0, 0, 5.52);

        this.setupPhotoMesh();
        this.setupWakeTrail();
        this.setupParticles();
        this.loadTextures();

        window.addEventListener('pointerdown', (e) => {
          if (state.screen !== 'hero') return;
          if (e.target.closest('a, button, .header, nav')) return;
          this.triggerRipple(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
          this.stampWake(e.clientX / window.innerWidth, e.clientY / window.innerHeight, 34);
        });

        window.addEventListener('mousemove', (e) => {
          if (state.screen !== 'hero' || html.classList.contains('is-intro')) return;
          this.stampWake(e.clientX / window.innerWidth, e.clientY / window.innerHeight, 26);
        });

        window.addEventListener('resize', () => this.onResize());
        this.ok = true;
      } catch (e) {
        console.warn('WebGL Stage fallback:', e);
        this.fallbackCSS();
      }
    }

    setupWakeTrail() {
      this.wakeCanvas = document.createElement('canvas');
      this.wakeCanvas.width = 320;
      this.wakeCanvas.height = 180;
      this.wakeCtx = this.wakeCanvas.getContext('2d');
      this.wakeTex = new THREE.CanvasTexture(this.wakeCanvas);
      this.wakeTex.minFilter = THREE.LinearFilter;
      this.wakeTex.magFilter = THREE.LinearFilter;
      this.photoMat.uniforms.uWakeMap.value = this.wakeTex;
      this.lastWakePt = null;
      this.wakeStrokes = [];
    }

    stampWake(nx, ny, radius = 26) {
      if (!this.wakeCtx || !this.wakeCanvas) return;
      const w = this.wakeCanvas.width;
      const h = this.wakeCanvas.height;
      const x = nx * w;
      const y = ny * h;
      const prev = this.lastWakePt;
      const steps = prev ? Math.min(16, Math.max(1, Math.ceil(Math.hypot(x - prev.x, y - prev.y) / 7))) : 1;
      const now = performance.now();
      for (let s = 0; s < steps; s++) {
        const t = steps === 1 ? 1 : s / (steps - 1);
        const px = (prev ? prev.x + (x - prev.x) * t : x) + (Math.random() - 0.5) * 6;
        const py = (prev ? prev.y + (y - prev.y) * t : y) + (Math.random() - 0.5) * 6;
        this.wakeStrokes.push({
          x: px,
          y: py,
          r: (radius * 0.44) + Math.random() * 5,
          t0: now,
          maxMs: 1850
        });
      }
      if (this.wakeStrokes.length > 150) {
        this.wakeStrokes.splice(0, this.wakeStrokes.length - 150);
      }
      this.lastWakePt = { x, y };
    }

    setTheme(theme) {
      if (!this.ok || !this.photoMat) return;
      const pal = getThemePalette(theme);
      this.photoMat.uniforms.uBgColor.value.set(pal.bgColor[0], pal.bgColor[1], pal.bgColor[2]);
    }

    triggerRipple(uvX, uvY) {
      this.rippleOrigin.x = uvX;
      this.rippleOrigin.y = uvY;
      this.rippleTime = 0;
      this.rippleStrength = 1.0;
      this.impulse = Math.min(1.8, this.impulse + 0.85);
    }

    fallbackCSS() {
      this.container.style.background = `#080707 url('assets/gowtham-hero-orig.jpeg') center / cover no-repeat`;
    }

    loadTextures() {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      const cfgLossless = (tex, isSrgb) => {
        if (isSrgb) tex.colorSpace = THREE.SRGBColorSpace;
        tex.generateMipmaps = false;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
      };
      this.texHero = loader.load('assets/gowtham-hero-orig.jpeg', (tex) => {
        cfgLossless(tex, true);
        this.photoMat.uniforms.uHeroMap.value = tex;
        this.particleMat.uniforms.uHeroMap.value = tex;
        this.heroAspect = tex.image.width / tex.image.height;
        this.updatePlaneCover();
      });
      this.texHeroDepth = loader.load('assets/gowtham-hero-depth.webp', (tex) => {
        cfgLossless(tex, false);
        this.photoMat.uniforms.uHeroDepth.value = tex;
        this.particleMat.uniforms.uHeroDepth.value = tex;
      });
      this.texAbout = loader.load('assets/gowtham-portrait-orig.jpeg', (tex) => {
        cfgLossless(tex, true);
        this.photoMat.uniforms.uAboutMap.value = tex;
        this.aboutAspect = tex.image.width / tex.image.height;
      });
      this.texAboutDepth = loader.load('assets/gowtham-portrait-depth.webp', (tex) => {
        cfgLossless(tex, false);
        this.photoMat.uniforms.uAboutDepth.value = tex;
      });
    }

    setupPhotoMesh() {
      const geo = new THREE.PlaneGeometry(1, 1, 96, 64);
      this.blueNoiseTex = createBlueNoiseTexture();
      this.photoMat = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uHeroMap: { value: null },
          uHeroDepth: { value: null },
          uAboutMap: { value: null },
          uAboutDepth: { value: null },
          uWakeMap: { value: null },
          uBlueNoise: { value: this.blueNoiseTex },
          uBgColor: { value: new THREE.Vector3(0.851, 0.800, 0.706) },
          uSceneMix: { value: 0 },
          uPhotoAlpha: { value: 0 },
          uMorph: { value: 1 },
          uDepthScale: { value: 0.09 },
          uTime: { value: 0 },
          uRecede: { value: 0 },
          uHandoff: { value: 0 },
          uAboutDissolve: { value: 0 },
          uRippleOrigin: { value: new THREE.Vector2(0.5, 0.5) },
          uRippleTime: { value: 9.0 },
          uRippleStrength: { value: 0 },
          uAspect: { value: window.innerWidth / window.innerHeight },
          uHeroUvScale: { value: new THREE.Vector2(1, 1) },
          uAboutUvScale: { value: new THREE.Vector2(1, 1) },
          uAboutShiftX: { value: 0 }
        },
        vertexShader: `
          uniform sampler2D uHeroDepth;
          uniform sampler2D uAboutDepth;
          uniform float uSceneMix;
          uniform float uDepthScale;
          uniform float uAboutDissolve;
          uniform vec2 uHeroUvScale;
          uniform vec2 uAboutUvScale;
          uniform float uAboutShiftX;
          varying vec2 vHeroUv;
          varying vec2 vAboutUv;
          varying vec2 vRawUv;
          varying float vDepth;

          void main() {
            vRawUv = uv;
            vHeroUv = (uv - 0.5) * uHeroUvScale + 0.5;
            vec2 auv = uv - vec2(uAboutShiftX, -uAboutDissolve * 0.04);
            vAboutUv = (auv - 0.5) * uAboutUvScale + 0.5;

            float dHero = texture2D(uHeroDepth, clamp(vHeroUv, 0.0, 1.0)).r;
            float dAbout = texture2D(uAboutDepth, clamp(vAboutUv, 0.0, 1.0)).r;
            float d = mix(dHero, dAbout, uSceneMix);
            vDepth = d;

            vec3 pos = position;
            pos.z += (d - 0.55) * uDepthScale;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uHeroMap;
          uniform sampler2D uAboutMap;
          uniform sampler2D uWakeMap;
          uniform sampler2D uBlueNoise;
          uniform vec3 uBgColor;
          uniform float uSceneMix;
          uniform float uPhotoAlpha;
          uniform float uMorph;
          uniform float uTime;
          uniform float uRecede;
          uniform float uHandoff;
          uniform float uAboutDissolve;
          uniform vec2 uRippleOrigin;
          uniform float uRippleTime;
          uniform float uRippleStrength;
          uniform float uAspect;
          varying vec2 vHeroUv;
          varying vec2 vAboutUv;
          varying vec2 vRawUv;
          varying float vDepth;

          float hash12(vec2 p) {
            vec3 p3 = fract(vec3(p.xyx) * 0.1031);
            p3 += dot(p3, p3.yzx + 33.33);
            return fract((p3.x + p3.y) * p3.z);
          }

          float vnoise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash12(i);
            float b = hash12(i + vec2(1.0, 0.0));
            float c = hash12(i + vec2(0.0, 1.0));
            float d = hash12(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
          }

          // Multi-tap spiral bokeh blur matching pivenilya.com photoColor(uv)
          vec3 sampleBokeh(sampler2D tex, vec2 uv, float blurAmt) {
            vec2 cUv = clamp(uv, 0.0, 1.0);
            if (blurAmt <= 0.001) return texture2D(tex, cUv).rgb;
            vec3 sum = texture2D(tex, cUv).rgb;
            for (int i = 0; i < 12; i++) {
              float a = float(i) * 2.39996;
              vec2 off = vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / 12.0) * blurAmt;
              sum += texture2D(tex, clamp(uv + off, 0.0, 1.0)).rgb;
            }
            return sum / 13.0;
          }

          void main() {
            float blur = uRecede * 0.016 + uHandoff * 0.014;
            vec2 rDiff = (vRawUv - uRippleOrigin) * vec2(uAspect, 1.0);
            float rDist = length(rDiff);
            float ringBand = abs(rDist - uRippleTime * 0.92);
            float ringShape = (1.0 - smoothstep(0.0, 0.14, ringBand)) * uRippleStrength;
            vec2 heroUvRippled = vHeroUv + normalize(rDiff + 1e-4) * sin((rDist - uRippleTime * 0.92) * 32.0) * ringShape * 0.009 * (1.0 - uSceneMix);
            vec3 cHero = sampleBokeh(uHeroMap, heroUvRippled, blur * (1.0 - uSceneMix));
            vec3 cAbout = texture2D(uAboutMap, clamp(vAboutUv, 0.0, 1.0)).rgb;
            float edgeFadeX = smoothstep(0.0, 0.09, vAboutUv.x) * smoothstep(1.0, 0.91, vAboutUv.x);
            float edgeFadeY = smoothstep(0.0, 0.04, vAboutUv.y) * smoothstep(1.0, 0.96, vAboutUv.y);
            float softBounds = edgeFadeX * edgeFadeY;
            vec3 aboutLeft = mix(vec3(0.016, 0.011, 0.009), cAbout, softBounds);

            // Ragged charcoal-slate cursor cutout exposing aperiodic silver halftone grain underneath Hero (zero tile seam)
            vec2 qUv = floor(vRawUv * vec2(320.0, 180.0)) / vec2(320.0, 180.0);
            float wakeRaw = texture2D(uWakeMap, mix(vRawUv, qUv, 0.32)).r;
            float wakePresence = smoothstep(0.03, 0.25, wakeRaw);
            float wakeWarp = (vnoise(vRawUv * 36.0 + vec2(0.0, uTime * 0.08)) - 0.5) * 0.30
                           + (vnoise(vRawUv * 108.0) - 0.5) * 0.16;
            float inWake = step(0.42, wakeRaw + wakeWarp * wakePresence) * wakePresence * (1.0 - uRecede);
            float heroLuma = pow(max(dot(cHero, vec3(0.299, 0.587, 0.114)), 0.0001), 1.0 / 2.2);
            vec2 macroCell = floor(gl_FragCoord.xy / 64.0);
            vec2 macroJitter = vec2(hash12(macroCell), hash12(macroCell + 19.7)) * 0.75;
            vec2 bnCoord = (gl_FragCoord.xy / 128.0) + macroJitter + vec2(floor(uTime * 18.0) * 0.37, floor(uTime * 12.0) * 0.61);
            float bn = mix(texture2D(uBlueNoise, bnCoord).r, hash12(gl_FragCoord.xy + floor(uTime * 24.0) * 19.3), 0.48);
            float stippleHit = step(bn, smoothstep(0.16, 0.88, heroLuma) * 0.76);
            vec3 wakeSlate = vec3(0.022, 0.026, 0.027);
            vec3 wakeSilver = vec3(0.46, 0.48, 0.49) * (0.48 + heroLuma * 0.65);
            vec3 wakeCol = mix(wakeSlate, wakeSilver, stippleHit);
            cHero = mix(cHero, wakeCol, inWake * 0.96);

            // Crisp organic half-face split on About (sharp left face | full-bleed halftone stipple right page 00:48-00:58)
            float n = vnoise(vRawUv * 14.0) * 0.55 + vnoise(vRawUv * 42.0) * 0.45;
            float splitPos = mix(1.06, 0.495, smoothstep(0.0, 0.22, uAboutDissolve));
            float halfSplit = smoothstep(splitPos - 0.022, splitPos + 0.022, vRawUv.x + (n - 0.5) * 0.032);
            float aboutLumaSrgb = pow(max(dot(cAbout, vec3(0.299, 0.587, 0.114)), 0.0001), 1.0 / 2.2);
            float lumaStipple = mix(0.68, aboutLumaSrgb, softBounds);
            float fineGrain = hash12(gl_FragCoord.xy * 0.85);
            float inkDensity = smoothstep(0.08, 0.94, 1.0 - lumaStipple);
            float dotMask = step(fineGrain, inkDensity * 0.88 + 0.06);
            vec3 parchment = pow(max(uBgColor, vec3(0.01)), vec3(2.2));
            vec3 inkCol = vec3(0.018, 0.015, 0.013);
            vec3 stippledRight = mix(parchment, mix(parchment, inkCol, 0.56), dotMask);
            vec3 aboutFinal = mix(aboutLeft, stippledRight, halfSplit * step(0.02, uAboutDissolve));

            vec3 col = mix(cHero, aboutFinal, uSceneMix);

            // Blue-noise cinema film grain alive across Hero and Portfolio
            float liveGrain = (bn - 0.5) * mix(0.014, 0.022, uRecede) * (1.0 - uSceneMix);
            col += liveGrain;

            float distEdge = length((vRawUv - 0.5) * vec2(1.25, 0.95));
            float vig = 1.0 - smoothstep(0.75, 1.38, distEdge) * 0.12 * uRecede * (1.0 - uSceneMix);
            col *= vig;
            col *= mix(1.0, 0.96, uRecede * (1.0 - uSceneMix));

            // Hold pure monochrome silver halftone portrait cleanly before rich color photography develops through the grain
            float dotDevelop = smoothstep(0.68 + bn * 0.14, 0.99, uMorph);
            float morphMask = mix(dotDevelop, 1.0, uSceneMix);

            gl_FragColor = vec4(col, uPhotoAlpha * morphMask);
            #include <colorspace_fragment>
          }
        `
      });
      this.photoMesh = new THREE.Mesh(geo, this.photoMat);
      this.scene.add(this.photoMesh);
      this.heroAspect = 16 / 9;
      this.aboutAspect = 0.8;
      this.updatePlaneCover();
    }

    setupParticles() {
      // Sample text "Gowtham Vanapalli" onto offscreen canvas for intro word morph
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#fff';
      ctx.font = '600 96px "TT Norms Pro", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Gowtham Vanapalli', c.width / 2, c.height / 2);

      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      const textPts = [];
      for (let y = 0; y < c.height; y += 3) {
        for (let x = 0; x < c.width; x += 3) {
          if (data[(y * c.width + x) * 4] > 90) {
            textPts.push(
              ((x / c.width) - 0.5) * 2.5,
              -((y / c.height) - 0.5) * 0.62
            );
          }
        }
      }

      // 140,000 ultra-fine nano-texture dots on a 560x250 jittered grid forming Gowtham's portrait by size!
      const COLS = 560;
      const ROWS = 250;
      const COUNT = COLS * ROWS;
      const pos = new Float32Array(COUNT * 3);
      const textPos = new Float32Array(COUNT * 3);
      const photoUV = new Float32Array(COUNT * 2);
      const seed = new Float32Array(COUNT);

      const textCount = textPts.length / 2;
      let idx = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let col = 0; col < COLS; col++) {
          const i = idx++;
          const u = (col + Math.random()) / COLS;
          const v = (r + Math.random()) / ROWS;
          photoUV[i * 2] = u;
          photoUV[i * 2 + 1] = v;

          const ti = (i % textCount) * 2;
          const tx = textPts[ti] + (Math.random() - 0.5) * 0.014;
          const ty = textPts[ti + 1] + (Math.random() - 0.5) * 0.014;
          textPos[i * 3] = tx;
          textPos[i * 3 + 1] = ty;
          textPos[i * 3 + 2] = (Math.random() - 0.5) * 0.22;

          // Initial scatter
          pos[i * 3] = (u - 0.5) * 3.8 + (Math.random() - 0.5) * 0.4;
          pos[i * 3 + 1] = (v - 0.5) * 2.2 + (Math.random() - 0.5) * 0.4;
          pos[i * 3 + 2] = 0.8 + Math.random() * 1.4;

          seed[i] = Math.random();
        }
      }

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      pGeo.setAttribute('aTextPos', new THREE.BufferAttribute(textPos, 3));
      pGeo.setAttribute('aPhotoUV', new THREE.BufferAttribute(photoUV, 2));
      pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));

      this.particleMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uAssemble: { value: 0 },
          uMorph: { value: 0 },       // 0 -> 1 assemble nano-dot image
          uDotsScatter: { value: 0 }, // 0 -> 1 scroll interacts with dots & makes them dissolve away!
          uPhotoAlpha: { value: 0 },
          uHeroMap: { value: null },
          uHeroDepth: { value: null },
          uPlaneSize: { value: new THREE.Vector2(3.6, 2.0) },
          uHeroUvScale: { value: new THREE.Vector2(1, 1) },
          uDepthScale: { value: 0.09 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uPointerVel: { value: new THREE.Vector2(0, 0) },
          uImpulse: { value: 0 },
          uRippleOrigin: { value: new THREE.Vector2(0.5, 0.5) },
          uRippleTime: { value: 9.0 },
          uRippleStrength: { value: 0 },
          uAspect: { value: window.innerWidth / window.innerHeight },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
          uAlpha: { value: 1 },
          uRecede: { value: 0 }
        },
        vertexShader: `
          attribute vec3 aTextPos;
          attribute vec2 aPhotoUV;
          attribute float aSeed;
          uniform float uTime;
          uniform float uAssemble;
          uniform float uMorph;
          uniform float uDotsScatter;
          uniform float uPhotoAlpha;
          uniform float uRecede;
          uniform sampler2D uHeroMap;
          uniform sampler2D uHeroDepth;
          uniform vec2 uPlaneSize;
          uniform vec2 uHeroUvScale;
          uniform float uDepthScale;
          uniform vec2 uMouse;
          uniform vec2 uPointerVel;
          uniform float uImpulse;
          uniform vec2 uRippleOrigin;
          uniform float uRippleTime;
          uniform float uRippleStrength;
          uniform float uAspect;
          uniform float uPixelRatio;
          varying float vAlpha;
          varying vec3 vColor;

          void main() {
            // Sample true image color & 3D depth for this nano-dot
            vec2 hUv = clamp((aPhotoUV - 0.5) * uHeroUvScale + 0.5, 0.0, 1.0);
            vec3 imgCol = texture2D(uHeroMap, hUv).rgb;
            float dHero = texture2D(uHeroDepth, hUv).r;
            vec3 srgbCol = pow(max(imgCol, vec3(0.0)), vec3(1.0 / 2.2));
            float lumaSrgb = dot(srgbCol, vec3(0.299, 0.587, 0.114));

            vec3 targetPhotoPos = vec3(
              (aPhotoUV.x - 0.5) * uPlaneSize.x,
              (aPhotoUV.y - 0.5) * uPlaneSize.y,
              (dHero - 0.55) * uDepthScale
            );

            // Monochrome silver-halide grain emergence in-situ (matches reference 00:16-00:21 — zero orange meteors)
            float emergeDelay = aSeed * 0.46 + (1.0 - lumaSrgb) * 0.22;
            float emerge = clamp((uMorph - emergeDelay) / max(0.001, 0.72 - emergeDelay), 0.0, 1.0);
            float landed = 1.0 - pow(1.0 - emerge, 2.4);
            float arc = 1.0 - landed;
            vec3 pFinal = targetPhotoPos + vec3(
              (aSeed - 0.5) * 0.06 * arc,
              (fract(aSeed * 7.3) - 0.5) * 0.06 * arc,
              (aSeed * 0.95 - 0.25) * arc
            );

            // Scroll-driven gentle grain scatter
            float sc = clamp(uDotsScatter, 0.0, 1.0);
            float radial = length(aPhotoUV - vec2(0.54, 0.52));
            float scrollWave = smoothstep(0.0, 0.75, sc - radial * 0.45 + aSeed * 0.25);
            float angle = aSeed * 6.28318 + radial * 5.0;
            pFinal.x += cos(angle) * scrollWave * 0.65;
            pFinal.y += (sin(angle) * 0.55 + 0.35) * scrollWave * 0.55;
            pFinal.z += scrollWave * (0.4 + aSeed * 0.8);

            // Click shockwave expanding across surface
            vec2 pAspect = vec2(uAspect, 1.0);
            vec2 rippleDiff = (aPhotoUV - uRippleOrigin) * pAspect;
            float rDist = length(rippleDiff);
            float ringBand = abs(rDist - uRippleTime * 0.92);
            float ringWave = (1.0 - smoothstep(0.0, 0.14, ringBand)) * uRippleStrength;

            vec4 mv = modelViewMatrix * vec4(pFinal, 1.0);
            vec4 clip = projectionMatrix * mv;
            clip.xy += normalize(rippleDiff + 1e-4) * ringWave * 0.06 * clip.w * (0.5 + aSeed * 0.6);

            gl_Position = clip;

            // Fine silver-halide halftone stipple crystals scaling gently with image tone
            float grainSize = 0.75 + pow(lumaSrgb, 1.1) * 1.45;
            gl_PointSize = (grainSize + ringWave * 1.1) * uPixelRatio * (1.0 - scrollWave * 0.45);

            float silverTone = pow(lumaSrgb, 1.28);
            vColor = vec3(0.84, 0.83, 0.81) * (0.22 + silverTone * 0.95) * (1.0 + ringWave * 0.35);

            float dotPresence = 0.14 + smoothstep(0.06, 0.65, lumaSrgb) * 0.86;
            float fadeIn = smoothstep(0.02, 0.28, uMorph * 1.2 - aSeed * 0.22);
            float fadeOutAfterDevelop = 1.0 - smoothstep(0.68, 0.98, uMorph);
            float fadeOnScroll = 1.0 - smoothstep(0.10, 0.40, sc + aSeed * 0.12);
            vAlpha = dotPresence * fadeIn * max(fadeOutAfterDevelop, ringWave * 0.5) * fadeOnScroll * (1.0 - uRecede);
          }
        `,
        fragmentShader: `
          uniform float uAlpha;
          varying float vAlpha;
          varying vec3 vColor;

          void main() {
            if (vAlpha < 0.01) discard;
            float d = length(gl_PointCoord - 0.5) * 2.0;
            if (d > 1.0) discard;
            float soft = 1.0 - smoothstep(0.45, 1.0, d);
            gl_FragColor = vec4(vColor, soft * vAlpha * uAlpha);
            #include <colorspace_fragment>
          }
        `
      });

      this.points = new THREE.Points(pGeo, this.particleMat);
      this.scene.add(this.points);
    }

    updatePlaneCover() {
      if (!this.photoMesh || !this.camera) return;
      const vpAspect = window.innerWidth / window.innerHeight;
      const dist = 5.52;
      const vH = 2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * dist;
      const vW = vH * vpAspect;

      // Full-screen cover sizing without excessive closeup zoom or losing quality
      this.heroPlaneSize = { w: vW * 1.025, h: vH * 1.025 };
      this.aboutPlaneSize = { w: vW * 1.02, h: vH * 1.02 };

      this.photoMesh.scale.set(this.heroPlaneSize.w, this.heroPlaneSize.h, 1);
      if (this.particleMat) {
        this.particleMat.uniforms.uPlaneSize.value.set(this.heroPlaneSize.w, this.heroPlaneSize.h);
      }

      const hA = this.heroAspect || (16 / 9);
      if (vpAspect > hA) {
        this.photoMat.uniforms.uHeroUvScale.value.set(1, hA / vpAspect);
        this.particleMat?.uniforms.uHeroUvScale.value.set(1, hA / vpAspect);
      } else {
        this.photoMat.uniforms.uHeroUvScale.value.set(vpAspect / hA, 1);
        this.particleMat?.uniforms.uHeroUvScale.value.set(vpAspect / hA, 1);
      }

      // About close-up portrait centered cleanly for half-face stipple split (matches 00:42-00:58)
      const narrow = window.innerWidth <= 767 || window.innerHeight > window.innerWidth;
      const aA = this.aboutAspect || 0.8;
      if (narrow) {
        this.photoMat.uniforms.uAboutUvScale.value.set(0.85, (aA / vpAspect) * 0.85);
        this.photoMat.uniforms.uAboutShiftX.value = 0;
      } else {
        this.photoMat.uniforms.uAboutUvScale.value.set((vpAspect / aA) * 0.72, 0.72);
        this.photoMat.uniforms.uAboutShiftX.value = 0;
      }
    }

    playIntro(onComplete) {
      if (!this.ok || typeof gsap === 'undefined') {
        onComplete?.();
        return;
      }
      // Silver-halide grain holds for ~3s behind "Gowtham Vanapalli" before full studio room develops
      this.targetPhotoOpacity = 1;
      this.photoOpacity = 1;
      this.dotsScatter = 0;
      gsap.killTweensOf(this.particleMat.uniforms.uMorph);
      this.particleMat.uniforms.uMorph.value = 0;
      this.photoMat.uniforms.uMorph.value = 0;
      gsap.to(this.particleMat.uniforms.uMorph, {
        value: 1,
        duration: 4.1,
        ease: 'power1.inOut',
        onComplete: () => onComplete?.()
      });
    }

    setDotsScatter(v) {
      this.dotsScatter = Math.max(0, Math.min(1, v));
      if (this.ok) this.particleMat.uniforms.uDotsScatter.value = this.dotsScatter;
    }

    setPhotoReveal(v) {
      this.targetPhotoOpacity = Math.max(0, Math.min(1, v));
    }

    setRecede(v) {
      this.recede = Math.max(0, Math.min(1, v));
      if (this.ok) this.photoMat.uniforms.uRecede.value = this.recede;
    }

    setHandoff(v) {
      this.handoff = Math.max(0, Math.min(1, v));
      if (this.ok) this.photoMat.uniforms.uHandoff.value = this.handoff;
    }

    setScreen(screen) {
      if (!this.ok) return;
      if (screen === 'hero') {
        this.targetSceneMix = 0;
        this.sceneMix = 0;
        this.aboutScrollNorm = 0;
        this.photoMat.uniforms.uSceneMix.value = 0;
        this.photoMat.uniforms.uAboutDissolve.value = 0;
        this.targetPhotoOpacity = 1;
        gsap.to(this, {
          recede: 0, handoff: 0, duration: 0.85, ease: 'power2.out', onUpdate: () => {
            this.photoMat.uniforms.uRecede.value = this.recede;
            this.photoMat.uniforms.uHandoff.value = this.handoff;
          }
        });
      } else if (screen === 'portfolio') {
        this.targetPhotoOpacity = 1;
        this.dotsScatter = 1;
        this.particleMat.uniforms.uDotsScatter.value = 1;
        this.particleMat.uniforms.uMorph.value = 1;
        this.photoMat.uniforms.uMorph.value = 1;
        this.targetSceneMix = 0;
        gsap.to(this, {
          recede: 1, handoff: 0, duration: 0.9, ease: 'power2.out', onUpdate: () => {
            this.photoMat.uniforms.uRecede.value = this.recede;
            this.photoMat.uniforms.uHandoff.value = this.handoff;
          }
        });
      } else if (screen === 'about') {
        this.targetPhotoOpacity = 1;
        this.dotsScatter = 1;
        this.particleMat.uniforms.uDotsScatter.value = 1;
        this.particleMat.uniforms.uMorph.value = 1;
        this.photoMat.uniforms.uMorph.value = 1;
        this.targetSceneMix = 1;
        this.sceneMix = 1;
        this.photoMat.uniforms.uSceneMix.value = 1;
        this.handoff = 0;
        this.photoMat.uniforms.uHandoff.value = 0;
        this.recede = 0;
        this.photoMat.uniforms.uRecede.value = 0;
      } else {
        this.targetPhotoOpacity = 0.15;
      }
    }

    setAboutScroll(norm) {
      this.aboutScrollNorm = norm;
      if (this.ok) {
        this.photoMat.uniforms.uAboutDissolve.value = norm;
      }
    }

    onResize() {
      if (!this.ok) return;
      const aspect = window.innerWidth / window.innerHeight;
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.photoMat.uniforms.uAspect.value = aspect;
      this.particleMat.uniforms.uAspect.value = aspect;
      this.particleMat.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
      this.updatePlaneCover();
    }

    tick(dt) {
      if (!this.ok) return;
      if (state.screen === 'case' || state.screen === 'contacts') {
        return;
      }
      const safeDt = Math.min(dt, 0.033);
      this.time += safeDt;

      this.photoOpacity += (this.targetPhotoOpacity - this.photoOpacity) * 0.16;
      this.sceneMix += (this.targetSceneMix - this.sceneMix) * 0.24;
      if (Math.abs(this.targetSceneMix - this.sceneMix) < 0.012) this.sceneMix = this.targetSceneMix;

      // Self-healing real-time timestamped wake trail (100% deterministic recovery after ~1.85s regardless of FPS)
      if (this.wakeCtx && this.wakeCanvas && this.wakeStrokes) {
        const now = performance.now();
        if (this.wakeStrokes.length > 0) {
          this.wakeStrokes = this.wakeStrokes.filter((p) => state.screen === 'hero' && (now - p.t0) < p.maxMs);
          const ctx = this.wakeCtx;
          ctx.clearRect(0, 0, this.wakeCanvas.width, this.wakeCanvas.height);
          for (let i = 0; i < this.wakeStrokes.length; i++) {
            const p = this.wakeStrokes[i];
            const k = 1 - Math.min(1, (now - p.t0) / p.maxMs);
            const alpha = k * k * (3 - 2 * k);
            const rr = p.r * (0.45 + 0.55 * k);
            const g = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, rr);
            g.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
            g.addColorStop(0.55, `rgba(255, 255, 255, ${(alpha * 0.62).toFixed(3)})`);
            g.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, rr, 0, Math.PI * 2);
            ctx.fill();
          }
          if (this.wakeTex) this.wakeTex.needsUpdate = true;
          this.wakeWasActive = true;
        } else if (this.wakeWasActive) {
          this.wakeCtx.clearRect(0, 0, this.wakeCanvas.width, this.wakeCanvas.height);
          if (this.wakeTex) this.wakeTex.needsUpdate = true;
          this.wakeWasActive = false;
          this.lastWakePt = null;
        }
      }

      // Update real pointer velocity wake + damped impulse + click ripple shockwave
      const dvx = state.mouse.tx - this.lastMouse.x;
      const dvy = state.mouse.ty - this.lastMouse.y;
      this.lastMouse.x = state.mouse.tx;
      this.lastMouse.y = state.mouse.ty;
      const speed = Math.hypot(dvx, dvy);
      if (speed > 0.002 && state.screen === 'hero') {
        this.pointerVel.x = THREE.MathUtils.lerp(this.pointerVel.x, dvx / Math.max(safeDt, 0.008) * 0.08, 0.35);
        this.pointerVel.y = THREE.MathUtils.lerp(this.pointerVel.y, dvy / Math.max(safeDt, 0.008) * 0.08, 0.35);
        this.impulse = Math.min(1.5, this.impulse + speed * 4.5);
      }
      this.pointerVel.x *= Math.pow(0.05, safeDt);
      this.pointerVel.y *= Math.pow(0.05, safeDt);
      this.impulse *= Math.pow(0.04, safeDt);
      this.rippleTime += safeDt;
      this.rippleStrength *= Math.pow(0.16, safeDt);

      this.photoMat.uniforms.uPhotoAlpha.value = this.photoOpacity;
      this.photoMat.uniforms.uSceneMix.value = this.sceneMix;
      this.photoMat.uniforms.uMorph.value = this.particleMat.uniforms.uMorph.value;
      this.photoMat.uniforms.uTime.value = this.time;
      this.photoMat.uniforms.uRippleOrigin.value.set(this.rippleOrigin.x, this.rippleOrigin.y);
      this.photoMat.uniforms.uRippleTime.value = this.rippleTime;
      this.photoMat.uniforms.uRippleStrength.value = this.rippleStrength;

      this.particleMat.uniforms.uTime.value = this.time;
      this.particleMat.uniforms.uPhotoAlpha.value = this.photoOpacity;
      this.particleMat.uniforms.uDotsScatter.value = this.dotsScatter;
      this.particleMat.uniforms.uRecede.value = this.recede;
      this.particleMat.uniforms.uMouse.value.set(state.mouse.x, state.mouse.y);
      this.particleMat.uniforms.uPointerVel.value.set(this.pointerVel.x, this.pointerVel.y);
      this.particleMat.uniforms.uImpulse.value = this.impulse;
      this.particleMat.uniforms.uRippleOrigin.value.set(this.rippleOrigin.x, this.rippleOrigin.y);
      this.particleMat.uniforms.uRippleTime.value = this.rippleTime;
      this.particleMat.uniforms.uRippleStrength.value = this.rippleStrength;

      if (this.heroPlaneSize && this.aboutPlaneSize) {
        const pw = THREE.MathUtils.lerp(this.heroPlaneSize.w, this.aboutPlaneSize.w, this.sceneMix);
        const ph = THREE.MathUtils.lerp(this.heroPlaneSize.h, this.aboutPlaneSize.h, this.sceneMix);
        this.photoMesh.scale.set(pw, ph, 1);
      }

      // 3D Camera Parallax + Full-Screen Hero Distance (5.52) + Dolly Handoff
      const camAmp = (this.sceneMix > 0.5 ? 0.10 : 0.045) * (1.0 - this.recede * 0.45);
      const dollyZ = 5.52 + this.recede * 0.16 - this.handoff * 2.25;
      const dollyX = this.handoff * 0.34; // track toward Gowtham sitting right-of-center
      const dollyY = this.handoff * 0.24 - this.aboutScrollNorm * 0.08 * this.sceneMix;
      this.camera.position.set(
        state.mouse.x * camAmp + dollyX,
        state.mouse.y * camAmp * 0.65 + dollyY,
        dollyZ
      );
      this.camera.lookAt(dollyX * 0.85, dollyY * 0.85, 0);

      this.renderer.render(this.scene, this.camera);
    }
  }

  // =========================================================================
  // 4. INTERACTIVE PORTFOLIO CARDS, LIVE LAB WIDGETS & 3D PHYSICS STAGE
  // =========================================================================
  function getWidgetMarkup(p) {
    switch (p.slug) {
      case 'samvad-ai':
        return `
          <div class="p-card__widget" data-widget="samvad-ai">
            <div class="wlab__row">
              <div>
                <div class="wlab__label">SQLite WAL Hash Pipeline</div>
                <div class="wlab__metric" data-role="samvad-metric">0 ms • Cached Hit</div>
              </div>
              <div class="wlab__pills">
                <button type="button" class="wlab__pill is-on" data-mode="cache">SHA-256 Cache (0ms)</button>
                <button type="button" class="wlab__pill" data-mode="cold">Gemini Live (~460ms)</button>
              </div>
            </div>
            <div class="wlab__bars" data-role="samvad-bars">
              <i style="--h:32"></i><i style="--h:58"></i><i style="--h:82"></i><i style="--h:46"></i>
              <i style="--h:92"></i><i style="--h:68"></i><i style="--h:40"></i><i style="--h:88"></i>
              <i style="--h:74"></i><i style="--h:52"></i><i style="--h:96"></i><i style="--h:64"></i>
              <i style="--h:42"></i><i style="--h:78"></i><i style="--h:54"></i><i style="--h:36"></i>
            </div>
            <div class="wlab__transcript" data-role="samvad-log">
              "నమస్కారం సార్! B.Tech CSE(DS) &amp; Campus Hostel Verified • WhatsApp Slip Dispatched (₹0 API cost)"
            </div>
          </div>`;

      case 'bhasha-setu':
        return `
          <div class="p-card__widget" data-widget="bhasha-setu">
            <div class="wlab__row">
              <div>
                <div class="wlab__label">Full-Duplex Indic Bridge</div>
                <div class="wlab__metric" data-role="bhasha-metric">235 ms RTT</div>
              </div>
              <div class="wlab__pills">
                <button type="button" class="wlab__pill is-on" data-pair="te-hi">Telugu ⇄ Hindi</button>
                <button type="button" class="wlab__pill" data-pair="hi-en">Hindi ⇄ English</button>
                <button type="button" class="wlab__pill" data-pair="ta-te">Tamil ⇄ Telugu</button>
              </div>
            </div>
            <div class="wlab__list">
              <div class="wlab__item"><span>Source PCM Stream (16kHz)</span><b data-role="bhasha-src">మీరు ఎలా ఉన్నారు?</b></div>
              <div class="wlab__item"><span>Synthesized Honorific Output</span><b data-role="bhasha-dst">आप कैसे हैं? (Preserved)</b></div>
            </div>
          </div>`;

      case 'admissions-crm':
        return `
          <div class="p-card__widget" data-widget="admissions-crm">
            <div class="wlab__row">
              <div>
                <div class="wlab__label">Live Counseling Triage</div>
                <div class="wlab__metric" data-role="crm-metric">94 Active Leads</div>
              </div>
              <div class="wlab__pills">
                <button type="button" class="wlab__pill is-on" data-tier="all">All (3)</button>
                <button type="button" class="wlab__pill" data-tier="hot">High Intent</button>
                <button type="button" class="wlab__pill" data-tier="hostel">Hostel Req</button>
              </div>
            </div>
            <div class="wlab__list" data-role="crm-list">
              <div class="wlab__item"><span>#AU-409 • CSE Data Science</span><b>High Intent • Slip Sent</b></div>
              <div class="wlab__item"><span>#AU-412 • AI &amp; Robotics + Hostel</span><b>Hostel • Confirmed</b></div>
              <div class="wlab__item"><span>#AU-418 • ECE • Transport Req</span><b>Follow-up Queued</b></div>
            </div>
          </div>`;

      case 'co2-analytics':
        return `
          <div class="p-card__widget" data-widget="co2-analytics">
            <div class="wlab__row">
              <div>
                <div class="wlab__label">Global Forecast (190+ Nations)</div>
                <div class="wlab__metric" data-role="co2-metric">2026 • 36.4 Gt CO₂</div>
              </div>
              <span class="p-card__cat">R² 98.2%</span>
            </div>
            <svg class="wlab__svg" viewBox="0 0 320 74" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="co2g-${p.slug}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="currentColor" stop-opacity="0.34"/>
                  <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path d="M8,54 C70,48 125,22 185,20 C235,19 275,38 312,48 L312,72 L8,72 Z" fill="url(#co2g-${p.slug})"></path>
              <path d="M8,54 C70,48 125,22 185,20 C235,19 275,38 312,48" fill="none" stroke="currentColor" stroke-width="2.2"></path>
              <circle data-role="co2-dot" cx="185" cy="20" r="4.8" fill="var(--bg)" stroke="currentColor" stroke-width="2.2"></circle>
            </svg>
            <div class="wlab__slider-wrap">
              <span class="wlab__label">Horizon</span>
              <input class="wlab__slider" type="range" min="2015" max="2035" value="2026" data-role="co2-slider" aria-label="Forecast year">
              <span class="wlab__label" data-role="co2-tag">+1.4% Policy Shift</span>
            </div>
          </div>`;

      case 'lead-matrix':
        return `
          <div class="p-card__widget" data-widget="lead-matrix">
            <div class="wlab__row">
              <div>
                <div class="wlab__label">Async SHA-256 Deduplicator</div>
                <div class="wlab__metric" data-role="lead-metric">1,240 → 842 Unique</div>
              </div>
              <div class="wlab__pills">
                <button type="button" class="wlab__pill is-on" data-action="dedupe">Run Batch Dedupe</button>
              </div>
            </div>
            <div class="wlab__list" data-role="lead-list">
              <div class="wlab__item"><span>12 Concurrent Scraper Channels</span><b data-role="lead-st1">Active • 10x Speed</b></div>
              <div class="wlab__item"><span>Duplicate Hashes Rejected</span><b data-role="lead-st2">398 Dropped (0% Leak)</b></div>
            </div>
          </div>`;

      default:
        return `
          <div class="p-card__widget" data-widget="cad-engineering">
            <div class="wlab__row">
              <div>
                <div class="wlab__label">Auxiliary Plane Locus Projection</div>
                <div class="wlab__metric" data-role="cad-metric">θ = 35° • φ = 45°</div>
              </div>
              <span class="p-card__cat">ISO / BIS</span>
            </div>
            <svg class="wlab__svg" viewBox="0 0 320 74" aria-hidden="true">
              <line x1="12" y1="38" x2="308" y2="38" class="wlab__svg-grid" stroke-dasharray="4 4"></line>
              <g data-role="cad-lamina" transform="translate(160, 38) rotate(-25)">
                <polygon points="-48,14 0,-20 52,-4 10,24" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.6"></polygon>
                <line x1="-48" y1="14" x2="52" y2="-4" class="wlab__svg-dash" stroke-dasharray="2 3"></line>
              </g>
            </svg>
            <div class="wlab__slider-wrap">
              <span class="wlab__label">Plane Angle</span>
              <input class="wlab__slider" type="range" min="15" max="75" value="35" data-role="cad-slider" aria-label="Inclination angle">
              <span class="wlab__label" data-role="cad-tag">True Shape Locked</span>
            </div>
          </div>`;
    }
  }

  function wireWidgetEvents(cardEl, proj) {
    // Stop drag/click bubbling inside interactive controls
    cardEl.querySelectorAll('button, input, a').forEach((ctrl) => {
      ctrl.addEventListener('pointerdown', (e) => e.stopPropagation());
    });

    // Cursor spotlight coordinates across card glass
    cardEl.addEventListener('pointermove', (e) => {
      const r = cardEl.getBoundingClientRect();
      cardEl.style.setProperty('--mx', `${((e.clientX - r.left) / Math.max(1, r.width)) * 100}%`);
      cardEl.style.setProperty('--my', `${((e.clientY - r.top) / Math.max(1, r.height)) * 100}%`);
    });

    // Card Options: Flip Specs & Launch Guided Tour & Case Study
    const flipBtn = cardEl.querySelector('[data-action="flip"]');
    const flipBackBtn = cardEl.querySelector('[data-action="flip-back"]');
    flipBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      cardEl.classList.add('is-flipped');
    });
    flipBackBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      cardEl.classList.remove('is-flipped');
    });

    cardEl.querySelector('[data-action="tour"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openCase(proj.slug);
      setTimeout(() => talkPlayer?.start(proj), 250);
    });

    cardEl.querySelectorAll('[data-action="case"]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCase(proj.slug);
      });
    });

    // Per-project interactive simulators
    if (proj.slug === 'samvad-ai') {
      const metric = cardEl.querySelector('[data-role="samvad-metric"]');
      const log = cardEl.querySelector('[data-role="samvad-log"]');
      const bars = Array.from(cardEl.querySelectorAll('[data-role="samvad-bars"] i'));
      cardEl.querySelectorAll('[data-mode]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          const m = b.getAttribute('data-mode');
          cardEl.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('is-on', x === b));
          if (m === 'cache') {
            metric.textContent = '0 ms • Cached Hit';
            log.textContent = '"నమస్కారం సార్! B.Tech CSE(DS) & Campus Hostel Verified • WhatsApp Slip Dispatched (₹0 API cost)"';
            bars.forEach((bar, i) => bar.style.setProperty('--h', String(28 + ((i * 29) % 66))));
          } else {
            metric.textContent = '460 ms • Live Pipeline';
            log.textContent = 'Streaming Gnani Prisma Telugu ASR → Gemini 2.5 Guardrails → Gnani Timbre 24kHz Synthesis...';
            bars.forEach((bar, i) => bar.style.setProperty('--h', String(45 + ((i * 37) % 55))));
          }
        });
      });
    } else if (proj.slug === 'bhasha-setu') {
      const metric = cardEl.querySelector('[data-role="bhasha-metric"]');
      const src = cardEl.querySelector('[data-role="bhasha-src"]');
      const dst = cardEl.querySelector('[data-role="bhasha-dst"]');
      const map = {
        'te-hi': { lat: '235 ms RTT', s: 'మీరు ఎలా ఉన్నారు?', d: 'आप कैसे हैं? (Preserved)' },
        'hi-en': { lat: '210 ms RTT', s: 'परामर्श स्लिप भेज दी गई है।', d: 'Counseling slip dispatched.' },
        'ta-te': { lat: '268 ms RTT', s: 'வணக்கம், சேர்க்கை உதவி desk', d: 'నమస్తే, అడ్మిషన్ హెల్ప్ డెస్క్' }
      };
      cardEl.querySelectorAll('[data-pair]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          cardEl.querySelectorAll('[data-pair]').forEach((x) => x.classList.toggle('is-on', x === b));
          const info = map[b.getAttribute('data-pair')];
          if (info) {
            metric.textContent = info.lat;
            src.textContent = info.s;
            dst.textContent = info.d;
          }
        });
      });
    } else if (proj.slug === 'admissions-crm') {
      const metric = cardEl.querySelector('[data-role="crm-metric"]');
      const list = cardEl.querySelector('[data-role="crm-list"]');
      const tiers = {
        all: { m: '94 Active Leads', rows: [['#AU-409 • CSE Data Science', 'High Intent • Slip Sent'], ['#AU-412 • AI & Robotics + Hostel', 'Hostel • Confirmed'], ['#AU-418 • ECE • Transport Req', 'Follow-up Queued']] },
        hot: { m: '41 High-Intent Families', rows: [['#AU-409 • CSE Data Science', '98% Match • Visit Booked'], ['#AU-421 • CSE AI & ML', '94% Match • Slip Sent']] },
        hostel: { m: '29 Campus Hostel Inquiries', rows: [['#AU-412 • AI & Robotics + Hostel', 'Boys AC Block • Verified'], ['#AU-429 • IT + Dining Plan', 'Counselor Assigned']] }
      };
      cardEl.querySelectorAll('[data-tier]').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          cardEl.querySelectorAll('[data-tier]').forEach((x) => x.classList.toggle('is-on', x === b));
          const t = tiers[b.getAttribute('data-tier')];
          metric.textContent = t.m;
          list.innerHTML = t.rows.map(([k, v]) => `<div class="wlab__item"><span>${k}</span><b>${v}</b></div>`).join('');
        });
      });
    } else if (proj.slug === 'co2-analytics') {
      const slider = cardEl.querySelector('[data-role="co2-slider"]');
      const metric = cardEl.querySelector('[data-role="co2-metric"]');
      const tag = cardEl.querySelector('[data-role="co2-tag"]');
      const dot = cardEl.querySelector('[data-role="co2-dot"]');
      slider?.addEventListener('input', (e) => {
        e.stopPropagation();
        const yr = parseInt(slider.value, 10);
        const norm = (yr - 2015) / 20;
        const gt = (34.8 + Math.sin(norm * 2.4) * 2.9 - norm * 4.5).toFixed(1);
        metric.textContent = `${yr} • ${gt} Gt CO₂`;
        tag.textContent = yr >= 2027 ? 'Paris Trajectory Active' : 'Historical Baseline';
        const cx = 8 + norm * 304;
        const cy = 54 - Math.sin(norm * Math.PI) * 34;
        dot?.setAttribute('cx', cx.toFixed(1));
        dot?.setAttribute('cy', cy.toFixed(1));
      });
    } else if (proj.slug === 'lead-matrix') {
      const btn = cardEl.querySelector('[data-action="dedupe"]');
      const metric = cardEl.querySelector('[data-role="lead-metric"]');
      const st2 = cardEl.querySelector('[data-role="lead-st2"]');
      let toggle = false;
      btn?.addEventListener('click', (e) => {
        e.stopPropagation();
        toggle = !toggle;
        metric.textContent = toggle ? '2,480 → 1,690 Unique' : '1,240 → 842 Unique';
        st2.textContent = toggle ? '790 Dropped (0% Leak)' : '398 Dropped (0% Leak)';
      });
    } else if (proj.slug === 'cad-engineering') {
      const slider = cardEl.querySelector('[data-role="cad-slider"]');
      const metric = cardEl.querySelector('[data-role="cad-metric"]');
      const lamina = cardEl.querySelector('[data-role="cad-lamina"]');
      const tag = cardEl.querySelector('[data-role="cad-tag"]');
      slider?.addEventListener('input', (e) => {
        e.stopPropagation();
        const deg = parseInt(slider.value, 10);
        const phi = 90 - deg;
        metric.textContent = `θ = ${deg}° • φ = ${phi}°`;
        tag.textContent = deg > 50 ? 'Steep Auxiliary Trace' : 'True Shape Locked';
        lamina?.setAttribute('transform', `translate(160, 38) rotate(${-deg * 0.7})`);
      });
    }
  }

  function getCompactKpi(proj) {
    switch (proj.slug) {
      case 'samvad-ai': return '0 ms SHA-256 Cache';
      case 'bhasha-setu': return '< 240 ms Duplex RTT';
      case 'admissions-crm': return 'Next.js 15 · SQLite WAL';
      case 'co2-analytics': return '190 Nations · 98.2% R²';
      case 'lead-matrix': return '10x Async · SHA-256';
      default: return 'ISO / BIS Orthographic';
    }
  }

  function createInteractiveCard(proj, idx, totalCount) {
    const el = document.createElement('article');
    el.className = 'p-card';
    const stackChips = proj.stack.split(',').map((s) => `<span class="p-card__chip">${s.trim()}</span>`).join('');
    const numStr = String(idx + 1).padStart(2, '0');
    el.innerHTML = `
      <div class="p-card__inner">
        <div class="p-card__face p-card__front">
          <div class="p-card__media">
            <img src="${proj.coverImg}" alt="${proj.title}" loading="lazy">
          </div>
          <div class="p-card__body">
            <div class="p-card__top">
              <span class="p-card__meta">${numStr} / ${String(totalCount).padStart(2, '0')} · ${proj.categoryLabel}</span>
              <div class="p-card__options">
                <button type="button" class="p-card__opt" data-action="flip">Specs</button>
                <button type="button" class="p-card__opt" data-action="tour">Tour</button>
              </div>
            </div>
            <div class="p-card__head">
              <h3 class="p-card__title">${proj.title}</h3>
              <p class="p-card__desc">${proj.headline.replace(/<[^>]+>/g, '')}</p>
            </div>
            <div class="p-card__footer">
              <div class="p-card__kpi">${getCompactKpi(proj)}</div>
              <div class="p-card__actions">
                <a href="${proj.repoUrl}" target="_blank" rel="noopener" class="p-card__link">Code ↗</a>
                <button type="button" class="p-card__cta" data-action="case">Case Study →</button>
              </div>
            </div>
          </div>
        </div>
        <div class="p-card__face p-card__back">
          <div class="p-card__body">
            <div class="p-card__top">
              <span class="p-card__meta">${numStr} · SPECIFICATION</span>
              <button type="button" class="p-card__opt" data-action="flip-back">← Preview</button>
            </div>
            <div class="p-card__head">
              <h3 class="p-card__title">${proj.title}</h3>
              <p class="p-card__desc p-card__desc--full">${proj.about}</p>
            </div>
            <div class="p-card__spec-grid">
              <div><span>Client</span><strong>${proj.client}</strong></div>
              <div><span>Role</span><strong>${proj.role}</strong></div>
              <div><span>Timeline</span><strong>${proj.year}</strong></div>
              <div><span>Deliverable</span><strong>${proj.work}</strong></div>
            </div>
            <div class="p-card__chips">${stackChips}</div>
            <div class="p-card__footer">
              <a href="${proj.repoUrl}" target="_blank" rel="noopener" class="p-card__link">${proj.repoLabel} ↗</a>
              <button type="button" class="p-card__cta" data-action="case">Full Breakdown →</button>
            </div>
          </div>
        </div>
      </div>
    `;
    wireWidgetEvents(el, proj);
    return el;
  }

  class WorksStrip3D {
    constructor(canvas, onSelect) {
      this.canvas = canvas;
      this.onSelect = onSelect;
      this.stageEl = $('#works-stage3d');
      this.scroll = 0;
      this.targetScroll = 0;
      this.scrollVel = 0;
      this.motionZoom = 0;
      this.arrive = 1;
      this.activeIdx = 0;
      this.dragging = false;
      this.dragMoved = 0;
      this.lastX = 0;
      this.lastY = 0;
      this.items = [];
      this.list = [];
      this.texCache = new Map();
      this.time = 0;
      this.hoverCenter = 0;
      this.hoveringCenter = false;

      if (typeof THREE !== 'undefined' && canvas) {
        try {
          this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
          this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          this.renderer.outputColorSpace = THREE.SRGBColorSpace;
          this.scene = new THREE.Scene();
          this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 30);
          this.camera.position.z = 5.0;
          this.texLoader = new THREE.TextureLoader();
          this.texLoader.setCrossOrigin('anonymous');
          this.resize();
        } catch (e) {
          console.warn('WorksStrip3D WebGL unavailable:', e);
        }
      }

      this.buildCards(state.filtered);
      this.bindEvents();
      window.addEventListener('resize', () => this.resize());
    }

    setTheme() {
      // Theme contrast handled natively on blurred stage backdrop and reticle border tokens
    }

    getTexture(proj) {
      const key = proj.slug;
      if (this.texCache.has(key)) return this.texCache.get(key);
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#141210';
      ctx.fillRect(0, 0, 800, 512);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;

      const entry = { tex, canvas, ctx, img: null, proj, lastDraw: -1 };
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        entry.img = img;
        this.drawPlateFrame(entry, 0, false);
      };
      img.src = proj.coverImg;

      this.texCache.set(key, entry);
      return entry;
    }

    drawPlateFrame(entry, t, isLive) {
      const { ctx, canvas, img, proj } = entry;
      if (!img) return;
      const W = canvas.width;
      const H = canvas.height;
      ctx.drawImage(img, 0, 0, W, H);
      if (!isLive) {
        entry.tex.needsUpdate = true;
        return;
      }

      // Subtle crisp live telemetry / UI animation on active centered project plate
      ctx.save();
      if (proj.slug === 'samvad-ai') {
        ctx.fillStyle = '#191614';
        ctx.fillRect(62, 224, 360, 88);
        const bars = 16;
        for (let i = 0; i < bars; i++) {
          const amp = 0.28 + 0.70 * Math.abs(Math.sin(t * 4.2 + i * 0.68) * Math.cos(t * 1.85 + i * 0.37));
          const bh = Math.round(amp * 66);
          const bx = 68 + i * 22;
          const by = 306 - bh;
          const g = ctx.createLinearGradient(0, by, 0, 306);
          g.addColorStop(0, '#f4db78');
          g.addColorStop(1, '#b84b22');
          ctx.fillStyle = g;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(bx, by, 16, bh, 3);
          else ctx.rect(bx, by, 16, bh);
          ctx.fill();
        }
      } else if (proj.slug === 'bhasha-setu') {
        const px = 120 + ((t * 170) % 560);
        const py = 365 + Math.sin(px * 0.032 + t * 5.0) * 14;
        ctx.fillStyle = 'rgba(241, 218, 117, 0.92)';
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(181, 64, 30, 0.65)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, 12 + Math.sin(t * 6) * 3, 0, Math.PI * 2);
        ctx.stroke();
      } else if (proj.slug === 'admissions-crm') {
        const row = Math.floor(t * 1.1) % 3;
        const ry = 258 + row * 64;
        ctx.strokeStyle = 'rgba(241, 218, 117, 0.72)';
        ctx.lineWidth = 2;
        ctx.strokeRect(56, ry, 688, 52);
      } else if (proj.slug === 'co2-analytics') {
        const u = (Math.sin(t * 1.1) * 0.5 + 0.5);
        const mx = 140 + u * 520;
        const my = 310 - Math.sin(u * Math.PI) * 95;
        ctx.fillStyle = '#b5401e';
        ctx.beginPath();
        ctx.arc(mx, my, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff5dc';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else if (proj.slug === 'lead-matrix') {
        const pulseX = 110 + ((t * 210) % 580);
        const g = ctx.createLinearGradient(pulseX - 50, 0, pulseX + 50, 0);
        g.addColorStop(0, 'rgba(241,218,117,0)');
        g.addColorStop(0.5, 'rgba(241,218,117,0.85)');
        g.addColorStop(1, 'rgba(241,218,117,0)');
        ctx.fillStyle = g;
        ctx.fillRect(110, 278, 580, 3);
      } else if (proj.slug === 'cad-engineering') {
        ctx.translate(540, 250);
        ctx.rotate(t * 0.55);
        ctx.strokeStyle = 'rgba(241, 218, 117, 0.72)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.ellipse(0, 0, 118, 52, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      entry.tex.needsUpdate = true;
    }

    getWrappedOffset(idx, fromScroll = this.scroll) {
      const len = this.items.length || 1;
      let o = ((idx - fromScroll) % len + len) % len;
      if (o > len / 2) o -= len;
      return o;
    }

    createPlateMaterial(tex) {
      return new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uMap: { value: tex },
          uOffsetX: { value: 0 },
          uOffsetY: { value: 0 },
          uOffsetZ: { value: 0 },
          uAlpha: { value: 1 },
          uHover: { value: 0 },
          uTiltZ: { value: 0 },
          uCardAspect: { value: 1.5625 }
        },
        vertexShader: `
          uniform float uOffsetX;
          uniform float uOffsetY;
          uniform float uOffsetZ;
          uniform float uTiltZ;
          varying vec2 vUv;
          varying float vEdgeT;
          varying float vEdgeSign;

          void main() {
            vUv = uv;
            vec3 pos = position;
            float ca = cos(uTiltZ);
            float sa = sin(uTiltZ);
            pos.xy = vec2(pos.x * ca - pos.y * sa, pos.x * sa + pos.y * ca);
            pos.x += uOffsetX;
            pos.y += uOffsetY;
            pos.z += uOffsetZ;

            // Flat 3-card core (-1, 0, +1); outer left/right wings curve dramatically outward with optical aberration
            vec4 baseClip = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            float nx = baseClip.x / max(baseClip.w, 0.001);
            float edge = smoothstep(0.60, 1.04, abs(nx));
            vEdgeT = edge;
            vEdgeSign = sign(nx);

            pos.y *= (1.0 + pow(edge, 2.05) * 0.90);
            pos.z -= pow(edge, 1.95) * 0.42;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uAlpha;
          uniform float uHover;
          uniform float uCardAspect;
          varying vec2 vUv;
          varying float vEdgeT;
          varying float vEdgeSign;

          float sdRoundRect(vec2 p, vec2 b, float r) {
            vec2 q = abs(p) - b + r;
            return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
          }

          void main() {
            vec2 asp = vec2(uCardAspect, 1.0);
            float d = sdRoundRect((vUv - 0.5) * asp, 0.5 * asp, 0.022);
            float aa = 1.0 - smoothstep(-0.005, 0.005, d);
            if (aa < 0.01 || uAlpha < 0.01) discard;

            vec2 zUv = (vUv - 0.5) * mix(1.0, 0.955, uHover) + 0.5;
            float shift = pow(vEdgeT, 1.75) * 0.026 * vEdgeSign;
            float r = texture2D(uMap, clamp(zUv + vec2(shift, 0.0), 0.0, 1.0)).r;
            float g = texture2D(uMap, clamp(zUv, 0.0, 1.0)).g;
            float b = texture2D(uMap, clamp(zUv - vec2(shift, 0.0), 0.0, 1.0)).b;
            vec3 col = vec3(r, g, b);

            float vigEdge = 1.0 - pow(vEdgeT, 2.3) * 0.14;
            col *= vigEdge;

            gl_FragColor = vec4(col, aa * uAlpha);
            #include <colorspace_fragment>
          }
        `
      });
    }

    buildCards(list) {
      if (this.scene && this.items.length) {
        this.items.forEach((it) => {
          this.scene.remove(it.mesh);
          it.mesh.geometry?.dispose();
          it.mat?.dispose();
        });
      }
      this.items = [];
      this.list = list;
      this.scroll = 0;
      this.targetScroll = 0;
      this.scrollVel = 0;
      this.activeIdx = 0;

      if (this.scene) {
        const w = this.cardW || 1.6;
        const h = this.cardH || (w * 0.64);
        list.forEach((proj, idx) => {
          const geo = new THREE.PlaneGeometry(w, h, 44, 20);
          const entry = this.getTexture(proj);
          const mat = this.createPlateMaterial(entry.tex);
          const mesh = new THREE.Mesh(geo, mat);
          this.scene.add(mesh);
          this.items.push({ proj, idx, mesh, mat, entry });
        });
      }

      this.renderGridTiles(list);
      this.renderDots();
      this.updateCaption(0);
    }

    renderGridTiles(list) {
      const gp = $('#works-grid-panel');
      if (!gp) return;
      gp.innerHTML = '';
      list.forEach((p) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'works__grid-tile';
        tile.innerHTML = `
          <img src="${p.coverImg}" alt="${p.title}">
          <span class="works__grid-label">
            <span>${p.title}</span>
            <span>${p.categoryLabel}</span>
          </span>
        `;
        tile.addEventListener('click', () => this.onSelect?.(p.slug));
        gp.appendChild(tile);
      });
    }

    renderDots() {
      const dotsEl = $('#works-dots');
      if (!dotsEl) return;
      dotsEl.innerHTML = '';
      this.list.forEach((p, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `works__dot${idx === 0 ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', p.title);
        dot.addEventListener('click', () => {
          const base = Math.round(this.targetScroll);
          const off = this.getWrappedOffset(idx, base);
          this.targetScroll = base + off;
        });
        dotsEl.appendChild(dot);
      });
    }

    bindEvents() {
      const host = this.canvas;
      const portEl = $('#portfolio');
      const reticleHit = $('#works-center-hit');
      if (!host) return;
      this.autoOrbit = false;

      reticleHit?.addEventListener('pointerenter', () => { this.hoveringCenter = true; });
      reticleHit?.addEventListener('pointerleave', () => { this.hoveringCenter = false; });
      reticleHit?.addEventListener('click', () => {
        if (this.dragMoved >= 8 || state.view === 'grid') return;
        const p = this.list[this.activeIdx] || this.list[0];
        if (p) this.onSelect?.(p.slug);
      });

      const onDown = (e) => {
        if (state.screen !== 'portfolio' || state.view === 'grid') return;
        this.dragging = true;
        this.dragMoved = 0;
        this.dragVel = 0;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        host.classList.add('is-dragging');
      };
      host.addEventListener('pointerdown', onDown);
      reticleHit?.addEventListener('pointerdown', onDown);

      window.addEventListener('pointermove', (e) => {
        if (!this.dragging) return;
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - (this.lastY ?? e.clientY);
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        const move = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
        this.dragMoved += Math.abs(move);
        this.dragVel = -move * 0.006;
        this.targetScroll -= move * 0.0038;
      });

      window.addEventListener('pointerup', (e) => {
        if (!this.dragging) return;
        this.dragging = false;
        host.classList.remove('is-dragging');
        if (this.dragMoved >= 8) {
          this.targetScroll = Math.round(this.targetScroll + this.dragVel * 5.0);
          this.scrollVel += this.dragVel * 16;
        } else if (e.target === host) {
          const nx = e.clientX / window.innerWidth;
          if (nx < 0.32) this.step(-1);
          else if (nx > 0.68) this.step(1);
        }
      });

      (portEl || host).addEventListener('wheel', (e) => {
        if (state.screen !== 'portfolio' || state.view === 'grid') return;
        e.preventDefault();
        const scale = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? window.innerHeight * 0.4 : 1;
        const dx = e.deltaX * scale;
        const dy = e.deltaY * scale;
        const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
        this.targetScroll += delta * 0.0042;
        this.scrollVel += delta * 0.008;
      }, { passive: false });
    }

    setAutoOrbit(on) {
      this.autoOrbit = Boolean(on);
    }

    step(dir) {
      this.targetScroll = Math.round(this.targetScroll) + dir;
    }

    updateCaption(idx) {
      const p = this.list[idx];
      if (!p) return;
      const titleEl = $('#caption-title');
      const subEl = $('#caption-subtitle');
      const cntEl = $('#port-counter');
      if (titleEl) titleEl.textContent = p.title;
      if (subEl) subEl.textContent = `${p.categoryLabel} — ${p.year}`;
      if (cntEl) cntEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(this.list.length).padStart(2, '0')}`;
      $$('.works__dot').forEach((d, i) => d.classList.toggle('is-active', i === idx));
    }

    resize() {
      const W = window.innerWidth;
      const H = window.innerHeight;
      if (!this.renderer || !this.camera) return;
      const aspect = W / H;
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(W, H);

      const visH = 2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.position.z;
      const visW = visH * aspect;
      this.cardW = visW * 0.232;
      this.cardH = this.cardW * 0.64;
      this.stepX = this.cardW * 1.07;

      const ret = $('#works-reticle');
      if (ret) {
        const pxW = ((this.cardW * 1.16) / visW) * W;
        const pxH = ((this.cardH * 1.38) / visH) * H;
        ret.style.width = `${Math.round(pxW)}px`;
        ret.style.height = `${Math.round(pxH)}px`;
      }

      if (this.items.length) {
        this.items.forEach((it) => {
          it.mesh.geometry?.dispose();
          it.mesh.geometry = new THREE.PlaneGeometry(this.cardW, this.cardH, 44, 20);
        });
      }
    }

    tick(dt) {
      if (state.screen !== 'portfolio' && this.arrive <= 0.01) return;
      const totalDt = Math.min(Math.max(dt, 0.001), 0.12);
      const steps = Math.max(1, Math.ceil(totalDt / 0.016));
      const h = totalDt / steps;
      this.time += totalDt;

      for (let i = 0; i < steps; i++) {
        const accel = (this.targetScroll - this.scroll) * 380 - this.scrollVel * 36.0;
        this.scrollVel += accel * h;
        this.scroll += this.scrollVel * h;
      }

      const len = Math.max(1, this.items.length);
      const nearest = ((Math.round(this.scroll) % len) + len) % len;
      if (nearest !== this.activeIdx && this.list[nearest]) {
        this.activeIdx = nearest;
        this.updateCaption(nearest);
      }

      this.hoverCenter += ((this.hoveringCenter ? 1 : 0) - this.hoverCenter) * 0.14;
      this.motionZoom += (Math.min(0.45, Math.abs(this.scrollVel) * 0.048) - this.motionZoom) * 0.14;
      const aEase = Math.max(0, Math.min(1, this.arrive));
      const stepX = this.stepX || 1.45;
      const tiltZ = Math.max(-0.032, Math.min(0.032, -this.scrollVel * 0.01));
      const arriveZ = (1 - aEase) * 1.75 - this.motionZoom;

      let bestIdx = 0;
      let bestAbs = Infinity;
      for (let i = 0; i < len; i++) {
        const a = Math.abs(this.getWrappedOffset(i));
        if (a < bestAbs) {
          bestAbs = a;
          bestIdx = i;
        }
      }

      this.items.forEach((it, idx) => {
        const offset = this.getWrappedOffset(idx);
        const absO = Math.abs(offset);
        const isCenter = idx === bestIdx;
        if (isCenter && state.screen === 'portfolio' && state.view !== 'grid') {
          this.drawPlateFrame(it.entry, this.time, true);
        }
        const wingFade = len <= 2 ? Math.max(0, 1 - absO * 0.28) : Math.max(0, Math.min(1, 1 - Math.max(0, absO - 2.35) / 0.72));
        const alpha = wingFade * aEase;
        it.mesh.visible = alpha > 0.015;
        if (!it.mesh.visible) return;
        it.mat.uniforms.uOffsetX.value = offset * stepX;
        it.mat.uniforms.uOffsetY.value = state.mouse.y * 0.012;
        it.mat.uniforms.uOffsetZ.value = arriveZ;
        it.mat.uniforms.uTiltZ.value = tiltZ;
        it.mat.uniforms.uHover.value = isCenter ? this.hoverCenter : 0;
        it.mat.uniforms.uAlpha.value = alpha;
      });

      this.renderer?.render(this.scene, this.camera);
    }
  }

  // =========================================================================
  // 5. GUIDED PROJECT PRESENTATION PLAYER (.talk)
  // =========================================================================
  class TalkPresentation {
    constructor() {
      this.overlay = $('#talk-overlay');
      this.player = $('#talk-player');
      this.progressCircle = $('#talk-progress-circle');
      this.voiceBars = $$('#talk-voice i');
      this.closeBtn = $('#talk-close');
      this.soundBtn = $('#talk-sound');
      this.cursor = $('#talk-cursor');
      this.ripple = $('#talk-ripple');
      this.mark = $('#talk-mark');
      this.markEllipse = $('ellipse', this.mark);
      this.lineEl = $('#talk-line');

      this.active = false;
      this.paused = false;
      this.soundOn = true;
      this.stepIdx = 0;
      this.timer = null;
      this.barTimer = null;
      this.steps = [];
      this.totalDur = 1;
      this.elapsed = 0;

      this.player.addEventListener('click', () => this.togglePause());
      this.closeBtn.addEventListener('click', () => this.stop());
      this.soundBtn.addEventListener('click', () => this.toggleSound());
    }

    start(project) {
      this.stop();
      this.steps = project.talkSteps || [];
      if (!this.steps.length) return;

      this.totalDur = this.steps.reduce((acc, s) => acc + s.duration, 0);
      this.elapsed = 0;
      this.stepIdx = 0;
      this.active = true;
      this.paused = false;

      this.overlay.classList.add('is-on');
      this.overlay.classList.remove('is-paused');
      this.overlay.setAttribute('aria-hidden', 'false');

      this.startBars();
      this.runStep(0);
    }

    runStep(idx) {
      if (!this.active || this.paused) return;
      if (idx >= this.steps.length) {
        this.stop();
        return;
      }

      this.stepIdx = idx;
      const step = this.steps[idx];
      this.lineEl.textContent = step.text;

      // Speak text if enabled and supported
      if (this.soundOn && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(step.text);
        utter.rate = 1.02;
        utter.pitch = 1.0;
        window.speechSynthesis.speak(utter);
      }

      // Scroll gallery frame into view & move virtual cursor "Gowtham"
      const items = $$('#case-gallery .case__media-item');
      const targetEl = items[step.targetIdx] || items[0];
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          if (!this.active) return;
          const rect = targetEl.getBoundingClientRect();
          const cx = rect.left + rect.width * step.nx;
          const cy = rect.top + rect.height * step.ny;

          if (typeof gsap !== 'undefined') {
            gsap.to(this.cursor, { x: cx, y: cy, duration: 0.9, ease: 'power3.out' });
          } else {
            this.cursor.style.transform = `translate(${cx}px, ${cy}px)`;
          }

          // Pop ripple & draw highlight ellipse around target feature
          setTimeout(() => {
            if (!this.active) return;
            this.ripple.style.left = `${cx}px`;
            this.ripple.style.top = `${cy}px`;
            this.ripple.classList.remove('is-pop');
            void this.ripple.offsetWidth;
            this.ripple.classList.add('is-pop');

            const w = step.rx * 2;
            const h = step.ry * 2;
            this.mark.style.left = `${cx - step.rx}px`;
            this.mark.style.top = `${cy - step.ry}px`;
            this.mark.setAttribute('width', w);
            this.mark.setAttribute('height', h);
            this.markEllipse.setAttribute('cx', step.rx);
            this.markEllipse.setAttribute('cy', step.ry);
            this.markEllipse.setAttribute('rx', step.rx - 4);
            this.markEllipse.setAttribute('ry', step.ry - 4);
            this.mark.classList.remove('is-on');
            void this.mark.offsetWidth;
            this.mark.classList.add('is-on');
          }, 720);
        }, 280);
      }

      // Progress ring increment
      clearTimeout(this.timer);
      const startElapsed = this.elapsed;
      const stepStart = performance.now();
      const tickRing = () => {
        if (!this.active || this.paused) return;
        const dt = performance.now() - stepStart;
        const frac = Math.min(1, (startElapsed + dt) / this.totalDur);
        this.progressCircle.style.strokeDashoffset = (1 - frac).toFixed(4);
        if (dt < step.duration) {
          this.ringRaf = requestAnimationFrame(tickRing);
        }
      };
      this.ringRaf = requestAnimationFrame(tickRing);

      this.timer = setTimeout(() => {
        this.elapsed += step.duration;
        this.runStep(idx + 1);
      }, step.duration);
    }

    startBars() {
      clearInterval(this.barTimer);
      this.barTimer = setInterval(() => {
        if (!this.active || this.paused) {
          this.voiceBars.forEach((b) => (b.style.transform = 'scaleY(0.18)'));
          return;
        }
        this.voiceBars.forEach((b) => {
          b.style.transform = `scaleY(${(0.25 + Math.random() * 0.75).toFixed(2)})`;
        });
      }, 110);
    }

    togglePause() {
      this.paused = !this.paused;
      this.overlay.classList.toggle('is-paused', this.paused);
      if (this.paused) {
        clearTimeout(this.timer);
        if ('speechSynthesis' in window) window.speechSynthesis.pause();
      } else {
        if ('speechSynthesis' in window) window.speechSynthesis.resume();
        this.runStep(this.stepIdx);
      }
    }

    toggleSound() {
      this.soundOn = !this.soundOn;
      this.soundBtn.classList.toggle('is-muted', !this.soundOn);
      if (!this.soundOn && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }

    stop() {
      this.active = false;
      clearTimeout(this.timer);
      clearInterval(this.barTimer);
      cancelAnimationFrame(this.ringRaf);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      this.overlay.classList.remove('is-on', 'is-paused');
      this.overlay.setAttribute('aria-hidden', 'true');
      this.mark.classList.remove('is-on');
      this.lineEl.textContent = '';
      this.progressCircle.style.strokeDashoffset = 1;
    }
  }

  // =========================================================================
  // 6. CONTACTS: HALFTONE FACE, MAGNETIC FRAME, SMART REPLY & DOT COMPOSER
  // =========================================================================
  function initContactsInteractive() {
    const section = $('#contacts');
    const faceCanvas = $('#contacts-face-canvas');
    const frame = $('#contacts-frame');
    const replyInput = $('#reply-input');
    const replyBox = $('#reply-box');
    const replyKind = $('#reply-kind');
    const nameInput = $('#contact-name');
    const composer = $('#composer');
    const composerBox = $('#composer-box');
    const composerDots = $('#composer-dots');
    const composerText = $('#composer-text');
    const composerClock = $('#composer-clock');
    const composerLabel = $('#composer-label');
    const composerHint = $('#composer-hint');
    const composerVideo = $('#composer-video');
    const composerStill = $('#composer-still');
    const sendLabel = $('#contacts-send-label');

    // A. Interactive Wide Upper-Face Eyebrow Halftone Strip (matches video 01:00-01:05)
    if (faceCanvas) {
      const ctx = faceCanvas.getContext('2d');
      const W = 580;
      const H = 140;
      faceCanvas.width = W;
      faceCanvas.height = H;

      const pts = [];
      const img = new Image();
      img.src = 'assets/gowtham-portrait-orig.jpeg';
      img.onload = () => {
        const tmp = document.createElement('canvas');
        const cols = 104;
        const rows = 26;
        tmp.width = cols;
        tmp.height = rows;
        const tctx = tmp.getContext('2d');
        // Tight panoramic crop focused across upper portrait brow, glasses & eyes
        const sx = img.naturalWidth * 0.25;
        const sw = img.naturalWidth * 0.50;
        const sy = img.naturalHeight * 0.185;
        const sh = img.naturalHeight * 0.175;
        tctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
        const d = tctx.getImageData(0, 0, cols, rows).data;

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const nx = Math.abs(x / (cols - 1) - 0.5) * 2;
            const ny = Math.abs(y / (rows - 1) - 0.5) * 2;
            const i = (y * cols + x) * 4;
            const luma = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
            const darkness = 1.0 - luma;
            if (darkness < 0.08) continue;
            const edgeFade = Math.max(0.35, (1 - Math.pow(nx, 4)) * (1 - Math.pow(ny, 4)));
            const px = (x + 0.5) * (W / cols);
            const py = (y + 0.5) * (H / rows);
            pts.push({ ox: px, oy: py, x: px, y: py, vx: 0, vy: 0, r: (0.7 + darkness * 1.85) * edgeFade });
          }
        }
      };

      let mx = -999, my = -999;
      faceCanvas.addEventListener('mousemove', (e) => {
        const r = faceCanvas.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width) * W;
        my = ((e.clientY - r.top) / r.height) * H;
      });
      faceCanvas.addEventListener('mouseleave', () => { mx = -999; my = -999; });

      function drawFace() {
        if (state.screen === 'contacts') {
          ctx.clearRect(0, 0, W, H);
          ctx.fillStyle = getThemePalette().faceFill;
          for (const p of pts) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const dist = Math.hypot(dx, dy);
            if (dist < 42 && dist > 0.1) {
              const force = (1 - dist / 42) * 3.2;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
            p.vx += (p.ox - p.x) * 0.12;
            p.vy += (p.oy - p.y) * 0.12;
            p.vx *= 0.78;
            p.vy *= 0.78;
            p.x += p.vx;
            p.y += p.vy;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        requestAnimationFrame(drawFace);
      }
      drawFace();
    }

    // B. Magnetic Targeting Reticle Frame (.contacts__frame)
    if (frame) {
      const targetRect = { x: 0, y: 0, w: 0, h: 0, on: false };
      const curRect = { x: 0, y: 0, w: 0, h: 0 };

      const snapTo = (el) => {
        const r = el.getBoundingClientRect();
        const nx = r.left - 10;
        const ny = r.top - 8;
        const nw = r.width + 20;
        const nh = r.height + 16;
        if (!targetRect.on) {
          curRect.x = nx;
          curRect.y = ny;
          curRect.w = nw;
          curRect.h = nh;
        }
        targetRect.x = nx;
        targetRect.y = ny;
        targetRect.w = nw;
        targetRect.h = nh;
        targetRect.on = true;
        frame.classList.add('is-on');
      };

      $$('.contacts__link, .contacts__send').forEach((el) => {
        el.addEventListener('mouseenter', () => snapTo(el));
        el.addEventListener('focus', () => snapTo(el));
        el.addEventListener('mouseleave', () => {
          targetRect.on = false;
          frame.classList.remove('is-on');
        });
        el.addEventListener('blur', () => {
          targetRect.on = false;
          frame.classList.remove('is-on');
        });
      });

      function tickFrame() {
        if (state.screen === 'contacts' && targetRect.on) {
          curRect.x += (targetRect.x - curRect.x) * 0.18;
          curRect.y += (targetRect.y - curRect.y) * 0.18;
          curRect.w += (targetRect.w - curRect.w) * 0.18;
          curRect.h += (targetRect.h - curRect.h) * 0.18;
          frame.style.transform = `translate3d(${curRect.x}px, ${curRect.y}px, 0)`;
          frame.style.width = `${curRect.w}px`;
          frame.style.height = `${curRect.h}px`;
        }
        requestAnimationFrame(tickFrame);
      }
      tickFrame();
    }

    // C. Smart Reply Platform Detector
    if (replyInput) {
      replyInput.addEventListener('input', () => {
        const val = replyInput.value.trim();
        replyBox.classList.toggle('is-filled', val.length > 0);
        replyBox.classList.remove('is-wrong');

        if (!val) {
          replyKind.textContent = '';
        } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          replyKind.textContent = 'via Email ✓';
        } else if (/github\.com/i.test(val)) {
          replyKind.textContent = 'via GitHub ✓';
        } else if (/linkedin\.com/i.test(val)) {
          replyKind.textContent = 'via LinkedIn ✓';
        } else if (val.startsWith('@')) {
          replyKind.textContent = 'via Telegram / Handle ✓';
        } else if (/^\+?[\d\s\-()]{7,}$/.test(val)) {
          replyKind.textContent = 'via WhatsApp / Phone ✓';
        } else {
          replyKind.textContent = 'Detecting...';
        }
      });
    }

    // D. Multi-Modal Interactive Dot-Matrix Composer (Write / Voice / Video)
    if (composer && composerDots) {
      const dctx = composerDots.getContext('2d');
      let mode = 'write';
      let playing = false;
      let recStart = 0;
      let recTimer = null;
      let micLevel = 0;
      let stream = null;
      let analyser = null;
      let ripple = { x: -999, y: -999, life: 0 };
      let mouse = { x: -999, y: -999 };
      let recordedSec = 0;

      const resizeDots = () => {
        composerDots.width = composerBox.clientWidth || 600;
        composerDots.height = composerBox.clientHeight || 160;
      };
      window.addEventListener('resize', resizeDots);
      setTimeout(resizeDots, 100);

      composerBox.addEventListener('mousemove', (e) => {
        const r = composerBox.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      });
      composerBox.addEventListener('mouseleave', () => { mouse.x = -999; mouse.y = -999; });

      composerText.addEventListener('input', () => {
        ripple = { x: 40 + Math.min(composerText.value.length * 9, composerDots.width - 60), y: 42, life: 1.0 };
      });

      const setMode = (nextMode) => {
        mode = nextMode;
        composer.setAttribute('data-mode', nextMode);
        resizeDots();
        if (nextMode === 'write') {
          sendLabel.textContent = 'Get in touch';
          composerHint.textContent = 'Type a note, or switch to Voice / Video waveform mode';
        } else if (nextMode === 'voiceRec') {
          composerLabel.textContent = 'Recording voice waveform...';
          composerHint.textContent = 'Speak now (or test live synthetic voice visualization)';
        } else if (nextMode === 'voice') {
          sendLabel.textContent = `Send voice message (${recordedSec}s)`;
          composerLabel.textContent = 'Voice clip ready';
        } else if (nextMode === 'videoRec') {
          composerLabel.textContent = 'Recording video message...';
          composerHint.textContent = 'Camera preview active (or halftone avatar fallback)';
        } else if (nextMode === 'video') {
          sendLabel.textContent = `Send video message (${recordedSec}s)`;
          composerLabel.textContent = 'Video clip ready';
        }
      };

      const startTimer = () => {
        recStart = Date.now();
        clearInterval(recTimer);
        recTimer = setInterval(() => {
          const sec = Math.floor((Date.now() - recStart) / 1000);
          recordedSec = sec;
          const m = Math.floor(sec / 60);
          const s = String(sec % 60).padStart(2, '0');
          composerClock.textContent = `${m}:${s}`;
        }, 250);
      };

      const stopStream = () => {
        if (stream) {
          stream.getTracks().forEach((t) => t.stop());
          stream = null;
        }
        analyser = null;
        clearInterval(recTimer);
      };

      // Button actions
      composer.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const act = btn.getAttribute('data-act');

        if (act === 'voice') {
          setMode('voiceRec');
          startTimer();
          try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const ac = new (window.AudioContext || window.webkitAudioContext)();
            const src = ac.createMediaStreamSource(stream);
            analyser = ac.createAnalyser();
            analyser.fftSize = 64;
            src.connect(analyser);
          } catch {
            // Graceful fallback to synthetic voice wave
          }
        } else if (act === 'video') {
          setMode('videoRec');
          startTimer();
          try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 320 }, audio: true });
            composerVideo.srcObject = stream;
            composerVideo.play();
          } catch {
            // Draw halftone fallback onto composerStill
            const sctx = composerStill.getContext('2d');
            composerStill.width = 200;
            composerStill.height = 200;
            const av = new Image();
            av.src = 'assets/gowtham-avatar.webp';
            av.onload = () => sctx.drawImage(av, 0, 0, 200, 200);
          }
        } else if (act === 'stop') {
          stopStream();
          setMode(mode === 'voiceRec' ? 'voice' : 'video');
        } else if (act === 'cancel' || act === 'delete') {
          stopStream();
          playing = false;
          composer.classList.remove('is-playing');
          composerClock.textContent = '0:00';
          setMode('write');
        } else if (act === 'play') {
          playing = !playing;
          composer.classList.toggle('is-playing', playing);
          composerLabel.textContent = playing ? 'Playing preview...' : (mode === 'voice' ? 'Voice clip ready' : 'Video clip ready');
        }
      });

      let dtTime = 0;
      function renderDots() {
        if (state.screen === 'contacts') {
          dtTime += 0.04;
          const w = composerDots.width;
          const h = composerDots.height;
          if (w > 0 && h > 0) {
            dctx.clearRect(0, 0, w, h);

            if (analyser) {
              const arr = new Uint8Array(analyser.frequencyBinCount);
              analyser.getByteFrequencyData(arr);
              micLevel = arr.reduce((a, b) => a + b, 0) / (arr.length * 255);
            } else if (mode === 'voiceRec' || playing) {
              micLevel = 0.25 + 0.25 * Math.sin(dtTime * 3.1) + 0.15 * Math.cos(dtTime * 7.3);
            } else {
              micLevel *= 0.9;
            }

            if (ripple.life > 0) ripple.life -= 0.03;

            const pal = getThemePalette();
            const baseRgb = pal.baseRgb;
            const accentRgb = pal.accentRgb;
            const gap = 14;
            for (let y = 10; y < h; y += gap) {
              for (let x = 10; x < w; x += gap) {
                let rad = 1.05;
                let alpha = pal.dotAlpha;
                let col = baseRgb;

                // Hover cursor glow
                const md = Math.hypot(x - mouse.x, y - mouse.y);
                if (md < 85) {
                  const k = 1 - md / 85;
                  rad += k * 1.8;
                  alpha += k * 0.45;
                }

                // Typing ripple
                if (ripple.life > 0) {
                  const rd = Math.hypot(x - ripple.x, y - ripple.y);
                  const ring = Math.exp(-Math.pow((rd - (1 - ripple.life) * 140) / 28, 2)) * ripple.life;
                  rad += ring * 2.2;
                  alpha += ring * 0.55;
                  if (ring > 0.3) col = accentRgb;
                }

                // Voice oscillating sine wave dots
                if (mode === 'voiceRec' || (mode === 'voice' && playing) || mode === 'voice') {
                  const midY = h * 0.62;
                  const waveY = midY + Math.sin(x * 0.035 + dtTime * 2.2) * (18 + micLevel * 42) * Math.sin((x / w) * Math.PI);
                  const dy = Math.abs(y - waveY);
                  if (dy < 18) {
                    const wk = 1 - dy / 18;
                    rad += wk * 2.2;
                    alpha = 0.2 + wk * 0.72;
                    col = accentRgb;
                  }
                }

                dctx.fillStyle = `rgba(${col}, ${alpha.toFixed(2)})`;
                dctx.beginPath();
                dctx.arc(x, y, rad, 0, Math.PI * 2);
                dctx.fill();
              }
            }
          }
        }
        requestAnimationFrame(renderDots);
      }
      renderDots();
    }

    // E. Scroll shade & Form submission
    section.addEventListener('scroll', () => {
      section.classList.toggle('is-scrolled', section.scrollTop > 4);
    }, { passive: true });

    const form = $('#contacts-form');
    const thanks = $('#contacts-thanks');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nm = nameInput.value.trim();
      const rp = replyInput.value.trim();
      const msg = composerText.value.trim();

      if (!nm) {
        nameInput.classList.remove('is-wrong');
        void nameInput.offsetWidth;
        nameInput.classList.add('is-wrong');
        nameInput.focus();
        composerHint.textContent = 'Please enter your name first.';
        composerHint.classList.add('is-warn');
        return;
      }
      if (!rp) {
        replyBox.classList.add('is-wrong');
        replyInput.focus();
        composerHint.textContent = 'Where should I reply? Enter your email, phone, or handle.';
        composerHint.classList.add('is-warn');
        return;
      }

      composerHint.classList.remove('is-warn');
      form.hidden = true;
      thanks.hidden = false;
      $('#thanks-title').textContent = `Thank you, ${nm}!`;
      $('#thanks-line').textContent = `Inquiry ready for Gowtham Vanapalli — reply channel: ${rp}.`;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${nm}`);
      const body = encodeURIComponent(`Name: ${nm}\nReply To: ${rp}\n\nMessage:\n${msg || '(Voice/Video inquiry)'}`);
      setTimeout(() => {
        window.location.href = `mailto:vanapalligowtham9108@gmail.com?subject=${subject}&body=${body}`;
      }, 450);
    });

    $('#thanks-again').addEventListener('click', () => {
      thanks.hidden = true;
      form.hidden = false;
      composerText.focus();
    });
  }

  // =========================================================================
  // 7. PORTFOLIO CASE RENDERER, LIGHTBOX VIEWER & SCREEN CONTROLLER
  // =========================================================================
  let stage3d, strip3d, talkPlayer;

  // Lightbox Viewer state
  let viewerImages = [];
  let viewerIdx = 0;
  function openViewer(imgs, idx) {
    viewerImages = imgs;
    viewerIdx = idx;
    updateViewer();
    $('#media-viewer').classList.add('is-open');
    $('#media-viewer').focus();
  }
  function updateViewer() {
    $('#viewer-img').src = viewerImages[viewerIdx];
    $('#viewer-count').textContent = `${viewerIdx + 1} / ${viewerImages.length}`;
  }
  $('#viewer-close').addEventListener('click', () => $('#media-viewer').classList.remove('is-open'));
  $('#viewer-stage').addEventListener('click', () => $('#media-viewer').classList.remove('is-open'));
  $('#viewer-prev').addEventListener('click', (e) => {
    e.stopPropagation();
    viewerIdx = (viewerIdx - 1 + viewerImages.length) % viewerImages.length;
    updateViewer();
  });
  $('#viewer-next').addEventListener('click', (e) => {
    e.stopPropagation();
    viewerIdx = (viewerIdx + 1) % viewerImages.length;
    updateViewer();
  });

  // Scroll-triggered About Block & Odometer Controller
  const aboutBlocksDone = new WeakSet();
  function resetAboutReveals() {
    $$('.about__block').forEach((blk) => {
      blk.classList.remove('has-text');
      aboutBlocksDone.delete(blk);
      $$('[data-goo]', blk).forEach((g) => g.classList.remove('is-in'));
    });
    $$('.about__cta [data-goo]').forEach((g) => g.classList.remove('is-in'));
    $$('[data-odometer]').forEach((el) => {
      el.textContent = '0' + (el.getAttribute('data-suffix') || '');
    });
  }

  function updateAboutReveals() {
    if (state.screen !== 'about') return;
    const vh = window.innerHeight;
    $$('.about__block, .about__cta').forEach((blk) => {
      if (aboutBlocksDone.has(blk)) return;
      const r = blk.getBoundingClientRect();
      if (r.top < vh * 0.88) {
        aboutBlocksDone.add(blk);
        blk.classList.add('has-text');
        revealGoo(blk, 0.045);
        $$('[data-odometer]', blk).forEach((el) => triggerSingleOdometer(el));
      }
    });
  }

  function triggerSingleOdometer(el) {
    const target = parseInt(el.getAttribute('data-odometer'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const obj = { val: 0 };
    if (typeof gsap !== 'undefined') {
      gsap.to(obj, {
        val: target,
        duration: 1.25,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = Math.round(obj.val).toLocaleString('en-US') + suffix;
        }
      });
    } else {
      el.textContent = target.toLocaleString('en-US') + suffix;
    }
  }

  // Scroll-triggered Case Visual Gallery Reveals
  function updateCaseReveals() {
    if (state.screen !== 'case') return;
    const vh = window.innerHeight;
    $$('#case-gallery .case__media-item').forEach((item, idx) => {
      const r = item.getBoundingClientRect();
      if (r.top < vh * 0.94 && !item.classList.contains('is-in')) {
        item.style.transitionDelay = `${idx * 0.12}s`;
        item.classList.add('is-in');
      }
    });
  }

  // Optional Google Veo MP4 Film Transition Manifest
  let filmManifest = { heroAbout: false, aboutHero: false };
  fetch('assets/film/manifest.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((m) => { if (m) filmManifest = m; })
    .catch(() => { });

  let transitionBusy = false;
  let heroScrub = 0;
  let heroScrubTween = null;

  const HERO_SKILLS = [
    { w1: 'Voice', amp: '&', w2: 'AI', role: 'Architect' },
    { w1: 'Full-Stack', amp: '&', w2: 'Web', role: 'Developer' },
    { w1: 'Realtime', amp: '&', w2: 'AI', role: 'Engineer' },
    { w1: 'Cloud', amp: '&', w2: 'Data', role: 'Systems' }
  ];
  let activeHeroSkill = 0;

  function setHeroSkillStage(idx, immediate = false, scrollDir = 1) {
    const clamped = Math.max(0, Math.min(HERO_SKILLS.length - 1, idx));
    $$('#hero-steps span').forEach((dot, i) => dot.classList.toggle('is-active', i === clamped));
    if (clamped === activeHeroSkill && !immediate) return;
    const dir = clamped > activeHeroSkill ? 1 : (clamped < activeHeroSkill ? -1 : scrollDir);
    activeHeroSkill = clamped;
    const item = HERO_SKILLS[clamped];
    const els = [$('#hero-w1'), $('#hero-amp'), $('#hero-w2'), $('#hero-role')];
    const vals = [item.w1, item.amp, item.w2, item.role];

    if (immediate) {
      els.forEach((el, i) => {
        if (!el) return;
        clearTimeout(el._swapTimer);
        el.getAnimations?.().forEach((a) => a.cancel());
        el.style.opacity = '';
        el.textContent = vals[i];
      });
      return;
    }

    const outY = `${-2.4 * dir}rem`;
    const inY = `${2.8 * dir}rem`;

    els.forEach((el, i) => {
      if (!el) return;
      clearTimeout(el._swapTimer);
      el.getAnimations?.().forEach((a) => a.cancel());
      el.style.opacity = '';
      const outAnim = el.animate(
        [
          { opacity: 1, transform: 'translateY(0px) scale(1)', filter: 'blur(0px)' },
          { opacity: 0, transform: `translateY(${outY}) scale(0.96)`, filter: 'blur(11px)' }
        ],
        { duration: 155, delay: i * 26, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' }
      );
      el._swapTimer = setTimeout(() => {
        outAnim.cancel();
        el.textContent = vals[i];
        const isAmp = el.id === 'hero-amp';
        const rotStart = isAmp ? ` rotate(${-18 * dir}deg)` : '';
        const rotEnd = isAmp ? ' rotate(0deg)' : '';
        el.animate(
          [
            {
              opacity: 0,
              transform: `translateY(${inY}) scale(1.04)${rotStart}`,
              filter: 'blur(13px)'
            },
            {
              opacity: 1,
              transform: `translateY(0px) scale(1)${rotEnd}`,
              filter: 'blur(0px)'
            }
          ],
          { duration: 480, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      }, 160 + i * 26);
    });
  }

  function applyHeroScrub(p) {
    const prevP = heroScrub;
    heroScrub = Math.max(0, Math.min(1, p));
    const scrollDir = heroScrub >= prevP ? 1 : -1;

    // Portrait already faded in synchronously with the falling dots;
    // keep portrait crisp while scrolling changes skills (0.00..0.52), gently clearing residual dot shimmer
    const stage1to2 = Math.min(1, heroScrub / 0.36);
    const stage2to3 = Math.max(0, (heroScrub - 0.52) / 0.48);

    stage3d?.setDotsScatter?.(stage1to2);
    stage3d?.setPhotoReveal?.(1);
    stage3d?.setRecede(stage2to3);
    if (strip3d) strip3d.arrive = Math.max(0, (stage2to3 - 0.14) / 0.86);

    // Cycle Hero skill titles smoothly with scroll direction awareness
    const skillIdx = heroScrub < 0.13 ? 0 : heroScrub < 0.28 ? 1 : heroScrub < 0.43 ? 2 : 3;
    setHeroSkillStage(skillIdx, false, scrollDir);

    const veil = $('#stage-veil');
    if (veil) veil.style.opacity = (stage2to3 * 0.18).toFixed(3);

    const stageEl = $('#webgl-stage');
    if (stageEl) {
      stageEl.style.setProperty('--hero-blur', `${(stage2to3 * 7.5).toFixed(1)}px`);
      stageEl.style.setProperty('--hero-stage-scale', (1 + stage2to3 * 0.035).toFixed(4));
    }

    const hero = $('#hero');
    const port = $('#portfolio');
    if (hero) {
      const hAlpha = Math.max(0, 1 - stage2to3 * 2.1);
      hero.style.opacity = hAlpha.toFixed(3);
      hero.style.transform = stage2to3 > 0.005 ? `translate3d(0, ${(-stage2to3 * 4.5).toFixed(2)}rem, 0)` : '';
      hero.style.filter = stage2to3 > 0.02 ? `blur(${(stage2to3 * 8).toFixed(1)}px)` : '';
    }
    if (port && state.screen === 'hero' && stage2to3 > 0.05) {
      port.style.visibility = 'visible';
      port.style.opacity = Math.max(0, (stage2to3 - 0.12) / 0.88).toFixed(3);
    } else if (port && state.screen === 'hero') {
      port.style.visibility = '';
      port.style.opacity = '';
    }
  }

  function animateHeroScrubTo(target, duration = 0.55) {
    heroScrubTween?.kill();
    const proxy = { p: heroScrub };
    heroScrubTween = gsap.to(proxy, {
      p: target,
      duration,
      ease: 'power2.inOut',
      onUpdate: () => applyHeroScrub(proxy.p),
      onComplete: () => {
        if (target <= 0.45) {
          const hero = $('#hero');
          const port = $('#portfolio');
          if (hero) { hero.style.opacity = ''; hero.style.transform = ''; hero.style.filter = ''; }
          if (port) { port.style.visibility = ''; port.style.opacity = ''; }
        }
      }
    });
  }

  function animateHeroToPortfolio(toPortfolio) {
    heroScrubTween?.kill();
    const target = toPortfolio ? 1 : 0;
    if (toPortfolio) {
      state.screen = 'portfolio';
      html.setAttribute('data-screen', 'portfolio');
      html.setAttribute('data-opened', 'portfolio');
      $$('.nav__link').forEach((l) => l.classList.toggle('is-current', l.getAttribute('data-go') === 'portfolio'));
      revealGoo($('#portfolio'), 0.05);
      history.replaceState(null, '', '#portfolio');
    } else {
      state.screen = 'hero';
      html.setAttribute('data-screen', 'hero');
      html.setAttribute('data-opened', 'hero');
      $$('.nav__link').forEach((l) => l.classList.toggle('is-current', false));
      revealGoo($('#hero'), 0.08);
      history.replaceState(null, '', ' ');
    }

    const proxy = { p: heroScrub };
    const dur = toPortfolio && heroScrub < 0.35 ? 1.45 : 0.98;
    heroScrubTween = gsap.to(proxy, {
      p: target,
      duration: dur,
      ease: 'power2.inOut',
      onUpdate: () => applyHeroScrub(proxy.p),
      onComplete: () => {
        const hero = $('#hero');
        const port = $('#portfolio');
        if (hero) { hero.style.opacity = ''; hero.style.transform = ''; hero.style.filter = ''; }
        if (port) { port.style.visibility = ''; port.style.opacity = ''; }
      }
    });
  }

  function playFilmOrDolly(toAbout, onMidpoint) {
    const vid = toAbout ? $('[data-film="hero-about"]') : $('[data-film="about-hero"]');
    const hasRealFilm = toAbout ? filmManifest.heroAbout : filmManifest.aboutHero;

    if (hasRealFilm && vid) {
      transitionBusy = true;
      vid.currentTime = 0;
      vid.style.opacity = '1';
      vid.play().catch(() => { });
      const done = () => {
        onMidpoint?.();
        vid.style.opacity = '0';
        transitionBusy = false;
      };
      vid.addEventListener('ended', done, { once: true });
      setTimeout(() => { if (transitionBusy) done(); }, 2600);
      return;
    }

    // 3D Camera Dolly Push-in / Pull-out Fallback when Veo MP4 isn't added yet
    if (stage3d && stage3d.ok && typeof gsap !== 'undefined') {
      transitionBusy = true;
      if (toAbout) {
        gsap.to(stage3d, {
          handoff: 1,
          duration: 0.72,
          ease: 'power2.in',
          onUpdate: () => stage3d.setHandoff(stage3d.handoff),
          onComplete: () => {
            onMidpoint?.();
            gsap.to(stage3d, {
              handoff: 0,
              duration: 0.65,
              ease: 'power2.out',
              onUpdate: () => stage3d.setHandoff(stage3d.handoff),
              onComplete: () => { transitionBusy = false; }
            });
          }
        });
        return;
      }
    }
    onMidpoint?.();
  }

  function openCase(slug) {
    state.caseSlug = slug;
    const idx = PROJECTS.findIndex((p) => p.slug === slug);
    const p = PROJECTS[idx] || PROJECTS[0];

    $('#case-counter').textContent = `${idx + 1} / ${PROJECTS.length}`;

    // Populate Left Gallery with bespoke studio photography + live interactive architecture lab
    const gallery = $('#case-gallery');
    const imgs = [p.coverImg];
    gallery.innerHTML = imgs
      .map(
        (src, i) => `
      <div class="case__media-item" data-viewer-idx="${i}">
        <img src="${src}" alt="${p.title} Studio Artwork">
      </div>`
      )
      .join('');

    const labWrap = document.createElement('div');
    labWrap.className = 'case__media-item case__interactive-item case__lab-panel';
    labWrap.setAttribute('data-interact-idx', '1');
    labWrap.innerHTML = getWidgetMarkup(p);
    wireWidgetEvents(labWrap, p);
    gallery.appendChild(labWrap);

    // Bottom Next-Case Study Teaser Card (matches video 00:31-00:33)
    const nextP = PROJECTS[(idx + 1) % PROJECTS.length];
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'case__next';
    nextBtn.innerHTML = `
      <span class="case__next-title">${nextP.title} <span>↗</span></span>
      <span class="case__next-media"><img src="${nextP.coverImg}" alt="${nextP.title} Preview"></span>
    `;
    nextBtn.addEventListener('click', () => openCase(nextP.slug));
    gallery.appendChild(nextBtn);

    $$('.case__media-item[data-viewer-idx]', gallery).forEach((item) => {
      item.addEventListener('click', () => {
        openViewer(imgs, parseInt(item.getAttribute('data-viewer-idx'), 10));
      });
    });

    // Populate Right Editorial Panel
    const entry = $('#case-entry');
    entry.innerHTML = `
      <div class="case__text">
        <h2 class="case__title film-title"><span data-goo="">${p.title}</span></h2>
        <p class="case__headline">${p.headline}</p>
        <div class="case__outro">
          <p class="case__about">${p.about}</p>
          <dl class="case__facts">
            <div><dt>Year</dt><dd>${p.year}</dd></div>
            <div><dt>Client</dt><dd>${p.client}</dd></div>
            <div><dt>Work</dt><dd>${p.work}</dd></div>
            <div><dt>Role</dt><dd>${p.role}</dd></div>
            <div><dt>Stack</dt><dd>${p.stack}</dd></div>
            <div><dt>Repo</dt><dd><a href="${p.repoUrl}" target="_blank" rel="noopener">${p.repoLabel} ↗</a></dd></div>
          </dl>
        </div>
      </div>
      <div class="case__talk">
        <button type="button" class="case__face" id="start-talk-btn" aria-label="Play presentation of ${p.title}">
          <img src="assets/gowtham-avatar.webp" alt="Gowtham Vanapalli">
          <span class="case__play control">
            <svg viewBox="0 0 24 24"><path d="M8.5 5.5v13l10-6.5z"/></svg>
          </span>
        </button>
        <p class="case__note">
          <span class="case__note-title">Project presentation</span>
          <span class="case__note-sub">I walk you through it</span>
        </p>
      </div>
    `;

    $('#start-talk-btn', entry).addEventListener('click', () => {
      talkPlayer.start(p);
    });

    $('#case-panel').scrollTop = 0;
    $('#case-stage').scrollTop = 0;
    setScreen('case');
    revealGoo(entry, 0.04);
    updateCaseReveals();
    requestAnimationFrame(updateCaseReveals);
  }

  function setScreen(screen) {
    const prev = state.screen;
    if (prev === 'case' && screen !== 'case') {
      talkPlayer?.stop();
    }

    // Hero <-> Portfolio smooth scrub timeline
    if ((prev === 'hero' && screen === 'portfolio') || (prev === 'portfolio' && screen === 'hero')) {
      animateHeroToPortfolio(screen === 'portfolio');
      return;
    }

    // Hero/Portfolio -> About cinematic dolly / Veo video transition
    if (screen === 'about' && (prev === 'hero' || prev === 'portfolio')) {
      stage3d?.setDotsScatter?.(1);
      stage3d?.setPhotoReveal?.(1);
      playFilmOrDolly(true, () => commitScreen('about'));
      return;
    }

    commitScreen(screen);
  }

  function commitScreen(screen) {
    state.screen = screen;
    html.setAttribute('data-screen', screen);
    html.setAttribute('data-opened', screen);

    $$('.nav__link').forEach((link) => {
      link.classList.toggle('is-current', link.getAttribute('data-go') === screen);
    });

    stage3d?.setScreen(screen);

    // Clear portfolio blur from WebGL stage whenever navigating to any other screen
    const glStage = $('#webgl-stage');
    if (glStage && screen !== 'portfolio' && screen !== 'hero') {
      glStage.style.setProperty('--hero-blur', '0px');
      glStage.style.setProperty('--hero-stage-scale', '1');
    }

    if (screen === 'hero') {
      setHeroSkillStage(0, true);
      applyHeroScrub(0);
      revealGoo($('#hero'), 0.1);
      history.replaceState(null, '', ' ');
    } else if (screen === 'portfolio') {
      applyHeroScrub(1);
      revealGoo($('#portfolio'), 0.05);
      history.replaceState(null, '', '#portfolio');
    } else if (screen === 'about') {
      const abScroll = $('#about-scroll');
      if (abScroll) abScroll.scrollTop = 0;
      resetAboutReveals();
      revealGoo($('.about__head'), 0.06);
      // Close-up portrait pause -> sweep organic stipple grain split onto #d9ccb4 right half (00:42->00:48)
      stage3d?.setAboutScroll(0);
      setTimeout(() => {
        if (state.screen === 'about' && (abScroll?.scrollTop || 0) < 20) {
          stage3d?.setAboutScroll(0.24);
        }
      }, 360);
      setTimeout(updateAboutReveals, 240);
      history.replaceState(null, '', '#about');
    } else if (screen === 'contacts') {
      revealGoo($('#contacts'), 0.06);
      history.replaceState(null, '', '#contacts');
    } else if (screen === 'case') {
      history.replaceState(null, '', `#case/${state.caseSlug}`);
    }
  }

  function triggerOdometer() {
    $$('[data-odometer]').forEach((el) => triggerSingleOdometer(el));
  }

  // Live IST Clock
  function startClock() {
    const el = $('#live-ist-clock');
    const update = () => {
      if (!el) return;
      el.textContent = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }) + ' IST';
    };
    update();
    setInterval(update, 1000);
  }

  // =========================================================================
  // 8. BOOTSTRAP & EVENT WIRING
  // =========================================================================
  function applyTheme(theme) {
    const next = THEME_PALETTES[theme] ? theme : 'studio';
    html.classList.add('is-theme-switching');
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('gv_theme', next); } catch (e) { /* storage unavailable */ }
    $$('[data-theme-set]').forEach((b) => {
      const on = b.getAttribute('data-theme-set') === next;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    stage3d?.setTheme?.(next);
    strip3d?.setTheme?.(next);
    void html.offsetWidth;
    requestAnimationFrame(() => html.classList.remove('is-theme-switching'));
  }

  window.addEventListener('DOMContentLoaded', () => {
    let savedTheme = 'studio';
    try { savedTheme = localStorage.getItem('gv_theme') || 'studio'; } catch (e) { }
    if (!THEME_PALETTES[savedTheme]) savedTheme = 'studio';
    applyTheme(savedTheme);

    initScanlines();
    startClock();

    stage3d = new Stage3D($('#webgl-stage'));
    stage3d.setTheme(html.getAttribute('data-theme') || 'studio');
    strip3d = new WorksStrip3D($('#works-canvas'), (slug) => openCase(slug));
    strip3d?.setTheme?.(html.getAttribute('data-theme') || 'studio');
    talkPlayer = new TalkPresentation();
    initContactsInteractive();

    $$('[data-theme-set]').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-theme-set')));
    });

    // Global mouse tracking for 3D parallax & CSS --px / --py
    window.addEventListener('mousemove', (e) => {
      state.mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      state.mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Click navigation
    document.addEventListener('click', (e) => {
      const go = e.target.closest('[data-go]');
      if (go) {
        e.preventDefault();
        setScreen(go.getAttribute('data-go'));
      }
    });

    // Portfolio filters & Strip/Grid mode toggle
    $$('.filters__item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        state.filter = filter;
        $$('.filters__item').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        state.filtered = filter === 'all' ? [...PROJECTS] : PROJECTS.filter((p) => p.category === filter);
        strip3d?.buildCards(state.filtered);
      });
    });

    $$('.views__item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-view');
        state.view = mode === 'grid' ? 'grid' : 'strip';
        $$('.views__item').forEach((b) => b.setAttribute('aria-pressed', b.getAttribute('data-view') === state.view ? 'true' : 'false'));
        const portEl = $('#portfolio');
        const gp = $('#works-grid-panel');
        portEl?.classList.toggle('is-grid', state.view === 'grid');
        if (gp) gp.hidden = state.view !== 'grid';
      });
    });

    // Portfolio ribbon step controls
    $('#port-prev')?.addEventListener('click', () => strip3d?.step(-1));
    $('#port-next')?.addEventListener('click', () => strip3d?.step(1));

    // Case controls & instant native scroll reveals
    $('#case-back-btn').addEventListener('click', () => setScreen('portfolio'));
    $('#case-prev-btn').addEventListener('click', () => {
      const idx = PROJECTS.findIndex((p) => p.slug === state.caseSlug);
      openCase(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length].slug);
    });
    $('#case-next-btn').addEventListener('click', () => {
      const idx = PROJECTS.findIndex((p) => p.slug === state.caseSlug);
      openCase(PROJECTS[(idx + 1) % PROJECTS.length].slug);
    });

    const caseStage = $('#case-stage');
    caseStage.addEventListener('scroll', () => {
      if (state.screen === 'case') updateCaseReveals();
    }, { passive: true });

    // About instant native scroll & scroll-triggered choreography
    const aboutScroll = $('#about-scroll');
    aboutScroll.addEventListener('scroll', () => {
      if (state.screen !== 'about') return;
      const maxScroll = Math.max(aboutScroll.scrollHeight - aboutScroll.clientHeight, 1);
      const norm = Math.min(1, aboutScroll.scrollTop / maxScroll);
      stage3d?.setAboutScroll(norm);
      updateAboutReveals();
    }, { passive: true });

    // Fast, responsive Hero scroll-scrubbing through skills into Portfolio
    let scrubTimeout = null;
    window.addEventListener('wheel', (e) => {
      if (transitionBusy || html.classList.contains('is-intro')) return;
      if (state.screen === 'hero') {
        heroScrubTween?.kill();
        const scale = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? window.innerHeight * 0.4 : 1;
        const dy = e.deltaY * scale;
        if (dy > 0 || heroScrub > 0) {
          applyHeroScrub(heroScrub + dy * 0.00165);
          clearTimeout(scrubTimeout);
          if (heroScrub >= 0.54) {
            animateHeroToPortfolio(true);
          } else if (heroScrub > 0 && heroScrub < 0.08) {
            scrubTimeout = setTimeout(() => {
              if (state.screen === 'hero' && heroScrub > 0 && heroScrub < 0.08) {
                animateHeroScrubTo(0, 0.38);
              }
            }, 220);
          }
        }
      }
    }, { passive: true });

    let touchY = 0;
    window.addEventListener('touchstart', (e) => (touchY = e.touches[0].clientY), { passive: true });
    window.addEventListener('touchend', (e) => {
      if (html.classList.contains('is-intro')) return;
      if (state.screen === 'hero' && touchY - e.changedTouches[0].clientY > 45) {
        setScreen('portfolio');
      }
    }, { passive: true });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#media-viewer').classList.contains('is-open')) {
          $('#media-viewer').classList.remove('is-open');
        } else if (talkPlayer.active) {
          talkPlayer.stop();
        } else if (['case', 'about', 'contacts'].includes(state.screen)) {
          setScreen('portfolio');
        }
      } else if (e.key === 'ArrowRight') {
        if (state.screen === 'portfolio') strip3d?.step(1);
        else if (state.screen === 'case') $('#case-next-btn').click();
      } else if (e.key === 'ArrowLeft') {
        if (state.screen === 'portfolio') strip3d?.step(-1);
        else if (state.screen === 'case') $('#case-prev-btn').click();
      }
    });

    // Main Animation Loop
    let lastT = performance.now();
    function loop(now) {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      state.mouse.x += (state.mouse.tx - state.mouse.x) * 0.08;
      state.mouse.y += (state.mouse.ty - state.mouse.y) * 0.08;
      html.style.setProperty('--px', state.mouse.x.toFixed(4));
      html.style.setProperty('--py', (-state.mouse.y).toFixed(4));

      stage3d?.tick(dt);
      strip3d?.tick(dt);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // Handle hash route navigation cleanly + browser Back/Forward
    const routeFromHash = () => {
      const h = window.location.hash.slice(1);
      if (h.startsWith('case/')) {
        openCase(h.split('/')[1]);
      } else if (['portfolio', 'about', 'contacts'].includes(h)) {
        commitScreen(h);
      } else {
        commitScreen('hero');
      }
    };
    window.addEventListener('hashchange', () => {
      if (html.classList.contains('is-intro')) return;
      routeFromHash();
    });

    const hash = window.location.hash.slice(1);
    const preloader = $('#preloader');

    if (hash) {
      $('#intro-curtain')?.remove();
      $('#story-curtain')?.remove();
      preloader?.classList.add('is-done');
      html.classList.remove('is-intro');
      stage3d.targetPhotoOpacity = 1;
      if (stage3d.ok) {
        stage3d.particleMat.uniforms.uMorph.value = 1;
        stage3d.photoMat.uniforms.uMorph.value = 1;
      }
      revealGoo($('.header'), 0.06);
      routeFromHash();
    } else {
      // Full opening sequence requested:
      // 1) 24-language greeting -> final English Namaste zoom-in
      // 2) Black-screen automated cursor + typed summary story
      // 3) ~3s silver-halide grain portrait preloader with glowing "Gowtham Vanapalli"
      // 4) Logo glide to top-left + yellow Hero bloom
      playLanguageIntro(() => {
        playStoryIntro(() => {
          revealGoo(preloader, 0.08);
          stage3d.playIntro();
          setTimeout(() => {
            preloader?.classList.add('is-gliding');
            revealGoo($('.header'), 0.06);
          }, 3150);
          setTimeout(() => {
            preloader?.classList.add('is-done');
            html.classList.remove('is-intro');
            revealGoo($('#hero'), 0.08);
            routeFromHash();
          }, 3850);
        });
      });
    }
  });
})();
