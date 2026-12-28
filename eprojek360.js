/* ============================================================================
   eProjek360 — Single-Page System Showcase Engine
   Interactive Executive Dashboard, Live SVG Graphs, Real-Time 3D Orbit Canvas
   Map, and Concise 9-Module Overview (excludes Tadbir & Sistem).
   100% synthetic demo data — zero real agency, site, or officer records.
   ============================================================================ */

(function () {
  'use strict';

  const I18N = {
    en: {
      'nav.back': 'back to portfolio',
      'nav.sub': 'System Showcase',
      'nav.dashboard': 'Dashboard & Graphs',
      'nav.map3d': '3D Map',
      'nav.modules': 'Modules',
      'nav.safe': 'Simulated Data',
      'hero.kicker': 'INTEGRATED PROJECT MANAGEMENT PLATFORM • SUMMARY SHOWCASE',
      'hero.title': 'eProjek360 — Executive Dashboard, Live Analytics & 3D GIS Terrain',
      'hero.desc':
        "A concise interactive showcase of the platform's core operational architecture — spanning progress analytics, EVM budget tracking, WBS scheduling, an interactive 3D terrain map, and all 9 operational modules using 100% synthetic demo data with zero confidential information exposed.",
      'hero.stat1Label': 'Operational Modules',
      'hero.stat1Sub': '4 core groups (Tadbir & Sistem excluded)',
      'hero.stat2Label': 'Simulated Site Grid',
      'hero.stat2Sub': '10 interactive 3D plots',
      'hero.stat3Label': 'Analytics Engine',
      'hero.stat3Sub': 'S-Curve, CPI/SPI & Gantt',
      'hero.stat4Label': 'Language Support',
      'hero.stat4Sub': 'Full bilingual interface',
      'dash.kicker': '01 • EXECUTIVE DASHBOARD & GRAPHS',
      'dash.title': 'Real-Time Progress, S-Curve & EVM Analytics',
      'dash.scenM6': 'Month 6 (Mid-Build)',
      'dash.scenM9': 'Month 9 (Near-Complete)',
      'dash.scenM12': 'Month 12 (Handover)',
      'dash.scurveTitle': 'Weighted S-Curve (Baseline vs Actual vs Forecast)',
      'dash.scurveSub': 'Hover or click any month node to inspect simulated progress values.',
      'dash.legPlan': 'Planned Baseline',
      'dash.legAct': 'Verified Actual',
      'dash.legFore': 'Forecast',
      'dash.evmTitle': 'EVM Budget vs Actual by Work Package (RM)',
      'dash.evmSub': 'Simulated allocation vs certified spend across WBS 01–06.',
      'dash.legBudget': 'Planned Budget',
      'dash.legSpent': 'Actual Certified',
      'dash.ganttTitle': 'WBS Schedule & Critical Path (CPM) Snapshot',
      'dash.ganttSub': '12-month baseline timeline (ΣW = 100.0%) with toggleable CPM highlight.',
      'dash.btnBase': 'Baseline',
      'dash.btnCpm': 'Highlight CPM',
      'map.kicker': '02 • INTERACTIVE 3D GIS TERRAIN MAP',
      'map.title': 'Simulated 50-Hectare 3D Plot & Infrastructure View',
      'map.camIso': '3D Isometric',
      'map.camTop': '2D Top-Down',
      'map.camLow': 'Low Flyover',
      'map.spin': 'Auto-Orbit',
      'map.layPlots': 'Plots P1–P10',
      'map.layCanals': 'Irrigation Canals',
      'map.layRoads': 'Farm Roads',
      'map.layIot': 'IoT Towers',
      'map.hint': 'Drag to rotate • Click a plot',
      'mod.kicker': '03 • SYSTEM ARCHITECTURE (EXCLUDING TADBIR & SISTEM)',
      'mod.title': 'All 9 Operational Modules at a Glance',
      'mod.excludedNote': 'Tadbir & Sistem Excluded',
      'foot.note':
        "All charts, 3D geometry, and figures shown on this page are 100% synthetic demo data representing eProjek360's architecture. No client or agency records are exposed.",
      'foot.cta': 'book a call →',
    },
    bm: {
      'nav.back': 'kembali ke portfolio',
      'nav.sub': 'Paparan Sistem',
      'nav.dashboard': 'Dashboard & Graf',
      'nav.map3d': 'Peta 3D',
      'nav.modules': 'Modul',
      'nav.safe': 'Data Simulasi',
      'hero.kicker': 'SISTEM PENGURUSAN PROJEK BERSEPADU • PAPARAN RINGKAS',
      'hero.title': 'eProjek360 — Dashboard Eksekutif, Analitik & Peta GIS 3D',
      'hero.desc':
        'Halaman ringkas interaktif yang memaparkan seni bina teras eProjek360 — merangkumi graf kemajuan, analitik kos EVM, jadual WBS, peta rupa bumi 3D interaktif dan 9 modul operasi menggunakan 100% data simulasi tanpa sebarang maklumat sulit.',
      'hero.stat1Label': 'Modul Operasi',
      'hero.stat1Sub': '4 kumpulan teras (tanpa Tadbir & Sistem)',
      'hero.stat2Label': 'Grid Tapak Simulasi',
      'hero.stat2Sub': '10 plot 3D interaktif',
      'hero.stat3Label': 'Enjin Analitik',
      'hero.stat3Sub': 'Keluk-S, CPI/SPI & Gantt',
      'hero.stat4Label': 'Sokongan Bahasa',
      'hero.stat4Sub': 'Antaramuka dwibahasa penuh',
      'dash.kicker': '01 • DASHBOARD EKSEKUTIF & GRAF',
      'dash.title': 'Kemajuan Masa Nyata, Keluk-S & Analitik EVM',
      'dash.scenM6': 'Bulan 6 (Pertengahan)',
      'dash.scenM9': 'Bulan 9 (Hampir Siap)',
      'dash.scenM12': 'Bulan 12 (Penyerahan)',
      'dash.scurveTitle': 'Keluk-S Berwajaran (Baseline vs Sebenar vs Unjuran)',
      'dash.scurveSub': 'Halakan tetikus atau klik mana-mana bulan untuk melihat bacaan simulasi.',
      'dash.legPlan': 'Baseline Dirancang',
      'dash.legAct': 'Kemajuan Disahkan',
      'dash.legFore': 'Unjuran Siap',
      'dash.evmTitle': 'Bajet vs Belanja EVM Mengikut Pakej Kerja (RM)',
      'dash.evmSub': 'Peruntukan simulasi berbanding perbelanjaan disahkan bagi WBS 01–06.',
      'dash.legBudget': 'Bajet Dirancang',
      'dash.legSpent': 'Belanja Disahkan',
      'dash.ganttTitle': 'Ringkasan Jadual WBS & Laluan Kritikal (CPM)',
      'dash.ganttSub': 'Garis masa baseline 12 bulan (ΣW = 100.0%) dengan sorotan CPM.',
      'dash.btnBase': 'Baseline',
      'dash.btnCpm': 'Serlah CPM',
      'map.kicker': '02 • PETA RUPA BUMI GIS 3D INTERAKTIF',
      'map.title': 'Paparan 3D Plot 50 Hektar & Infrastruktur (Simulasi)',
      'map.camIso': '3D Isometrik',
      'map.camTop': '2D Atas',
      'map.camLow': 'Terbang Rendah',
      'map.spin': 'Pusing Auto',
      'map.layPlots': 'Plot P1–P10',
      'map.layCanals': 'Saliran & Parit',
      'map.layRoads': 'Jalan Ladang',
      'map.layIot': 'Menara IoT',
      'map.hint': 'Seret untuk pusing • Klik plot',
      'mod.kicker': '03 • SENI BINA SISTEM (TANPA TADBIR & SISTEM)',
      'mod.title': 'Ringkasan Semua 9 Modul Operasi',
      'mod.excludedNote': 'Tadbir & Sistem Dikecualikan',
      'foot.note':
        'Semua graf, model 3D dan angka di halaman ini adalah 100% data simulasi bagi memaparkan keupayaan eProjek360 tanpa mendedahkan maklumat sebenar.',
      'foot.cta': 'hubungi saya →',
    },
  };

  // All 9 operational modules across 4 groups — Tadbir & Sistem strictly excluded
  const MODULE_GROUPS = [
    {
      title: { en: 'Main', bm: 'Utama' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-chart-pie',
          name: { en: 'Executive Dashboard & 3D', bm: 'Dashboard & 3D' },
          desc: {
            en: 'Unified executive cockpit combining weighted S-Curve progress, schedule variance KPIs, and an interactive 3D site overview.',
            bm: 'Kokpit eksekutif bersepadu menggabungkan kemajuan Keluk-S berwajaran, KPI varians jadual dan pratonton tapak 3D interaktif.',
          },
        },
        {
          icon: 'fa-solid fa-stamp',
          name: { en: 'Approvals & Budget Release', bm: 'Kelulusan & Bajet' },
          desc: {
            en: 'Multi-tier role-based review pipeline (Submit → Verify → Digital Sign-Off → Budget Release) with structured return-and-resubmit tracking.',
            bm: 'Aliran kelulusan berperingkat mengikut peranan (Hantar → Semak → Tandatangan Digital → Pelepasan Bajet) berserta rekod hantar semula.',
          },
        },
      ],
    },
    {
      title: { en: 'Planning', bm: 'Perancangan' },
      badge: '03',
      items: [
        {
          icon: 'fa-solid fa-briefcase',
          name: { en: 'Portfolio & Industry Templates', bm: 'Portfolio & Template' },
          desc: {
            en: 'Multi-project portfolio overview powered by 4 reusable industry templates (Smart Agriculture, Construction, Engineering, IT Delivery).',
            bm: 'Paparan portfolio pelbagai projek disokong oleh 4 template industri boleh guna semula (Pertanian, Pembinaan, Kejuruteraan, IT).',
          },
        },
        {
          icon: 'fa-solid fa-bars-staggered',
          name: { en: 'WBS, Gantt & Milestones', bm: 'WBS, Gantt & Milestone' },
          desc: {
            en: '100% weighted Work Breakdown Structure with locked baseline ghosts, Critical Path Method (CPM) highlights, and milestone gating.',
            bm: 'Struktur Pecahan Kerja berwajaran 100% dengan baseline terkunci, sorotan Laluan Kritikal (CPM) dan kawalan milestone utama.',
          },
        },
        {
          icon: 'fa-solid fa-table-columns',
          name: { en: 'Tasks & Schedule Calendar', bm: 'Tugasan & Kalendar' },
          desc: {
            en: 'Kanban board, structured list, and monthly calendar synchronizing field tasks across Draft, In Progress, Review, and Approved stages.',
            bm: 'Papan Kanban, senarai berstruktur dan kalendar bulanan yang menyelaraskan tugasan tapak merentas setiap peringkat kelulusan.',
          },
        },
      ],
    },
    {
      title: { en: 'Field & GIS', bm: 'Tapak & GIS' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-clipboard-check',
          name: { en: 'Site Reports & Field Media', bm: 'Laporan Tapak & Foto' },
          desc: {
            en: 'Offline-first PWA daily site logs capturing weather, crew, machinery, geotagged photos, and SHA-256 integrity hashes.',
            bm: 'Laporan harian tapak PWA mod offline merekod cuaca, tenaga kerja, jentera, foto bergeotag dan checksum SHA-256.',
          },
        },
        {
          icon: 'fa-solid fa-earth-asia',
          name: { en: 'GIS Map & 3D Terrain', bm: 'Peta GIS & Tapak 3D' },
          desc: {
            en: 'Split 2D/3D geospatial monitoring with toggleable plot polygons, drainage canals, access roads, and IoT telemetry towers.',
            bm: 'Pemantauan spatial 2D/3D dengan kawalan lapisan poligon plot, rangkaian saliran, jalan ladang dan menara telemetri IoT.',
          },
        },
      ],
    },
    {
      title: { en: 'Cost & Assets', bm: 'Kos & Sumber' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-wallet',
          name: { en: 'Budget, BQ & Contracts', bm: 'Bajet, BQ & Kontrak' },
          desc: {
            en: 'Earned Value Management (CPI/SPI) analytics paired with searchable Bill of Quantities (BQ) and IPC/PO/VO contract tracking.',
            bm: 'Analitik Nilai Diperoleh (EVM — CPI/SPI) digabungkan dengan Senarai Kuantiti (BQ) serta penjejakan kontrak IPC/PO/VO.',
          },
        },
        {
          icon: 'fa-solid fa-tractor',
          name: { en: 'Resources, Fleet & Stock', bm: 'Sumber & Jentera' },
          desc: {
            en: 'Machinery and field-crew utilization monitoring with 90% overload alerts plus real-time site material reorder tracking.',
            bm: 'Pemantauan penggunaan jentera dan pasukan dengan amaran beban lampau 90% serta kawalan stok bahan binaan tapak.',
          },
        },
      ],
    },
  ];

  // Synthetic scenarios for interactive Dashboard & Graphs
  const SCENARIOS = {
    m6: {
      monthIdx: 5,
      planned: 66.0,
      actual: 64.5,
      cpi: 1.04,
      spi: 0.98,
      spentM: 3.13,
      budgetM: 5.0,
      actualSeries: [4, 10, 21, 34, 49, 64.5],
      wbsActual: [100, 94, 66, 52, 28, 0],
      evmSpent: [485, 1060, 890, 440, 210, 45], // in RM thousands
    },
    m9: {
      monthIdx: 8,
      planned: 92.0,
      actual: 90.8,
      cpi: 1.03,
      spi: 0.99,
      spentM: 4.38,
      budgetM: 5.0,
      actualSeries: [4, 10, 21, 34, 49, 64.5, 76, 84, 90.8],
      wbsActual: [100, 100, 96, 90, 78, 35],
      evmSpent: [495, 1130, 1390, 770, 510, 85],
    },
    m12: {
      monthIdx: 11,
      planned: 100.0,
      actual: 100.0,
      cpi: 1.05,
      spi: 1.0,
      spentM: 4.76,
      budgetM: 5.0,
      actualSeries: [4, 10, 21, 34, 49, 64.5, 76, 84, 90.8, 95, 98.5, 100],
      wbsActual: [100, 100, 100, 100, 100, 100],
      evmSpent: [495, 1120, 1410, 810, 625, 300],
    },
  };

  const PLANNED_SERIES = [4, 11, 22, 36, 51, 66, 78, 86, 92, 96, 99, 100];

  const WBS_BASE = [
    { code: '01.0', name: { en: 'Preliminaries & Survey', bm: 'Kerja Awalan & Ukur' }, weight: 10, start: 1, dur: 2, budgetK: 500, cpm: false },
    { code: '02.0', name: { en: '50-Ha Land Levelling', bm: 'Perataan Tanah 50 Ha' }, weight: 22, start: 2, dur: 4, budgetK: 1150, cpm: true },
    { code: '03.0', name: { en: 'Drainage & Sluice Gates', bm: 'Saliran & Pintu Air' }, weight: 26, start: 4, dur: 4, budgetK: 1450, cpm: true },
    { code: '04.0', name: { en: 'Farm Access Roads', bm: 'Jalan Akses Ladang' }, weight: 16, start: 5, dur: 4, budgetK: 850, cpm: false },
    { code: '05.0', name: { en: 'IoT Towers & Telemetry', bm: 'Menara IoT & Telemetri' }, weight: 16, start: 7, dur: 4, budgetK: 700, cpm: true },
    { code: '06.0', name: { en: 'Testing & Handover', bm: 'Pengujian & Penyerahan' }, weight: 10, start: 10, dur: 3, budgetK: 350, cpm: true },
  ];

  // Simulated 10-Plot 3D Grid (zero real coordinates)
  const PLOTS_3D = [
    { id: 'P1', zone: 'Zone A', gx: -2, gz: -0.75, pct: 96, ha: 5.0, drainage: 'Complete', iot: 2, elev: '+2.4m' },
    { id: 'P2', zone: 'Zone A', gx: -1, gz: -0.75, pct: 92, ha: 5.0, drainage: 'Complete', iot: 2, elev: '+2.3m' },
    { id: 'P3', zone: 'Zone B', gx: 0, gz: -0.75, pct: 80, ha: 5.0, drainage: 'In Progress', iot: 2, elev: '+2.1m' },
    { id: 'P4', zone: 'Zone B', gx: 1, gz: -0.75, pct: 72, ha: 5.0, drainage: 'In Progress', iot: 1, elev: '+2.0m' },
    { id: 'P5', zone: 'Zone C', gx: 2, gz: -0.75, pct: 64, ha: 5.0, drainage: 'In Progress', iot: 2, elev: '+1.9m' },
    { id: 'P6', zone: 'Zone C', gx: -2, gz: 0.75, pct: 58, ha: 5.0, drainage: 'Scheduled', iot: 1, elev: '+1.8m' },
    { id: 'P7', zone: 'Zone D', gx: -1, gz: 0.75, pct: 50, ha: 5.0, drainage: 'Scheduled', iot: 1, elev: '+1.7m' },
    { id: 'P8', zone: 'Zone D', gx: 0, gz: 0.75, pct: 45, ha: 5.0, drainage: 'Scheduled', iot: 1, elev: '+1.6m' },
    { id: 'P9', zone: 'Zone E', gx: 1, gz: 0.75, pct: 34, ha: 5.0, drainage: 'Planned', iot: 0, elev: '+1.5m' },
    { id: 'P10', zone: 'Zone E', gx: 2, gz: 0.75, pct: 28, ha: 5.0, drainage: 'Planned', iot: 0, elev: '+1.4m' },
  ];

  const state = {
    lang: 'en',
    scenario: 'm6',
    showBaseline: true,
    highlightCpm: false,
    selectedPlotId: 'P3',
    layers: { plots: true, canals: true, roads: true, iot: true },
    cam: { yaw: -0.62, pitch: 0.68, zoom: 1.0, autoSpin: false },
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const pick = (obj) => obj[state.lang] || obj.en;

  /* ==================== I18N SYNC ==================== */
  function applyTranslations() {
    document.documentElement.setAttribute('lang', state.lang === 'bm' ? 'ms' : 'en');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === state.lang);
    });
    renderDashboard();
    renderModules();
    renderPlotInspector();
  }

  /* ==================== DASHBOARD & GRAPHS ==================== */
  function renderDashboard() {
    const s = SCENARIOS[state.scenario];
    const variance = +(s.actual - s.planned).toFixed(1);

    // 1. KPI Grid
    const kpiGrid = document.getElementById('epKpiGrid');
    if (kpiGrid) {
      kpiGrid.innerHTML = `
        <div class="ep-kpi highlight">
          <div class="ep-kpi-lbl">${state.lang === 'bm' ? 'Kemajuan Disahkan' : 'Verified Progress'}</div>
          <div class="ep-kpi-val">${s.actual.toFixed(1)}%</div>
          <div class="ep-kpi-sub">${state.lang === 'bm' ? 'Baseline dirancang' : 'Planned baseline'}: ${s.planned.toFixed(1)}%</div>
        </div>
        <div class="ep-kpi">
          <div class="ep-kpi-lbl">${state.lang === 'bm' ? 'Varians Jadual' : 'Schedule Variance'}</div>
          <div class="ep-kpi-val" style="color:${variance >= 0 ? '#059669' : '#d97706'};">${variance >= 0 ? '+' : ''}${variance}%</div>
          <div class="ep-kpi-sub">${variance >= 0 ? (state.lang === 'bm' ? 'Tepat / Mendahului' : 'On or ahead of plan') : (state.lang === 'bm' ? 'Dalam julat kawalan' : 'Within tolerance band')}</div>
        </div>
        <div class="ep-kpi">
          <div class="ep-kpi-lbl">${state.lang === 'bm' ? 'Indeks Kos & Jadual' : 'EVM Indices (CPI / SPI)'}</div>
          <div class="ep-kpi-val" style="color:#0f766e;">${s.cpi.toFixed(2)} / ${s.spi.toFixed(2)}</div>
          <div class="ep-kpi-sub">${state.lang === 'bm' ? 'Cekap kos (> 1.00)' : 'Cost-efficient (> 1.00)'}</div>
        </div>
        <div class="ep-kpi">
          <div class="ep-kpi-lbl">${state.lang === 'bm' ? 'Belanja Simulasi' : 'Simulated Certified Spend'}</div>
          <div class="ep-kpi-val">RM ${s.spentM.toFixed(2)}M</div>
          <div class="ep-kpi-sub">${Math.round((s.spentM / s.budgetM) * 100)}% ${state.lang === 'bm' ? 'drp RM 5.00M' : 'of RM 5.00M demo cap'}</div>
        </div>
      `;
    }

    // 2. S-Curve SVG
    const scurveEl = document.getElementById('epScurveChart');
    const readout = document.getElementById('epScurveReadout');
    if (readout) readout.textContent = `M${s.monthIdx + 1}: ${s.actual.toFixed(1)}%`;

    if (scurveEl) {
      const W = 540, H = 220, padL = 36, padR = 14, padT = 16, padB = 26;
      const xAt = (i) => padL + (i / 11) * (W - padL - padR);
      const yAt = (v) => padT + (1 - v / 100) * (H - padT - padB);
      const pts = (arr) => arr.map((v, i) => (v == null ? null : `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`)).filter(Boolean).join(' ');

      const forecastSeries = PLANNED_SERIES.map((pv, i) => {
        if (i < s.monthIdx) return null;
        if (i === s.monthIdx) return s.actual;
        return Math.min(100, +(pv - (s.planned - s.actual) * (1 - (i - s.monthIdx) / Math.max(1, 11 - s.monthIdx))).toFixed(1));
      });

      const areaPath =
        `M ${xAt(0)},${yAt(0)} ` +
        s.actualSeries.map((v, i) => `L ${xAt(i)},${yAt(v)}`).join(' ') +
        ` L ${xAt(s.actualSeries.length - 1)},${yAt(0)} Z`;

      scurveEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
          <defs>
            <linearGradient id="epCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${[0, 25, 50, 75, 100].map((tick) => `
            <line x1="${padL}" y1="${yAt(tick)}" x2="${W - padR}" y2="${yAt(tick)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
            <text x="${padL - 7}" y="${yAt(tick) + 4}" text-anchor="end" font-size="10" fill="#64748b">${tick}%</text>
          `).join('')}
          ${PLANNED_SERIES.map((_, i) => `
            <text x="${xAt(i)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="#64748b">M${i + 1}</text>
          `).join('')}
          <path d="${areaPath}" fill="url(#epCurveFill)"/>
          <polyline fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4" points="${pts(PLANNED_SERIES)}"/>
          <polyline fill="none" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="3 3" points="${pts(forecastSeries)}"/>
          <polyline fill="none" stroke="#059669" stroke-width="3" points="${pts(s.actualSeries)}"/>
          ${s.actualSeries.map((v, i) => `
            <circle class="ep-curve-node" data-m="${i + 1}" data-val="${v}" data-plan="${PLANNED_SERIES[i]}"
              cx="${xAt(i)}" cy="${yAt(v)}" r="4.8" fill="#059669" stroke="#ffffff" stroke-width="1.8" style="cursor:pointer;"/>
          `).join('')}
        </svg>
      `;

      scurveEl.querySelectorAll('.ep-curve-node').forEach((node) => {
        const showNode = () => {
          if (readout) {
            readout.textContent = `M${node.dataset.m}: ${node.dataset.val}% (Plan ${node.dataset.plan}%)`;
          }
        };
        node.addEventListener('mouseenter', showNode);
        node.addEventListener('click', showNode);
      });
    }

    // 3. EVM Bar Chart SVG
    const evmEl = document.getElementById('epEvmChart');
    const evmBadge = document.getElementById('epEvmBadge');
    if (evmBadge) evmBadge.textContent = `CPI ${s.cpi.toFixed(2)} • SPI ${s.spi.toFixed(2)}`;

    if (evmEl) {
      const W = 540, H = 220, padL = 44, padR = 14, padT = 16, padB = 30;
      const maxK = 1600;
      const yAt = (v) => padT + (1 - v / maxK) * (H - padT - padB);
      const slotW = (W - padL - padR) / WBS_BASE.length;

      evmEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
          ${[0, 400, 800, 1200, 1600].map((tk) => `
            <line x1="${padL}" y1="${yAt(tk)}" x2="${W - padR}" y2="${yAt(tk)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
            <text x="${padL - 7}" y="${yAt(tk) + 4}" text-anchor="end" font-size="9.5" fill="#64748b">${tk === 0 ? '0' : (tk / 1000).toFixed(1) + 'M'}</text>
          `).join('')}
          ${WBS_BASE.map((w, i) => {
            const cx = padL + i * slotW + slotW / 2;
            const bw = 20;
            const spentK = s.evmSpent[i];
            const hBud = yAt(0) - yAt(w.budgetK);
            const hSpt = yAt(0) - yAt(spentK);
            return `
              <g>
                <rect x="${cx - bw - 2}" y="${yAt(w.budgetK)}" width="${bw}" height="${hBud}" rx="4" fill="#cbd5e1"/>
                <rect x="${cx + 2}" y="${yAt(spentK)}" width="${bw}" height="${hSpt}" rx="4" fill="#0d9488"/>
                <text x="${cx}" y="${H - 9}" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">${w.code}</text>
                <title>${pick(w.name)} — Budget RM ${w.budgetK}k | Actual RM ${spentK}k</title>
              </g>
            `;
          }).join('')}
        </svg>
      `;
    }

    // 4. Compact Gantt List
    const ganttEl = document.getElementById('epGanttList');
    if (ganttEl) {
      ganttEl.innerHTML = WBS_BASE.map((w, i) => {
        const pct = s.wbsActual[i];
        const left = ((w.start - 1) / 12) * 100;
        const width = (w.dur / 12) * 100;
        const dim = state.highlightCpm && !w.cpm;
        return `
          <div class="ep-gantt-row ${dim ? 'is-dim' : ''}">
            <div class="ep-gantt-meta">
              <span class="ep-gantt-code">${w.code}</span>
              <span>${pick(w.name)}</span>
              ${w.cpm ? '<span class="ep-cpm-tag">CPM</span>' : ''}
            </div>
            <div class="ep-gantt-track">
              ${state.showBaseline ? `<div class="ep-gantt-base" style="left:${left}%;width:${width}%;"></div>` : ''}
              <div class="ep-gantt-fill ${w.cpm ? 'cpm' : ''}" style="left:${left}%;width:${Math.max(3, width * (pct / 100 || 0.08))}%;"></div>
            </div>
            <strong style="text-align:right;font-variant-numeric:tabular-nums;">${pct}%</strong>
          </div>
        `;
      }).join('');
    }
  }

  /* ==================== MODULES GRID ==================== */
  function renderModules() {
    const container = document.getElementById('epModuleGroups');
    if (!container) return;
    container.innerHTML = MODULE_GROUPS.map((grp) => `
      <div class="ep-group-card">
        <div class="ep-group-head">
          <h3>${pick(grp.title)}</h3>
          <span class="ep-chip teal">${grp.badge} ${state.lang === 'bm' ? 'Modul' : 'Modules'}</span>
        </div>
        <div class="ep-mod-list">
          ${grp.items.map((item) => `
            <div class="ep-mod-item">
              <span class="ep-mod-ico"><i class="${item.icon}"></i></span>
              <div>
                <strong>${pick(item.name)}</strong>
                <p>${pick(item.desc)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  /* ==================== INTERACTIVE 3D TERRAIN ENGINE ==================== */
  const canvas = document.getElementById('ep3dCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let hitPolygons = [];

  function renderPlotInspector() {
    const el = document.getElementById('epPlotInspector');
    if (!el) return;
    const p = PLOTS_3D.find((x) => x.id === state.selectedPlotId) || PLOTS_3D[0];
    el.innerHTML = `
      <div class="ep-insp-head">
        <span class="ep-chip green">${p.zone} • ${p.ha.toFixed(1)} Ha</span>
        <span class="ep-chip slate">${state.lang === 'bm' ? 'Simulasi' : 'Simulated'}</span>
      </div>
      <h3 class="ep-insp-title">Plot ${p.id}</h3>
      <div>
        <div class="ep-insp-row" style="margin-bottom:5px;font-size:13px;">
          <span>${state.lang === 'bm' ? 'Kemajuan Spatial' : 'Spatial Progress'}</span>
          <strong>${p.pct}%</strong>
        </div>
        <div class="ep-bar"><span style="width:${p.pct}%;"></span></div>
      </div>
      <div class="ep-insp-list">
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Status Saliran' : 'Drainage Status'}</span>
          <strong>${p.drainage}</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Aras Simulasi' : 'Simulated Elevation'}</span>
          <strong>${p.elev}</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Nod Menara IoT' : 'IoT Tower Nodes'}</span>
          <strong>${p.iot} ${state.lang === 'bm' ? 'unit' : 'units'}</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Koordinat GPS' : 'GPS Coordinates'}</span>
          <strong style="color:#64748b;">${state.lang === 'bm' ? 'Disembunyikan' : 'Masked (Demo)'}</strong>
        </div>
      </div>
      <div class="ep-plot-pills">
        ${PLOTS_3D.map((pl) => `
          <button type="button" class="ep-plot-pill ${pl.id === state.selectedPlotId ? 'is-active' : ''}" data-pick-plot="${pl.id}">${pl.id}</button>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('[data-pick-plot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedPlotId = btn.getAttribute('data-pick-plot');
        renderPlotInspector();
      });
    });
  }

  function project3D(x, y, z, cw, ch) {
    const cy = Math.cos(state.cam.yaw);
    const sy = Math.sin(state.cam.yaw);
    const cp = Math.cos(state.cam.pitch);
    const sp = Math.sin(state.cam.pitch);

    const rx = x * cy - z * sy;
    const rz = x * sy + z * cy;
    const ry = y * cp - rz * sp;
    const fz = y * sp + rz * cp;

    const fov = 560 * state.cam.zoom;
    const dist = 7.4;
    const scale = fov / Math.max(1.5, dist + fz);
    return {
      x: cw * 0.5 + rx * scale,
      y: ch * 0.54 - ry * scale,
      depth: fz,
      scale,
    };
  }

  function drawPoly(pts, fill, stroke, lineW) {
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineW || 1;
      ctx.stroke();
    }
  }

  function drawBox(cx, cz, sx, sz, h, colors, cw, ch) {
    const hx = sx / 2;
    const hz = sz / 2;
    const base = [
      project3D(cx - hx, 0, cz - hz, cw, ch),
      project3D(cx + hx, 0, cz - hz, cw, ch),
      project3D(cx + hx, 0, cz + hz, cw, ch),
      project3D(cx - hx, 0, cz + hz, cw, ch),
    ];
    const top = [
      project3D(cx - hx, h, cz - hz, cw, ch),
      project3D(cx + hx, h, cz - hz, cw, ch),
      project3D(cx + hx, h, cz + hz, cw, ch),
      project3D(cx - hx, h, cz + hz, cw, ch),
    ];

    // Painter's order for side faces
    const sides = [
      { pts: [base[0], base[1], top[1], top[0]], d: (base[0].depth + base[1].depth) / 2, col: colors.sideA },
      { pts: [base[1], base[2], top[2], top[1]], d: (base[1].depth + base[2].depth) / 2, col: colors.sideB },
      { pts: [base[2], base[3], top[3], top[2]], d: (base[2].depth + base[3].depth) / 2, col: colors.sideA },
      { pts: [base[3], base[0], top[0], top[3]], d: (base[3].depth + base[0].depth) / 2, col: colors.sideB },
    ].sort((a, b) => b.d - a.d);

    sides.forEach((f) => drawPoly(f.pts, f.col, colors.edge, 0.8));
    drawPoly(top, colors.top, colors.topEdge, colors.edgeW || 1.2);
    return top;
  }

  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y;
      const xj = poly[j].x, yj = poly[j].y;
      const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 0.0001) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function render3DScene(now) {
    if (!ctx || !canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(320, Math.round(rect.width));
    const ch = Math.max(280, Math.round(rect.height));
    if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    if (state.cam.autoSpin) {
      state.cam.yaw += 0.0045;
    }

    // Terrain slab base
    drawBox(0, 0, 5.7, 3.1, -0.18, {
      top: '#d1fae5',
      sideA: '#6ee7b7',
      sideB: '#34d399',
      edge: '#059669',
      topEdge: '#10b981',
    }, cw, ch);

    // Subtle ground grid lines
    ctx.strokeStyle = 'rgba(13, 148, 136, 0.14)';
    ctx.lineWidth = 1;
    for (let gx = -2.5; gx <= 2.5; gx += 0.5) {
      const a = project3D(gx, 0.005, -1.5, cw, ch);
      const b = project3D(gx, 0.005, 1.5, cw, ch);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Central Irrigation Canal
    if (state.layers.canals) {
      const ripple = Math.sin(now * 0.003) * 0.06;
      const canalPts = [
        project3D(-2.75, 0.02, -0.16, cw, ch),
        project3D(2.75, 0.02, -0.16, cw, ch),
        project3D(2.75, 0.02, 0.16, cw, ch),
        project3D(-2.75, 0.02, 0.16, cw, ch),
      ];
      drawPoly(canalPts, `rgba(14, 165, 233, ${0.72 + ripple})`, '#0284c7', 1.2);
    }

    // Perimeter Farm Access Road
    if (state.layers.roads) {
      const roadPts = [
        project3D(-2.72, 0.025, 1.28, cw, ch),
        project3D(2.72, 0.025, 1.28, cw, ch),
        project3D(2.72, 0.025, 1.46, cw, ch),
        project3D(-2.72, 0.025, 1.46, cw, ch),
      ];
      drawPoly(roadPts, '#64748b', '#475569', 1);
    }

    // Depth-sorted 10 Paddy Plots
    hitPolygons = [];
    if (state.layers.plots) {
      const sorted = PLOTS_3D.map((p) => ({
        plot: p,
        center: project3D(p.gx * 1.02, 0.12, p.gz * 0.95, cw, ch),
      })).sort((a, b) => b.center.depth - a.center.depth);

      sorted.forEach(({ plot }) => {
        const isSel = plot.id === state.selectedPlotId;
        const h = 0.08 + (plot.pct / 100) * 0.24;
        const topColor = plot.pct >= 80 ? '#10b981' : plot.pct >= 55 ? '#14b8a6' : '#34d399';
        const topPoly = drawBox(
          plot.gx * 1.02,
          plot.gz * 0.95,
          0.86,
          0.92,
          h,
          {
            top: isSel ? '#0f766e' : topColor,
            sideA: isSel ? '#115e59' : '#059669',
            sideB: isSel ? '#134e4a' : '#047857',
            edge: '#065f46',
            topEdge: isSel ? '#0f172a' : '#ecfdf5',
            edgeW: isSel ? 2.6 : 1.1,
          },
          cw,
          ch
        );

        hitPolygons.push({ id: plot.id, poly: topPoly });

        const lblPos = project3D(plot.gx * 1.02, h + 0.03, plot.gz * 0.95, cw, ch);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 12px "Instrument Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(plot.id, lblPos.x, lblPos.y - 2);
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.fillText(`${plot.pct}%`, lblPos.x, lblPos.y + 11);

        // IoT Telemetry Tower Beacon
        if (state.layers.iot && plot.iot > 0) {
          const base = project3D(plot.gx * 1.02 + 0.28, h, plot.gz * 0.95 - 0.28, cw, ch);
          const tip = project3D(plot.gx * 1.02 + 0.28, h + 0.42, plot.gz * 0.95 - 0.28, cw, ch);
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(base.x, base.y);
          ctx.lineTo(tip.x, tip.y);
          ctx.stroke();

          const pulse = 5 + Math.sin(now * 0.005 + plot.gx) * 2.5;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, pulse, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(245, 158, 11, 0.28)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(tip.x, tip.y, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = '#f59e0b';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });
    }

    requestAnimationFrame(render3DScene);
  }

  /* ==================== POINTER ORBIT & CLICK ==================== */
  if (canvas) {
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
      state.cam.yaw += dx * 0.008;
      state.cam.pitch = Math.max(0.22, Math.min(1.42, state.cam.pitch + dy * 0.007));
      lastX = e.clientX;
      lastY = e.clientY;
    });

    canvas.addEventListener('pointerup', (e) => {
      dragging = false;
      if (!moved) {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        for (let i = hitPolygons.length - 1; i >= 0; i--) {
          if (pointInPoly(px, py, hitPolygons[i].poly)) {
            state.selectedPlotId = hitPolygons[i].id;
            renderPlotInspector();
            break;
          }
        }
      }
    });
  }

  /* ==================== UI CONTROLS ==================== */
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
      renderDashboard();
    });
  });

  const baseBtn = document.getElementById('epToggleBaseline');
  if (baseBtn) {
    baseBtn.addEventListener('click', () => {
      state.showBaseline = !state.showBaseline;
      baseBtn.classList.toggle('is-active', state.showBaseline);
      renderDashboard();
    });
  }

  const cpmBtn = document.getElementById('epToggleCpm');
  if (cpmBtn) {
    cpmBtn.addEventListener('click', () => {
      state.highlightCpm = !state.highlightCpm;
      cpmBtn.classList.toggle('is-active', state.highlightCpm);
      renderDashboard();
    });
  }

  document.querySelectorAll('[data-layer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-layer');
      state.layers[k] = !state.layers[k];
      btn.classList.toggle('is-on', state.layers[k]);
    });
  });

  document.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-cam');
      document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (mode === 'iso') { state.cam.yaw = -0.62; state.cam.pitch = 0.68; state.cam.zoom = 1.0; }
      if (mode === 'top') { state.cam.yaw = 0; state.cam.pitch = 1.42; state.cam.zoom = 1.08; }
      if (mode === 'low') { state.cam.yaw = -0.82; state.cam.pitch = 0.34; state.cam.zoom = 1.15; }
    });
  });

  const spinBtn = document.getElementById('epAutoSpinBtn');
  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      state.cam.autoSpin = !state.cam.autoSpin;
      spinBtn.classList.toggle('is-active', state.cam.autoSpin);
    });
  }

  const zIn = document.getElementById('epZoomIn');
  const zOut = document.getElementById('epZoomOut');
  const zReset = document.getElementById('epCamReset');
  if (zIn) zIn.addEventListener('click', () => { state.cam.zoom = Math.min(1.55, state.cam.zoom + 0.12); });
  if (zOut) zOut.addEventListener('click', () => { state.cam.zoom = Math.max(0.7, state.cam.zoom - 0.12); });
  if (zReset) zReset.addEventListener('click', () => { state.cam.yaw = -0.62; state.cam.pitch = 0.68; state.cam.zoom = 1.0; });

  // Respect URL ?lang=bm if linked from Malay portfolio mode
  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'bm') state.lang = 'bm';

  applyTranslations();
  requestAnimationFrame(render3DScene);
})();
