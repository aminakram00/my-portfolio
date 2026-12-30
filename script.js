/**
 * AMINDEV — 16-BIT PIXEL IPOH PORTFOLIO ENGINE
 * Strolling Pixel Avatar + Parallax Ipoh Mountains + Live Pixel FX + Full Portfolio Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -------------------------------------------------------------------------
  // 0. Snappy 12x8 Pixel-Grid Dissolve Reveal (matches jalovectadeas.cz intro)
  // -------------------------------------------------------------------------
  const pxLoader = document.getElementById('pxLoader');
  if (pxLoader) {
    if (prefersReducedMotion) {
      pxLoader.classList.add('is-done');
    } else {
      const cells = [];
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 96; i++) {
        const div = document.createElement('div');
        div.className = 'px-loader-cell';
        cells.push(div);
        frag.appendChild(div);
      }
      pxLoader.appendChild(frag);

      // Shuffle order for authentic organic pixel-tile dissolve
      for (let i = cells.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cells[i], cells[j]] = [cells[j], cells[i]];
      }

      requestAnimationFrame(() => {
        cells.forEach((cell, idx) => {
          setTimeout(() => cell.classList.add('is-out'), Math.floor((idx / cells.length) * 320));
        });
        setTimeout(() => pxLoader.classList.add('is-done'), 620);
      });
    }
  }

  // -------------------------------------------------------------------------
  // 1. Bilingual EN / BM Translations
  // -------------------------------------------------------------------------
  const translations = {
    en: {
      "nav.projects": "work",
      "nav.experience": "experience",
      "nav.skills": "skills",
      "nav.credentials": "credentials",
      "nav.about": "about",
      "nav.bookCall": "book a call",

      "hero.title": "hey, i'm amindev.",
      "hero.subtitle": "25, ipoh. i build websites and apps.",
      "hero.seeWork": "see my work",
      "hero.bookCall": "book a call",
      "hero.resume": "download resume",

      "proj.titleLine1": "4 live systems.",
      "proj.titleLine2": "a few favorites.",
      "proj.lead": "enterprise dashboards, 2D & 3D GIS maps, and municipal platforms for agencies and teams. react, asp.net core, leaflet and three.js when it makes sense.",
      "proj.openCase": "case study",
      "proj.liveDemo": "live showcase",
      "proj.eprojekTitle": "eProjek360",
      "proj.eprojekDesc": "project management, 2D & 3D GIS · react, asp.net core, postgis · 2026",
      "proj.lautTitle": "LAUT Maritime Portal",
      "proj.lautDesc": "maritime vessels, QR licensing · react, leaflet geofencing · 2026",
      "proj.spinTitle": "SPIN 2.0 Intelligence",
      "proj.spinDesc": "intelligence radar, link graphs · react, leaflet, chatspin ai · 2026",
      "proj.mbiTitle": "MBI Smart GIS Suite",
      "proj.mbiDesc": "11 municipal dashboards & GIS · php, sql, waze live feed · 2025",

      "exp.tag": "industry record",
      "exp.title": "where i've worked.",
      "exp.saCard1Title": "Agency PoC Prototypes",
      "exp.saCard1Desc": "Built working government & regulatory PoC systems via modern web stacks & Antigravity IDE.",
      "exp.saCard2Title": "Smart Agri IoT Fieldwork",
      "exp.saCard2Desc": "Deployed, configured & tested IoT sensors, on site field hardware, and device to device links.",
      "exp.saCard3Title": "Multi Site Network Rollout",
      "exp.saCard3Desc": "Coordinated system requirements, stakeholder updates, and technical docs for government agencies.",
      "exp.mbiCard1Title": "3 Municipal Web & GIS Apps",
      "exp.mbiCard1Desc": "Designed and built 3 interactive web dashboards using HTML5, CSS3, JS, PHP & SQL from Figma to demo.",
      "exp.mbiCard2Title": "Multi Layer GIS Maps",
      "exp.mbiCard2Desc": "Created color coded pins, heatmaps, multi criteria search & Google Maps API routing for field teams.",
      "exp.mbiCard3Title": "Optimized REST APIs & SQL",
      "exp.mbiCard3Desc": "Connected front end dashboards to internal DBs, optimizing SQL queries & coordinate rendering.",

      "skills.tag": "technical stack",
      "skills.title": "what i use.",
      "skills.catLangDb": "Languages & Databases",
      "skills.catFrameworks": "Frameworks & Libraries",
      "skills.catTools": "Tools & APIs",
      "skills.catOther": "Core Competencies & Languages",
      "skills.fluentEng": "Professional",
      "skills.fluentMalay": "Native",

      "cred.tag": "credentials & track record",
      "cred.title": "education, leadership & papers.",
      "cred.tabEdu": "UiTM Degree",
      "cred.tabLead": "Leadership (60+)",
      "cred.tabPub": "MyCite Papers (3)",
      "edu.degree": "Bachelor of Information Systems (Hons.) Business Computing",
      "lead.ydpTitle": "President, College Representative Committee (JPK)",
      "lead.ydpDesc": "Led Kolej Kediaman Teratai (UiTM Shah Alam) to organize 60+ programmes and represent the university across 4 countries.",
      "pub.readArticle": "read paper",

      "about.tag": "a bit about me",
      "about.title": "a bit about me.",
      "about.bio": "25, based in Ipoh, Perak. I build websites, full stack enterprise web apps, 2D and 3D GIS mapping systems, and connected IoT solutions, blending rapid AI assisted prototyping with solid software engineering.",
      "about.refTitle": "endorsed by",

      "contact.tag": "get in touch",
      "contact.title": "building something? say hi.",
      "contact.subtitle": "need a website, web app, GIS dashboard, or systems engineer? reach out directly.",
      "contact.cvBoxTitle": "Latest Resume",
      "contact.nameLabel": "your name",
      "contact.emailLabel": "your email",
      "contact.subjectLabel": "what are we building?",
      "contact.messageLabel": "message",
      "contact.sendBtn": "send to email & WhatsApp",
      "contact.waBtn": "WhatsApp directly",
      "contact.formHint": "Delivers respondent details to alaminakram21@gmail.com and opens WhatsApp (+60 11-2382 4021).",

      "modal.close": "close",
      "modal.discuss": "book a call"
    },
    bm: {
      "nav.projects": "projek",
      "nav.experience": "pengalaman",
      "nav.skills": "kemahiran",
      "nav.credentials": "kelayakan",
      "nav.about": "tentang",
      "nav.bookCall": "hubungi saya",

      "hero.title": "hey, i'm amindev.",
      "hero.subtitle": "25, ipoh. saya membina laman web dan aplikasi.",
      "hero.seeWork": "lihat projek",
      "hero.bookCall": "hubungi saya",
      "hero.resume": "muat turun resume",

      "proj.titleLine1": "4 sistem utama.",
      "proj.titleLine2": "pilihan terbaik.",
      "proj.lead": "papan pemuka perusahaan, peta GIS 2D & 3D, dan platform perbandaran untuk agensi dan pasukan. react, asp.net core, leaflet dan three.js mengikut keperluan.",
      "proj.openCase": "kajian kes",
      "proj.liveDemo": "paparan sistem",
      "proj.eprojekTitle": "eProjek360",
      "proj.eprojekDesc": "pengurusan projek, GIS 2D & 3D · react, asp.net core, postgis · 2026",
      "proj.lautTitle": "Portal Maritim LAUT",
      "proj.lautDesc": "vesel maritim, lesen QR · react, geofencing leaflet · 2026",
      "proj.spinTitle": "Risikan SPIN 2.0",
      "proj.spinDesc": "radar risikan, graf pautan · react, leaflet, chatspin ai · 2026",
      "proj.mbiTitle": "Suite GIS Pintar MBI",
      "proj.mbiDesc": "11 papan pemuka & GIS bandar · php, sql, suapan waze · 2025",

      "exp.tag": "REKOD INDUSTRI",
      "exp.title": "pengalaman kerja.",
      "exp.saCard1Title": "Prototaip PoC Agensi",
      "exp.saCard1Desc": "Membina sistem PoC kerajaan & kawal selia menggunakan teknologi web moden & Antigravity IDE.",
      "exp.saCard2Title": "IoT Pertanian Pintar",
      "exp.saCard2Desc": "Memasang, mengkonfigurasi & menguji sensor IoT, perkakasan lapangan, dan komunikasi peranti.",
      "exp.saCard3Title": "Rangkaian Berbilang Tapak",
      "exp.saCard3Desc": "Menyelaras keperluan sistem, kemas kini pemegang taruh, dan dokumentasi teknikal untuk agensi.",
      "exp.mbiCard1Title": "3 Aplikasi Web & GIS MBI",
      "exp.mbiCard1Desc": "Mereka bentuk & membina 3 papan pemuka interaktif dengan HTML5, CSS3, JS, PHP & SQL dari Figma hingga demo.",
      "exp.mbiCard2Title": "Peta GIS Berbilang Lapisan",
      "exp.mbiCard2Desc": "Membina pin berkod warna, peta haba, carian dinamik & laluan Google Maps API untuk pasukan lapangan.",
      "exp.mbiCard3Title": "REST API & SQL Dioptimumkan",
      "exp.mbiCard3Desc": "Menghubungkan papan pemuka ke pangkalan data dalaman serta mempercepat kueri SQL & paparan koordinat.",

      "skills.tag": "SENJATA TEKNIKAL",
      "skills.title": "alatan & teknologi.",
      "skills.catLangDb": "Bahasa & Pangkalan Data",
      "skills.catFrameworks": "Rangka Kerja & Pustaka",
      "skills.catTools": "Alatan & API",
      "skills.catOther": "Kompetensi Teras & Bahasa",
      "skills.fluentEng": "Profesional",
      "skills.fluentMalay": "Bahasa Ibunda",

      "cred.tag": "KELAYAKAN & REKOD",
      "cred.title": "pendidikan, kepimpinan & jurnal.",
      "cred.tabEdu": "Ijazah UiTM",
      "cred.tabLead": "Kepimpinan (60+)",
      "cred.tabPub": "Jurnal MyCite (3)",
      "edu.degree": "Sarjana Muda Sistem Maklumat (Kepujian) Pengkomputeran Perniagaan",
      "lead.ydpTitle": "Presiden, Jawatankuasa Perwakilan Kolej (JPK)",
      "lead.ydpDesc": "Memimpin Kolej Kediaman Teratai (UiTM Shah Alam) menganjurkan 60+ program serta mewakili universiti ke 4 buah negara.",
      "pub.readArticle": "baca jurnal",

      "about.tag": "sedikit tentang saya",
      "about.title": "sedikit tentang saya.",
      "about.bio": "25 tahun, berpangkalan di Ipoh, Perak. Saya membina laman web, aplikasi perusahaan, sistem pemetaan GIS 2D dan 3D, dan penyelesaian IoT, menggabungkan prototaip pantas berbantukan AI dengan kejuruteraan perisian yang mantap.",
      "about.refTitle": "disokong oleh",

      "contact.tag": "hubungi saya",
      "contact.title": "ingin bina sesuatu? tegur saya.",
      "contact.subtitle": "perlukan laman web, aplikasi, papan pemuka GIS, atau jurutera sistem? hubungi saya terus.",
      "contact.cvBoxTitle": "Resume Terkini",
      "contact.nameLabel": "nama anda",
      "contact.emailLabel": "e-mel anda",
      "contact.subjectLabel": "apa yang ingin dibina?",
      "contact.messageLabel": "mesej",
      "contact.sendBtn": "hantar ke e-mel & WhatsApp",
      "contact.waBtn": "WhatsApp terus",
      "contact.formHint": "Menghantar maklumat responden ke alaminakram21@gmail.com dan membuka WhatsApp (+60 11-2382 4021).",

      "modal.close": "tutup",
      "modal.discuss": "hubungi saya"
    }
  };

  const langToggleBtn = document.getElementById('langToggleBtn');
  const langText = document.getElementById('langText');
  let currentLang = localStorage.getItem('site_lang') || 'en';

  function applyLanguage(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
    if (langText) langText.textContent = lang === 'en' ? 'BM' : 'EN';
    localStorage.setItem('site_lang', lang);
  }

  applyLanguage(currentLang);
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'bm' : 'en';
      applyLanguage(currentLang);
      showToast(currentLang === 'bm' ? 'Bahasa Melayu diaktifkan' : 'Switched to English');
    });
  }

  // -------------------------------------------------------------------------
  // 2. Strolling Pixel Avatar + Parallax Ipoh Mountains Engine
  // -------------------------------------------------------------------------
  const strollMeadow = document.getElementById('strollMeadow');
  const strollActor = document.getElementById('strollActor');
  const strollSpriteWrap = document.getElementById('strollSpriteWrap');
  const strollSprite = document.getElementById('strollSprite');
  const strollBubble = document.getElementById('strollBubble');
  const ipohBgImg = document.getElementById('ipohBgImg');

  if (strollMeadow && strollActor && strollSpriteWrap && strollSprite) {
    // Expressive gestures mapped to sprite frames 4..7 + playful dialogue
    const gesturePresets = [
      { type: 'wave', text: "hi! i'm amindev" },
      { type: 'thumbs', text: "i build websites & apps" },
      { type: 'idea', text: "got a project idea?" },
      { type: 'wave', text: "welcome to ipoh!" },
      { type: 'thumbs', text: "let's ship something cool" },
      { type: 'idea', text: "click the grass to walk!" }
    ];
    let gesturePresetIdx = 0;

    let stageW = strollMeadow.clientWidth || window.innerWidth;
    let actorW = 142;
    let minX = Math.max(16, stageW * 0.08);
    let maxX = Math.max(minX + 120, stageW * 0.90 - actorW);

    // Start on the left-center meadow waving hello!
    let posX = minX + (maxX - minX) * 0.24;
    let targetX = minX + (maxX - minX) * 0.68;
    let facingLeft = false;
    let pauseTimer = 2.0;          // Wave hello first before beginning stroll!
    let activeGesture = 'wave';    // 'none' | 'wave' | 'thumbs' | 'idea'
    let gestureClock = 0;
    let jumpTimer = 0;
    let walkFrameAccum = 0;
    let bobPhase = 0;
    let keysDown = { left: false, right: false };
    let lastTs = performance.now();

    function recalcBounds() {
      stageW = strollMeadow.clientWidth || window.innerWidth;
      actorW = strollSprite.clientWidth || 142;
      minX = Math.max(12, stageW * 0.06);
      maxX = Math.max(minX + 80, stageW * 0.92 - actorW);
      posX = Math.min(maxX, Math.max(minX, posX));
      targetX = Math.min(maxX, Math.max(minX, targetX));
    }
    window.addEventListener('resize', recalcBounds);

    function triggerNextGesture(duration = 2.3) {
      gesturePresetIdx = (gesturePresetIdx + 1) % gesturePresets.length;
      const g = gesturePresets[gesturePresetIdx];
      activeGesture = g.type;
      gestureClock = 0;
      pauseTimer = duration;
      if (g.type === 'thumbs' || g.type === 'idea') {
        jumpTimer = 0.36; // playful celebratory micro-hop!
      }
      if (strollBubble) strollBubble.textContent = g.text;
    }

    // Click avatar to immediately perform next gesture + hop!
    strollActor.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerNextGesture(2.4);
    });
    strollActor.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerNextGesture(2.4);
      }
    });

    // Click anywhere on the Ipoh meadow to walk amindev directly there, then wave/gesture!
    strollMeadow.addEventListener('click', (e) => {
      const rect = strollMeadow.getBoundingClientRect();
      const clickX = e.clientX - rect.left - actorW / 2;
      targetX = Math.min(maxX, Math.max(minX, clickX));
      pauseTimer = 0;
      activeGesture = 'none';
    });

    // Optional retro Arrow / A-D strolling control
    window.addEventListener('keydown', (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysDown.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysDown.right = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysDown.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysDown.right = false;
    });

    // 8-frame sprite sheet positions (0..3 walk cycle, 4..5 wave, 6 thumbs-up, 7 idea lightbulb)
    const framePositions = Array.from({ length: 8 }, (_, i) => `${((i / 7) * 100).toFixed(4)}% 0%`);

    function tickStroll(now) {
      const dt = Math.min(0.06, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;

      const speed = Math.max(70, Math.min(108, stageW * 0.072));
      let isWalking = false;

      if (!prefersReducedMotion) {
        if (keysDown.left || keysDown.right) {
          const dir = keysDown.right ? 1 : -1;
          posX = Math.min(maxX, Math.max(minX, posX + dir * speed * 1.35 * dt));
          targetX = posX;
          facingLeft = dir < 0;
          pauseTimer = 1.6;
          activeGesture = 'none';
          isWalking = true;
        } else if (pauseTimer > 0) {
          pauseTimer -= dt;
          gestureClock += dt;
          if (pauseTimer <= 0 && Math.abs(targetX - posX) < 6) {
            activeGesture = 'none';
            const mid = (minX + maxX) / 2;
            const span = maxX - minX;
            if (posX < mid) {
              targetX = mid + span * (0.18 + Math.random() * 0.28);
            } else {
              targetX = minX + span * (0.08 + Math.random() * 0.26);
            }
          }
        } else {
          const diff = targetX - posX;
          if (Math.abs(diff) > 3) {
            const step = Math.sign(diff) * Math.min(Math.abs(diff), speed * dt);
            posX += step;
            facingLeft = diff < 0;
            activeGesture = 'none';
            isWalking = true;
          } else {
            posX = targetX;
            // Arrived at scenic spot -> perform an expressive gesture!
            triggerNextGesture(2.2 + Math.random() * 1.1);
          }
        }
      }

      // Compute active frame index + vertical hop/bob
      let frameIdx = 0;
      let offsetY = 0;

      if (isWalking) {
        walkFrameAccum += dt * 7.6;
        frameIdx = Math.floor(walkFrameAccum) % 4;
        bobPhase += dt * 11.5;
        offsetY = -Math.round(Math.abs(Math.sin(bobPhase)) * 3.5);
      } else if (activeGesture === 'wave') {
        // Animated hand-wave alternating frames 4 & 5!
        frameIdx = (Math.floor(gestureClock * 5.2) % 2 === 0) ? 4 : 5;
        offsetY = -Math.round(Math.abs(Math.sin(gestureClock * 5.2)) * 2);
      } else if (activeGesture === 'thumbs') {
        frameIdx = 6;
      } else if (activeGesture === 'idea') {
        frameIdx = 7;
        offsetY = -Math.round(Math.sin(gestureClock * 4.5) * 1.5);
      } else {
        frameIdx = 0;
      }

      if (jumpTimer > 0) {
        jumpTimer = Math.max(0, jumpTimer - dt);
        const jp = jumpTimer / 0.36;
        offsetY -= Math.round(Math.sin(jp * Math.PI) * 11);
      }

      strollSprite.style.backgroundPosition = framePositions[frameIdx];
      strollSpriteWrap.classList.toggle('facing-left', facingLeft);
      strollActor.style.transform = `translate3d(${posX.toFixed(1)}px, ${offsetY}px, 0)`;

      requestAnimationFrame(tickStroll);
    }

    recalcBounds();
    requestAnimationFrame(tickStroll);
  }

  // -------------------------------------------------------------------------
  // 3. Living 16-Bit Pixel FX Layer (Drifting Clouds, Waterfall Mist, Lake Glints, Birds)
  // -------------------------------------------------------------------------
  const fxCanvas = document.getElementById('heroFxCanvas');
  if (fxCanvas && !prefersReducedMotion) {
    const ctx = fxCanvas.getContext('2d');
    const VW = 384;
    const VH = 216;
    fxCanvas.width = VW;
    fxCanvas.height = VH;

    const clouds = [
      { x: 46, y: 26, s: 1.0, v: 2.2 },
      { x: 268, y: 20, s: 0.85, v: 1.6 },
      { x: 158, y: 38, s: 0.65, v: 1.2 }
    ];

    const birds = [
      { x: 90, y: 26, v: 6.5, phase: 0 },
      { x: 102, y: 31, v: 6.2, phase: 1.4 },
      { x: 270, y: 24, v: -5.6, phase: 2.6 }
    ];

    const drops = Array.from({ length: 18 }, (_, i) => ({
      x: 312 + (i * 7) % 14,
      y: 78 + (i * 11) % 72,
      v: 26 + (i % 5) * 6
    }));

    const glints = Array.from({ length: 14 }, (_, i) => ({
      x: 92 + (i * 19) % 190,
      y: 162 + (i * 7) % 22,
      phase: i * 0.9
    }));

    let fxLast = performance.now();

    function drawPixelCloud(cx, cy, s) {
      const x = Math.round(cx);
      const y = Math.round(cy);
      const u = Math.max(1, Math.round(2 * s));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.fillRect(x, y, u * 10, u * 2);
      ctx.fillRect(x + u * 2, y - u * 2, u * 6, u * 2);
      ctx.fillRect(x + u * 4, y - u * 3, u * 3, u);
      ctx.fillStyle = 'rgba(219, 238, 255, 0.65)';
      ctx.fillRect(x + u, y + u * 2, u * 8, u);
    }

    function renderFx(now) {
      const dt = Math.min(0.05, (now - fxLast) / 1000);
      fxLast = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, VW, VH);

      // 1. Drifting pixel clouds
      for (const c of clouds) {
        c.x += c.v * dt;
        if (c.x > VW + 40) c.x = -40;
        drawPixelCloud(c.x, c.y, c.s);
      }

      // 2. Tiny valley pixel birds gliding across sky
      ctx.fillStyle = 'rgba(23, 32, 46, 0.55)';
      for (const b of birds) {
        b.x += b.v * dt;
        if (b.x > VW + 12) b.x = -12;
        if (b.x < -12) b.x = VW + 12;
        const bx = Math.round(b.x);
        const by = Math.round(b.y + Math.sin(t * 2.4 + b.phase) * 2);
        const wingUp = Math.sin(t * 9 + b.phase) > 0;
        ctx.fillRect(bx, by, 2, 1);
        ctx.fillRect(bx - 2, wingUp ? by - 1 : by + 1, 2, 1);
        ctx.fillRect(bx + 2, wingUp ? by - 1 : by + 1, 2, 1);
      }

      // 3. Cascading right-cliff waterfall shimmer droplets
      for (const d of drops) {
        d.y += d.v * dt;
        if (d.y > 158) d.y = 78;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fillRect(Math.round(d.x), Math.round(d.y), 1, 3);
      }

      // 4. Shimmering lake water glints (Gunung Lang lake)
      for (const g of glints) {
        const shimmer = Math.sin(t * 2.6 + g.phase);
        if (shimmer > 0.35) {
          ctx.fillStyle = `rgba(255, 255, 255, ${(shimmer * 0.55).toFixed(2)})`;
          ctx.fillRect(Math.round(g.x), Math.round(g.y), shimmer > 0.75 ? 5 : 3, 1);
        }
      }

      requestAnimationFrame(renderFx);
    }

    requestAnimationFrame(renderFx);
  }

  // -------------------------------------------------------------------------
  // 4. Mobile Drawer & Active Scrollspy
  // -------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function setDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (mobileDrawerOverlay) {
      mobileDrawerOverlay.classList.toggle('open', open);
      mobileDrawerOverlay.setAttribute('aria-hidden', String(!open));
    }
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => setDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => setDrawer(false));
  if (mobileDrawerOverlay) mobileDrawerOverlay.addEventListener('click', () => setDrawer(false));
  drawerLinks.forEach(l => l.addEventListener('click', () => setDrawer(false)));

  // Scrollspy
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.px-nav-link[href]');
  function updateScrollspy() {
    const y = window.scrollY;
    let currentId = '';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 150) currentId = sec.id;
    });
    navLinksList.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', updateScrollspy, { passive: true });
  updateScrollspy();

  // -------------------------------------------------------------------------
  // 5. Work Experience Switcher & Credentials Tabs & References Switcher
  // -------------------------------------------------------------------------
  const expTabs = document.querySelectorAll('.px-exp-tab');
  const expPanels = {
    sa: document.getElementById('expPanelSa'),
    mbi: document.getElementById('expPanelMbi')
  };
  expTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const role = tab.getAttribute('data-exp-role');
      expTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(expPanels).forEach(([k, panel]) => {
        if (panel) panel.classList.toggle('active', k === role);
      });
    });
  });

  const credTabs = document.querySelectorAll('.px-cred-tab');
  const credPanels = {
    edu: document.getElementById('credPanelEdu'),
    lead: document.getElementById('credPanelLead'),
    pub: document.getElementById('credPanelPub')
  };
  credTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-cred');
      credTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(credPanels).forEach(([k, panel]) => {
        if (panel) panel.classList.toggle('active', k === key);
      });
    });
  });

  // References Switcher
  const refData = {
    dean: {
      icon: 'fa-solid fa-user-graduate',
      name: 'Associate Prof. Dr. Norjansalika Janom',
      role: 'Faculty Dean • FSKM, UiTM Shah Alam',
      email: 'norjan@fskm.uitm.edu.my'
    },
    principal: {
      icon: 'fa-solid fa-building-columns',
      name: 'Hj. Izuan Izzaidi Azmi',
      role: 'Principal (Pengetua) • Kolej Kediaman Teratai, UiTM',
      email: 'izuan124@uitm.edu.my'
    }
  };
  const refTabs = document.querySelectorAll('.ref-tab');
  const refActiveIcon = document.getElementById('refActiveIcon');
  const refActiveName = document.getElementById('refActiveName');
  const refActiveRole = document.getElementById('refActiveRole');
  const refActiveEmail = document.getElementById('refActiveEmail');

  refTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const d = refData[tab.getAttribute('data-ref')];
      if (!d) return;
      refTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (refActiveIcon) refActiveIcon.innerHTML = `<i class="${d.icon}"></i>`;
      if (refActiveName) refActiveName.textContent = d.name;
      if (refActiveRole) refActiveRole.textContent = d.role;
      if (refActiveEmail) {
        refActiveEmail.href = `mailto:${d.email}`;
        const span = refActiveEmail.querySelector('span');
        if (span) span.textContent = d.email;
      }
    });
  });

  // -------------------------------------------------------------------------
  // 6. Instant Skill Search (40 Skills)
  // -------------------------------------------------------------------------
  const skillSearchInput = document.getElementById('skillSearchInput');
  const skillMatchCount = document.getElementById('skillMatchCount');
  const skillChips = document.querySelectorAll('#skills .skill-chip');

  if (skillSearchInput && skillChips.length) {
    skillSearchInput.addEventListener('input', () => {
      const q = skillSearchInput.value.trim().toLowerCase();
      let matches = 0;
      skillChips.forEach(chip => {
        const text = chip.textContent.toLowerCase();
        const hit = !q || text.includes(q);
        chip.classList.toggle('is-dimmed', Boolean(q && !hit));
        chip.classList.toggle('is-match', Boolean(q && hit));
        if (hit) matches++;
      });
      if (skillMatchCount) {
        skillMatchCount.textContent = q ? `${matches} match${matches === 1 ? '' : 'es'}` : `${skillChips.length} skills`;
      }
    });
  }

  // -------------------------------------------------------------------------
  // 7. Interactive Project Case Study Modal
  // -------------------------------------------------------------------------
  const caseStudyModal = document.getElementById('caseStudyModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeCaseStudyModal = document.getElementById('closeCaseStudyModal');
  const closeCaseStudyModalBtn = document.getElementById('closeCaseStudyModalBtn');
  const modalDiscussBtn = document.getElementById('modalDiscussBtn');

  const projectDetails = {
    eprojek360: {
      tag: "Smart Agriculture • 2026 (Confidential Client)",
      title: "eProjek360: Integrated Project Management System",
      html: `
        <img src="assets/project_esawah.jpg" alt="eProjek360 Integrated Project Management System" class="px-modal-img">
        <h4>Platform Overview</h4>
        <p>Delivered a bilingual (English &amp; Malay) integrated project management platform built with <strong>React, Tailwind CSS, ASP.NET Core, PostgreSQL, and PostGIS</strong> for large scale agricultural site monitoring, progress analytics, and digital approval workflows.</p>
        <h4>Key Highlights</h4>
        <ul>
          <li><strong>Role Based Approvals &amp; Digital Claims:</strong> Multi tier review and approval workflows for contractor claims, milestones, and executive oversight.</li>
          <li><strong>2D &amp; 3D GIS Mapping:</strong> Interactive 2D and 3D site maps powered by <strong>Leaflet, Three.js, KML, and GeoJSON</strong> for parcel level spatial progress monitoring.</li>
          <li><strong>EVM Cost Tracking &amp; GPS Field Photos:</strong> Real time site monitoring with Earned Value Management analytics and geotagged field reporting.</li>
        </ul>
        <p style="font-size:0.85rem;color:var(--color-muted);margin-top:8px;"><em>Note: Client identity, contract values, and actual site records are kept private and confidential.</em></p>
        <div class="px-tag-row">
          <span class="px-tag">Bilingual Platform</span>
          <span class="px-tag">EVM &amp; Digital Claims</span>
          <span class="px-tag">PostGIS + Three.js</span>
        </div>
        <div style="margin-top:16px;">
          <a href="eprojek360.html" class="px-btn-wrap px-corners-2">
            <span class="px-btn-face px-btn-grass px-btn-sm px-corners">
              open eProjek360 showcase page →
            </span>
          </a>
        </div>
      `
    },
    laut: {
      tag: "Maritime Sector • 2026 (Confidential Client)",
      title: "LAUT: Maritime Vessel Management & Licensing System",
      html: `
        <img src="assets/project_laut.svg" alt="LAUT Maritime Vessel Management System" class="px-modal-img">
        <h4>Platform Overview</h4>
        <p>Developed an 8 phase maritime web platform (<strong>React, Vite, Tailwind CSS</strong>) covering vessel registration, digital safety inspections, QR verified navigation licensing (LNAV), and FPX payment workflows.</p>
        <h4>Key Highlights</h4>
        <ul>
          <li><strong>Live Leaflet GIS &amp; Geofencing:</strong> Real time vessel tracking with automated boundary geofencing alerts.</li>
          <li><strong>QR Verified LNAV Licensing:</strong> End to end digital inspection &amp; QR licensing workflow integrated with FPX payments.</li>
          <li><strong>Enforcement Audit &amp; Analytics:</strong> Role Based Access Control (RBAC), enforcement audit trails, and executive compliance dashboards.</li>
        </ul>
        <p style="font-size:0.85rem;color:var(--color-muted);margin-top:8px;"><em>Note: Client identity and operational records are kept private and confidential.</em></p>
        <div class="px-tag-row">
          <span class="px-tag">8 Phase Workflow</span>
          <span class="px-tag">QR LNAV &amp; FPX</span>
          <span class="px-tag">Leaflet Geofencing</span>
        </div>
        <div style="margin-top:16px;">
          <a href="laut.html" class="px-btn-wrap px-corners-2">
            <span class="px-btn-face px-btn-grass px-btn-sm px-corners">
              open LAUT showcase page →
            </span>
          </a>
        </div>
      `
    },
    spin2: {
      tag: "Enforcement Sector • 2026 (Confidential Client)",
      title: "SPIN 2.0: Narcotics Intelligence & Case Management Portal",
      html: `
        <img src="assets/project_spin2.svg" alt="SPIN 2.0 Narcotics Intelligence Portal" class="px-modal-img">
        <h4>Platform Overview</h4>
        <p>Engineered a modular web prototype (<strong>React, Vite, Tailwind CSS</strong>) spanning executive analytics, intelligence surveillance, field enforcement, investigation, and case dossier workflows with RBAC.</p>
        <h4>Key Highlights</h4>
        <ul>
          <li><strong>Geospatial Radar &amp; Link Analysis:</strong> Interactive Leaflet radar views paired with visual link analysis graphs.</li>
          <li><strong>Built In ChatSPIN AI Assistant:</strong> Conversational intelligence helper for rapid case triage and executive briefing summaries.</li>
          <li><strong>Inter Agency Workflows:</strong> Simulated inter agency integrations and role restricted access across operational modules.</li>
        </ul>
        <p style="font-size:0.85rem;color:var(--color-muted);margin-top:8px;"><em>Note: Agency identity and sensitive workflow details are kept private and confidential.</em></p>
        <div class="px-tag-row">
          <span class="px-tag">Modular Prototype</span>
          <span class="px-tag">Leaflet Radar</span>
          <span class="px-tag">ChatSPIN AI</span>
        </div>
        <div style="margin-top:16px;">
          <a href="spin2.html" class="px-btn-wrap px-corners-2">
            <span class="px-btn-face px-btn-grass px-btn-sm px-corners">
              open SPIN 2.0 showcase page →
            </span>
          </a>
        </div>
      `
    },
    mbi: {
      tag: "Majlis Bandaraya Ipoh (MBI) • 2025",
      title: "MBI Geospatial Dashboards & Routing Suite",
      html: `
        <img src="assets/project_mbi.jpg" alt="MBI Municipal GIS Dashboards" class="px-modal-img">
        <h4>Platform Overview</h4>
        <p>Built and integrated 11 interactive municipal dashboards and GIS mapping applications across 4 MBI departments (<strong>PKS, PJB, PLB, and PNB</strong>) using <strong>HTML5, CSS3, JavaScript, PHP, SQL, and REST APIs</strong>, covering compounds, flash flood response, realtime Waze pothole feeds, MyNoRisk premises inspection, and assessment tax analytics.</p>
        <h4>Key Highlights</h4>
        <ul>
          <li><strong>4 Municipal Departments (11 Apps):</strong> PKS Enforcement Compounds, PJB Flash Flood &amp; Waze Pothole Realtime/Report/GIS, PLB MyNoRisk &amp; GIS, and PNB Assessment Tax Dashboard &amp; GIS.</li>
          <li><strong>Multi Layer GIS &amp; Dispatch Routing:</strong> Color coded pins, hotspot overlays, multi criteria search, and field dispatch routing for Ipoh municipal crews.</li>
          <li><strong>REST API &amp; Query Optimization:</strong> Connected front end dashboards to internal databases via REST APIs and optimized SQL queries &amp; map coordinate rendering for faster load times.</li>
        </ul>
        <p style="font-size:0.85rem;color:var(--color-muted);margin-top:8px;"><em>Note: All showcase metrics and map coordinates use sanitized mockup data. Real municipal and taxpayer records are kept private and confidential.</em></p>
        <div class="px-tag-row">
          <span class="px-tag">4 Depts · 11 Apps</span>
          <span class="px-tag">Waze &amp; Flood GIS</span>
          <span class="px-tag">Optimized REST APIs</span>
        </div>
        <div style="margin-top:16px;">
          <a href="mbi.html" class="px-btn-wrap px-corners-2">
            <span class="px-btn-face px-btn-grass px-btn-sm px-corners">
              open MBI showcase page →
            </span>
          </a>
        </div>
      `
    }
  };

  function closeModal() {
    if (!caseStudyModal) return;
    caseStudyModal.classList.remove('active');
    caseStudyModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.view-project-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = projectDetails[btn.getAttribute('data-project')];
      if (!data || !caseStudyModal) return;
      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.html;
      caseStudyModal.classList.add('active');
      caseStudyModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (closeCaseStudyModal) closeCaseStudyModal.addEventListener('click', closeModal);
  if (closeCaseStudyModalBtn) closeCaseStudyModalBtn.addEventListener('click', closeModal);
  if (modalDiscussBtn) modalDiscussBtn.addEventListener('click', closeModal);
  if (caseStudyModal) {
    caseStudyModal.addEventListener('click', (e) => {
      if (e.target === caseStudyModal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawer(false);
    }
  });

  // -------------------------------------------------------------------------
  // 8. Contact Form (Email via FormSubmit + Direct WhatsApp) & Toast
  // -------------------------------------------------------------------------
  const toastContainer = document.getElementById('toastContainer');
  function showToast(msg) {
    if (!toastContainer) return;
    const t = document.createElement('div');
    t.className = 'px-toast';
    t.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--color-grass);"></i><span>${msg}</span>`;
    toastContainer.appendChild(t);
    setTimeout(() => t.remove(), 3600);
  }

  const TARGET_EMAIL = 'alaminakram21@gmail.com';
  const TARGET_WA_NUM = '601123824021';
  const contactForm = document.getElementById('contactForm');
  const submitFormBtn = document.getElementById('submitFormBtn');
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
  const formStatusBox = document.getElementById('formStatusBox');

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  async function dispatchInquiry({ openWaImmediately = true } = {}) {
    if (!contactForm) return;
    if (!contactForm.reportValidity()) return;

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    const waText =
      `Hi Al-Amin! New inquiry from amindev portfolio:\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Topic: ${subject}\n` +
      `Message:\n${message}`;
    const waUrl = `https://wa.me/${TARGET_WA_NUM}?text=${encodeURIComponent(waText)}`;

    const mailBody =
      `Respondent Details\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Topic: ${subject}\n\n` +
      `Message:\n${message}`;
    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent('[Portfolio Inquiry] ' + subject + ' from ' + name)}&body=${encodeURIComponent(mailBody)}`;

    // Open WhatsApp synchronously within the click gesture so browsers do not block the tab
    if (openWaImmediately) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    if (submitFormBtn) submitFormBtn.disabled = true;
    if (sendWhatsappBtn) sendWhatsappBtn.disabled = true;

    if (formStatusBox) {
      formStatusBox.hidden = false;
      formStatusBox.innerHTML =
        `<div><strong>Sending your details...</strong> Delivering to <strong>${TARGET_EMAIL}</strong> and opening WhatsApp (<strong>+60 11-2382 4021</strong>).</div>`;
    }

    let emailDelivered = false;
    try {
      const resp = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          topic: subject,
          message,
          _replyto: email,
          _subject: `[Portfolio Inquiry] ${subject} (${name})`,
          _template: 'table',
          _captcha: 'false'
        })
      });
      const data = await resp.json().catch(() => ({}));
      emailDelivered = resp.ok && (data.success === 'true' || data.success === true);
    } catch {
      emailDelivered = false;
    }

    if (submitFormBtn) submitFormBtn.disabled = false;
    if (sendWhatsappBtn) sendWhatsappBtn.disabled = false;

    const statusTitle = emailDelivered
      ? `Details sent to ${TARGET_EMAIL} and prepared for WhatsApp (+60 11-2382 4021).`
      : `WhatsApp (+60 11-2382 4021) opened. Use the email button below to also send directly to ${TARGET_EMAIL}.`;

    if (formStatusBox) {
      formStatusBox.hidden = false;
      formStatusBox.innerHTML = `
        <div><strong>${escapeHtml(statusTitle)}</strong></div>
        <div class="px-form-status-actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="px-btn-wrap px-corners-2">
            <span class="px-btn-face px-btn-grass px-btn-sm px-corners"><i class="fa-brands fa-whatsapp"></i> Open WhatsApp ↗</span>
          </a>
          <a href="${mailtoUrl}" class="px-btn-wrap px-corners-2">
            <span class="px-btn-face px-btn-paper px-btn-sm px-corners"><i class="fa-regular fa-envelope"></i> Open Email App</span>
          </a>
        </div>
      `;
    }

    showToast(emailDelivered ? 'Sent to email and opened WhatsApp!' : 'WhatsApp opened with your details!');
    if (emailDelivered) {
      contactForm.reset();
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      dispatchInquiry({ openWaImmediately: true });
    });
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      dispatchInquiry({ openWaImmediately: true });
    });
  }
});
