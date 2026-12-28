/* ============================================================================
   eProjek360 — Single-Page Showcase Engine (v2)
   Faithfully mirrors the original eProjek360 Executive Dashboard (5-KPI strip +
   10-Plot RM 5M Budget Tracker), 4 Analytics Graphs (S-Curve, BQ/PO/Invoice,
   Cashflow, 90%-Limit Resource Capacity + WBS/CPM Gantt), and Split 2D/3D GIS
   Map with procedural aerial terrain, extruded polygonal plots, glowing cyan
   wireframes, IoT beacons, Day/Dusk mode, and Measure Distance — using 100%
   sanitized mockup data (zero real site, KML, officer, or agency records).
   ============================================================================ */

(function () {
  'use strict';

  const I18N = {
    en: {
      'nav.back': 'back to portfolio',
      'nav.sub': 'System Showcase',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Analytics Graphs',
      'nav.map3d': '2D/3D GIS Map',
      'nav.modules': 'Modules',
      'nav.safe': 'Mockup Data Only',
      'hero.kicker': 'INTEGRATED PROJECT MANAGEMENT PLATFORM • MOCKUP SHOWCASE',
      'hero.title': 'eProjek360 — Executive Dashboard, Analytics Graphs & 3D GIS',
      'hero.desc':
        "A faithful visual overview of eProjek360's executive dashboard, 10-plot budget tracker, S-Curve & EVM financial graphs, resource capacity analytics, split 2D/3D GIS terrain map, and all 9 operational modules — powered entirely by sanitized mockup data with zero real project or agency info exposed.",
      'hero.stat1Label': 'Operational Modules',
      'hero.stat1Sub': '4 core groups (Tadbir & Sistem excluded)',
      'hero.stat2Label': 'Mockup Pilot Scale',
      'hero.stat2Sub': '10 plots × 5 Ha · RM 5.0M cap',
      'hero.stat3Label': 'Analytics & GIS',
      'hero.stat3Sub': 'S-Curve, BQ/PO, Cashflow, 3D',
      'hero.stat4Label': 'Language Support',
      'hero.stat4Sub': 'Full bilingual interface',
      'dash.kicker': '01 • EXECUTIVE DASHBOARD (MOCKUP)',
      'dash.title': '5-KPI Cockpit, S-Curve & 10-Plot Budget Tracker',
      'dash.scenM6': 'Month 6 (Mid-Build)',
      'dash.scenM9': 'Month 9 (Near-Complete)',
      'dash.scenM12': 'Month 12 (Handover)',
      'dash.scurveTitle': 'Project Progress S-Curve (Baseline vs Verified Actual vs Forecast)',
      'dash.scurveSub': 'Hover or tap any month node to inspect weighted mockup progress percentages.',
      'dash.legPlan': 'Planned (Baseline)',
      'dash.legAct': 'Verified Actual',
      'dash.legFore': 'Forecast',
      'dash.legCur': 'Current Reporting Month',
      'dash.plotsTitle': '10-Plot Field Progress & RM 5,000,000 Budget Tracker (Mockup)',
      'dash.btnBase': 'Baseline',
      'dash.btnCpm': 'CPM Only',
      'gr.kicker': '02 • FINANCIAL, SCHEDULE & CAPACITY GRAPHS',
      'gr.title': 'BQ Budget vs PO/Invoice, Monthly Cashflow & Resource Capacity',
      'gr.bqTitle': "BQ Budget vs Actual Invoice & Open PO (RM '000)",
      'gr.bqSub': 'Stacked Actual Invoice + Open PO compared against BQ budget ceiling.',
      'gr.legBq': 'BQ Budget',
      'gr.legInv': 'Actual Invoice',
      'gr.legPo': 'Open PO Committed',
      'gr.cfTitle': 'Cumulative Cashflow Curve (Planned vs Certified Drawdown)',
      'gr.cfSub': '12-month mockup financial drawdown trajectory (RM Millions).',
      'gr.legCfPlan': 'Planned Cashflow',
      'gr.legCfAct': 'Certified Drawdown',
      'gr.resTitle': 'Fleet & Crew Capacity Utilization (90% Overload Threshold)',
      'gr.resSub': 'Highlights machinery and teams crossing the 90% capacity warning line.',
      'gr.limitBadge': '90% Limit Line',
      'gr.ganttTitle': 'WBS Schedule & Critical Path (CPM) Snapshot',
      'gr.ganttSub': '12-month baseline (ΣW = 100.0%) with Baseline & CPM toggles.',
      'map.kicker': '03 • INTERACTIVE 2D / 3D GIS TERRAIN MAP (MOCKUP)',
      'map.title': 'Split 2D Spatial Map & 3D Extruded Terrain Model (50 Ha)',
      'map.viewSplit': 'Split View',
      'map.view2d': '2D Map',
      'map.view3d': '3D View',
      'map.measure': 'Measure',
      'map.dusk': 'Dusk',
      'map.spin': 'Auto-Orbit',
      'map.layPlots': 'Plots (P1–P10)',
      'map.layCanals': 'Drainage & River',
      'map.layRoads': 'Farm Roads',
      'map.layIot': 'IoT Beacons',
      'map.layPins': 'GPS Photo Pins',
      'map.camIso': '3D Iso',
      'map.camTop': 'Top-Down',
      'map.camLow': 'Low Flyover',
      'map.pane2d': '2D Satellite GIS Overlay (Mockup Grid)',
      'map.pane3d': '3D Extruded Terrain & IoT Beacons',
      'map.hint': 'Drag to orbit • Click plot',
      'map.st100': '100% Complete',
      'map.st60': '60–99% Advanced',
      'map.st1': '1–59% In Progress',
      'map.st0': '0% Scheduled',
      'map.disclaimer': 'Mockup geometry & procedural aerial surface — no real site KML or coordinates exposed.',
      'mod.kicker': '04 • SYSTEM ARCHITECTURE (EXCLUDING TADBIR & SISTEM)',
      'mod.title': 'All 9 Operational Modules at a Glance',
      'mod.excludedNote': 'Tadbir & Sistem Excluded',
      'foot.note':
        "All KPIs, charts, 2D/3D GIS geometry, and plot figures shown on this page are 100% synthetic mockup data representing eProjek360's architecture. No client or agency records are exposed.",
      'foot.cta': 'book a call →',
    },
    bm: {
      'nav.back': 'kembali ke portfolio',
      'nav.sub': 'Paparan Sistem',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Graf Analitik',
      'nav.map3d': 'Peta GIS 2D/3D',
      'nav.modules': 'Modul',
      'nav.safe': 'Data Mockup Sahaja',
      'hero.kicker': 'SISTEM PENGURUSAN PROJEK BERSEPADU • PAPARAN MOCKUP',
      'hero.title': 'eProjek360 — Dashboard Eksekutif, Graf Analitik & GIS 3D',
      'hero.desc':
        'Paparan ringkas yang menonjolkan reka bentuk sebenar dashboard eksekutif eProjek360, penjejak bajet 10 plot, graf Keluk-S & EVM, graf kapasiti jentera, peta GIS 2D/3D bersepadu dan semua 9 modul operasi — menggunakan 100% data mockup tanpa maklumat sebenar.',
      'hero.stat1Label': 'Modul Operasi',
      'hero.stat1Sub': '4 kumpulan teras (tanpa Tadbir & Sistem)',
      'hero.stat2Label': 'Skala Mockup',
      'hero.stat2Sub': '10 plot × 5 Ha · Had RM 5.0M',
      'hero.stat3Label': 'Analitik & GIS',
      'hero.stat3Sub': 'Keluk-S, BQ/PO, Aliran Tunai, 3D',
      'hero.stat4Label': 'Sokongan Bahasa',
      'hero.stat4Sub': 'Antaramuka dwibahasa penuh',
      'dash.kicker': '01 • DASHBOARD EKSEKUTIF (MOCKUP)',
      'dash.title': 'Kokpit 5-KPI, Keluk-S & Penjejak Bajet 10 Plot',
      'dash.scenM6': 'Bulan 6 (Pertengahan)',
      'dash.scenM9': 'Bulan 9 (Hampir Siap)',
      'dash.scenM12': 'Bulan 12 (Penyerahan)',
      'dash.scurveTitle': 'Keluk-S Kemajuan Projek (Dirancang vs Sebenar Disahkan vs Ramalan)',
      'dash.scurveSub': 'Halakan tetikus atau klik mana-mana bulan untuk bacaan mockup.',
      'dash.legPlan': 'Dirancang (Baseline)',
      'dash.legAct': 'Sebenar Disahkan',
      'dash.legFore': 'Ramalan',
      'dash.legCur': 'Bulan Laporan Semasa',
      'dash.plotsTitle': 'Ringkasan 10 Plot & Peruntukan RM 5,000,000 (Mockup)',
      'dash.btnBase': 'Baseline',
      'dash.btnCpm': 'CPM Sahaja',
      'gr.kicker': '02 • GRAF KEWANGAN, JADUAL & KAPASITI',
      'gr.title': 'Bajet BQ vs PO/Invois, Aliran Tunai & Kapasiti Sumber',
      'gr.bqTitle': "Bajet BQ vs Invois Sebenar & PO Aktif (RM '000)",
      'gr.bqSub': 'Invois sebenar + baki PO berbanding had bajet setiap item BQ.',
      'gr.legBq': 'Bajet BQ',
      'gr.legInv': 'Invois Sebenar',
      'gr.legPo': 'Komitmen PO Aktif',
      'gr.cfTitle': 'Keluk Aliran Tunai Kumulatif (Dirancang vs Tuntutan Sah)',
      'gr.cfSub': 'Unjuran aliran tunai mockup 12 bulan (RM Juta).',
      'gr.legCfPlan': 'Aliran Tunai Dirancang',
      'gr.legCfAct': 'Tuntutan Disahkan',
      'gr.resTitle': 'Penggunaan Kapasiti Jentera & Pasukan (Had 90%)',
      'gr.resSub': 'Menyerlahkan jentera dan pasukan yang melebihi ambang kapasiti 90%.',
      'gr.limitBadge': 'Garis Had 90%',
      'gr.ganttTitle': 'Ringkasan Jadual WBS & Laluan Kritikal (CPM)',
      'gr.ganttSub': 'Garis masa 12 bulan (ΣW = 100.0%) dengan togol Baseline & CPM.',
      'map.kicker': '03 • PETA RUPA BUMI GIS 2D / 3D INTERAKTIF (MOCKUP)',
      'map.title': 'Dwi-Paparan Peta 2D & Model Tapak 3D (50 Hektar)',
      'map.viewSplit': 'Dwi-Paparan',
      'map.view2d': 'Peta 2D',
      'map.view3d': 'Paparan 3D',
      'map.measure': 'Ukur Jarak',
      'map.dusk': 'Senja',
      'map.spin': 'Pusing Auto',
      'map.layPlots': 'Plot (P1–P10)',
      'map.layCanals': 'Saliran & Sungai',
      'map.layRoads': 'Jalan Ladang',
      'map.layIot': 'Menara IoT',
      'map.layPins': 'Pin Foto GPS',
      'map.camIso': '3D Iso',
      'map.camTop': 'Atas 2D',
      'map.camLow': 'Terbang Rendah',
      'map.pane2d': 'Lapisan Satelit GIS 2D (Grid Mockup)',
      'map.pane3d': 'Model 3D Poligon & Menara IoT',
      'map.hint': 'Seret untuk pusing • Klik plot',
      'map.st100': '100% Siap',
      'map.st60': '60–99% Maju',
      'map.st1': '1–59% Berjalan',
      'map.st0': '0% Belum Mula',
      'map.disclaimer': 'Geometri mockup & permukaan udara terjana — tiada fail KML atau koordinat sebenar didedahkan.',
      'mod.kicker': '04 • SENI BINA SISTEM (TANPA TADBIR & SISTEM)',
      'mod.title': 'Ringkasan Semua 9 Modul Operasi',
      'mod.excludedNote': 'Tadbir & Sistem Dikecualikan',
      'foot.note':
        'Semua KPI, graf, geometri GIS 2D/3D dan angka plot di halaman ini adalah 100% data mockup bagi memaparkan seni bina eProjek360 tanpa mendedahkan rekod sebenar.',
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
            en: '5-KPI executive cockpit combining Budget Ready to Release, weighted S-Curve progress, 10-plot budget tracker, and 3D terrain overview.',
            bm: 'Kokpit eksekutif 5-KPI menggabungkan Pelepasan Bajet, kemajuan Keluk-S berwajaran, penjejak bajet 10 plot dan pratonton 3D.',
          },
        },
        {
          icon: 'fa-solid fa-stamp',
          name: { en: 'Approvals & Budget Release', bm: 'Kelulusan & Bajet' },
          desc: {
            en: 'Multi-tier role-based review pipeline (Submit → Technical Review → Digital Sign-Off → Budget Release) with resubmit audit flow.',
            bm: 'Aliran kelulusan berperingkat mengikut peranan (Hantar → Semakan Teknikal → Tandatangan Digital → Pelepasan Bajet).',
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
            en: 'Multi-project portfolio engine powered by 4 reusable templates (Smart Agriculture, Construction, Engineering, IT Delivery).',
            bm: 'Enjin portfolio pelbagai projek disokong 4 template industri (Pertanian Pintar, Pembinaan, Kejuruteraan, Penyampaian IT).',
          },
        },
        {
          icon: 'fa-solid fa-bars-staggered',
          name: { en: 'WBS, Gantt & Milestones', bm: 'WBS, Gantt & Milestone' },
          desc: {
            en: '100% weighted Work Breakdown Structure with locked baseline ghosts, Critical Path Method (CPM) highlights, and milestone gating.',
            bm: 'Struktur Pecahan Kerja berwajaran 100% dengan baseline terkunci, sorotan Laluan Kritikal (CPM) dan kawalan milestone.',
          },
        },
        {
          icon: 'fa-solid fa-table-columns',
          name: { en: 'Tasks & Schedule Calendar', bm: 'Tugasan & Kalendar' },
          desc: {
            en: 'Kanban workflow board, structured list, and monthly calendar syncing field tasks from Draft through Approved.',
            bm: 'Papan Kanban, senarai berstruktur dan kalendar bulanan menyelaraskan tugasan tapak hingga peringkat diluluskan.',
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
            en: 'Offline-first PWA daily logs capturing weather, crew, machinery, geotagged site photos, and SHA-256 verification checksums.',
            bm: 'Laporan harian tapak PWA mod offline merekod cuaca, tenaga kerja, jentera, foto bergeotag dan checksum SHA-256.',
          },
        },
        {
          icon: 'fa-solid fa-earth-asia',
          name: { en: 'GIS Map & 3D Terrain', bm: 'Peta GIS & Tapak 3D' },
          desc: {
            en: 'Split 2D/3D geospatial console with toggleable polygons, drainage canals, access roads, IoT beacons, and distance measurement.',
            bm: 'Konsol spatial 2D/3D bersepadu dengan kawalan poligon plot, saliran, jalan ladang, menara IoT dan ukuran jarak.',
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
            en: 'Earned Value Management (CPI/SPI), BQ budget vs PO & invoice matching, cumulative cashflow charts, and IPC/PO/VO tracking.',
            bm: 'Analitik Nilai Diperoleh (CPI/SPI), padanan bajet BQ vs PO & invois, graf aliran tunai dan penjejakan IPC/PO/VO.',
          },
        },
        {
          icon: 'fa-solid fa-tractor',
          name: { en: 'Resources, Fleet & Stock', bm: 'Sumber & Jentera' },
          desc: {
            en: 'Machinery & field-crew utilization monitoring with 90% overload alerts, downtime tracking, and low-stock reorder alerts.',
            bm: 'Pemantauan penggunaan jentera & pasukan dengan amaran beban lampau 90%, rekod masa rosak dan amaran stok rendah.',
          },
        },
      ],
    },
  ];

  // Exact original status color helper (matches getZoneHexColor in RumahUnjah3DScene.jsx)
  function getStatusColor(pct) {
    if (pct >= 100) return { hex: '#10b981', sideA: '#059669', sideB: '#047857', labelEn: 'Complete', labelBm: 'Siap' };
    if (pct >= 60)  return { hex: '#0ea5e9', sideA: '#0284c7', sideB: '#0369a1', labelEn: 'Advanced', labelBm: 'Maju' };
    if (pct > 0)    return { hex: '#f59e0b', sideA: '#d97706', sideB: '#b45309', labelEn: 'In Progress', labelBm: 'Berjalan' };
    return { hex: '#64748b', sideA: '#475569', sideB: '#334155', labelEn: 'Scheduled', labelBm: 'Belum Mula' };
  }

  const PLANNED_SERIES = [5, 13, 24, 38, 52, 66, 77, 85, 91, 95, 98, 100];
  const CASHFLOW_PLAN  = [0.2, 0.55, 1.05, 1.72, 2.45, 3.25, 3.85, 4.30, 4.62, 4.82, 4.94, 5.00];

  const SCENARIOS = {
    m6: {
      monthIdx: 5,
      monthLabel: 'M6',
      planned: 66.0,
      actual: 64.5,
      releasedK: 2150,
      pendingK: 680,
      reviewerCnt: 2,
      approverCnt: 2,
      resubmitCnt: 1,
      milestonesDone: 4,
      risksOpen: 3,
      risksHigh: 1,
      cpi: 1.04,
      spi: 0.98,
      actualSeries: [5, 12, 23, 36, 50, 64.5],
      cashflowAct: [0.18, 0.50, 0.98, 1.62, 2.34, 3.13],
      wbsActual: [100, 94, 66, 52, 28, 0],
      bqInvK: [485, 1060, 890, 440, 210, 45],
      bqPoOpenK: [15, 70, 340, 240, 260, 95],
      plotPct: [100, 100, 82, 74, 66, 54, 42, 30, 14, 0],
      plotApprK: [460, 445, 330, 290, 245, 180, 120, 80, 0, 0],
      plotPendK: [20, 35, 90, 110, 105, 115, 95, 70, 40, 0],
      capacity: [96, 88, 92, 74, 64, 58],
    },
    m9: {
      monthIdx: 8,
      monthLabel: 'M9',
      planned: 91.0,
      actual: 90.2,
      releasedK: 3780,
      pendingK: 520,
      reviewerCnt: 1,
      approverCnt: 2,
      resubmitCnt: 0,
      milestonesDone: 7,
      risksOpen: 2,
      risksHigh: 0,
      cpi: 1.03,
      spi: 0.99,
      actualSeries: [5, 12, 23, 36, 50, 64.5, 75, 83.5, 90.2],
      cashflowAct: [0.18, 0.50, 0.98, 1.62, 2.34, 3.13, 3.68, 4.10, 4.42],
      wbsActual: [100, 100, 96, 90, 78, 35],
      bqInvK: [495, 1130, 1360, 760, 510, 125],
      bqPoOpenK: [5, 20, 70, 80, 140, 120],
      plotPct: [100, 100, 100, 100, 94, 88, 82, 76, 62, 48],
      plotApprK: [485, 480, 470, 460, 420, 390, 355, 315, 235, 170],
      plotPendK: [10, 15, 20, 25, 45, 60, 75, 85, 95, 90],
      capacity: [82, 76, 94, 86, 91, 72],
    },
    m12: {
      monthIdx: 11,
      monthLabel: 'M12',
      planned: 100.0,
      actual: 100.0,
      releasedK: 4780,
      pendingK: 0,
      reviewerCnt: 0,
      approverCnt: 0,
      resubmitCnt: 0,
      milestonesDone: 9,
      risksOpen: 0,
      risksHigh: 0,
      cpi: 1.05,
      spi: 1.0,
      actualSeries: [5, 12, 23, 36, 50, 64.5, 75, 83.5, 90.2, 94.8, 98.2, 100],
      cashflowAct: [0.18, 0.50, 0.98, 1.62, 2.34, 3.13, 3.68, 4.10, 4.42, 4.60, 4.71, 4.78],
      wbsActual: [100, 100, 100, 100, 100, 100],
      bqInvK: [495, 1120, 1410, 815, 640, 300],
      bqPoOpenK: [0, 0, 0, 0, 0, 0],
      plotPct: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
      plotApprK: [490, 485, 485, 480, 475, 475, 475, 475, 470, 470],
      plotPendK: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      capacity: [45, 40, 52, 48, 60, 55],
    },
  };

  const WBS_BASE = [
    { code: 'BQ-01', wbs: '01.0', name: { en: 'Preliminaries & Survey', bm: 'Kerja Awalan & Ukur' }, start: 1, dur: 2, budgetK: 500, cpm: false },
    { code: 'BQ-02', wbs: '02.0', name: { en: '50-Ha Land Levelling', bm: 'Perataan Tanah 50 Ha' }, start: 2, dur: 4, budgetK: 1150, cpm: true },
    { code: 'BQ-03', wbs: '03.0', name: { en: 'Drainage & Sluice Gates', bm: 'Saliran & Pintu Air' }, start: 4, dur: 4, budgetK: 1450, cpm: true },
    { code: 'BQ-04', wbs: '04.0', name: { en: 'Farm Access Roads', bm: 'Jalan Akses Ladang' }, start: 5, dur: 4, budgetK: 850, cpm: false },
    { code: 'BQ-05', wbs: '05.0', name: { en: 'IoT Towers & Telemetry', bm: 'Menara IoT & Telemetri' }, start: 7, dur: 4, budgetK: 700, cpm: true },
    { code: 'BQ-06', wbs: '06.0', name: { en: 'Testing & Handover', bm: 'Pengujian & Penyerahan' }, start: 10, dur: 3, budgetK: 350, cpm: true },
  ];

  const RESOURCES_LABELS = [
    { en: 'Excavator A–B', bm: 'Jengkaut A–B' },
    { en: 'Laser Grader', bm: 'Perata Laser' },
    { en: 'Drainage Crew', bm: 'Pasukan Saliran' },
    { en: 'Road Roller', bm: 'Penggelek Jalan' },
    { en: 'IoT Field Team', bm: 'Pasukan IoT' },
    { en: 'Survey Unit', bm: 'Unit Ukur' },
  ];

  // Realistic irregular polygonal 10-plot mockup farm layout (world coords in [-2.6..2.6, -1.55..1.55])
  // Completely synthetic geometry — zero real site KML or coordinates!
  const MOCKUP_PLOTS = [
    { id: 'P1', code: 'Plot 1', zone: 'A', ha: 5.0, iot: true,  pin: true,  poly: [[-2.55, -1.42], [-1.52, -1.48], [-1.45, -0.30], [-2.52, -0.22]] },
    { id: 'P2', code: 'Plot 2', zone: 'A', ha: 5.0, iot: false, pin: false, poly: [[-1.44, -1.48], [-0.46, -1.36], [-0.42, -0.28], [-1.38, -0.30]] },
    { id: 'P3', code: 'Plot 3', zone: 'B', ha: 5.0, iot: true,  pin: true,  poly: [[-0.38, -1.35], [0.58, -1.40], [0.54, -0.24], [-0.34, -0.28]] },
    { id: 'P4', code: 'Plot 4', zone: 'B', ha: 5.0, iot: false, pin: false, poly: [[0.66, -1.40], [1.62, -1.32], [1.56, -0.22], [0.62, -0.24]] },
    { id: 'P5', code: 'Plot 5', zone: 'C', ha: 5.0, iot: true,  pin: true,  poly: [[1.70, -1.30], [2.56, -1.16], [2.48, -0.18], [1.64, -0.22]] },
    { id: 'P6', code: 'Plot 6', zone: 'C', ha: 5.0, iot: false, pin: false, poly: [[-2.50, 0.16], [-1.46, 0.12], [-1.42, 1.18], [-2.42, 1.24]] },
    { id: 'P7', code: 'Plot 7', zone: 'D', ha: 5.0, iot: true,  pin: true,  poly: [[-1.38, 0.12], [-0.40, 0.14], [-0.36, 1.22], [-1.34, 1.18]] },
    { id: 'P8', code: 'Plot 8', zone: 'D', ha: 5.0, iot: false, pin: false, poly: [[-0.32, 0.14], [0.58, 0.16], [0.62, 1.24], [-0.28, 1.22]] },
    { id: 'P9', code: 'Plot 9', zone: 'E', ha: 5.0, iot: true,  pin: true,  poly: [[0.66, 0.16], [1.60, 0.20], [1.62, 1.20], [0.70, 1.24]] },
    { id: 'P10', code: 'Plot 10', zone: 'E', ha: 5.0, iot: false, pin: false, poly: [[1.68, 0.20], [2.52, 0.24], [2.46, 1.12], [1.70, 1.18]] },
  ];

  const state = {
    lang: 'en',
    scenario: 'm6',
    plotFilter: 'all',
    showBaseline: true,
    highlightCpm: false,
    gisView: 'split', // 'split' | '2d' | '3d'
    selectedPlotId: 'P3',
    duskMode: false,
    measureMode: false,
    measurePts: [],
    layers: { plots: true, canals: true, roads: true, iot: true, pins: true },
    cam: { yaw: 0.42, pitch: 0.72, zoom: 1.0, autoSpin: true },
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const pick = (obj) => obj[state.lang] || obj.en;

  function getPlotCentroid(poly) {
    let sx = 0, sz = 0;
    poly.forEach(([x, z]) => { sx += x; sz += z; });
    return [sx / poly.length, sz / poly.length];
  }

  /* ==================== I18N ==================== */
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
    render2DMap();
    renderPlotInspector();
    renderModules();
  }

  /* ==================== 1. EXECUTIVE DASHBOARD ==================== */
  function renderDashboard() {
    const s = SCENARIOS[state.scenario];
    const variance = +(s.actual - s.planned).toFixed(1);
    const releasedPct = Math.round((s.releasedK / 5000) * 100);
    const remainingK = Math.max(0, 5000 - s.releasedK - s.pendingK);

    // 5-KPI Executive Strip (faithful to DashboardPage.jsx)
    const kpiGrid = document.getElementById('epKpiGrid');
    if (kpiGrid) {
      kpiGrid.innerHTML = `
        <div class="ep-kpi highlight">
          <div class="ep-kpi-top">
            <span class="ep-kpi-lbl">${state.lang === 'bm' ? 'Bajet Sedia Dilepaskan' : 'Budget Ready to Release'}</span>
            <span class="ep-kpi-ico white"><i class="fa-solid fa-money-bill-wave"></i></span>
          </div>
          <div class="ep-kpi-val-row">
            <span class="ep-kpi-val">RM ${s.releasedK.toLocaleString()}k</span>
            <span class="ep-kpi-unit">/ RM 5.00M</span>
          </div>
          <div class="ep-kpi-bar"><span style="width:${releasedPct}%;"></span></div>
          <div class="ep-kpi-sub">${releasedPct}% · 10 ${state.lang === 'bm' ? 'Plot × RM 500k' : 'Plots × RM 500k'}</div>
        </div>

        <div class="ep-kpi">
          <div class="ep-kpi-top">
            <span class="ep-kpi-lbl">${state.lang === 'bm' ? 'Kemajuan Disahkan' : 'Verified Progress'}</span>
            <span class="ep-kpi-ico green"><i class="fa-solid fa-arrow-trend-up"></i></span>
          </div>
          <div class="ep-kpi-val-row">
            <span class="ep-kpi-val">${s.actual.toFixed(1)}%</span>
            <span class="ep-kpi-unit">/ ${s.planned.toFixed(0)}% plan</span>
          </div>
          <div class="ep-kpi-bar"><span style="width:${s.actual}%;"></span></div>
          <div class="ep-kpi-sub">${state.lang === 'bm' ? `Status Semasa: Bulan ${s.monthIdx + 1} / 12` : `Current Status: Month ${s.monthIdx + 1} / 12`}</div>
        </div>

        <div class="ep-kpi">
          <div class="ep-kpi-top">
            <span class="ep-kpi-lbl">${state.lang === 'bm' ? 'Varians Jadual' : 'Schedule Variance'}</span>
            <span class="ep-kpi-ico ${variance < 0 ? 'rose' : 'green'}"><i class="fa-solid ${variance < 0 ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i></span>
          </div>
          <div class="ep-kpi-val-row">
            <span class="ep-kpi-val" style="color:${variance < 0 ? '#e11d48' : '#059669'};">${variance > 0 ? '+' : ''}${variance} pp</span>
          </div>
          <div>
            <span class="ep-mini-badge ${variance < 0 ? 'rose' : 'green'}">${variance < 0 ? (state.lang === 'bm' ? 'Pelan Pemulihan Aktif' : 'Recovery Plan Active') : (state.lang === 'bm' ? 'Mengikut Jadual' : 'On Schedule')}</span>
          </div>
        </div>

        <div class="ep-kpi">
          <div class="ep-kpi-top">
            <span class="ep-kpi-lbl">${state.lang === 'bm' ? 'Aliran Kelulusan' : 'Approval Pipeline'}</span>
            <span class="ep-kpi-ico indigo"><i class="fa-solid fa-stamp"></i></span>
          </div>
          <div class="ep-kpi-val-row">
            <span class="ep-kpi-val">${s.reviewerCnt + s.approverCnt}</span>
            <span class="ep-kpi-unit">${state.lang === 'bm' ? 'aktif' : 'active'}</span>
          </div>
          <div class="ep-mini-badges">
            <span class="ep-mini-badge sky">${state.lang === 'bm' ? 'Penyemak' : 'Reviewer'}: ${s.reviewerCnt}</span>
            <span class="ep-mini-badge indigo">${state.lang === 'bm' ? 'Pelulus' : 'Approver'}: ${s.approverCnt}</span>
            ${s.resubmitCnt > 0 ? `<span class="ep-mini-badge rose">Resubmit: ${s.resubmitCnt}</span>` : ''}
          </div>
        </div>

        <div class="ep-kpi">
          <div class="ep-kpi-top">
            <span class="ep-kpi-lbl">${state.lang === 'bm' ? 'Milestone Dicapai' : 'Milestones Achieved'}</span>
            <span class="ep-kpi-ico sky"><i class="fa-solid fa-flag-checkered"></i></span>
          </div>
          <div class="ep-kpi-val-row">
            <span class="ep-kpi-val">${s.milestonesDone}/9</span>
            <span class="ep-kpi-unit" style="color:${s.risksHigh > 0 ? '#e11d48' : '#059669'};font-weight:700;">${s.risksOpen} ${state.lang === 'bm' ? 'risiko' : 'risks'}</span>
          </div>
          <div class="ep-kpi-sub"><i class="fa-solid fa-circle-check" style="color:#10b981;"></i> ${s.milestonesDone === 9 ? (state.lang === 'bm' ? 'Semua milestone selesai' : 'All milestones signed off') : (state.lang === 'bm' ? `Seterusnya: MS-0${s.milestonesDone + 1} (${s.monthLabel})` : `Next: MS-0${s.milestonesDone + 1} (${s.monthLabel})`)}</div>
        </div>
      `;
    }

    // S-Curve Chart (Exact DashboardPage.jsx colors + Current Month vertical ReferenceLine!)
    const scurveEl = document.getElementById('epScurveChart');
    const readout = document.getElementById('epScurveReadout');
    if (readout) readout.textContent = `${s.monthLabel}: ${s.actual.toFixed(1)}% (Plan ${s.planned.toFixed(1)}%)`;

    if (scurveEl) {
      const W = 1040, H = 265, padL = 42, padR = 20, padT = 26, padB = 28;
      const xAt = (i) => padL + (i / 11) * (W - padL - padR);
      const yAt = (v) => padT + (1 - v / 100) * (H - padT - padB);
      const pts = (arr) => arr.map((v, i) => (v == null ? null : `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`)).filter(Boolean).join(' ');

      const forecast = PLANNED_SERIES.map((pv, i) => {
        if (i < s.monthIdx) return null;
        if (i === s.monthIdx) return s.actual;
        const frac = (i - s.monthIdx) / Math.max(1, 11 - s.monthIdx);
        return Math.min(100, +(pv - (s.planned - s.actual) * (1 - frac)).toFixed(1));
      });

      const curX = xAt(s.monthIdx);

      scurveEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
          ${[0, 25, 50, 75, 100].map((tk) => `
            <line x1="${padL}" y1="${yAt(tk)}" x2="${W - padR}" y2="${yAt(tk)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
            <text x="${padL - 8}" y="${yAt(tk) + 4}" text-anchor="end" font-size="11" fill="#64748b">${tk}%</text>
          `).join('')}
          ${PLANNED_SERIES.map((_, i) => `
            <text x="${xAt(i)}" y="${H - 7}" text-anchor="middle" font-size="11" fill="#64748b">M${i + 1}</text>
          `).join('')}
          <!-- Vertical Current Month Reference Line -->
          <line x1="${curX}" y1="${padT - 4}" x2="${curX}" y2="${H - padB}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text x="${curX}" y="${padT - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${state.lang === 'bm' ? `Semasa (${s.monthLabel})` : `Current (${s.monthLabel})`}</text>
          <!-- Planned (Sky #0284c7), Forecast (Amber #f59e0b dashed), Actual (Emerald #10b981) -->
          <polyline fill="none" stroke="#0284c7" stroke-width="2.6" points="${pts(PLANNED_SERIES)}"/>
          <polyline fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="6 4" points="${pts(forecast)}"/>
          <polyline fill="none" stroke="#10b981" stroke-width="3.5" points="${pts(s.actualSeries)}"/>
          ${PLANNED_SERIES.map((v, i) => `<circle cx="${xAt(i)}" cy="${yAt(v)}" r="3.2" fill="#0284c7"/>`).join('')}
          ${s.actualSeries.map((v, i) => `
            <circle class="ep-curve-node" data-m="M${i + 1}" data-val="${v}" data-plan="${PLANNED_SERIES[i]}"
              cx="${xAt(i)}" cy="${yAt(v)}" r="5.2" fill="#10b981" stroke="#ffffff" stroke-width="2" style="cursor:pointer;"/>
          `).join('')}
        </svg>
      `;

      scurveEl.querySelectorAll('.ep-curve-node').forEach((n) => {
        const update = () => {
          if (readout) readout.textContent = `${n.dataset.m}: ${n.dataset.val}% (Plan ${n.dataset.plan}%)`;
        };
        n.addEventListener('mouseenter', update);
        n.addEventListener('click', update);
      });
    }

    // 10-Plot Progress & RM 5,000,000 Budget Tracker
    const summaryLine = document.getElementById('epPlotsSummaryLine');
    if (summaryLine) {
      summaryLine.textContent =
        state.lang === 'bm'
          ? `Diluluskan: RM ${(s.releasedK * 1000).toLocaleString()} · Dalam Proses: RM ${(s.pendingK * 1000).toLocaleString()} · Baki: RM ${(remainingK * 1000).toLocaleString()}`
          : `Approved: RM ${(s.releasedK * 1000).toLocaleString()} · Pending: RM ${(s.pendingK * 1000).toLocaleString()} · Remaining: RM ${(remainingK * 1000).toLocaleString()}`;
    }

    const filterSel = document.getElementById('epPlotFilterSelect');
    if (filterSel) {
      filterSel.innerHTML =
        `<option value="all">${state.lang === 'bm' ? 'Semua 10 Plot (50 Ha)' : 'All 10 Plots (50 Ha)'}</option>` +
        MOCKUP_PLOTS.map((p) => `<option value="${p.id}" ${state.plotFilter === p.id ? 'selected' : ''}>${p.code} (5 Ha · RM 500k)</option>`).join('');
      filterSel.value = state.plotFilter;
    }

    const plotsGrid = document.getElementById('epPlotsGrid');
    if (plotsGrid) {
      const visible = MOCKUP_PLOTS.filter((p) => state.plotFilter === 'all' || p.id === state.plotFilter);
      plotsGrid.innerHTML = visible.map((p) => {
        const idx = MOCKUP_PLOTS.indexOf(p);
        const pct = s.plotPct[idx];
        const apprK = s.plotApprK[idx];
        const pendK = s.plotPendK[idx];
        const remK = Math.max(0, 500 - apprK - pendK);
        const apprW = Math.min(100, Math.round((apprK / 500) * 100));
        const pendW = Math.min(100 - apprW, Math.round((pendK / 500) * 100));
        return `
          <div class="ep-plot-card" data-jump-plot="${p.id}" title="${state.lang === 'bm' ? 'Klik untuk lihat di Peta 3D' : 'Click to highlight on 3D Map'}">
            <div class="ep-plot-top">
              <strong>${p.code}</strong>
              <span>${pct}%</span>
            </div>
            <div class="ep-plot-cap">5 Ha · ${state.lang === 'bm' ? 'Had RM 500k' : 'Cap RM 500k'}</div>
            <div class="ep-dual-bar">
              <div class="seg-appr" style="width:${apprW}%;"></div>
              <div class="seg-pend" style="width:${pendW}%;"></div>
            </div>
            <div class="ep-plot-nums">
              <div><span class="lbl">${state.lang === 'bm' ? 'Lulus' : 'Appr.'}</span><span class="appr">RM ${apprK}k</span></div>
              <div><span class="lbl">${state.lang === 'bm' ? 'Proses' : 'Pend.'}</span><span class="pend">RM ${pendK}k</span></div>
              <div><span class="lbl">${state.lang === 'bm' ? 'Baki' : 'Rem.'}</span><span class="rem">RM ${remK}k</span></div>
            </div>
          </div>
        `;
      }).join('');

      plotsGrid.querySelectorAll('[data-jump-plot]').forEach((card) => {
        card.addEventListener('click', () => {
          state.selectedPlotId = card.getAttribute('data-jump-plot');
          render2DMap();
          renderPlotInspector();
          document.getElementById('map3d')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }
  }

  /* ==================== 2. ANALYTICS GRAPHS SUITE ==================== */
  function renderGraphs() {
    const s = SCENARIOS[state.scenario];
    const evmBadge = document.getElementById('epEvmBadge');
    if (evmBadge) evmBadge.textContent = `CPI ${s.cpi.toFixed(2)} • SPI ${s.spi.toFixed(2)}`;

    // Chart A: BQ Budget vs Stacked (Actual Invoice + Open PO)
    const bqEl = document.getElementById('epBqChart');
    if (bqEl) {
      const W = 540, H = 225, padL = 44, padR = 14, padT = 14, padB = 30;
      const maxK = 1600;
      const yAt = (v) => padT + (1 - v / maxK) * (H - padT - padB);
      const slotW = (W - padL - padR) / WBS_BASE.length;
      bqEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
          ${[0, 400, 800, 1200, 1600].map((tk) => `
            <line x1="${padL}" y1="${yAt(tk)}" x2="${W - padR}" y2="${yAt(tk)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
            <text x="${padL - 7}" y="${yAt(tk) + 4}" text-anchor="end" font-size="9.5" fill="#64748b">${tk === 0 ? '0' : (tk / 1000).toFixed(1) + 'M'}</text>
          `).join('')}
          ${WBS_BASE.map((w, i) => {
            const cx = padL + i * slotW + slotW / 2;
            const bw = 20;
            const inv = s.bqInvK[i];
            const po = s.bqPoOpenK[i];
            const y0 = yAt(0);
            const hBud = y0 - yAt(w.budgetK);
            const hInv = y0 - yAt(inv);
            const hPo  = yAt(inv) - yAt(inv + po);
            return `
              <g>
                <rect x="${cx - bw - 2}" y="${yAt(w.budgetK)}" width="${bw}" height="${hBud}" rx="4" fill="#cbd5e1"/>
                <rect x="${cx + 2}" y="${yAt(inv)}" width="${bw}" height="${hInv}" rx="3" fill="#10b981"/>
                ${po > 0 ? `<rect x="${cx + 2}" y="${yAt(inv + po)}" width="${bw}" height="${Math.max(2, hPo)}" rx="3" fill="#38bdf8"/>` : ''}
                <text x="${cx}" y="${H - 9}" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">${w.code}</text>
                <title>${pick(w.name)} — Budget RM ${w.budgetK}k | Invoice RM ${inv}k | Open PO RM ${po}k</title>
              </g>
            `;
          }).join('')}
        </svg>
      `;
    }

    // Chart B: Cumulative Cashflow Area/Line Chart
    const cfEl = document.getElementById('epCashflowChart');
    const cfReadout = document.getElementById('epCashflowReadout');
    const latestCf = s.cashflowAct[s.cashflowAct.length - 1];
    if (cfReadout) cfReadout.textContent = `RM ${latestCf.toFixed(2)}M / 5.00M`;
    if (cfEl) {
      const W = 540, H = 225, padL = 44, padR = 14, padT = 16, padB = 28;
      const xAt = (i) => padL + (i / 11) * (W - padL - padR);
      const yAt = (v) => padT + (1 - v / 5.2) * (H - padT - padB);
      const pts = (arr) => arr.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
      const area = `M ${xAt(0)},${yAt(0)} ` + s.cashflowAct.map((v, i) => `L ${xAt(i)},${yAt(v)}`).join(' ') + ` L ${xAt(s.cashflowAct.length - 1)},${yAt(0)} Z`;

      cfEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
          <defs>
            <linearGradient id="epCfFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d9488" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#0d9488" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${[0, 1.25, 2.5, 3.75, 5].map((tk) => `
            <line x1="${padL}" y1="${yAt(tk)}" x2="${W - padR}" y2="${yAt(tk)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
            <text x="${padL - 7}" y="${yAt(tk) + 4}" text-anchor="end" font-size="9.5" fill="#64748b">${tk.toFixed(1)}M</text>
          `).join('')}
          ${CASHFLOW_PLAN.map((_, i) => `<text x="${xAt(i)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="#64748b">M${i + 1}</text>`).join('')}
          <path d="${area}" fill="url(#epCfFill)"/>
          <polyline fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 4" points="${pts(CASHFLOW_PLAN)}"/>
          <polyline fill="none" stroke="#0d9488" stroke-width="3" points="${pts(s.cashflowAct)}"/>
          ${s.cashflowAct.map((v, i) => `<circle cx="${xAt(i)}" cy="${yAt(v)}" r="4" fill="#0d9488" stroke="#ffffff" stroke-width="1.5"/>`).join('')}
        </svg>
      `;
    }

    // Chart C: Resource Capacity Bar Chart with 90% Overload Threshold Line (from ResourcesPage.jsx)
    const capEl = document.getElementById('epCapacityChart');
    if (capEl) {
      const W = 540, H = 225, padL = 38, padR = 14, padT = 18, padB = 34;
      const yAt = (v) => padT + (1 - v / 110) * (H - padT - padB);
      const slotW = (W - padL - padR) / RESOURCES_LABELS.length;
      const y90 = yAt(90);

      capEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
          ${[0, 25, 50, 75, 100].map((tk) => `
            <line x1="${padL}" y1="${yAt(tk)}" x2="${W - padR}" y2="${yAt(tk)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
            <text x="${padL - 7}" y="${yAt(tk) + 4}" text-anchor="end" font-size="9.5" fill="#64748b">${tk}%</text>
          `).join('')}
          ${RESOURCES_LABELS.map((r, i) => {
            const val = s.capacity[i];
            const over = val >= 90;
            const cx = padL + i * slotW + slotW / 2;
            const bw = 34;
            const hBar = yAt(0) - yAt(val);
            return `
              <g>
                <rect x="${cx - bw / 2}" y="${yAt(val)}" width="${bw}" height="${hBar}" rx="5" fill="${over ? '#f59e0b' : '#10b981'}"/>
                <text x="${cx}" y="${yAt(val) - 5}" text-anchor="middle" font-size="10" font-weight="700" fill="${over ? '#b45309' : '#047857'}">${val}%</text>
                <text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">${pick(r)}</text>
              </g>
            `;
          }).join('')}
          <!-- 90% Overload Threshold Reference Line -->
          <line x1="${padL}" y1="${y90}" x2="${W - padR}" y2="${y90}" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="5 4"/>
          <text x="${W - padR - 4}" y="${y90 - 5}" text-anchor="end" font-size="9.5" font-weight="700" fill="#e11d48">90% Limit</text>
        </svg>
      `;
    }

    // Chart D: Compact WBS & CPM Gantt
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
              <span class="ep-gantt-code">${w.wbs}</span>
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

  /* ==================== 3A. SYNCHRONIZED 2D SATELLITE GIS MAP ==================== */
  function render2DMap() {
    const stage = document.getElementById('ep2dStage');
    if (!stage) return;
    const s = SCENARIOS[state.scenario];

    // Map world [-2.9..2.9, -1.75..1.75] into SVG 600x410
    const mapX = (wx) => ((wx + 2.95) / 5.9) * 600;
    const mapY = (wz) => ((wz + 1.75) / 3.5) * 410;

    const mPts = state.measurePts;
    let measureDistM = 0;
    if (mPts.length === 2) {
      const dx = (mPts[1].wx - mPts[0].wx) * 185; // ~185m per world unit
      const dz = (mPts[1].wz - mPts[0].wz) * 185;
      measureDistM = Math.round(Math.hypot(dx, dz));
    }
    const mReadout = document.getElementById('epMeasureReadout');
    if (mReadout) {
      mReadout.style.display = state.measureMode ? 'inline-flex' : 'none';
      mReadout.textContent = mPts.length === 2
        ? `${measureDistM} m`
        : (state.lang === 'bm' ? 'Klik 2 titik di peta 2D' : 'Click 2 points on 2D map');
    }

    stage.innerHTML = `
      <svg viewBox="0 0 600 410" preserveAspectRatio="xMidYMid slice" id="ep2dSvg" style="cursor:${state.measureMode ? 'crosshair' : 'pointer'};">
        <defs>
          <pattern id="epSatTex" width="44" height="44" patternUnits="userSpaceOnUse">
            <rect width="44" height="44" fill="#2c533c"/>
            <circle cx="9" cy="11" r="6" fill="#254834" opacity="0.65"/>
            <circle cx="31" cy="24" r="9" fill="#346246" opacity="0.5"/>
            <circle cx="19" cy="36" r="5" fill="#21402e" opacity="0.55"/>
            <path d="M0 22 H44 M22 0 V44" stroke="#3c6e4f" stroke-width="0.6" opacity="0.25"/>
          </pattern>
        </defs>
        <rect width="600" height="410" fill="url(#epSatTex)"/>
        <!-- Surrounding mockup tropical foliage patches -->
        <ellipse cx="45" cy="48" rx="68" ry="34" fill="#1f3d2b" opacity="0.6"/>
        <ellipse cx="555" cy="60" rx="74" ry="38" fill="#1f3d2b" opacity="0.55"/>
        <ellipse cx="535" cy="368" rx="90" ry="40" fill="#1c3828" opacity="0.6"/>

        <!-- Drainage Canal & Winding Mockup River -->
        ${state.layers.canals ? `
          <path d="M 10 ${mapY(-0.04)} C 180 ${mapY(-0.14)}, 380 ${mapY(0.06)}, 590 ${mapY(-0.02)}"
            fill="none" stroke="#0284c7" stroke-width="18" stroke-linecap="round" opacity="0.82"/>
          <path d="M 10 ${mapY(-0.04)} C 180 ${mapY(-0.14)}, 380 ${mapY(0.06)}, 590 ${mapY(-0.02)}"
            fill="none" stroke="#38bdf8" stroke-width="8" stroke-dasharray="14 10" opacity="0.72"/>
        ` : ''}

        <!-- Perimeter Farm Access Road -->
        ${state.layers.roads ? `
          <path d="M ${mapX(-2.65)} ${mapY(1.42)} L ${mapX(2.65)} ${mapY(1.36)}"
            fill="none" stroke="#64748b" stroke-width="11" stroke-linecap="round"/>
          <path d="M ${mapX(-2.65)} ${mapY(1.42)} L ${mapX(2.65)} ${mapY(1.36)}"
            fill="none" stroke="#e2e8f0" stroke-width="1.6" stroke-dasharray="8 6" opacity="0.8"/>
        ` : ''}

        <!-- Irregular Polygonal Plots P1-P10 -->
        ${state.layers.plots ? MOCKUP_PLOTS.map((p, idx) => {
          const pct = s.plotPct[idx];
          const st = getStatusColor(pct);
          const isSel = p.id === state.selectedPlotId;
          const ptsStr = p.poly.map(([wx, wz]) => `${mapX(wx).toFixed(1)},${mapY(wz).toFixed(1)}`).join(' ');
          const [cx, cz] = getPlotCentroid(p.poly);
          return `
            <g data-2d-plot="${p.id}">
              <polygon points="${ptsStr}" fill="${st.hex}" fill-opacity="${isSel ? '0.68' : '0.42'}"
                stroke="${isSel ? '#ffffff' : '#67e8f9'}" stroke-width="${isSel ? '3' : '1.4'}"/>
              <text x="${mapX(cx)}" y="${mapY(cz) - 2}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">${p.id}</text>
              <text x="${mapX(cx)}" y="${mapY(cz) + 11}" text-anchor="middle" font-size="10" font-weight="600" fill="#ecfdf5">${pct}%</text>
              ${state.layers.iot && p.iot ? `<circle cx="${mapX(cx) + 22}" cy="${mapY(cz) - 18}" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.6"/>` : ''}
              ${state.layers.pins && p.pin ? `<circle cx="${mapX(cx) - 22}" cy="${mapY(cz) - 16}" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>` : ''}
            </g>
          `;
        }).join('') : ''}

        <!-- Measure Distance Line -->
        ${state.measureMode && mPts.length > 0 ? `
          ${mPts.length === 2 ? `
            <line x1="${mapX(mPts[0].wx)}" y1="${mapY(mPts[0].wz)}" x2="${mapX(mPts[1].wx)}" y2="${mapY(mPts[1].wz)}"
              stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4"/>
          ` : ''}
          ${mPts.map((pt) => `<circle cx="${mapX(pt.wx)}" cy="${mapY(pt.wz)}" r="5.5" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>`).join('')}
        ` : ''}
      </svg>
    `;

    const svg = document.getElementById('ep2dSvg');
    if (svg) {
      svg.addEventListener('click', (e) => {
        if (state.measureMode) {
          const rect = svg.getBoundingClientRect();
          const sx = ((e.clientX - rect.left) / rect.width) * 600;
          const sy = ((e.clientY - rect.top) / rect.height) * 410;
          const wx = (sx / 600) * 5.9 - 2.95;
          const wz = (sy / 410) * 3.5 - 1.75;
          state.measurePts = state.measurePts.length >= 2 ? [{ wx, wz }] : [...state.measurePts, { wx, wz }];
          render2DMap();
          return;
        }
        const g = e.target.closest('[data-2d-plot]');
        if (g) {
          state.selectedPlotId = g.getAttribute('data-2d-plot');
          render2DMap();
          renderPlotInspector();
        }
      });
    }
  }

  /* ==================== 3B. REAL-TIME 3D EXTRUDED TERRAIN ENGINE ==================== */
  const canvas = document.getElementById('ep3dCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let hitPolygons = [];

  function project3D(x, y, z, cw, ch) {
    const cy = Math.cos(state.cam.yaw);
    const sy = Math.sin(state.cam.yaw);
    const cp = Math.cos(state.cam.pitch);
    const sp = Math.sin(state.cam.pitch);

    const rx = x * cy - z * sy;
    const rz = x * sy + z * cy;
    const ry = y * cp - rz * sp;
    const fz = y * sp + rz * cp;

    const fov = Math.min(cw, ch) * 1.18 * state.cam.zoom;
    const dist = 7.2;
    const scale = fov / Math.max(1.6, dist + fz);
    return { x: cw * 0.5 + rx * scale, y: ch * 0.54 - ry * scale, depth: fz, scale };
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

  function extrudePolygon(poly2D, y0, h, style, cw, ch) {
    const base = poly2D.map(([x, z]) => project3D(x, y0, z, cw, ch));
    const top = poly2D.map(([x, z]) => project3D(x, y0 + h, z, cw, ch));
    const n = poly2D.length;
    const faces = [];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      faces.push({
        pts: [base[i], base[j], top[j], top[i]],
        d: (base[i].depth + base[j].depth) / 2,
        col: i % 2 === 0 ? style.sideA : style.sideB,
      });
    }
    faces.sort((a, b) => b.d - a.d);
    faces.forEach((f) => drawPoly(f.pts, f.col, style.edge, 0.9));
    drawPoly(top, style.top, style.topEdge, style.edgeW || 1.2);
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
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 10 && rect.height > 10) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width);
      const ch = Math.round(rect.height);
      if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
        canvas.width = cw * dpr;
        canvas.height = ch * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sky gradient (Day vs Dusk like RumahUnjah3DScene.jsx!)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, ch);
      if (state.duskMode) {
        skyGrad.addColorStop(0, '#0f172a');
        skyGrad.addColorStop(0.65, '#1e293b');
        skyGrad.addColorStop(1, '#334155');
      } else {
        skyGrad.addColorStop(0, '#bae6fd');
        skyGrad.addColorStop(0.55, '#dbeafe');
        skyGrad.addColorStop(1, '#ecfdf5');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, cw, ch);

      if (state.cam.autoSpin) state.cam.yaw += 0.0038;

      // 1. Slate 3D Terrain Pedestal Slab (mirrors pedestal BoxGeometry #334155 in RumahUnjah3DScene.jsx)
      const slabRect = [[-2.95, -1.72], [2.95, -1.72], [2.95, 1.72], [-2.95, 1.72]];
      extrudePolygon(slabRect, -0.26, 0.26, {
        top: state.duskMode ? '#1e3a2f' : '#2f5a42',
        sideA: '#334155',
        sideB: '#1e293b',
        edge: '#0f172a',
        topEdge: '#475569',
        edgeW: 1.2,
      }, cw, ch);

      // Procedural aerial terrain mottling (subtle agricultural texture patches)
      const patches = [
        [[-2.75, -1.6], [-0.9, -1.6], [-1.0, -0.4], [-2.75, -0.35], state.duskMode ? 'rgba(20,83,45,0.45)' : 'rgba(52,110,74,0.55)'],
        [[0.4, -1.62], [2.75, -1.55], [2.75, -0.35], [0.5, -0.32], state.duskMode ? 'rgba(22,78,60,0.45)' : 'rgba(42,92,64,0.55)'],
        [[-2.7, 0.22], [2.75, 0.25], [2.75, 1.58], [-2.7, 1.58], state.duskMode ? 'rgba(17,64,48,0.4)' : 'rgba(38,85,58,0.5)'],
      ];
      patches.forEach((pa) => {
        const pts = pa.slice(0, 4).map(([x, z]) => project3D(x, 0.004, z, cw, ch));
        drawPoly(pts, pa[4], null);
      });

      // 2. Irrigation Canal / Stream
      if (state.layers.canals) {
        const pulse = Math.sin(now * 0.003) * 0.08;
        const canal = [[-2.92, -0.14], [2.92, -0.10], [2.92, 0.12], [-2.92, 0.08]].map(([x, z]) => project3D(x, 0.012, z, cw, ch));
        drawPoly(canal, `rgba(14, 165, 233, ${0.78 + pulse})`, '#38bdf8', 1.2);
      }

      // 3. Perimeter Farm Access Road
      if (state.layers.roads) {
        const road = [[-2.85, 1.32], [2.85, 1.28], [2.85, 1.48], [-2.85, 1.52]].map(([x, z]) => project3D(x, 0.015, z, cw, ch));
        drawPoly(road, '#64748b', '#94a3b8', 0.9);
      }

      // 4. Depth-Sorted Extruded Irregular Plot Polygons + Glowing Cyan Wireframes + IoT Masts
      hitPolygons = [];
      const s = SCENARIOS[state.scenario];
      if (state.layers.plots) {
        const sorted = MOCKUP_PLOTS.map((p, idx) => {
          const [cx, cz] = getPlotCentroid(p.poly);
          return { plot: p, idx, cx, cz, center: project3D(cx, 0.12, cz, cw, ch) };
        }).sort((a, b) => b.center.depth - a.center.depth);

        sorted.forEach(({ plot, idx, cx, cz }) => {
          const pct = s.plotPct[idx];
          const st = getStatusColor(pct);
          const isSel = plot.id === state.selectedPlotId;
          const h = 0.09 + (pct / 100) * 0.25;

          const topPoly = extrudePolygon(plot.poly, 0.01, h, {
            top: isSel ? st.hex : st.hex + 'cc',
            sideA: st.sideA,
            sideB: st.sideB,
            edge: isSel ? '#ffffff' : '#67e8f9',
            topEdge: isSel ? '#ffffff' : '#67e8f9',
            edgeW: isSel ? 2.6 : 1.15,
          }, cw, ch);

          hitPolygons.push({ id: plot.id, poly: topPoly });

          const lbl = project3D(cx, h + 0.04, cz, cw, ch);
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 11.5px "Instrument Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(plot.id, lbl.x, lbl.y - 2);
          ctx.font = '600 9.5px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.fillText(`${pct}%`, lbl.x, lbl.y + 10);

          // 3D IoT Telemetry Beacon Pole (mirrors RumahUnjah3DScene.jsx)
          if (state.layers.iot && plot.iot) {
            const bBase = project3D(cx + 0.24, h + 0.01, cz - 0.22, cw, ch);
            const bTip  = project3D(cx + 0.24, h + 0.56, cz - 0.22, cw, ch);
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(bBase.x, bBase.y);
            ctx.lineTo(bTip.x, bTip.y);
            ctx.stroke();

            const glowR = 6 + Math.sin(now * 0.005 + idx) * 2.5;
            ctx.beginPath();
            ctx.arc(bTip.x, bTip.y, glowR, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(245, 158, 11, 0.34)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(bTip.x, bTip.y, 3.8, 0, Math.PI * 2);
            ctx.fillStyle = '#fbbf24';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }

          // GPS Photo Pin Marker
          if (state.layers.pins && plot.pin) {
            const pPos = project3D(cx - 0.24, h + 0.14, cz - 0.18, cw, ch);
            ctx.beginPath();
            ctx.arc(pPos.x, pPos.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#3b82f6';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.3;
            ctx.stroke();
          }
        });
      }
    }
    requestAnimationFrame(render3DScene);
  }

  /* ==================== PLOT INSPECTOR ==================== */
  function renderPlotInspector() {
    const el = document.getElementById('epPlotInspector');
    if (!el) return;
    const s = SCENARIOS[state.scenario];
    const idx = Math.max(0, MOCKUP_PLOTS.findIndex((x) => x.id === state.selectedPlotId));
    const p = MOCKUP_PLOTS[idx];
    const pct = s.plotPct[idx];
    const apprK = s.plotApprK[idx];
    const pendK = s.plotPendK[idx];
    const remK = Math.max(0, 500 - apprK - pendK);
    const st = getStatusColor(pct);

    el.innerHTML = `
      <div class="ep-insp-head">
        <span class="ep-chip green">Zone ${p.zone} • 5.0 Ha</span>
        <span class="ep-chip slate">${state.lang === 'bm' ? st.labelBm : st.labelEn}</span>
      </div>
      <h3 class="ep-insp-title">${p.code}</h3>
      <div>
        <div class="ep-insp-row" style="margin-bottom:5px;">
          <span>${state.lang === 'bm' ? 'Kemajuan Spatial' : 'Spatial Progress'}</span>
          <strong>${pct}%</strong>
        </div>
        <div class="ep-bar"><span style="width:${pct}%;background:${st.hex};"></span></div>
      </div>
      <div class="ep-insp-list">
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Peruntukan Plot' : 'Plot Cap (Mockup)'}</span>
          <strong>RM 500,000</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Bajet Diluluskan' : 'Approved Budget'}</span>
          <strong style="color:#047857;">RM ${apprK}k</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Dalam Proses' : 'Pending Claims'}</span>
          <strong style="color:#0369a1;">RM ${pendK}k</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Baki Peruntukan' : 'Remaining Cap'}</span>
          <strong>RM ${remK}k</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Menara IoT' : 'IoT Beacon'}</span>
          <strong>${p.iot ? (state.lang === 'bm' ? 'Aktif (Mockup)' : 'Active (Mockup)') : (state.lang === 'bm' ? 'Zon Kongsi' : 'Zone Shared')}</strong>
        </div>
        <div class="ep-insp-row">
          <span>${state.lang === 'bm' ? 'Koordinat KML' : 'KML Coordinates'}</span>
          <strong style="color:#64748b;">${state.lang === 'bm' ? 'Disembunyikan' : 'Masked'}</strong>
        </div>
      </div>
      <div class="ep-plot-pills">
        ${MOCKUP_PLOTS.map((pl) => `
          <button type="button" class="ep-plot-pill ${pl.id === state.selectedPlotId ? 'is-active' : ''}" data-pick-plot="${pl.id}">${pl.id}</button>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('[data-pick-plot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedPlotId = btn.getAttribute('data-pick-plot');
        render2DMap();
        renderPlotInspector();
      });
    });
  }

  /* ==================== 4. MODULES OVERVIEW ==================== */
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

  /* ==================== POINTER ORBIT & CONTROLS ==================== */
  if (canvas) {
    let dragging = false, moved = false, lastX = 0, lastY = 0;
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true; moved = false; lastX = e.clientX; lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
      state.cam.yaw += dx * 0.008;
      state.cam.pitch = Math.max(0.18, Math.min(1.42, state.cam.pitch + dy * 0.007));
      lastX = e.clientX; lastY = e.clientY;
    });
    canvas.addEventListener('pointerup', (e) => {
      dragging = false;
      if (!moved) {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left, py = e.clientY - rect.top;
        for (let i = hitPolygons.length - 1; i >= 0; i--) {
          if (pointInPoly(px, py, hitPolygons[i].poly)) {
            state.selectedPlotId = hitPolygons[i].id;
            render2DMap();
            renderPlotInspector();
            break;
          }
        }
      }
    });
  }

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

  const filterSel = document.getElementById('epPlotFilterSelect');
  if (filterSel) {
    filterSel.addEventListener('change', (e) => {
      state.plotFilter = e.target.value;
      renderDashboard();
    });
  }

  const baseBtn = document.getElementById('epToggleBaseline');
  if (baseBtn) {
    baseBtn.addEventListener('click', () => {
      state.showBaseline = !state.showBaseline;
      baseBtn.classList.toggle('is-active', state.showBaseline);
      renderGraphs();
    });
  }

  const cpmBtn = document.getElementById('epToggleCpm');
  if (cpmBtn) {
    cpmBtn.addEventListener('click', () => {
      state.highlightCpm = !state.highlightCpm;
      cpmBtn.classList.toggle('is-active', state.highlightCpm);
      renderGraphs();
    });
  }

  document.querySelectorAll('[data-gis-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gisView = btn.getAttribute('data-gis-view');
      document.querySelectorAll('[data-gis-view]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const vp = document.getElementById('epGisViewports');
      if (vp) vp.className = `ep-gis-viewports mode-${state.gisView}`;
    });
  });

  const measureBtn = document.getElementById('epMeasureBtn');
  if (measureBtn) {
    measureBtn.addEventListener('click', () => {
      state.measureMode = !state.measureMode;
      state.measurePts = [];
      measureBtn.classList.toggle('is-active', state.measureMode);
      if (state.measureMode && state.gisView === '3d') {
        state.gisView = 'split';
        document.querySelectorAll('[data-gis-view]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-gis-view') === 'split'));
        const vp = document.getElementById('epGisViewports');
        if (vp) vp.className = 'ep-gis-viewports mode-split';
      }
      render2DMap();
    });
  }

  const duskBtn = document.getElementById('epDuskBtn');
  if (duskBtn) {
    duskBtn.addEventListener('click', () => {
      state.duskMode = !state.duskMode;
      duskBtn.classList.toggle('is-active', state.duskMode);
      const stg = document.getElementById('epCanvasStage');
      if (stg) stg.classList.toggle('is-dusk', state.duskMode);
    });
  }

  const spinBtn = document.getElementById('epAutoSpinBtn');
  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      state.cam.autoSpin = !state.cam.autoSpin;
      spinBtn.classList.toggle('is-active', state.cam.autoSpin);
    });
  }

  document.querySelectorAll('[data-layer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-layer');
      state.layers[k] = !state.layers[k];
      btn.classList.toggle('is-on', state.layers[k]);
      render2DMap();
    });
  });

  document.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-cam');
      document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (mode === 'iso') { state.cam.yaw = 0.42; state.cam.pitch = 0.72; state.cam.zoom = 1.0; }
      if (mode === 'top') { state.cam.yaw = 0.001; state.cam.pitch = 1.42; state.cam.zoom = 1.08; }
      if (mode === 'low') { state.cam.yaw = -0.68; state.cam.pitch = 0.34; state.cam.zoom = 1.15; }
    });
  });

  document.getElementById('epZoomIn')?.addEventListener('click', () => { state.cam.zoom = Math.min(1.55, state.cam.zoom + 0.12); });
  document.getElementById('epZoomOut')?.addEventListener('click', () => { state.cam.zoom = Math.max(0.7, state.cam.zoom - 0.12); });
  document.getElementById('epCamReset')?.addEventListener('click', () => { state.cam.yaw = 0.42; state.cam.pitch = 0.72; state.cam.zoom = 1.0; });

  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'bm') state.lang = 'bm';

  applyTranslations();
  requestAnimationFrame(render3DScene);
})();
