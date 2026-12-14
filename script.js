/**
 * AL-AMIN AKRAM PORTFOLIO INTERACTION ENGINE
 * Multilingual (EN/BM), Theme Switcher, Modals
 * Updated with Latest ATS Resume: Junior Systems Engineer | Software Developer
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------------------
  // 1. Translations Dictionary (EN & BM)
  // -------------------------------------------------------------------------
  const translations = {
    en: {
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.credentials": "Credentials",
      "nav.education": "Education",
      "nav.educationSub": "UiTM Degree & Coursework",
      "nav.leadership": "Leadership",
      "nav.leadershipSub": "YDP • 60+ Programmes",
      "nav.publications": "Publications",
      "nav.publicationsSub": "3 MyCite • 2x Best Paper",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "nav.resume": "Resume",
      "nav.home": "Home",
      "nav.hostingGuide": "Free Domain Guide",

      "hero.status": "Junior Systems Engineer • Software Developer",
      "hero.greeting": "Hello, I'm",
      "hero.rolePrefix": "Specialized in",
      "hero.bio": "Connecting IoT hardware, networks, and modern web apps — pairing AI-assisted workflows with React, REST APIs, and 2D/3D GIS.",
      "hero.statCgpa": "UiTM Degree CGPA",
      "hero.statAwards": "ISDev Best Paper",
      "hero.statPrograms": "Programmes Led (YDP)",
      "hero.statPublications": "MyCite Journals",
      "hero.viewProjects": "Explore Systems & IoT",
      "hero.downloadResume": "Download Latest Resume",
      "hero.lanyardHint": "Click card to flip • Drag to swing",
      "pass.coreStack": "CORE ENGINEERING STACK",
      "pass.academic": "VERIFIED INSTITUTION",
      "hero.askAi": "Ask Al-Amin AI",

      "about.tag": "AT A GLANCE",
      "about.title": "Hardware, Software & AI Prototyping",
      "about.focusLabel": "Core Focus",
      "about.focusHint": "Hover to explore",
      "about.locLabel": "Base & Status",
      "about.availBadge": "Open",
      "about.snapLabel": "Credentials",
      "about.v1Title": "AI Prototyping",
      "about.v1Desc": "Agency specs → working PoC in Antigravity IDE",
      "about.v2Title": "IoT & Field Hardware",
      "about.v2Desc": "On-site sensor install & live device checks",
      "about.v3Title": "2D & 3D GIS Web",
      "about.v3Desc": "Leaflet, Three.js, PostGIS & Google Maps APIs",
      "about.refTitle": "Endorsed By",
      "about.contactAction": "Let's Talk →",

      "edu.tag": "ACADEMIC FOUNDATION",
      "edu.title": "Education & Relevant Coursework",
      "edu.degree": "Bachelor of Information Systems (Hons.) Business Computing",
      "edu.courseworkTitle": "Relevant Courses:",

      "exp.tag": "INDUSTRY RECORD",
      "exp.title": "Work Experience",
      "exp.saCard1Title": "Agency PoC Prototypes",
      "exp.saCard1Desc": "Government & regulatory prototypes built via Antigravity IDE.",
      "exp.saCard2Title": "Smart Agri IoT Fieldwork",
      "exp.saCard2Desc": "IoT sensors, on-site field hardware & device-to-device links.",
      "exp.saCard3Title": "Multi-Site Network Rollout",
      "exp.saCard3Desc": "Requirements, stakeholder updates & technical docs for agencies.",
      "exp.mbiCard1Title": "3 Full-Cycle Web Apps",
      "exp.mbiCard1Desc": "Municipal dashboards from wireframes to stakeholder demo.",
      "exp.mbiCard2Title": "Multi-Layer GIS Maps",
      "exp.mbiCard2Desc": "Heatmaps, color-coded pins, dynamic search & routing.",
      "exp.mbiCard3Title": "Optimized REST APIs",
      "exp.mbiCard3Desc": "Faster DB queries & high-volume coordinate rendering.",
      "exp.tryDemo": "Try Live Demo",
      "exp.tryGisDemo": "Try GIS Map Demo",

      "proj.tag": "SELECTED WORK",
      "proj.title": "Featured Systems",
      "proj.viewDetails": "View Case Study",
      "proj.exploreArchitecture": "Open Case Study",
      "proj.exploreMbi": "Open Case Study",
      "proj.exploreImpact": "Open Case Study",
      "proj.eprojekTitle": "eProjek360 — Integrated Project Management",
      "proj.eprojekDesc": "14-module bilingual platform managing a RM 5M, 50-hectare paddy pilot with 2D/3D GIS, 5-tier RBAC & EVM tracking.",
      "proj.lautTitle": "LAUT — Maritime Vessel & Licensing System",
      "proj.lautDesc": "8-phase maritime platform with live Leaflet vessel tracking, geofencing alerts, QR LNAV passes & FPX payments.",
      "proj.spinTitle": "SPIN 2.0 — Narcotics Intelligence Portal",
      "proj.spinDesc": "25-module intelligence prototype with Leaflet radar views, syndicate link-analysis graphs, RBAC & ChatSPIN AI.",
      "proj.esawahTitle": "Smart Agriculture IoT & Agency PoCs",
      "proj.esawahDesc": "On-site IoT sensor deployment paired with rapid Antigravity IDE prototypes.",
      "proj.mbiTitle": "MBI Geospatial Dashboards & Routing",
      "proj.mbiDesc": "Three municipal web dashboards with color-coded pins, heatmaps, Google Maps routing & optimized REST APIs.",
      "proj.mikerTitle": "Miker Signature KPI Appraisal System",
      "proj.mikerDesc": "Role-based staff appraisal web app with automated scoring and KPI charts.",
      "proj.wargaTitle": "Warga Emas Celik Digital (SULAM)",
      "proj.wargaDesc": "Senior digital literacy program covering e-commerce, scam safety & scheduling.",

      "lead.tag": "EXECUTIVE LEADERSHIP",
      "lead.title": "Student Governance & Leadership",
      "lead.subtitle": "60+ university programmes led and 4 countries represented for UiTM.",
      "lead.ydpBadge": "PRESIDENT • 2024–2025",
      "lead.ydpTitle": "President, College Representative Committee",
      "lead.ydpDesc": "Led Kolej Kediaman Teratai's student committee to execute 60+ programmes, managing budgets, welfare, and inter-university partnerships.",
      "lead.programsCompleted": "Programs Executed",
      "lead.countriesEngaged": "Countries Engaged",
      "lead.auditCompliance": "Audit Governance",
      "lead.directorRoles": "Strategic Directorships",
      "lead.intlRoles": "International Missions",

      "pub.tag": "ACADEMIC RIGOR",
      "pub.title": "Published Research & Academic Papers",
      "pub.subtitle": "Co-author of 3 peer-reviewed articles indexed in the Malaysian Citation Index (MyCite) with dual Best Paper Awards at ISDev 2024.",
      "pub.readArticle": "Read Journal Article",

      "skills.tag": "TECHNICAL ARSENAL",
      "skills.title": "Technical Stack, Tools & Competencies",
      "skills.catLangDb": "Languages & Databases",
      "skills.catFrameworks": "Frameworks & Libraries",
      "skills.catTools": "Tools & APIs",
      "skills.catOther": "Core Competencies & Spoken Languages",
      "skills.fluentMalay": "Fluent / Native",
      "skills.fluentEng": "Fluent (Professional)",

      "contact.tag": "GET IN TOUCH",
      "contact.title": "Let's Connect",
      "contact.subtitle": "Open for systems engineering, software development, IoT & GIS collaborations.",
      "contact.infoHeading": "Contact Information",
      "contact.infoSub": "Replies typically within 24 hours via email or WhatsApp.",
      "contact.cvBoxTitle": "Latest Resume",
      "contact.cvBoxSub": "Updated 2026 PDF",
      "contact.formHeading": "Send a Direct Inquiry",
      "contact.nameLabel": "Your Name / Organization",
      "contact.emailLabel": "Your Email Address",
      "contact.subjectLabel": "Subject",
      "contact.messageLabel": "Your Message",
      "contact.sendBtn": "Send Message",

      "footer.quote": "\"Engineering Intelligent Systems, IoT Architectures, and Purposeful Leadership.\"",

      "modal.close": "Close",
      "modal.discuss": "Discuss with Al-Amin",
      "modal.gotIt": "Understood, Close Guide",

      "ai.title": "Ask Al-Amin AI Assistant",
      "ai.subtitle": "Instant answers regarding software roles, IoT, FYP, and leadership",
      "ai.suggested": "Popular Questions:",
      "ai.welcomeMsg": "👋 Hello! I am the automated portfolio assistant for Muhammad Noor Al-Amin. Ask me about his work at Simple Advantage, smart agriculture IoT deployments, MBI geospatial dashboards, UiTM degree, or leadership record!",

      "hosting.title": "How to Publish This Portfolio for FREE",
      "hosting.intro": "This portfolio is connected with GitHub (aminakram00/my-portfolio) and can be deployed with 1-click on Netlify:",

      "reel.scene0": "AI-Assisted PoC Prototyping • Simple Advantage",
      "reel.scene1": "Smart Agriculture IoT Deployment • Simple Advantage",
      "reel.scene2": "Municipal Geospatial Mapping & Routing • MBI",

      "nav.lab": "Live Lab",
      "hero.copyEmail": "Copy Email",
      "lab.tag": "INTERACTIVE PLAYGROUND",
      "lab.title": "Experience My Work Live",
      "lab.subtitle": "Click, drag, and ping live simulations of what I build.",
      "lab.tabPoc": "AI PoC Studio",
      "lab.tabIot": "IoT Field Monitor",
      "lab.tabGis": "Municipal GIS Map",
      "lab.liveBadge": "Interactive",
      "lab.pocSelectLabel": "1. Pick a Blueprint:",
      "lab.presetRegTitle": "Regulatory Compliance PoC",
      "lab.presetRegSub": "Agency specs → Portal UI",
      "lab.presetNetTitle": "Network Hardware Rollout",
      "lab.presetNetSub": "Site readiness & docs",
      "lab.presetAgriTitle": "Smart Agri Telemetry",
      "lab.presetAgriSub": "Sensors → Live dashboard",
      "lab.pocPipelineLabel": "2. Live Build Pipeline & Preview:",
      "lab.iotSelectLabel": "Select Field Sensor Node:",
      "lab.iotPingBtn": "Ping Field Sensor",
      "lab.gisLayersLabel": "Map Layers & Speed:",
      "lab.gisHeatmap": "Heatmap",
      "lab.gisPins": "Spatial Pins",
      "lab.gisRoute": "Google Route",
      "lab.gisCompare": "Before / After Reveal",
      "cmd.navigate": "Navigate",
      "cmd.select": "Select",
      "cmd.toggle": "Toggle"
    },

    bm: {
      "nav.about": "Tentang Saya",
      "nav.experience": "Pengalaman",
      "nav.projects": "Projek",
      "nav.credentials": "Kelayakan",
      "nav.education": "Pendidikan",
      "nav.educationSub": "Ijazah UiTM & Kursus",
      "nav.leadership": "Kepimpinan",
      "nav.leadershipSub": "YDP • 60+ Program",
      "nav.publications": "Penerbitan",
      "nav.publicationsSub": "3 MyCite • 2x Kertas Terbaik",
      "nav.skills": "Kemahiran",
      "nav.contact": "Hubungi",
      "nav.resume": "Resume",
      "nav.home": "Utama",
      "nav.hostingGuide": "Panduan Domain Percuma",

      "hero.status": "Jurutera Sistem Muda • Pembangun Perisian",
      "hero.greeting": "Salam Sejahtera, Saya",
      "hero.rolePrefix": "Pengkhususan dalam",
      "hero.bio": "Menghubungkan perkakasan IoT, rangkaian, dan aplikasi web moden — menggabungkan aliran kerja AI dengan React, REST API, dan GIS 2D/3D.",
      "hero.statCgpa": "CGPA Ijazah UiTM",
      "hero.statAwards": "Kertas Terbaik ISDev",
      "hero.statPrograms": "Program Diterajui (YDP)",
      "hero.statPublications": "Jurnal MyCite",
      "hero.viewProjects": "Lihat Sistem & IoT",
      "hero.downloadResume": "Muat Turun Resume Terkini",
      "hero.lanyardHint": "Klik kad untuk pusing • Tarik untuk hayun",
      "pass.coreStack": "TERAS TEKNOLOGI KEJURUTERAAN",
      "pass.academic": "INSTITUSI DISAHKAN",
      "hero.askAi": "Tanya AI Al-Amin",

      "about.tag": "SEKILAS PANDANG",
      "about.title": "Perkakasan, Perisian & Prototaip AI",
      "about.focusLabel": "Fokus Utama",
      "about.focusHint": "Klik untuk cuba",
      "about.locLabel": "Lokasi & Status",
      "about.availBadge": "Terbuka",
      "about.snapLabel": "Kelayakan",
      "about.v1Title": "Prototaip AI",
      "about.v1Desc": "Spesifikasi agensi → PoC berfungsi di Antigravity IDE",
      "about.v2Title": "IoT & Perkakasan",
      "about.v2Desc": "Pemasangan sensor lapangan & semakan peranti",
      "about.v3Title": "Web GIS 2D & 3D",
      "about.v3Desc": "Leaflet, Three.js, PostGIS & API Google Maps",
      "about.refTitle": "Disokong Oleh",
      "about.contactAction": "Hubungi Saya →",

      "edu.tag": "ASAS AKADEMIK",
      "edu.title": "Pendidikan & Kursus Berkaitan",
      "edu.degree": "Sarjana Muda Sistem Maklumat (Kepujian) Pengkomputeran Perniagaan",
      "edu.courseworkTitle": "Kursus Berkaitan:",

      "exp.tag": "REKOD INDUSTRI",
      "exp.title": "Pengalaman Kerja",
      "exp.saCard1Title": "Prototaip PoC Agensi",
      "exp.saCard1Desc": "Prototaip kerajaan & kawal selia melalui Antigravity IDE.",
      "exp.saCard2Title": "IoT Pertanian Pintar",
      "exp.saCard2Desc": "Sensor IoT, perkakasan lapangan & komunikasi peranti-ke-peranti.",
      "exp.saCard3Title": "Rangkaian Berbilang Tapak",
      "exp.saCard3Desc": "Keperluan sistem, kemas kini pemegang taruh & dokumentasi teknikal.",
      "exp.mbiCard1Title": "3 Aplikasi Web Penuh",
      "exp.mbiCard1Desc": "Papan pemuka perbandaran dari rangka hingga pembentangan.",
      "exp.mbiCard2Title": "Peta GIS Berbilang Lapisan",
      "exp.mbiCard2Desc": "Peta haba, pin berkod warna, carian dinamik & laluan.",
      "exp.mbiCard3Title": "REST API Dioptimumkan",
      "exp.mbiCard3Desc": "Kueri pangkalan data & paparan koordinat jauh lebih pantas.",
      "exp.tryDemo": "Cuba Demo Langsung",
      "exp.tryGisDemo": "Cuba Demo Peta GIS",

      "proj.tag": "HASIL PILIHAN",
      "proj.title": "Sistem Utama",
      "proj.viewDetails": "Lihat Kajian Kes",
      "proj.exploreArchitecture": "Buka Kajian Kes",
      "proj.exploreMbi": "Buka Kajian Kes",
      "proj.exploreImpact": "Buka Kajian Kes",
      "proj.eprojekTitle": "eProjek360 — Pengurusan Projek Bersepadu",
      "proj.eprojekDesc": "Platform dwibahasa 14 modul mengurus projek rintis padi 50 hektar (RM 5J) dengan GIS 2D/3D, RBAC 5 tahap & EVM.",
      "proj.lautTitle": "LAUT — Sistem Pengurusan & Lesen Vesel Maritim",
      "proj.lautDesc": "Platform maritim 8 fasa dengan penjejakan vesel Leaflet, amaran geofencing, pas QR LNAV & pembayaran FPX.",
      "proj.spinTitle": "SPIN 2.0 — Portal Risikan & Pengurusan Kes Narkotik",
      "proj.spinDesc": "Prototaip 25 modul dengan paparan radar geospatial Leaflet, graf pautan sindiket, RBAC & pembantu AI ChatSPIN.",
      "proj.esawahTitle": "IoT Pertanian Pintar & PoC Agensi",
      "proj.esawahDesc": "Pemasangan sensor IoT lapangan digabungkan dengan prototaip Antigravity IDE.",
      "proj.mbiTitle": "Papan Pemuka Geospatial & Laluan MBI",
      "proj.mbiDesc": "Tiga papan pemuka perbandaran dengan pin berkod warna, peta haba, laluan Google Maps & REST API pantas.",
      "proj.mikerTitle": "Sistem Penilaian KPI Miker Signature",
      "proj.mikerDesc": "Aplikasi web penilaian pekerja berasaskan peranan dengan carta KPI automatik.",
      "proj.wargaTitle": "Warga Emas Celik Digital (SULAM)",
      "proj.wargaDesc": "Program literasi digital warga emas meliputi e-dagang & keselamatan siber.",

      "lead.tag": "TADBIR URUS EKSEKUTIF",
      "lead.title": "Kepimpinan Mahasiswa",
      "lead.subtitle": "60+ program universiti diterajui dan 4 negara diwakili untuk UiTM.",
      "lead.ydpBadge": "PRESIDEN • 2024–2025",
      "lead.ydpTitle": "Presiden, Jawatankuasa Perwakilan Kolej",
      "lead.ydpDesc": "Memimpin jawatankuasa Kolej Kediaman Teratai menjayakan 60+ program, mengurus belanjawan, kebajikan, dan kerjasama antara universiti.",
      "lead.programsCompleted": "Program Dijayakan",
      "lead.countriesEngaged": "Negara Dihubungkan",
      "lead.auditCompliance": "Tadbir Urus Audit",
      "lead.directorRoles": "Peneraju Strategik",
      "lead.intlRoles": "Misi Antarabangsa",

      "pub.tag": "PENYELIDIKAN AKADEMIK",
      "pub.title": "Kertas Penyelidikan & Penerbitan Ilmiah",
      "pub.subtitle": "Penulis bersama 3 artikel berindeks Malaysian Citation Index (MyCite) dengan anugerah berganda Best Paper di ISDev 2024.",
      "pub.readArticle": "Baca Artikel Jurnal",

      "skills.tag": "SENJATA TEKNIKAL",
      "skills.title": "Teknologi, Alatan & Kompetensi Teknikal",
      "skills.catLangDb": "Bahasa Pengaturcaraan & Pangkalan Data",
      "skills.catFrameworks": "Rangka Kerja & Pustaka",
      "skills.catTools": "Alatan & API",
      "skills.catOther": "Kompetensi Teras & Bahasa Pertuturan",
      "skills.fluentMalay": "Fasih / Bahasa Ibunda",
      "skills.fluentEng": "Kefasihan Profesional",

      "contact.tag": "HUBUNGI SAYA",
      "contact.title": "Mari Berhubung",
      "contact.subtitle": "Terbuka untuk kejuruteraan sistem, pembangunan perisian, IoT & kolaborasi GIS.",
      "contact.infoHeading": "Maklumat Perhubungan",
      "contact.infoSub": "Biasanya membalas dalam 24 jam melalui e-mel atau WhatsApp.",
      "contact.cvBoxTitle": "Resume Terkini",
      "contact.cvBoxSub": "PDF Dikemas Kini 2026",
      "contact.formHeading": "Hantar Pertanyaan Terus",
      "contact.nameLabel": "Nama / Organisasi Anda",
      "contact.emailLabel": "Alamat E-mel Anda",
      "contact.subjectLabel": "Subjek",
      "contact.messageLabel": "Mesej Anda",
      "contact.sendBtn": "Hantar Mesej",

      "footer.quote": "\"Membangunkan Sistem Pintar, Seni Bina IoT, dan Kepimpinan Berwawasan.\"",

      "modal.close": "Tutup",
      "modal.discuss": "Bincang bersama Al-Amin",
      "modal.gotIt": "Faham, Tutup Panduan",

      "ai.title": "Pembantu AI Al-Amin",
      "ai.subtitle": "Jawapan pantas mengenai peranan perisian, IoT, FYP, dan kepimpinan",
      "ai.suggested": "Soalan Popular:",
      "ai.welcomeMsg": "👋 Salam! Saya pembantu portfolio automatik bagi Muhammad Noor Al-Amin. Tanyakan mengenai pengalaman beliau di Simple Advantage, penempatan IoT pertanian pintar, papan pemuka geospatial MBI, atau ijazah UiTM!",

      "hosting.title": "Cara Menerbitkan Portfolio Ini Secara PERCUMA",
      "hosting.intro": "Portfolio ini telah disambungkan ke GitHub (aminakram00/my-portfolio) dan sedia dideploy secara 1-klik di Netlify:",

      "reel.scene0": "Prototaip PoC Berbantukan AI • Simple Advantage",
      "reel.scene1": "Penempatan IoT Pertanian Pintar • Simple Advantage",
      "reel.scene2": "Pemetaan Geospatial & Laluan • MBI",

      "nav.lab": "Makmal Interaktif",
      "hero.copyEmail": "Salin E-mel",
      "lab.tag": "TAMAN PERMAINAN INTERAKTIF",
      "lab.title": "Alami Hasil Kerja Saya Secara Langsung",
      "lab.subtitle": "Klik, seret, dan uji simulasi sistem sebenar yang saya bina.",
      "lab.tabPoc": "Studio PoC AI",
      "lab.tabIot": "Pemantau IoT",
      "lab.tabGis": "Peta GIS MBI",
      "lab.liveBadge": "Interaktif",
      "lab.pocSelectLabel": "1. Pilih Pelan:",
      "lab.presetRegTitle": "PoC Pematuhan Kawal Selia",
      "lab.presetRegSub": "Spesifikasi → Portal UI",
      "lab.presetNetTitle": "Perkakasan Rangkaian",
      "lab.presetNetSub": "Kesediaan tapak & dokumen",
      "lab.presetAgriTitle": "Telemetri Pertanian Pintar",
      "lab.presetAgriSub": "Sensor → Papan pemuka",
      "lab.pocPipelineLabel": "2. Aliran Bina & Pratonton:",
      "lab.iotSelectLabel": "Pilih Nod Sensor Lapangan:",
      "lab.iotPingBtn": "Ping Sensor Lapangan",
      "lab.gisLayersLabel": "Lapisan Peta & Kelajuan:",
      "lab.gisHeatmap": "Peta Haba",
      "lab.gisPins": "Pin Ruang",
      "lab.gisRoute": "Laluan Google",
      "lab.gisCompare": "Perbandingan Sebelum / Selepas",
      "cmd.navigate": "Navigasi",
      "cmd.select": "Pilih",
      "cmd.toggle": "Buka/Tutup"
    }
  };

  // -------------------------------------------------------------------------
  // 1. Multilingual Toggle Engine (EN & BM)
  // -------------------------------------------------------------------------
  const langToggleBtn = document.getElementById('langToggleBtn');
  const langFlag = document.getElementById('langFlag');
  const langText = document.getElementById('langText');

  let currentLang = localStorage.getItem('site_lang') || 'en';

  function updateLanguageUI(lang) {
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    if (langFlag && langText) {
      if (lang === 'bm') {
        langFlag.textContent = '🇬🇧';
        langText.textContent = 'EN';
      } else {
        langFlag.textContent = '🇲🇾';
        langText.textContent = 'BM';
      }
    }
  }

  // Initialize Language
  updateLanguageUI(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      currentLang = currentLang === 'en' ? 'bm' : 'en';
      localStorage.setItem('site_lang', currentLang);
      updateLanguageUI(currentLang);
      showToast(currentLang === 'bm' ? 'Bahasa ditukar ke Bahasa Melayu' : 'Language switched to English');
    });
  }

  // -------------------------------------------------------------------------
  // 2. Theme Switcher (Dark / Light Mode)
  // -------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  let currentTheme = localStorage.getItem('site_theme') || 'dark';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
      if (theme === 'light') {
        themeIcon.className = 'fa-solid fa-sun theme-icon';
      } else {
        themeIcon.className = 'fa-solid fa-moon theme-icon';
      }
    }
    localStorage.setItem('site_theme', theme);
  }

  // Initialize Theme
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(currentTheme);
      showToast(currentTheme === 'dark' ? 'Dark Mode Activated' : 'Light Mode Activated');
    });
  }

  // -------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer & Credentials Dropdown
  // -------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (mobileDrawerOverlay) {
      mobileDrawerOverlay.classList.add('open');
      mobileDrawerOverlay.setAttribute('aria-hidden', 'false');
    }
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileDrawerOverlay) {
      mobileDrawerOverlay.classList.remove('open');
      mobileDrawerOverlay.setAttribute('aria-hidden', 'true');
    }
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
  if (mobileDrawerOverlay) mobileDrawerOverlay.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  // Desktop Credentials Dropdown (click + hover + keyboard Escape)
  const navDropdown = document.getElementById('navDropdown');
  const navDropdownBtn = document.getElementById('navDropdownBtn');
  const dropdownItems = document.querySelectorAll('.dropdown-item');

  function setDropdownOpen(isOpen) {
    if (!navDropdown || !navDropdownBtn) return;
    navDropdown.classList.toggle('open', isOpen);
    navDropdownBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (navDropdown && navDropdownBtn) {
    navDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdownOpen(!navDropdown.classList.contains('open'));
    });

    navDropdown.addEventListener('mouseenter', () => setDropdownOpen(true));
    navDropdown.addEventListener('mouseleave', () => setDropdownOpen(false));

    dropdownItems.forEach(item => {
      item.addEventListener('click', () => setDropdownOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (!navDropdown.contains(e.target)) setDropdownOpen(false);
    });
  }

  // Global Escape key closes drawer, dropdown, and open modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDropdownOpen(false);
      closeDrawer();
      if (caseStudyModal && caseStudyModal.classList.contains('active')) closeProjectModal();
      if (hostingGuideModal && hostingGuideModal.classList.contains('active')) closeHostingDialog();
    }
  });

  // -------------------------------------------------------------------------
  // 4. Animated Typewriter in Hero
  // -------------------------------------------------------------------------
  const typewriterText = document.getElementById('typewriterText');
  const roles = [
    "System Integration & IoT Hardware",
    "2D & 3D Geospatial Mapping (GIS)",
    "AI-Assisted PoC Prototyping",
    "Full-Stack Web & REST APIs",
    "Role-Based Enterprise Platforms"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeEffect() {
    const current = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
      typewriterText.textContent = current.substring(0, charIdx);
    } else {
      charIdx++;
      typewriterText.textContent = current.substring(0, charIdx);
    }

    let typeSpeed = isDeleting ? 30 : 65;

    if (!isDeleting && charIdx === current.length) {
      typeSpeed = 2200; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typeSpeed = 400; // Pause before new word
    }

    setTimeout(typeEffect, typeSpeed);
  }
  typeEffect();



  // -------------------------------------------------------------------------
  // 5. Interactive Lanyard ID Card Swing, 3D Tilt & Smooth Click-to-Flip Physics
  // -------------------------------------------------------------------------
  const lanyardRig = document.getElementById('lanyardRig');
  const idBadgeCard = document.getElementById('idBadgeCard');
  const idCardSheens = document.querySelectorAll('.id-card-sheen');
  const passHoloSeal = document.querySelector('.pass-holo-seal');
  const passFlipper = document.getElementById('passFlipper');

  if (lanyardRig && idBadgeCard) {
    let angle = 0;
    let velocity = 0.06;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    // Smooth delta-time damped spring for 3D flip (0° <-> 180°)
    let isFlipped = false;
    let flipAngle = 0;
    let flipVelocity = 0;

    let isDragging = false;
    let hasDragged = false;
    let startX = 0;
    let startY = 0;
    let dragAngle = 0;
    let time = 0;
    let lastTimestamp = performance.now();

    function animateLanyard(now) {
      // Normalize dt to 60fps frames (clamped so tab-switches never explode physics)
      const dt = Math.min(2.2, Math.max(0.25, (now - lastTimestamp) / 16.6667));
      lastTimestamp = now;
      time += 0.02 * dt;

      // 1. Pendulum swing physics
      if (isDragging) {
        const lerp = 1 - Math.pow(1 - 0.28, dt);
        angle += (dragAngle - angle) * lerp;
        velocity = 0;
      } else {
        const idleTarget = Math.sin(time) * 1.25;
        const stiffness = 0.048;
        const damping = Math.pow(0.92, dt);
        velocity = (velocity + (idleTarget - angle) * stiffness * dt) * damping;
        angle += velocity * dt;
      }

      // 2. Hover 3D tilt smoothing
      const tiltLerp = 1 - Math.pow(1 - 0.14, dt);
      tiltX += (targetTiltX - tiltX) * tiltLerp;
      tiltY += (targetTiltY - tiltY) * tiltLerp;

      // 3. Critically-damped smooth 3D flip (0° <-> 180°, crisp snap when settled)
      const targetFlip = isFlipped ? 180 : 0;
      const flipDiff = targetFlip - flipAngle;
      if (Math.abs(flipDiff) < 0.08 && Math.abs(flipVelocity) < 0.08) {
        flipAngle = targetFlip;
        flipVelocity = 0;
      } else {
        const flipStiffness = 0.085;
        const flipDamping = Math.pow(0.78, dt);
        flipVelocity = (flipVelocity + flipDiff * flipStiffness * dt) * flipDamping;
        flipAngle += flipVelocity * dt;
      }

      lanyardRig.style.transform = `rotateZ(${angle.toFixed(3)}deg) rotateX(${tiltX.toFixed(3)}deg) rotateY(${tiltY.toFixed(3)}deg)`;
      if (passFlipper) {
        passFlipper.style.transform = `rotateY(${flipAngle.toFixed(3)}deg)`;
      }

      requestAnimationFrame(animateLanyard);
    }
    requestAnimationFrame(animateLanyard);

    // Mouse hover 3D tilt + prismatic holographic foil glare
    idBadgeCard.addEventListener('pointermove', (e) => {
      if (isDragging) return;
      const rect = idBadgeCard.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;

      targetTiltY = normX * 13;
      targetTiltX = -normY * 11;

      const px = ((normX + 0.5) * 100).toFixed(1);
      const py = ((normY + 0.5) * 100).toFixed(1);
      const foilBg = `radial-gradient(circle at ${px}% ${py}%, rgba(255, 255, 255, 0.52) 0%, rgba(125, 211, 252, 0.24) 24%, rgba(192, 132, 252, 0.14) 44%, rgba(52, 211, 153, 0.08) 58%, rgba(255, 255, 255, 0) 74%)`;
      idCardSheens.forEach(sheen => {
        sheen.style.background = foilBg;
        sheen.style.opacity = '0.66';
      });

      if (passHoloSeal) {
        const hueAngle = (45 + normX * 140 + normY * 90).toFixed(1);
        passHoloSeal.style.background = `conic-gradient(from ${hueAngle}deg, #38bdf8, #818cf8, #c084fc, #34d399, #fbbf24, #38bdf8)`;
      }
    });

    idBadgeCard.addEventListener('pointerleave', () => {
      if (!isDragging) {
        targetTiltX = 0;
        targetTiltY = 0;
        idCardSheens.forEach(sheen => {
          sheen.style.opacity = '0.32';
        });
      }
    });

    // Click to smoothly flip 3D OR drag horizontally to swing lanyard
    lanyardRig.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a')) return;
      isDragging = true;
      hasDragged = false;
      startX = e.clientX;
      startY = e.clientY;
      dragAngle = angle;
      lanyardRig.classList.add('dragging');
      lanyardRig.setPointerCapture(e.pointerId);
    });

    lanyardRig.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      if (Math.hypot(deltaX, deltaY) > 7) {
        hasDragged = true;
      }
      if (hasDragged) {
        dragAngle = Math.max(-24, Math.min(24, -deltaX * 0.15));
        targetTiltY = Math.max(-14, Math.min(14, deltaX * 0.07));
        targetTiltX = 3;
      }
    });

    function releaseLanyard(e) {
      if (!isDragging) return;
      isDragging = false;
      lanyardRig.classList.remove('dragging');
      if (e && lanyardRig.hasPointerCapture && lanyardRig.hasPointerCapture(e.pointerId)) {
        lanyardRig.releasePointerCapture(e.pointerId);
      }

      if (!hasDragged) {
        // Pure click/tap on the card -> buttery-smooth 3D spring flip!
        isFlipped = !isFlipped;
        if (passFlipper) passFlipper.classList.toggle('is-flipped', isFlipped);
        velocity += isFlipped ? 0.95 : -0.95;
      } else {
        velocity = -dragAngle * 0.11;
      }
      targetTiltX = 0;
      targetTiltY = 0;
    }

    lanyardRig.addEventListener('pointerup', releaseLanyard);
    lanyardRig.addEventListener('pointercancel', releaseLanyard);
  }

  // -------------------------------------------------------------------------
  // 6. Interactive Case Study Modals
  // -------------------------------------------------------------------------
  const caseStudyModal = document.getElementById('caseStudyModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeCaseStudyModal = document.getElementById('closeCaseStudyModal');
  const closeCaseStudyModalBtn = document.getElementById('closeCaseStudyModalBtn');
  const viewProjectBtns = document.querySelectorAll('.view-project-btn');

  const projectDetails = {
    eprojek360: {
      tag: "Jabatan Pertanian Sarawak • 2026",
      title: "eProjek360 — Integrated Project Management System",
      html: `
        <div style="margin-bottom: 20px;">
          <img src="assets/project_esawah.jpg" alt="eProjek360 Integrated Project Management System" style="width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle); margin-bottom: 16px; aspect-ratio: 16/9; object-fit: cover;">
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Platform Overview</h4>
          <p style="margin-bottom: 14px;">Delivered a 14-module bilingual (English &amp; Malay) integrated project management platform engineered with <strong>React, Tailwind CSS, ASP.NET Core, PostgreSQL, and PostGIS</strong> to oversee a RM 5M, 50-hectare paddy pilot across 10 agricultural plots.</p>

          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Key Engineering Highlights</h4>
          <ul style="padding-left: 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px;">
            <li><strong>5-Tier RBAC &amp; Digital Approvals:</strong> Multi-role governance workflows handling digital contractor claims, milestone approvals, and executive oversight.</li>
            <li><strong>Interactive 2D &amp; 3D Geospatial Mapping:</strong> Built interactive 2D/3D site maps powered by <strong>Leaflet, Three.js, KML, and GeoJSON</strong> for parcel visualization across all 10 paddy plots.</li>
            <li><strong>EVM Cost Tracking &amp; Field Reporting:</strong> Integrated Earned Value Management (EVM) cost analytics alongside geotagged GPS photo reporting for real-time site progress verification.</li>
          </ul>

          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
            <span class="skill-mini-pill">✓ 14 Bilingual Modules</span>
            <span class="skill-mini-pill">✓ RM 5M / 50-Hectare Pilot</span>
            <span class="skill-mini-pill">✓ 2D/3D Leaflet &amp; Three.js GIS</span>
            <span class="skill-mini-pill">✓ PostGIS + 5-Tier RBAC</span>
          </div>
        </div>
      `
    },
    laut: {
      tag: "Lembaga Sumber Air Terengganu • 2026",
      title: "LAUT — Maritime Vessel Management & Licensing System",
      html: `
        <div style="margin-bottom: 20px;">
          <img src="assets/project_laut.svg" alt="LAUT Maritime Vessel Management and Licensing System" style="width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle); margin-bottom: 16px; aspect-ratio: 16/9; object-fit: cover;">
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Platform Overview</h4>
          <p style="margin-bottom: 14px;">Developed an end-to-end 8-phase maritime web platform using <strong>React, Vite, and Tailwind CSS</strong> for Lembaga Sumber Air Terengganu, modernizing vessel registration, field inspections, navigation licensing, and digital payments.</p>

          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Key Engineering Highlights</h4>
          <ul style="padding-left: 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px;">
            <li><strong>8-Phase Digital Lifecycle:</strong> Streamlined vessel registration, digital safety inspections, QR-verified navigation licensing (<strong>LNAV</strong>), and <strong>FPX</strong> payment workflows.</li>
            <li><strong>Live Leaflet GIS &amp; Geofencing:</strong> Implemented live maritime vessel tracking on Leaflet maps with automated boundary geofencing alerts.</li>
            <li><strong>Enforcement &amp; Executive Analytics:</strong> Built immutable enforcement audit trails, Role-Based Access Control (RBAC), and executive compliance dashboards.</li>
          </ul>

          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
            <span class="skill-mini-pill">✓ 8-Phase Maritime Workflow</span>
            <span class="skill-mini-pill">✓ QR-Verified LNAV Licensing</span>
            <span class="skill-mini-pill">✓ Leaflet Geofencing Alerts</span>
            <span class="skill-mini-pill">✓ FPX &amp; Enforcement Audit</span>
          </div>
        </div>
      `
    },
    spin2: {
      tag: "PDRM JSJN • 2026",
      title: "SPIN 2.0 — Narcotics Intelligence & Case Management Portal",
      html: `
        <div style="margin-bottom: 20px;">
          <img src="assets/project_spin2.svg" alt="SPIN 2.0 Narcotics Intelligence and Case Management Portal" style="width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle); margin-bottom: 16px; aspect-ratio: 16/9; object-fit: cover;">
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Platform Overview</h4>
          <p style="margin-bottom: 14px;">Engineered a comprehensive 25-module intelligence and case-management web prototype (<strong>React, Vite, Tailwind CSS</strong>) spanning executive analytics, intelligence surveillance, field enforcement, investigation, and court dossier workflows.</p>

          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Key Engineering Highlights</h4>
          <ul style="padding-left: 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px;">
            <li><strong>Geospatial Radar &amp; Link Analysis:</strong> Built interactive <strong>Leaflet</strong> geospatial radar views paired with visual syndicate link-analysis graphs to surface hidden operational networks.</li>
            <li><strong>Built-in ChatSPIN AI Assistant:</strong> Integrated an in-portal conversational AI assistant for rapid case triage, briefing synthesis, and operational queries.</li>
            <li><strong>Multi-Role Security &amp; Integrations:</strong> Designed strict Role-Based Access Control (RBAC) across 25 modules with simulated inter-agency data exchange workflows.</li>
          </ul>

          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
            <span class="skill-mini-pill">✓ 25 Operational Modules</span>
            <span class="skill-mini-pill">✓ Leaflet Geospatial Radar</span>
            <span class="skill-mini-pill">✓ Syndicate Link-Analysis Graph</span>
            <span class="skill-mini-pill">✓ ChatSPIN AI Assistant</span>
          </div>
        </div>
      `
    },
    esawah: {
      tag: "IoT Hardware & AI-Assisted PoC • Simple Advantage Sdn. Bhd.",
      title: "Smart Agriculture IoT Monitoring & PoC Prototyping",
      html: `
        <div style="margin-bottom: 20px;">
          <img src="assets/project_esawah.jpg" alt="Smart Agriculture IoT Monitoring System" style="width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle); margin-bottom: 16px; aspect-ratio: 16/9; object-fit: cover;">
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Solutions Engineering Scope</h4>
          <p style="margin-bottom: 14px;">At Simple Advantage Sdn. Bhd., I bridge physical hardware and modern software workflows—deploying in-house smart agriculture IoT monitoring hardware in the field while building rapid Proof-of-Concept (PoC) system prototypes for government and regulatory agencies.</p>
          
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Key Contributions</h4>
          <ul style="padding-left: 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px;">
            <li><strong>AI-Assisted PoC Prototyping:</strong> Built working Proof-of-Concept system prototypes based on project requirements provided by government and regulatory agencies using AI-assisted coding workflows in <strong>Antigravity IDE</strong>.</li>
            <li><strong>IoT Field Deployment:</strong> Handled IoT hardware deployment, on-site field installation, and device communication checks for an in-house smart agriculture monitoring system.</li>
            <li><strong>Project & Stakeholder Coordination:</strong> Assisted in project coordination and requirement gathering for a network hardware deployment with a government agency, supporting stakeholder communication and project documentation.</li>
          </ul>

          <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 14px;">
            <span class="skill-mini-pill">✓ Antigravity IDE PoCs</span>
            <span class="skill-mini-pill">✓ On-Site IoT Installation</span>
            <span class="skill-mini-pill">✓ Hardware-Software Integration</span>
          </div>
        </div>
      `
    },
    mbi: {
      tag: "Municipal GIS & Web Dashboards • Majlis Bandaraya Ipoh",
      title: "MBI Interactive Web Dashboards & Geospatial Mapping Suite",
      html: `
        <div style="margin-bottom: 20px;">
          <img src="assets/project_mbi.jpg" alt="MBI Interactive Web Dashboards and Mapping Applications" style="width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle); margin-bottom: 16px; aspect-ratio: 16/9; object-fit: cover;">
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Municipal Challenge</h4>
          <p style="margin-bottom: 14px;">Municipal departments at Majlis Bandaraya Ipoh required responsive, full-cycle interactive web dashboards and geospatial mapping applications to streamline field operations, record lookup, and city-wide data monitoring.</p>
          
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Engineering Deliverables</h4>
          <ul style="padding-left: 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px;">
            <li><strong>Three Full-Cycle Web Applications:</strong> Designed and developed three interactive dashboards and mapping applications for municipal departments, owning delivery from wireframing to final stakeholder presentation.</li>
            <li><strong>Multi-Layer Geospatial Visualizations:</strong> Built color-coded spatial plotting, heatmaps, dynamic record search, and Google Maps routing to support field teams and real-time data monitoring.</li>
            <li><strong>REST API & Rendering Optimization:</strong> Connected front-end interfaces to internal databases via REST APIs, optimizing query requests and high-volume coordinate rendering to substantially reduce dashboard load times.</li>
          </ul>

          <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 14px;">
            <span class="skill-mini-pill">✓ Multi-Layer Heatmaps & Plotting</span>
            <span class="skill-mini-pill">✓ Google Maps Routing</span>
            <span class="skill-mini-pill">✓ Optimized REST APIs</span>
          </div>
        </div>
      `
    },
    miker: {
      tag: "Final Year Capstone Project (FYP)",
      title: "Miker Signature Employee Performance Assessment System",
      html: `
        <div style="margin-bottom: 20px;">
          <img src="assets/project_miker.jpg" alt="Miker System Architecture" style="width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle); margin-bottom: 16px; aspect-ratio: 16/9; object-fit: cover;">
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Executive Problem Statement</h4>
          <p style="margin-bottom: 14px;">Miker Signature faced operational inefficiencies relying on fragmented physical evaluation forms and manual scoring for staff across multiple restaurant departments. This created review backlogs, subjective bias, and delayed managerial decision-making.</p>
          
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Engineering & System Architecture</h4>
          <ul style="padding-left: 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px;">
            <li><strong>Role-Based Access Control (RBAC):</strong> Tailored interfaces for Employees (self-review), Department Supervisors (weighted rubric scoring), and Administrators/Franchise Owners.</li>
            <li><strong>Automated Appraisal Matrix:</strong> Instant scoring calculation based on KPIs, punctuality, leadership, hygiene, and customer engagement.</li>
            <li><strong>Dynamic Analytics Dashboards:</strong> Interactive charts rendering department-level performance trends and historical comparative evaluations.</li>
            <li><strong>Audit Trail & Exporting:</strong> Automated generation of evaluation reports and monthly summaries for HR compensation and training planning.</li>
          </ul>

          <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 14px;">
            <span class="skill-mini-pill">✓ 94.8% Assessment Efficiency</span>
            <span class="skill-mini-pill">✓ Zero Paperwork Waste</span>
            <span class="skill-mini-pill">✓ 100% On-Time Supervisor Submission</span>
          </div>
        </div>
      `
    },
    wargaemas: {
      tag: "Community Transformation & SULAM",
      title: "Warga Emas Celik Digital — Kg. Budiman",
      html: `
        <div style="margin-bottom: 20px;">
          <img src="assets/project_wargaemas.jpg" alt="Warga Emas Celik Digital Modules" style="width: 100%; border-radius: 12px; border: 1px solid var(--border-subtle); margin-bottom: 16px; aspect-ratio: 16/9; object-fit: cover;">
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Program Vision & Community Context</h4>
          <p style="margin-bottom: 14px;">Organized under the Service Learning Malaysia (SULAM) framework in direct partnership with Jawatankuasa Pembangunan dan Keselamatan Kampung (JPKK) Kampung Budiman. Addressed the digital divide among elderly rural residents.</p>
          
          <h4 style="color: var(--text-main); margin-bottom: 8px; font-size: 1.1rem;">Key Educational Modules Delivered</h4>
          <ul style="padding-left: 20px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px;">
            <li><strong>Shopee & E-Commerce Safety:</strong> Training seniors on navigating product listings, detecting fake reviews, and executing secure payment transactions.</li>
            <li><strong>TikTok Digital Literacy:</strong> Safe consumption of online video news, basic creative video sharing, and fraud awareness against cyber scams.</li>
            <li><strong>Google Calendar Routine Management:</strong> Scheduling daily medical checkups, medication reminders, and community events on mobile devices.</li>
          </ul>
        </div>
      `
    }
  };

  viewProjectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute('data-project');
      const data = projectDetails[projKey];
      if (data) {
        modalTag.textContent = data.tag;
        modalTitle.textContent = data.title;
        modalBody.innerHTML = data.html;
        caseStudyModal.classList.add('active');
        caseStudyModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  function closeProjectModal() {
    caseStudyModal.classList.remove('active');
    caseStudyModal.setAttribute('aria-hidden', 'true');
  }

  closeCaseStudyModal.addEventListener('click', closeProjectModal);
  closeCaseStudyModalBtn.addEventListener('click', closeProjectModal);
  caseStudyModal.addEventListener('click', (e) => {
    if (e.target === caseStudyModal) closeProjectModal();
  });



  // -------------------------------------------------------------------------
  // 8. Free Domain & Deployment Guide Modal
  // -------------------------------------------------------------------------
  const hostingGuideModal = document.getElementById('hostingGuideModal');
  const footerHostingBtn = document.getElementById('footerHostingBtn');
  const drawerHostingBtn = document.getElementById('drawerHostingBtn');
  const closeHostingModal = document.getElementById('closeHostingModal');
  const closeHostingModalBtn = document.getElementById('closeHostingModalBtn');

  function openHostingModal() {
    hostingGuideModal.classList.add('active');
    hostingGuideModal.setAttribute('aria-hidden', 'false');
  }

  function closeHostingDialog() {
    hostingGuideModal.classList.remove('active');
    hostingGuideModal.setAttribute('aria-hidden', 'true');
  }

  if (footerHostingBtn) footerHostingBtn.addEventListener('click', openHostingModal);
  if (drawerHostingBtn) drawerHostingBtn.addEventListener('click', () => {
    closeDrawer();
    openHostingModal();
  });
  if (closeHostingModal) closeHostingModal.addEventListener('click', closeHostingDialog);
  if (closeHostingModalBtn) closeHostingModalBtn.addEventListener('click', closeHostingDialog);
  hostingGuideModal.addEventListener('click', (e) => {
    if (e.target === hostingGuideModal) closeHostingDialog();
  });

  // -------------------------------------------------------------------------
  // 9. Contact Form Submission
  // -------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;

    const submitBtn = document.getElementById('submitFormBtn');
    if (submitBtn) {
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Preparing Email...</span>`;
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 2500);
    }

    const mailtoBody = encodeURIComponent(`From: ${name} (${email})\n\nSubject: ${subject}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:alaminakram21@gmail.com?subject=${encodeURIComponent(subject + " - " + name)}&body=${mailtoBody}`;

    window.location.href = mailtoUrl;
    showToast("Opening email client... You can also chat directly via WhatsApp!");
    contactForm.reset();
  });

  // -------------------------------------------------------------------------
  // 10. Toast Notification Utility
  // -------------------------------------------------------------------------
  const toastContainer = document.getElementById('toastContainer');
  function showToast(msg, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-accent"></i> <span>${msg}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // -------------------------------------------------------------------------
  // 11. Interactive Button Ripple System
  // -------------------------------------------------------------------------
  const interactiveElements = document.querySelectorAll('.btn, .action-btn, .quick-contact-pill, .view-project-btn, .social-link');
  interactiveElements.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const circle = document.createElement('span');
      circle.classList.add('ripple-wave');

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;

      this.appendChild(circle);

      setTimeout(() => {
        circle.remove();
      }, 600);
    });
  });

  // -------------------------------------------------------------------------
  // 12. Active Scrollspy, Reading Progress Bar & Back-to-Top
  // -------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-link[href]');
  const headerEl = document.getElementById('header');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const credentialSections = new Set(['education', 'leadership', 'publications']);

  function handleScrollUI() {
    const scrollY = window.pageYOffset;
    if (headerEl) {
      headerEl.classList.toggle('scrolled', scrollY > 36);
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      scrollProgressBar.style.width = `${pct}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    let activeSectionId = '';
    if (docHeight > 0 && scrollY >= docHeight - 40) {
      activeSectionId = 'contact';
    } else {
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 140;
        const sectionId = current.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          activeSectionId = sectionId;
        }
      });
    }

    navLinksList.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeSectionId}`);
    });
    dropdownItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('href') === `#${activeSectionId}`);
    });
    if (navDropdownBtn) {
      navDropdownBtn.classList.toggle('active', credentialSections.has(activeSectionId));
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Calm scroll-reveal for cards and section headers
  const revealTargets = document.querySelectorAll(
    '.section-header, .about-card, .references-card, .timeline-item, .project-card, .education-card, .lead-hero-card, .lead-portfolio-card, .pub-card, .skill-category-card, .contact-info-card, .contact-form-card'
  );
  if ('IntersectionObserver' in window && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => {
      el.classList.add('reveal-item');
      revealObserver.observe(el);
    });
  }

  // -------------------------------------------------------------------------
  // 13. Work-Experience Video Background Autoplay & Reduced-Motion Support
  // -------------------------------------------------------------------------
  const heroBgVideo = document.getElementById('heroBgVideo');
  const expBgVideo = document.getElementById('expBgVideo');
  const bgVideos = [heroBgVideo, expBgVideo].filter(Boolean);

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  bgVideos.forEach(v => {
    v.muted = true;
    if (prefersReducedMotion) {
      v.pause();
    } else {
      v.play().catch(() => { });
    }
  });

  // -------------------------------------------------------------------------
  // 14. One-Click Copy to Clipboard & Mouse-Tracking Card Spotlight
  // -------------------------------------------------------------------------
  function copyTextWithFeedback(text, btnEl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`Copied "${text}" to clipboard!`);
        if (btnEl) {
          btnEl.classList.add('copied');
          setTimeout(() => btnEl.classList.remove('copied'), 1800);
        }
      }).catch(() => showToast(text));
    } else {
      showToast(text);
    }
  }

  document.querySelectorAll('.copy-action-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (value) copyTextWithFeedback(value, btn);
    });
  });

  if (!prefersReducedMotion) {
    document.querySelectorAll('.glass-card').forEach(card => {
      card.classList.add('spotlight-ready');
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  // -------------------------------------------------------------------------
  // 15B. About Bento: Live Malaysia Clock, Reference Switcher & Experience Switcher
  // -------------------------------------------------------------------------
  const liveMytClock = document.getElementById('liveMytClock');
  if (liveMytClock) {
    function tickMalaysiaTime() {
      try {
        const str = new Intl.DateTimeFormat('en-MY', {
          timeZone: 'Asia/Kuala_Lumpur',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        liveMytClock.textContent = `${str} MYT`;
      } catch {
        liveMytClock.textContent = 'GMT+8 MYT';
      }
    }
    tickMalaysiaTime();
    setInterval(tickMalaysiaTime, 1000);
  }

  // Compact References Switcher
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
      const key = tab.getAttribute('data-ref');
      const d = refData[key];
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

  // Experience Interactive Role Switcher
  const expRoleBtns = document.querySelectorAll('.exp-role-btn');
  const expPanels = {
    sa: document.getElementById('expPanelSa'),
    mbi: document.getElementById('expPanelMbi')
  };
  expRoleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-exp-role');
      expRoleBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.entries(expPanels).forEach(([k, p]) => {
        if (p) p.classList.toggle('active', k === role);
      });
    });
  });

  // Leadership Interactive Tab Switcher (Strategic Directorships / International Missions)
  const leadTabs = document.querySelectorAll('.lead-tab');
  const leadPanels = {
    directorships: document.getElementById('leadPanelDirectorships'),
    international: document.getElementById('leadPanelInternational')
  };
  leadTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-lead-tab');
      leadTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(leadPanels).forEach(([k, p]) => {
        if (p) p.classList.toggle('active', k === key);
      });
    });
  });

  // -------------------------------------------------------------------------
  // 16. Interactive Solutions Lab (Visual PoC Preview, IoT Sparkline, GIS Slider)
  // -------------------------------------------------------------------------
  const labTabs = document.querySelectorAll('.lab-tab');
  const labPanels = {
    poc: document.getElementById('labPanelPoc'),
    iot: document.getElementById('labPanelIot'),
    gis: document.getElementById('labPanelGis')
  };

  function activateLabTab(tabName) {
    labTabs.forEach(t => {
      const isMatch = t.getAttribute('data-lab-tab') === tabName;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });
    Object.entries(labPanels).forEach(([key, panel]) => {
      if (panel) panel.classList.toggle('active', key === tabName);
    });
  }

  labTabs.forEach(tab => {
    tab.addEventListener('click', () => activateLabTab(tab.getAttribute('data-lab-tab')));
  });

  // Jump-to-Lab links from Bento Pillars & Experience Switcher
  document.querySelectorAll('[data-jump-lab]').forEach(el => {
    el.addEventListener('click', () => {
      const targetTab = el.getAttribute('data-jump-lab');
      if (targetTab) activateLabTab(targetTab);
    });
  });

  // Mode 1: AI PoC Studio Presets + Live Visual Wireframe Morphing
  const pocPresets = {
    regulatory: {
      tag: "Antigravity IDE",
      speed: "● Prototype Live",
      title: "Regulatory Compliance Portal",
      kpis: [["128", "Cases"], ["98.4%", "SLA"], ["12", "Agencies"]],
      bars: [55, 82, 68, 94, 76, 88],
      stack: ["Antigravity IDE", "React / Next.js", "REST APIs", "PostgreSQL"]
    },
    network: {
      tag: "Hardware Rollout",
      speed: "● Docs Synced",
      title: "Government Network Deployment Tracker",
      kpis: [["46", "Nodes"], ["100%", "Audit"], ["8", "Sites"]],
      bars: [70, 62, 85, 78, 96, 90],
      stack: ["Requirements", "Stakeholder Docs", "Node.js", "MySQL"]
    },
    agri: {
      tag: "Hardware + Cloud",
      speed: "● Telemetry OK",
      title: "Smart Agriculture IoT Platform",
      kpis: [["78%", "Moisture"], ["14.5cm", "Water"], ["94%", "Battery"]],
      bars: [64, 74, 80, 72, 86, 92],
      stack: ["IoT Hardware", "Field Install", "Python", "Express.js", "MongoDB"]
    }
  };

  const pocPresetBtns = document.querySelectorAll('.poc-preset-btn');
  const pipeNodes = document.querySelectorAll('#pocPipeline .pipe-node');
  const pocOutTag = document.getElementById('pocOutTag');
  const pocOutSpeed = document.getElementById('pocOutSpeed');
  const pocOutTitle = document.getElementById('pocOutTitle');
  const pocOutStack = document.getElementById('pocOutStack');
  const wfBars = document.getElementById('wfBars');

  function runPipelinePulse() {
    pipeNodes.forEach((node, idx) => {
      node.classList.remove('pulse-step');
      setTimeout(() => {
        node.classList.add('pulse-step');
        setTimeout(() => node.classList.remove('pulse-step'), 420);
      }, idx * 120);
    });
  }

  pocPresetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-preset');
      const data = pocPresets[key];
      if (!data) return;
      pocPresetBtns.forEach(b => b.classList.toggle('active', b === btn));
      runPipelinePulse();
      if (pocOutTag) pocOutTag.textContent = data.tag;
      if (pocOutSpeed) pocOutSpeed.textContent = data.speed;
      if (pocOutTitle) pocOutTitle.textContent = data.title;
      data.kpis.forEach(([val, lbl], i) => {
        const s = document.getElementById(`wfStat${i + 1}`);
        const l = document.getElementById(`wfLbl${i + 1}`);
        if (s) s.textContent = val;
        if (l) l.textContent = lbl;
      });
      if (wfBars) {
        const spans = wfBars.querySelectorAll('span');
        data.bars.forEach((h, i) => {
          if (spans[i]) spans[i].style.height = `${h}%`;
        });
      }
      if (pocOutStack) {
        pocOutStack.innerHTML = data.stack.map(s => `<span class="tech-tag">${s}</span>`).join('');
      }
    });
  });

  // Mode 2: Smart Agriculture IoT Field Monitor + Live Sparkline
  const iotNodes = {
    north: { name: "Node A-01 (Paddy North)", moisture: 78, water: "14.5 cm", waterPct: 72, signal: "-76 dBm", sigPct: 88, battery: "94%", pts: [45, 38, 42, 26, 31, 20, 28, 18] },
    gate: { name: "Node B-02 (Irrigation Gate)", moisture: 84, water: "18.2 cm", waterPct: 86, signal: "-71 dBm", sigPct: 92, battery: "91%", pts: [36, 30, 24, 28, 18, 22, 16, 14] },
    south: { name: "Node C-03 (South Plot)", moisture: 63, water: "10.8 cm", waterPct: 54, signal: "-89 dBm", sigPct: 68, battery: "82%", pts: [56, 50, 58, 44, 48, 39, 46, 35] }
  };

  let currentIotNode = 'north';
  const iotNodeBtns = document.querySelectorAll('.iot-node-btn');
  const iotMoisture = document.getElementById('iotMoisture');
  const iotMoistureBar = document.getElementById('iotMoistureBar');
  const iotWater = document.getElementById('iotWater');
  const iotWaterBar = document.getElementById('iotWaterBar');
  const iotSignal = document.getElementById('iotSignal');
  const iotSignalBar = document.getElementById('iotSignalBar');
  const iotConsole = document.getElementById('iotConsole');
  const iotPingBtn = document.getElementById('iotPingBtn');
  const iotSparkLine = document.getElementById('iotSparkLine');
  const iotSparkArea = document.getElementById('iotSparkArea');
  const iotSparkStatus = document.getElementById('iotSparkStatus');

  function updateSparkline(pts) {
    if (!iotSparkLine || !iotSparkArea) return;
    const step = 460 / (pts.length - 1);
    const lineD = pts.map((y, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(0)},${y}`).join(' ');
    iotSparkLine.setAttribute('d', lineD);
    iotSparkArea.setAttribute('d', `${lineD} L460,72 L0,72 Z`);
  }

  function appendIotLog(tag, msg) {
    if (!iotConsole) return;
    const line = document.createElement('div');
    line.className = 'iot-console-line';
    line.innerHTML = `<span class="log-time">[${tag}]</span> ${msg}`;
    iotConsole.appendChild(line);
    iotConsole.scrollTop = iotConsole.scrollHeight;
  }

  iotNodeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-iot-node');
      const node = iotNodes[key];
      if (!node) return;
      currentIotNode = key;
      iotNodeBtns.forEach(b => b.classList.toggle('active', b === btn));
      if (iotMoisture) iotMoisture.textContent = `${node.moisture}%`;
      if (iotMoistureBar) iotMoistureBar.style.width = `${node.moisture}%`;
      if (iotWater) iotWater.textContent = node.water;
      if (iotWaterBar) iotWaterBar.style.width = `${node.waterPct}%`;
      if (iotSignal) iotSignal.textContent = node.signal;
      if (iotSignalBar) iotSignalBar.style.width = `${node.sigPct}%`;
      updateSparkline(node.pts);
      appendIotLog('NODE', `${node.name} • Battery ${node.battery}`);
    });
  });

  if (iotPingBtn) {
    iotPingBtn.addEventListener('click', () => {
      const node = iotNodes[currentIotNode];
      const ms = Math.floor(29 + Math.random() * 24);
      if (iotSparkStatus) iotSparkStatus.textContent = '● Pinging...';
      setTimeout(() => {
        const nextY = Math.max(12, Math.min(58, node.pts[node.pts.length - 1] + Math.floor(Math.random() * 14 - 7)));
        node.pts = [...node.pts.slice(1), nextY];
        updateSparkline(node.pts);
        if (iotSparkStatus) iotSparkStatus.textContent = `● ${ms}ms ACK`;
        appendIotLog('ACK', `${node.name} verified (${ms}ms) • ${node.signal}`);
      }, 280);
    });
  }

  // Mode 3: Municipal GIS Map + Before/After Drag Comparison Slider
  const toggleGisHeatmap = document.getElementById('toggleGisHeatmap');
  const toggleGisPins = document.getElementById('toggleGisPins');
  const toggleGisRoute = document.getElementById('toggleGisRoute');
  const gisCompareRange = document.getElementById('gisCompareRange');
  const gisClipRect = document.getElementById('gisClipRect');
  const gisDividerLine = document.getElementById('gisDividerLine');
  const gisLayerHeatmap = document.getElementById('gisLayerHeatmap');
  const gisLayerPins = document.getElementById('gisLayerPins');
  const gisLayerRoute = document.getElementById('gisLayerRoute');
  const gisLatencyVal = document.getElementById('gisLatencyVal');
  const gisZoneBadge = document.getElementById('gisZoneBadge');
  const gisZoneInfo = document.getElementById('gisZoneInfo');

  const gisZones = {
    greentown: { title: "Greentown Zone", info: "42 records • High density • Route ETA 9 min" },
    oldtown: { title: "Ipoh Old Town", info: "27 premise records • REST API synced • ETA 6 min" },
    canning: { title: "Canning Garden", info: "19 field monitoring points • ETA 12 min" },
    station: { title: "MBI Dispatch Hub", info: "Route origin • Internal DB connected via REST API" }
  };

  if (toggleGisHeatmap && gisLayerHeatmap) {
    toggleGisHeatmap.addEventListener('change', () => gisLayerHeatmap.classList.toggle('hidden', !toggleGisHeatmap.checked));
  }
  if (toggleGisPins && gisLayerPins) {
    toggleGisPins.addEventListener('change', () => gisLayerPins.classList.toggle('hidden', !toggleGisPins.checked));
  }
  if (toggleGisRoute && gisLayerRoute) {
    toggleGisRoute.addEventListener('change', () => gisLayerRoute.classList.toggle('hidden', !toggleGisRoute.checked));
  }
  if (gisCompareRange && gisClipRect && gisDividerLine) {
    gisCompareRange.addEventListener('input', () => {
      const pct = Number(gisCompareRange.value);
      const x = Math.round((pct / 100) * 560);
      gisClipRect.setAttribute('width', String(x));
      gisDividerLine.setAttribute('x1', String(x));
      gisDividerLine.setAttribute('x2', String(x));
      if (gisLatencyVal) {
        if (pct < 25) {
          gisLatencyVal.textContent = '1,420 ms (Raw)';
          gisLatencyVal.classList.add('slow');
        } else {
          gisLatencyVal.textContent = '260 ms (-82%)';
          gisLatencyVal.classList.remove('slow');
        }
      }
    });
  }

  const gisPins = document.querySelectorAll('.gis-pin');
  gisPins.forEach(pin => {
    pin.addEventListener('click', () => {
      const key = pin.getAttribute('data-gis-pin');
      const data = gisZones[key];
      if (!data) return;
      gisPins.forEach(p => p.classList.toggle('active', p === pin));
      if (gisZoneBadge) gisZoneBadge.textContent = data.title;
      if (gisZoneInfo) gisZoneInfo.textContent = data.info;
    });
  });

  // -------------------------------------------------------------------------
  // 17. Instant Skill Finder (#skillSearchInput)
  // -------------------------------------------------------------------------
  const skillSearchInput = document.getElementById('skillSearchInput');
  const skillChips = document.querySelectorAll('#skills .skill-chip');
  const skillMatchCount = document.getElementById('skillMatchCount');

  if (skillSearchInput && skillChips.length) {
    if (skillMatchCount) skillMatchCount.textContent = `${skillChips.length} skills`;
    skillSearchInput.addEventListener('input', () => {
      const q = skillSearchInput.value.trim().toLowerCase();
      let matches = 0;
      skillChips.forEach(chip => {
        const text = chip.textContent.toLowerCase();
        const isMatch = !q || text.includes(q);
        chip.classList.toggle('skill-dimmed', Boolean(q) && !isMatch);
        chip.classList.toggle('skill-matched', Boolean(q) && isMatch);
        if (isMatch) matches++;
      });
      if (skillMatchCount) {
        skillMatchCount.textContent = q ? `${matches} match${matches === 1 ? '' : 'es'}` : `${skillChips.length} skills`;
      }
    });
  }

  // -------------------------------------------------------------------------
  // 18. Quick-Jump Command Palette (⌘K / Ctrl+K)
  // -------------------------------------------------------------------------
  const cmdPaletteBtn = document.getElementById('cmdPaletteBtn');
  const cmdPaletteModal = document.getElementById('cmdPaletteModal');
  const cmdSearchInput = document.getElementById('cmdSearchInput');
  const cmdResults = document.getElementById('cmdResults');

  const cmdActions = [
    { group: 'Navigate', icon: 'fa-regular fa-user', label: 'About & Profile', hint: '#about', run: () => location.hash = '#about' },
    { group: 'Navigate', icon: 'fa-solid fa-briefcase', label: 'Work Experience (Simple Advantage & MBI)', hint: '#experience', run: () => location.hash = '#experience' },
    { group: 'Navigate', icon: 'fa-solid fa-flask', label: 'Interactive Solutions Lab (Live Demos)', hint: '#liveLab', run: () => location.hash = '#liveLab' },
    { group: 'Navigate', icon: 'fa-solid fa-diagram-project', label: 'Featured Projects & Case Studies', hint: '#projects', run: () => location.hash = '#projects' },
    { group: 'Navigate', icon: 'fa-solid fa-graduation-cap', label: 'Education (UiTM • CGPA 3.30)', hint: '#education', run: () => location.hash = '#education' },
    { group: 'Navigate', icon: 'fa-solid fa-crown', label: 'Leadership (YDP • 60+ Programmes)', hint: '#leadership', run: () => location.hash = '#leadership' },
    { group: 'Navigate', icon: 'fa-solid fa-book-open', label: 'Publications (3 MyCite • 2x Best Paper)', hint: '#publications', run: () => location.hash = '#publications' },
    { group: 'Navigate', icon: 'fa-solid fa-layer-group', label: 'Technical Skills & Tools', hint: '#skills', run: () => location.hash = '#skills' },
    { group: 'Navigate', icon: 'fa-regular fa-envelope', label: 'Contact & Direct Inquiry', hint: '#contact', run: () => location.hash = '#contact' },
    { group: 'Interactive Demos', icon: 'fa-solid fa-wand-magic-sparkles', label: 'Launch AI PoC Studio Demo', hint: 'Live Lab', run: () => { activateLabTab('poc'); location.hash = '#liveLab'; } },
    { group: 'Interactive Demos', icon: 'fa-solid fa-tower-broadcast', label: 'Launch Smart Agriculture IoT Monitor', hint: 'Live Lab', run: () => { activateLabTab('iot'); location.hash = '#liveLab'; } },
    { group: 'Interactive Demos', icon: 'fa-solid fa-map-location-dot', label: 'Launch MBI Geospatial Map Explorer', hint: 'Live Lab', run: () => { activateLabTab('gis'); location.hash = '#liveLab'; } },
    { group: 'Quick Actions', icon: 'fa-solid fa-file-arrow-down', label: 'Download Latest Resume (PDF)', hint: 'PDF', run: () => { const a = document.createElement('a'); a.href = 'assets/resume.pdf?v=20261214'; a.download = 'Muhammad_Noor_Al-Amin_ATS_Resume.pdf'; a.click(); } },
    { group: 'Quick Actions', icon: 'fa-regular fa-copy', label: 'Copy Email (alaminakram21@gmail.com)', hint: 'Clipboard', run: () => copyTextWithFeedback('alaminakram21@gmail.com') },
    { group: 'Quick Actions', icon: 'fa-brands fa-whatsapp', label: 'Copy Phone (+60 11-2382 4021)', hint: 'Clipboard', run: () => copyTextWithFeedback('+60 11-2382 4021') },
    { group: 'Quick Actions', icon: 'fa-solid fa-circle-half-stroke', label: 'Toggle Dark / Light Theme', hint: 'Theme', run: () => themeToggleBtn && themeToggleBtn.click() },
    { group: 'Quick Actions', icon: 'fa-solid fa-language', label: 'Switch Language (English / Bahasa Melayu)', hint: 'EN / BM', run: () => langToggleBtn && langToggleBtn.click() }
  ];

  let cmdSelectedIdx = 0;
  let filteredCmds = cmdActions;

  function renderCmdResults(query = '') {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    filteredCmds = q
      ? cmdActions.filter(item =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
      )
      : cmdActions;

    cmdSelectedIdx = 0;
    if (!filteredCmds.length) {
      cmdResults.innerHTML = `<div class="cmd-empty">No matching section or action found.</div>`;
      return;
    }

    let html = '';
    let lastGroup = '';
    filteredCmds.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="cmd-group-label">${item.group}</div>`;
        lastGroup = item.group;
      }
      html += `
        <button type="button" class="cmd-item ${idx === 0 ? 'selected' : ''}" data-cmd-idx="${idx}" role="option">
          <span class="cmd-item-left">
            <i class="${item.icon}"></i>
            <span>${item.label}</span>
          </span>
          <span class="cmd-item-hint">${item.hint}</span>
        </button>
      `;
    });
    cmdResults.innerHTML = html;

    cmdResults.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
        if (filteredCmds[idx]) {
          closeCmdPalette();
          filteredCmds[idx].run();
        }
      });
    });
  }

  function openCmdPalette() {
    if (!cmdPaletteModal) return;
    cmdPaletteModal.classList.add('open');
    cmdPaletteModal.setAttribute('aria-hidden', 'false');
    if (cmdSearchInput) {
      cmdSearchInput.value = '';
      renderCmdResults('');
      setTimeout(() => cmdSearchInput.focus(), 40);
    }
  }

  function closeCmdPalette() {
    if (!cmdPaletteModal) return;
    cmdPaletteModal.classList.remove('open');
    cmdPaletteModal.setAttribute('aria-hidden', 'true');
  }

  if (cmdPaletteBtn) cmdPaletteBtn.addEventListener('click', openCmdPalette);
  if (cmdPaletteModal) {
    cmdPaletteModal.addEventListener('click', (e) => {
      if (e.target === cmdPaletteModal) closeCmdPalette();
    });
  }
  if (cmdSearchInput) {
    cmdSearchInput.addEventListener('input', () => renderCmdResults(cmdSearchInput.value));
  }

  document.addEventListener('keydown', (e) => {
    const isMetaK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
    if (isMetaK) {
      e.preventDefault();
      if (cmdPaletteModal && cmdPaletteModal.classList.contains('open')) closeCmdPalette();
      else openCmdPalette();
      return;
    }

    if (cmdPaletteModal && cmdPaletteModal.classList.contains('open')) {
      const items = cmdResults ? cmdResults.querySelectorAll('.cmd-item') : [];
      if (e.key === 'Escape') {
        closeCmdPalette();
      } else if (e.key === 'ArrowDown' && items.length) {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === cmdSelectedIdx));
        items[cmdSelectedIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp' && items.length) {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('selected', i === cmdSelectedIdx));
        items[cmdSelectedIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && filteredCmds[cmdSelectedIdx]) {
        e.preventDefault();
        const chosen = filteredCmds[cmdSelectedIdx];
        closeCmdPalette();
        chosen.run();
      }
    }
  });
});
