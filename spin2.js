/* ============================================================================
   SPIN 2.0 — Sanitized Intelligence & Case Management Showcase Engine
   5 KPI Command Dashboard, 4 Chart.js Analytics Graphs (clean circular HTML
   legends), Live Leaflet Geospatial Radar Map, Interactive Tactical Network
   Link Analysis Graph, and 4 Operational Module Pillars (Admin excluded).
   100% synthetic mockup data — zero real agency, suspect, or case records.
   ============================================================================ */

(function () {
  'use strict';

  const I18N = {
    en: {
      'nav.back': 'back to portfolio',
      'nav.sub': 'Intelligence System Showcase',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Analytics Graphs',
      'nav.visuals': 'Radar & Link Graph',
      'nav.modules': 'Modules',
      'nav.safe': 'Mockup Data Only',
      'hero.kicker': 'INTELLIGENCE AND CASE MANAGEMENT PORTAL • MOCKUP SHOWCASE',
      'hero.title': 'SPIN 2.0: Executive Analytics, Radar GIS and Network Link Graph',
      'hero.desc':
        'An interactive overview of the SPIN 2.0 command portal covering executive operational statistics, regional analytics, geospatial radar hotspot mapping, interactive entity link analysis, and modular enforcement workflows using sample mockup data with no real agency records shown.',
      'hero.stat1Label': 'Operational Clusters',
      'hero.stat1Sub': 'Core workflows (Admin excluded)',
      'hero.stat2Label': 'Visual Intelligence',
      'hero.stat2Sub': 'Geospatial & link mapping',
      'hero.stat3Label': 'Analytics Engine',
      'hero.stat3Sub': 'Trends, regions, mix & assets',
      'hero.stat4Label': 'Language Support',
      'hero.stat4Sub': 'Full bilingual interface',
      'dash.kicker': '01 • EXECUTIVE COMMAND DASHBOARD (MOCKUP)',
      'dash.title': '5 KPI Overview and Annual Performance Filter',
      'gr.kicker': '02 • OPERATIONAL, REGIONAL AND ASSET GRAPHS',
      'gr.title': 'Monthly Trends, Regional Activity, Category Mix and Asset Valuation',
      'gr.trendTitle': 'Monthly Operations and Case Clearance',
      'gr.trendSub': 'Sample logged operations vs completed dossiers across 12 months.',
      'gr.legOps': 'Operations Logged',
      'gr.legCleared': 'Cases Cleared',
      'gr.regTitle': 'Regional Activity Distribution',
      'gr.regSub': 'Sample case volume comparison across five generic operating regions.',
      'gr.regBadge': '5 Regions',
      'gr.catTitle': 'Case Classification Breakdown',
      'gr.catSub': 'Proportional distribution across five sample operational categories.',
      'gr.catBadge': 'Category Share',
      'gr.assetTitle': 'Monthly Tracked Asset Valuation (RM)',
      'gr.assetSub': 'Sample estimated value of tracked assets logged per month (RM Millions).',
      'vis.kicker': '03 • GEOSPATIAL RADAR MAP AND LINK ANALYSIS (MOCKUP)',
      'vis.title': 'Live Radar Sectors and Interactive Entity Network Graph',
      'vis.baseSat': 'Satellite',
      'vis.baseHybrid': 'Earth Hybrid',
      'vis.baseTerrain': 'Terrain',
      'vis.measure': 'Measure',
      'vis.radarTitle': 'Geospatial Radar Sectors (Leaflet GIS)',
      'vis.linkTitle': 'Interactive Network Link Analysis (Sample Entities)',
      'mod.kicker': '04 • SYSTEM ARCHITECTURE (ADMIN AND USER ACCESS EXCLUDED)',
      'mod.title': 'Core Operational Module Pillars at a Glance',
      'mod.excludedNote': 'System Admin and Access Control Excluded',
      'foot.note': 'Sample mockup data only. No real client or agency information is shown.',
      'foot.cta': 'book a call →',
    },
    bm: {
      'nav.back': 'kembali ke portfolio',
      'nav.sub': 'Paparan Sistem Risikan',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Graf Analitik',
      'nav.visuals': 'Radar & Graf Pautan',
      'nav.modules': 'Modul',
      'nav.safe': 'Data Mockup Sahaja',
      'hero.kicker': 'PORTAL RISIKAN & PENGURUSAN KES • PAPARAN MOCKUP',
      'hero.title': 'SPIN 2.0: Analitik Eksekutif, Radar GIS & Graf Pautan Rangkaian',
      'hero.desc':
        'Paparan ringkas interaktif portal SPIN 2.0 merangkumi statistik operasi eksekutif, analitik wilayah, peta radar hotspot geospatial, analisis pautan entiti interaktif dan aliran penguatkuasaan modular menggunakan data mockup sahaja.',
      'hero.stat1Label': 'Teras Operasi',
      'hero.stat1Sub': 'Aliran teras (tanpa Admin)',
      'hero.stat2Label': 'Risikan Visual',
      'hero.stat2Sub': 'Radar & pemetaan pautan',
      'hero.stat3Label': 'Enjin Analitik',
      'hero.stat3Sub': 'Trend, wilayah, kategori & aset',
      'hero.stat4Label': 'Sokongan Bahasa',
      'hero.stat4Sub': 'Antaramuka dwibahasa penuh',
      'dash.kicker': '01 • DASHBOARD EKSEKUTIF KOMANDO (MOCKUP)',
      'dash.title': 'Ringkasan 5 KPI & Tapisan Prestasi Tahunan',
      'gr.kicker': '02 • GRAF OPERASI, WILAYAH & ASET',
      'gr.title': 'Trend Bulanan, Aktiviti Wilayah, Pecahan Kategori & Nilai Aset',
      'gr.trendTitle': 'Operasi Bulanan & Penyelesaian Kes',
      'gr.trendSub': 'Contoh operasi direkodkan berbanding fail kes selesai sepanjang 12 bulan.',
      'gr.legOps': 'Operasi Direkod',
      'gr.legCleared': 'Kes Diselesaikan',
      'gr.regTitle': 'Taburan Aktiviti Mengikut Wilayah',
      'gr.regSub': 'Perbandingan contoh jumlah kes merentasi lima wilayah operasi umum.',
      'gr.regBadge': '5 Wilayah',
      'gr.catTitle': 'Pecahan Klasifikasi Kes',
      'gr.catSub': 'Taburan berkadar merentasi lima kategori operasi contoh.',
      'gr.catBadge': 'Bahagian Kategori',
      'gr.assetTitle': 'Nilai Aset Dijejak Bulanan (RM)',
      'gr.assetSub': 'Anggaran contoh nilai aset yang direkodkan setiap bulan (RM Juta).',
      'vis.kicker': '03 • PETA RADAR GEOSPATIAL & ANALISIS PAUTAN (MOCKUP)',
      'vis.title': 'Sektor Radar Aktif & Graf Rangkaian Entiti Interaktif',
      'vis.baseSat': 'Satelit',
      'vis.baseHybrid': 'Bumi Hibrid',
      'vis.baseTerrain': 'Rupa Bumi',
      'vis.measure': 'Ukur Jarak',
      'vis.radarTitle': 'Sektor Radar Geospatial (Leaflet GIS)',
      'vis.linkTitle': 'Analisis Pautan Rangkaian Interaktif (Entiti Contoh)',
      'mod.kicker': '04 • SENI BINA SISTEM (TANPA ADMIN & KAWALAN AKSES)',
      'mod.title': 'Teras Modul Operasi Utama Secara Ringkas',
      'mod.excludedNote': 'Pentadbir Sistem & Kawalan Akses Dikecualikan',
      'foot.note': 'Data mockup sahaja. Tiada maklumat sebenar klien atau agensi dipaparkan.',
      'foot.cta': 'hubungi saya →',
    },
  };

  // Core operational module pillars — System Admin, User Management, Role Access & API Manager excluded
  const MODULE_GROUPS = [
    {
      title: { en: 'Executive & Statistics', bm: 'Teras Eksekutif & Statistik' },
      badge: '03',
      items: [
        {
          icon: 'fa-solid fa-chart-line',
          name: { en: 'Executive Info Portal', bm: 'Portal Maklumat Eksekutif' },
          desc: {
            en: 'Command level KPI cockpit with multi filter analytics, clearance rates, and real time operational summaries.',
            bm: 'Kokpit KPI eksekutif dengan tapisan berbilang kriteria, kadar penyelesaian dan ringkasan operasi masa nyata.',
          },
        },
        {
          icon: 'fa-solid fa-chart-bar',
          name: { en: 'Monthly Statistical Reporting', bm: 'Statistik & Laporan Bulanan' },
          desc: {
            en: 'Automated regional comparisons, year over year trend tracking, and structured executive briefings.',
            bm: 'Perbandingan wilayah automatik, penjejakan trend tahunan dan laporan ringkasan eksekutif.',
          },
        },
        {
          icon: 'fa-solid fa-graduation-cap',
          name: { en: 'Personnel & Tactical Training', bm: 'Rekod Tugas & Latihan' },
          desc: {
            en: 'Structured competency logs, tactical course certifications, and field team readiness tracking.',
            bm: 'Log kompetensi berstruktur, pensijilan kursus taktikal dan pemantauan kesediaan pasukan lapangan.',
          },
        },
      ],
    },
    {
      title: { en: 'Intelligence & Surveillance', bm: 'Teras Risikan & Kriminalistik' },
      badge: '03',
      items: [
        {
          icon: 'fa-solid fa-circle-nodes',
          name: { en: 'Technical Surveillance & Link Analysis', bm: 'Pengawasan Teknikal & Analisis Pautan' },
          desc: {
            en: 'Interactive network graph connecting entities, financial flows, movement timelines, and radar hotspots.',
            bm: 'Graf rangkaian interaktif memetakan pautan entiti, aliran kewangan, pergerakan dan zon radar.',
          },
        },
        {
          icon: 'fa-solid fa-fingerprint',
          name: { en: 'Biometric & Identity Verification', bm: 'Pengesahan Biometrik & Identiti' },
          desc: {
            en: 'Unified identity matching workflows supporting structured biometric screening and cross record verification.',
            bm: 'Aliran padanan identiti bersepadu menyokong saringan biometrik dan semakan silang rekod.',
          },
        },
        {
          icon: 'fa-solid fa-database',
          name: { en: 'Intelligence Hub & Knowledge Base', bm: 'Hab Maklumat & Pengurusan Ilmu' },
          desc: {
            en: 'Centralized intelligence dispatches, behavioral trend briefs, and structured reference archives.',
            bm: 'Pusat berita risikan bersepadu, ringkasan trend operasi dan arkib rujukan berstruktur.',
          },
        },
      ],
    },
    {
      title: { en: 'Field Operations', bm: 'Teras Operasi Lapangan' },
      badge: '03',
      items: [
        {
          icon: 'fa-solid fa-crosshair',
          name: { en: 'Tactical Operations Planning', bm: 'Perancangan Operasi Taktikal' },
          desc: {
            en: 'End to end field deployment planning, task force coordination, and live operational status boards.',
            bm: 'Perancangan tugasan lapangan menyeluruh, penyelarasan pasukan dan papan status operasi langsung.',
          },
        },
        {
          icon: 'fa-solid fa-plane-arrival',
          name: { en: 'Entry Point & Border Screening', bm: 'Saringan Pintu Masuk & Sempadan' },
          desc: {
            en: 'Gateway checkpoint profiling, screening logs, and real time alert escalation for transit hubs.',
            bm: 'Pemprofilan pintu masuk, log pemeriksaan dan amaran pantas bagi hab transit.',
          },
        },
        {
          icon: 'fa-solid fa-location-crosshairs',
          name: { en: 'Watchlist & Radar Geofencing', bm: 'Senarai Pemantauan & Radar Geofence' },
          desc: {
            en: 'Geospatial alert rings monitoring active sectors with instant notification dispatch.',
            bm: 'Gelang amaran geospatial memantau sektor aktif dengan penghantaran notifikasi segera.',
          },
        },
      ],
    },
    {
      title: { en: 'Investigation & Legal', bm: 'Teras Siasatan & Perundangan' },
      badge: '03',
      items: [
        {
          icon: 'fa-solid fa-folder-open',
          name: { en: 'Case Dossier & Investigation Diary', bm: 'Fail Kes & Diari Siasatan' },
          desc: {
            en: 'Digital case file management tracking evidence logs, field screening tests, and officer milestones.',
            bm: 'Pengurusan fail kes digital menjejak log bukti, ujian saringan dan kemajuan pegawai penyiasat.',
          },
        },
        {
          icon: 'fa-solid fa-vault',
          name: { en: 'Evidence Custody & Asset Registry', bm: 'Pengurusan Aset & Rantaian Bukti' },
          desc: {
            en: 'Tamper evident chain of custody tracking for logged exhibits, asset valuations, and audit records.',
            bm: 'Penjejakan rantaian bukti berintegriti untuk barang kes, penilaian aset dan rekod audit.',
          },
        },
        {
          icon: 'fa-solid fa-scale-balanced',
          name: { en: 'Court Schedule & Legal Library', bm: 'Jadual Perbicaraan & Perpustakaan' },
          desc: {
            en: 'Hearing calendars, witness coordination, outcome tracking, and searchable statutory references.',
            bm: 'Kalendar perbicaraan, penyelarasan saksi, rekod keputusan dan rujukan perundangan boleh cari.',
          },
        },
      ],
    },
  ];

  const SCENARIOS = {
    y24: {
      year: '2024',
      totalOps: 920,
      clearancePct: 89.4,
      activeCases: 265,
      assetM: 17.4,
      hotspots: 9,
      screeningPct: 92.8,
      opsSeries: [64, 70, 75, 72, 81, 78, 84, 80, 76, 82, 79, 86],
      clearSeries: [56, 62, 67, 64, 73, 70, 76, 72, 68, 74, 71, 78],
      regions: [215, 198, 174, 152, 128],
      categories: [36, 22, 17, 15, 10],
      assetMonthly: [1.1, 1.3, 1.5, 1.2, 1.7, 1.6, 1.8, 1.5, 1.4, 1.6, 1.3, 1.4],
    },
    y25: {
      year: '2025',
      totalOps: 1085,
      clearancePct: 92.1,
      activeCases: 294,
      assetM: 21.2,
      hotspots: 11,
      screeningPct: 94.7,
      opsSeries: [76, 82, 88, 85, 94, 91, 98, 95, 90, 96, 92, 98],
      clearSeries: [70, 75, 81, 78, 87, 84, 91, 88, 83, 89, 85, 92],
      regions: [258, 234, 205, 182, 154],
      categories: [39, 21, 16, 14, 10],
      assetMonthly: [1.4, 1.6, 1.8, 1.5, 2.0, 1.9, 2.2, 1.8, 1.7, 1.9, 1.6, 1.8],
    },
    y26: {
      year: '2026',
      totalOps: 1240,
      clearancePct: 94.8,
      activeCases: 318,
      assetM: 24.6,
      hotspots: 12,
      screeningPct: 96.4,
      opsSeries: [88, 94, 102, 98, 108, 104, 114, 110, 105, 112, 106, 118],
      clearSeries: [83, 89, 97, 93, 103, 99, 109, 104, 100, 106, 101, 113],
      regions: [310, 276, 242, 212, 184],
      categories: [42, 20, 16, 13, 9],
      assetMonthly: [1.6, 1.9, 2.2, 1.8, 2.4, 2.1, 2.6, 2.2, 2.0, 2.3, 1.8, 2.1],
    },
  };

  // Generic public urban junction demo coordinates (neutral mockup radar sectors)
  const RADAR_SECTORS = [
    { id: 'S1', name: 'Sector Alpha', level: 'High', alerts: '4 alerts', radius: 520, color: '#e11d48', pos: [4.5975, 101.0901] },
    { id: 'S2', name: 'Sector Bravo', level: 'Medium', alerts: '2 alerts', radius: 440, color: '#f59e0b', pos: [4.6062, 101.1045] },
    { id: 'S3', name: 'Sector Charlie', level: 'Watch', alerts: '1 alert', radius: 400, color: '#2563eb', pos: [4.5880, 101.1060] },
    { id: 'S4', name: 'Sector Delta', level: 'Cleared', alerts: 'Clear', radius: 360, color: '#10b981', pos: [4.5920, 101.0760] },
  ];

  // 100% anonymized sample network link entities (zero real names or IC numbers!)
  const LINK_NODES = [
    { id: 'E1', code: 'Entity A', role: { en: 'Primary Coordinator (Sample)', bm: 'Penyelaras Utama (Contoh)' }, risk: 'High', x: 260, y: 68, color: '#e11d48' },
    { id: 'E2', code: 'Entity B', role: { en: 'Finance Node (Sample)', bm: 'Nod Kewangan (Contoh)' }, risk: 'High', x: 105, y: 170, color: '#f59e0b' },
    { id: 'E3', code: 'Entity C', role: { en: 'Supply Contact (Sample)', bm: 'Hubungan Bekalan (Contoh)' }, risk: 'High', x: 415, y: 170, color: '#3b82f6' },
    { id: 'E4', code: 'Entity D', role: { en: 'Front Logistics Firm (Sample)', bm: 'Syarikat Logistik (Contoh)' }, risk: 'Medium', x: 105, y: 286, color: '#8b5cf6' },
    { id: 'E5', code: 'Entity E', role: { en: 'Transit Carrier (Sample)', bm: 'Pengangkut Transit (Contoh)' }, risk: 'Medium', x: 415, y: 286, color: '#0ea5e9' },
    { id: 'E6', code: 'Entity F', role: { en: 'Monitored Depot (Sample)', bm: 'Depot Dipantau (Contoh)' }, risk: 'High', x: 260, y: 318, color: '#10b981' },
  ];

  const LINK_EDGES = [
    { from: 'E1', to: 'E2', label: { en: 'Fund Transfer Link', bm: 'Aliran Dana' }, dashed: false },
    { from: 'E1', to: 'E3', label: { en: 'Encrypted Comms', bm: 'Komunikasi Sulit' }, dashed: true },
    { from: 'E2', to: 'E4', label: { en: 'Account Holder', bm: 'Pemegang Akaun' }, dashed: false },
    { from: 'E3', to: 'E5', label: { en: 'Transit Dispatch', bm: 'Penghantaran Transit' }, dashed: false },
    { from: 'E5', to: 'E6', label: { en: 'Route Delivery', bm: 'Laluan Hantaran' }, dashed: false },
    { from: 'E1', to: 'E6', label: { en: 'Premises Link', bm: 'Pautan Premis' }, dashed: true },
  ];

  const state = {
    lang: 'en',
    scenario: 'y26',
    basemap: 'satellite',
    selectedSectorId: 'S1',
    selectedEntityId: 'E1',
    linkZoom: 1,
    measureMode: false,
    measurePts: [],
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const pick = (obj) => obj[state.lang] || obj.en;
  const CHART_FONT = "'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif";
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const chartInstances = {};

  function destroyChart(key) {
    if (chartInstances[key]) {
      chartInstances[key].destroy();
      delete chartInstances[key];
    }
  }

  function applyTranslations() {
    document.documentElement.setAttribute('lang', state.lang === 'bm' ? 'ms' : 'en');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === state.lang);
    });
    renderAll();
  }

  function renderAll() {
    renderDashboard();
    renderGraphs();
    renderRadarStrip();
    renderLinkGraph();
    renderModules();
  }

  function renderDashboard() {
    const s = SCENARIOS[state.scenario];
    const kpiGrid = document.getElementById('spKpiGrid');
    if (!kpiGrid) return;

    kpiGrid.innerHTML = `
      <div class="sp-kpi highlight">
        <div class="sp-kpi-top">
          <span class="sp-kpi-lbl">${state.lang === 'bm' ? 'Jumlah Operasi' : 'Operations Logged'}</span>
          <span class="sp-kpi-ico white"><i class="fa-solid fa-crosshair"></i></span>
        </div>
        <div class="sp-kpi-val">${s.totalOps.toLocaleString()}</div>
        <div class="sp-kpi-bar"><span style="width:${s.clearancePct}%;"></span></div>
        <div class="sp-kpi-sub">${s.clearancePct}% ${state.lang === 'bm' ? 'kadar penyelesaian' : 'clearance rate'}</div>
      </div>

      <div class="sp-kpi">
        <div class="sp-kpi-top">
          <span class="sp-kpi-lbl">${state.lang === 'bm' ? 'Fail Kes Aktif' : 'Active Case Dossiers'}</span>
          <span class="sp-kpi-ico royal"><i class="fa-solid fa-folder-open"></i></span>
        </div>
        <div class="sp-kpi-val">${s.activeCases}</div>
        <div class="sp-kpi-sub">${state.lang === 'bm' ? 'Dalam siasatan & semakan' : 'Under review and tracking'}</div>
      </div>

      <div class="sp-kpi">
        <div class="sp-kpi-top">
          <span class="sp-kpi-lbl">${state.lang === 'bm' ? 'Nilai Aset Dijejak' : 'Tracked Asset Value'}</span>
          <span class="sp-kpi-ico green"><i class="fa-solid fa-coins"></i></span>
        </div>
        <div class="sp-kpi-val" style="color:#047857;">RM ${s.assetM.toFixed(2)}M</div>
        <div class="sp-kpi-sub">${state.lang === 'bm' ? `Anggaran mockup ${s.year}` : `Mockup estimate ${s.year}`}</div>
      </div>

      <div class="sp-kpi">
        <div class="sp-kpi-top">
          <span class="sp-kpi-lbl">${state.lang === 'bm' ? 'Sektor Radar Aktif' : 'Active Radar Sectors'}</span>
          <span class="sp-kpi-ico rose"><i class="fa-solid fa-location-crosshairs"></i></span>
        </div>
        <div class="sp-kpi-val" style="color:#e11d48;">${s.hotspots}</div>
        <div class="sp-kpi-sub">${state.lang === 'bm' ? 'Pemantauan zon geospatial' : 'Geospatial zone watch'}</div>
      </div>

      <div class="sp-kpi">
        <div class="sp-kpi-top">
          <span class="sp-kpi-lbl">${state.lang === 'bm' ? 'Kadar Saringan Digital' : 'Digital Screening Rate'}</span>
          <span class="sp-kpi-ico sky"><i class="fa-solid fa-fingerprint"></i></span>
        </div>
        <div class="sp-kpi-val">${s.screeningPct}%</div>
        <div class="sp-kpi-bar"><span style="width:${s.screeningPct}%;"></span></div>
        <div class="sp-kpi-sub">${state.lang === 'bm' ? 'Rekod bersepadu disahkan' : 'Verified digital entries'}</div>
      </div>
    `;
  }

  function renderGraphs() {
    const s = SCENARIOS[state.scenario];
    const yc = document.getElementById('spYearChip');
    if (yc) yc.textContent = `FY ${s.year} Mockup`;
    const tr = document.getElementById('spTrendReadout');
    if (tr) tr.textContent = `${s.totalOps.toLocaleString()} Ops`;
    const ar = document.getElementById('spAssetReadout');
    if (ar) ar.textContent = `RM ${s.assetM.toFixed(2)}M`;

    if (typeof window.Chart === 'undefined') return;

    // Chart A: Monthly Operations & Clearance
    const c1 = document.getElementById('spTrendCanvas');
    if (c1) {
      destroyChart('trend');
      const ctx1 = c1.getContext('2d');
      const grad = ctx1.createLinearGradient(0, 0, 0, 240);
      grad.addColorStop(0, 'rgba(37, 99, 235, 0.22)');
      grad.addColorStop(1, 'rgba(37, 99, 235, 0.0)');
      chartInstances.trend = new window.Chart(ctx1, {
        type: 'line',
        data: {
          labels: MONTHS,
          datasets: [
            {
              label: state.lang === 'bm' ? 'Operasi Direkod' : 'Operations Logged',
              data: s.opsSeries,
              borderColor: '#2563eb',
              backgroundColor: grad,
              fill: true,
              borderWidth: 2.8,
              tension: 0.35,
              pointRadius: 3.4,
              pointBackgroundColor: '#2563eb',
              pointBorderColor: '#ffffff',
              pointBorderWidth: 1.5,
            },
            {
              label: state.lang === 'bm' ? 'Kes Diselesaikan' : 'Cases Cleared',
              data: s.clearSeries,
              borderColor: '#10b981',
              backgroundColor: '#10b981',
              borderWidth: 2.6,
              tension: 0.35,
              pointRadius: 3.4,
              pointBackgroundColor: '#10b981',
              pointBorderColor: '#ffffff',
              pointBorderWidth: 1.5,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: '#0e1840', padding: 10, cornerRadius: 9 },
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#64748b' } },
            y: { min: 0, max: 130, ticks: { stepSize: 25, font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' }, grid: { color: '#f1f5f9' }, border: { display: false } },
          },
        },
      });
    }

    // Chart B: Regional Activity Comparison
    const c2 = document.getElementById('spRegCanvas');
    if (c2) {
      destroyChart('reg');
      const labels = state.lang === 'bm'
        ? ['Utara', 'Tengah', 'Selatan', 'Timur', 'Pesisir']
        : ['North', 'Central', 'South', 'East', 'Coastal'];
      const valPlugin = {
        id: 'regBarVals',
        afterDatasetsDraw(chart) {
          const { ctx: c } = chart;
          const meta = chart.getDatasetMeta(0);
          c.save();
          c.font = `700 11px ${CHART_FONT}`;
          c.textAlign = 'center';
          c.textBaseline = 'top';
          meta.data.forEach((bar, i) => {
            c.fillStyle = '#ffffff';
            c.fillText(String(s.regions[i]), bar.x, bar.y + 8);
          });
          c.restore();
        },
      };
      chartInstances.reg = new window.Chart(c2.getContext('2d'), {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: state.lang === 'bm' ? 'Kes Direkod' : 'Cases Logged',
              data: s.regions,
              backgroundColor: ['#1b2a80', '#2563eb', '#3b82f6', '#0ea5e9', '#38bdf8'],
              borderRadius: { topLeft: 6, topRight: 6 },
              borderSkipped: 'bottom',
              barPercentage: 0.58,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: '#0e1840', padding: 10, cornerRadius: 9 },
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 11, weight: '600' }, color: '#475569' } },
            y: { min: 0, max: 350, ticks: { stepSize: 70, font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' }, grid: { color: '#f1f5f9' }, border: { display: false } },
          },
        },
        plugins: [valPlugin],
      });
    }

    // Chart C: Category Doughnut
    const c3 = document.getElementById('spCatCanvas');
    if (c3) {
      destroyChart('cat');
      chartInstances.cat = new window.Chart(c3.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: ['Type A', 'Type B', 'Type C', 'Type D', 'Type E'],
          datasets: [
            {
              data: s.categories,
              backgroundColor: ['#2563eb', '#e11d48', '#8b5cf6', '#10b981', '#38bdf8'],
              borderColor: '#ffffff',
              borderWidth: 3,
              hoverOffset: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '64%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0e1840',
              padding: 10,
              cornerRadius: 9,
              callbacks: { label: (c) => ` ${c.label}: ${c.parsed}%` },
            },
          },
        },
      });
    }

    // Chart D: Monthly Asset Valuation (RM Millions)
    const c4 = document.getElementById('spAssetCanvas');
    if (c4) {
      destroyChart('asset');
      chartInstances.asset = new window.Chart(c4.getContext('2d'), {
        type: 'bar',
        data: {
          labels: MONTHS,
          datasets: [
            {
              label: state.lang === 'bm' ? 'Nilai Aset' : 'Asset Value',
              data: s.assetMonthly,
              backgroundColor: '#10b981',
              hoverBackgroundColor: '#059669',
              borderRadius: { topLeft: 5, topRight: 5 },
              borderSkipped: 'bottom',
              barPercentage: 0.65,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0e1840',
              padding: 10,
              cornerRadius: 9,
              callbacks: { label: (c) => ` RM ${c.parsed.y.toFixed(2)}M` },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#64748b' } },
            y: { min: 0, max: 3, ticks: { stepSize: 1, callback: (v) => `RM ${v}M`, font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' }, grid: { color: '#f1f5f9' }, border: { display: false } },
          },
        },
      });
    }
  }

  /* ==================== LEAFLET GEOSPATIAL RADAR MAP ==================== */
  const TILE_CONFIGS = {
    satellite: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', sub: 'abc' },
    hybrid: { url: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', sub: ['0', '1', '2', '3'] },
    terrain: { url: 'https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', sub: ['0', '1', '2', '3'] },
  };

  let leafMap = null, leafTiles = null, leafOverlays = null, leafMeasure = null;

  function initRadarMap() {
    const el = document.getElementById('spRadarMap');
    if (!el || typeof window.L === 'undefined') return;
    const L = window.L;
    leafMap = L.map(el, { center: [4.596, 101.095], zoom: 13, attributionControl: false });
    leafOverlays = L.layerGroup().addTo(leafMap);
    leafMeasure = L.layerGroup().addTo(leafMap);
    setBasemap(state.basemap);

    const pts = RADAR_SECTORS.map((s) => s.pos);
    leafMap.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 14 });

    leafMap.on('click', (e) => {
      if (!state.measureMode) return;
      state.measurePts = state.measurePts.length >= 2 ? [e.latlng] : [...state.measurePts, e.latlng];
      updateMeasure();
    });

    updateRadarOverlays();
    setTimeout(() => {
      if (leafMap) leafMap.invalidateSize();
    }, 100);
  }

  function setBasemap(key) {
    if (!leafMap || typeof window.L === 'undefined') return;
    const cfg = TILE_CONFIGS[key] || TILE_CONFIGS.satellite;
    if (leafTiles) leafMap.removeLayer(leafTiles);
    leafTiles = window.L.tileLayer(cfg.url, { subdomains: cfg.sub, maxZoom: 18 }).addTo(leafMap);
  }

  function updateMeasure() {
    const out = document.getElementById('spMeasureReadout');
    if (out) out.style.display = state.measureMode ? 'inline-flex' : 'none';
    if (!leafMeasure || typeof window.L === 'undefined') return;
    const L = window.L;
    leafMeasure.clearLayers();
    if (!state.measureMode) return;
    state.measurePts.forEach((pt) => {
      L.circleMarker(pt, { radius: 6, color: '#ffffff', weight: 2, fillColor: '#f59e0b', fillOpacity: 1 }).addTo(leafMeasure);
    });
    if (state.measurePts.length === 2) {
      L.polyline(state.measurePts, { color: '#fbbf24', weight: 3, dashArray: '7 5' }).addTo(leafMeasure);
      const d = Math.round(leafMap.distance(state.measurePts[0], state.measurePts[1]));
      if (out) out.textContent = d >= 1000 ? `${(d / 1000).toFixed(2)} km` : `${d} m`;
    } else if (out) {
      out.textContent = state.lang === 'bm' ? 'Klik 2 titik di peta' : 'Click 2 points on map';
    }
  }

  function updateRadarOverlays() {
    if (!leafOverlays || typeof window.L === 'undefined') return;
    const L = window.L;
    leafOverlays.clearLayers();

    RADAR_SECTORS.forEach((sec) => {
      const isSel = sec.id === state.selectedSectorId;
      L.circle(sec.pos, {
        radius: sec.radius,
        color: isSel ? '#ffffff' : sec.color,
        weight: isSel ? 2.5 : 1.5,
        dashArray: '6 5',
        fillColor: sec.color,
        fillOpacity: isSel ? 0.34 : 0.2,
      })
        .on('click', () => {
          if (state.measureMode) return;
          state.selectedSectorId = sec.id;
          updateRadarOverlays();
          renderRadarStrip();
        })
        .addTo(leafOverlays);

      L.circleMarker(sec.pos, {
        radius: isSel ? 8 : 6,
        color: '#ffffff',
        weight: 2,
        fillColor: sec.color,
        fillOpacity: 1,
      })
        .bindTooltip(`${sec.name} · ${sec.level}`, { permanent: true, direction: 'top', offset: [0, -8], className: 'sp-sector-label' })
        .on('click', () => {
          if (state.measureMode) return;
          state.selectedSectorId = sec.id;
          updateRadarOverlays();
          renderRadarStrip();
        })
        .addTo(leafOverlays);
    });
  }

  function renderRadarStrip() {
    const strip = document.getElementById('spSectorStrip');
    if (!strip) return;
    strip.innerHTML = RADAR_SECTORS.map((sec) => `
      <button type="button" class="sp-sector-btn ${sec.id === state.selectedSectorId ? 'is-active' : ''}" data-pick-sector="${sec.id}">
        <span class="sp-sector-btn-top">
          <i class="dot" style="background:${sec.color};"></i>
          <span>${sec.name}</span>
        </span>
        <span class="sp-sector-btn-meta">${sec.level} · ${sec.alerts}</span>
      </button>
    `).join('');

    strip.querySelectorAll('[data-pick-sector]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSectorId = btn.getAttribute('data-pick-sector');
        const sec = RADAR_SECTORS.find((x) => x.id === state.selectedSectorId);
        if (sec && leafMap) leafMap.panTo(sec.pos, { animate: true });
        updateRadarOverlays();
        renderRadarStrip();
      });
    });
  }

  /* ==================== INTERACTIVE NETWORK LINK ANALYSIS ==================== */
  function renderLinkGraph() {
    const stage = document.getElementById('spLinkStage');
    const panel = document.getElementById('spEntityPanel');
    if (!stage) return;

    const nodeMap = Object.fromEntries(LINK_NODES.map((n) => [n.id, n]));
    const active = nodeMap[state.selectedEntityId] || LINK_NODES[0];

    stage.innerHTML = `
      <svg viewBox="0 0 520 360" style="transform:scale(${state.linkZoom});">
        ${LINK_EDGES.map((e) => {
          const a = nodeMap[e.from];
          const b = nodeMap[e.to];
          const isLit = e.from === active.id || e.to === active.id;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          return `
            <g>
              <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
                stroke="${isLit ? '#38bdf8' : '#3b82f6'}"
                stroke-width="${isLit ? 2.8 : 1.6}"
                stroke-dasharray="${e.dashed ? '6 4' : ''}"
                opacity="${isLit ? 0.95 : 0.45}"/>
              <rect x="${mx - 48}" y="${my - 9}" width="96" height="17" rx="5" fill="#0f172a" stroke="${isLit ? '#38bdf8' : '#1e293b'}" stroke-width="1"/>
              <text x="${mx}" y="${my + 3}" text-anchor="middle" font-size="8.5" font-weight="600" fill="${isLit ? '#e0f2fe' : '#94a3b8'}">${pick(e.label)}</text>
            </g>
          `;
        }).join('')}

        ${LINK_NODES.map((n) => {
          const isSel = n.id === active.id;
          const lblY = n.id === 'E1' ? n.y - 34 : n.y + 36;
          return `
            <g data-link-node="${n.id}" style="cursor:pointer;">
              ${isSel ? `<circle cx="${n.x}" cy="${n.y}" r="29" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>` : ''}
              <circle cx="${n.x}" cy="${n.y}" r="22" fill="${n.color}" stroke="#ffffff" stroke-width="${isSel ? 3 : 1.8}"/>
              <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${n.id}</text>
              <text x="${n.x}" y="${lblY}" text-anchor="middle" font-size="10" font-weight="700" fill="#e2e8f0">${n.code}</text>
            </g>
          `;
        }).join('')}
      </svg>
    `;

    stage.querySelectorAll('[data-link-node]').forEach((g) => {
      g.addEventListener('click', () => {
        state.selectedEntityId = g.getAttribute('data-link-node');
        renderLinkGraph();
      });
    });

    if (panel) {
      const linksCount = LINK_EDGES.filter((e) => e.from === active.id || e.to === active.id).length;
      panel.innerHTML = `
        <div>
          <strong>${active.code} (${active.id})</strong>
          <small>${pick(active.role)}</small>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="sp-chip ${active.risk === 'High' ? 'rose' : 'amber'}">${state.lang === 'bm' ? 'Risiko' : 'Risk'}: ${active.risk}</span>
          <span class="sp-chip sky">${linksCount} ${state.lang === 'bm' ? 'Pautan' : 'Links'}</span>
        </div>
      `;
    }
  }

  function renderModules() {
    const el = document.getElementById('spModuleGroups');
    if (!el) return;
    el.innerHTML = MODULE_GROUPS.map((g) => `
      <div class="sp-group-card">
        <div class="sp-group-head">
          <h3>${pick(g.title)}</h3>
          <span class="sp-chip royal">${g.badge} ${state.lang === 'bm' ? 'Modul' : 'Modules'}</span>
        </div>
        <div class="sp-mod-list">
          ${g.items.map((it) => `
            <div class="sp-mod-item">
              <span class="sp-mod-ico"><i class="${it.icon}"></i></span>
              <div>
                <strong>${pick(it.name)}</strong>
                <p>${pick(it.desc)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  /* ==================== EVENTS ==================== */
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.getAttribute('data-lang-btn');
      applyTranslations();
    });
  });

  document.querySelectorAll('[data-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.scenario = btn.getAttribute('data-scenario');
      document.querySelectorAll('[data-scenario]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderAll();
    });
  });

  document.querySelectorAll('[data-basemap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.basemap = btn.getAttribute('data-basemap');
      document.querySelectorAll('[data-basemap]').forEach((b) => b.classList.toggle('is-active', b === btn));
      setBasemap(state.basemap);
    });
  });

  document.getElementById('spMeasureBtn')?.addEventListener('click', (e) => {
    state.measureMode = !state.measureMode;
    state.measurePts = [];
    e.currentTarget.classList.toggle('is-active', state.measureMode);
    updateMeasure();
  });

  document.getElementById('spLinkZoomIn')?.addEventListener('click', () => {
    state.linkZoom = Math.min(1.35, +(state.linkZoom + 0.12).toFixed(2));
    renderLinkGraph();
  });
  document.getElementById('spLinkZoomOut')?.addEventListener('click', () => {
    state.linkZoom = Math.max(0.76, +(state.linkZoom - 0.12).toFixed(2));
    renderLinkGraph();
  });
  document.getElementById('spLinkReset')?.addEventListener('click', () => {
    state.linkZoom = 1;
    renderLinkGraph();
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'bm') state.lang = 'bm';

  initRadarMap();
  applyTranslations();
})();
