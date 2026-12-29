/* ============================================================================
   eProjek360 — Single-Page Showcase Engine (v3)
   - Executive Dashboard (5-KPI strip, S-Curve, 10-Plot RM 5M Budget Tracker)
   - 4 Analytics Graphs (BQ/PO/Invoice, Cashflow, 90%-Limit Capacity, WBS/CPM)
   - Real Interactive 2D Earth Map (Leaflet: Earth Hybrid / Satellite / Terrain)
   - Real Three.js WebGL 3D Earth Terrain (stitched Earth tiles on 3D slab,
     extruded 3D plot polygons, glowing cyan edges, IoT beacons, Day/Dusk)
   - 100% generic public mockup plain & synthetic data (zero real client info)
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
      'hero.title': 'eProjek360: Executive Dashboard, Analytics Graphs and 3D GIS',
      'hero.desc':
        'An interactive overview of the eProjek360 executive dashboard, 10 plot budget tracker, S Curve and EVM financial charts, resource capacity tracking, real 2D and 3D Earth maps, and all 9 operational modules using sample mockup data with no real project or agency details shown.',
      'hero.stat1Label': 'Operational Modules',
      'hero.stat1Sub': '4 core groups (Admin and System excluded)',
      'hero.stat2Label': 'Mockup Pilot Scale',
      'hero.stat2Sub': '10 plots × 5 Ha · RM 5.0M cap',
      'hero.stat3Label': 'Analytics & GIS',
      'hero.stat3Sub': 'S Curve, BQ/PO, Cashflow, 3D',
      'hero.stat4Label': 'Language Support',
      'hero.stat4Sub': 'Full bilingual interface',
      'dash.kicker': '01 • EXECUTIVE DASHBOARD (MOCKUP)',
      'dash.title': '5 KPI Overview, S Curve and 10 Plot Budget Tracker',
      'dash.scenM6': 'Month 6 (Midway)',
      'dash.scenM9': 'Month 9 (Near Complete)',
      'dash.scenM12': 'Month 12 (Handover)',
      'dash.scurveTitle': 'Project Progress S Curve (Baseline vs Verified Actual vs Forecast)',
      'dash.scurveSub': 'Hover any month to inspect Planned, Verified Actual, and Forecast progress.',
      'dash.legPlan': 'Planned (Baseline)',
      'dash.legAct': 'Verified Actual',
      'dash.legFore': 'Forecast',
      'dash.legCur': 'Current Reporting Month',
      'dash.plotsTitle': '10 Plot Field Progress and RM 5,000,000 Budget Tracker',
      'dash.btnBase': 'Baseline',
      'dash.btnCpm': 'CPM Only',
      'gr.kicker': '02 • FINANCIAL, SCHEDULE & CAPACITY GRAPHS',
      'gr.title': 'BQ Budget vs PO/Invoice, Monthly Cashflow & Resource Capacity',
      'gr.bqTitle': 'BQ Budget vs Actual Invoice & Open PO',
      'gr.bqSub': 'Stacked Certified Invoice + Open PO against BQ budget (RM).',
      'gr.legBq': 'BQ Budget',
      'gr.legInv': 'Actual Invoice',
      'gr.legPo': 'Open PO Committed',
      'gr.cfTitle': 'Cumulative Cashflow Curve',
      'gr.cfSub': '12 month planned cashflow vs certified drawdown (RM Millions).',
      'gr.legCfPlan': 'Planned Cashflow',
      'gr.legCfAct': 'Certified Drawdown',
      'gr.resTitle': 'Fleet & Crew Capacity Utilization',
      'gr.resSub': 'Machinery & teams monitored against the 90% overload threshold.',
      'gr.limitBadge': '90% Limit Line',
      'gr.ganttTitle': 'WBS Schedule & Critical Path (CPM)',
      'gr.ganttSub': '12 month baseline (ΣW = 100.0%) with Baseline and CPM toggles.',
      'map.kicker': '03 • INTERACTIVE 2D / 3D EARTH & TERRAIN GIS MAP (MOCKUP)',
      'map.title': 'Split 2D Earth Map & 3D Extruded Terrain Model (50 Ha)',
      'map.viewSplit': 'Split View',
      'map.view2d': '2D Map',
      'map.view3d': '3D View',
      'map.measure': 'Measure',
      'map.dusk': 'Dusk',
      'map.spin': 'Auto Orbit',
      'map.layPlots': 'Plots (P1 to P10)',
      'map.layCanals': 'Drainage & River',
      'map.layRoads': 'Farm Roads',
      'map.layIot': 'IoT Beacons',
      'map.layPins': 'GPS Photo Pins',
      'map.baseHybrid': 'Earth Hybrid',
      'map.baseSat': 'Satellite',
      'map.baseTerrain': 'Terrain',
      'map.camIso': '3D Iso',
      'map.camTop': 'Top Down',
      'map.camLow': 'Low Flyover',
      'map.pane2d': '2D Interactive Earth Map (Leaflet GIS)',
      'map.pane3d': '3D Earth Terrain & Extruded Plots (Three.js)',
      'map.hint': 'Drag to orbit • Click plot',
      'map.st100': '100% Complete',
      'map.st60': '60 to 99% Advanced',
      'map.st1': '1 to 59% In Progress',
      'map.st0': '0% Scheduled',
      'map.disclaimer': 'Public agricultural demo area with sample plots. No real client KML or site coordinates are shown.',
      'mod.kicker': '04 • SYSTEM ARCHITECTURE (ADMIN AND SYSTEM EXCLUDED)',
      'mod.title': 'All 9 Operational Modules at a Glance',
      'mod.excludedNote': 'Admin and System Excluded',
      'foot.note':
        'All KPIs, charts, 2D and 3D GIS overlays, and plot figures shown on this page use sample mockup data to demonstrate how eProjek360 works. No real client or agency records are exposed.',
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
      'hero.title': 'eProjek360: Dashboard Eksekutif, Graf Analitik & GIS 3D',
      'hero.desc':
        'Paparan ringkas dashboard eksekutif eProjek360, penjejak bajet 10 plot, graf Keluk S & EVM, graf kapasiti jentera, peta GIS 2D dan 3D bumi sebenar serta semua 9 modul operasi menggunakan data mockup sahaja tanpa maklumat sebenar.',
      'hero.stat1Label': 'Modul Operasi',
      'hero.stat1Sub': '4 kumpulan teras (tanpa Tadbir & Sistem)',
      'hero.stat2Label': 'Skala Mockup',
      'hero.stat2Sub': '10 plot × 5 Ha · Had RM 5.0M',
      'hero.stat3Label': 'Analitik & GIS',
      'hero.stat3Sub': 'Keluk S, BQ/PO, Aliran Tunai, 3D',
      'hero.stat4Label': 'Sokongan Bahasa',
      'hero.stat4Sub': 'Antaramuka dwibahasa penuh',
      'dash.kicker': '01 • DASHBOARD EKSEKUTIF (MOCKUP)',
      'dash.title': 'Kokpit 5 KPI, Keluk S & Penjejak Bajet 10 Plot',
      'dash.scenM6': 'Bulan 6 (Pertengahan)',
      'dash.scenM9': 'Bulan 9 (Hampir Siap)',
      'dash.scenM12': 'Bulan 12 (Penyerahan)',
      'dash.scurveTitle': 'Keluk S Kemajuan Projek (Dirancang vs Sebenar Disahkan vs Ramalan)',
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
      'gr.bqTitle': 'Bajet BQ vs Invois Sebenar & PO Aktif',
      'gr.bqSub': 'Invois disahkan + PO aktif berbanding bajet BQ (RM).',
      'gr.legBq': 'Bajet BQ',
      'gr.legInv': 'Invois Sebenar',
      'gr.legPo': 'Komitmen PO Aktif',
      'gr.cfTitle': 'Keluk Aliran Tunai Kumulatif',
      'gr.cfSub': 'Aliran tunai dirancang vs tuntutan disahkan 12 bulan (RM Juta).',
      'gr.legCfPlan': 'Aliran Tunai Dirancang',
      'gr.legCfAct': 'Tuntutan Disahkan',
      'gr.resTitle': 'Penggunaan Kapasiti Jentera & Pasukan',
      'gr.resSub': 'Pemantauan kapasiti jentera & pasukan terhadap ambang had 90%.',
      'gr.limitBadge': 'Garis Had 90%',
      'gr.ganttTitle': 'Jadual WBS & Laluan Kritikal (CPM)',
      'gr.ganttSub': 'Garis masa 12 bulan (ΣW = 100.0%) dengan togol Baseline & CPM.',
      'map.kicker': '03 • PETA BUMI & RUPA BUMI GIS 2D / 3D INTERAKTIF (MOCKUP)',
      'map.title': 'Dwi-Paparan Peta Bumi 2D & Model Tapak 3D (50 Hektar)',
      'map.viewSplit': 'Dwi-Paparan',
      'map.view2d': 'Peta 2D',
      'map.view3d': 'Paparan 3D',
      'map.measure': 'Ukur Jarak',
      'map.dusk': 'Senja',
      'map.spin': 'Pusing Auto',
      'map.layPlots': 'Plot (P1 ke P10)',
      'map.layCanals': 'Saliran & Sungai',
      'map.layRoads': 'Jalan Ladang',
      'map.layIot': 'Menara IoT',
      'map.layPins': 'Pin Foto GPS',
      'map.baseHybrid': 'Bumi Hibrid',
      'map.baseSat': 'Satelit',
      'map.baseTerrain': 'Rupa Bumi',
      'map.camIso': '3D Iso',
      'map.camTop': 'Atas 2D',
      'map.camLow': 'Terbang Rendah',
      'map.pane2d': 'Peta Bumi 2D Interaktif (Leaflet GIS)',
      'map.pane3d': 'Rupa Bumi 3D & Poligon Plot (Three.js)',
      'map.hint': 'Seret untuk pusing • Klik plot',
      'map.st100': '100% Siap',
      'map.st60': '60 hingga 99% Maju',
      'map.st1': '1 hingga 59% Berjalan',
      'map.st0': '0% Belum Mula',
      'map.disclaimer': 'Kawasan sawah umum untuk demonstrasi dengan plot contoh. Tiada fail KML atau koordinat klien sebenar.',
      'mod.kicker': '04 • SENI BINA SISTEM (TANPA TADBIR & SISTEM)',
      'mod.title': 'Ringkasan Semua 9 Modul Operasi',
      'mod.excludedNote': 'Tadbir & Sistem Dikecualikan',
      'foot.note':
        'Semua KPI, graf, lapisan GIS 2D/3D dan angka plot di halaman ini adalah 100% data mockup bagi memaparkan seni bina eProjek360 tanpa mendedahkan rekod sebenar.',
      'foot.cta': 'hubungi saya →',
    },
  };

  const MODULE_GROUPS = [
    {
      title: { en: 'Main', bm: 'Utama' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-chart-pie',
          name: { en: 'Executive Dashboard & 3D', bm: 'Dashboard & 3D' },
          desc: {
            en: '5 KPI executive overview combining Budget Ready to Release, weighted S Curve progress, 10 plot budget tracker, and a 3D terrain view.',
            bm: 'Paparan eksekutif 5 KPI menggabungkan Pelepasan Bajet, kemajuan Keluk S berwajaran, penjejak bajet 10 plot dan pratonton 3D.',
          },
        },
        {
          icon: 'fa-solid fa-stamp',
          name: { en: 'Approvals & Budget Release', bm: 'Kelulusan & Bajet' },
          desc: {
            en: 'Multi tier role based review pipeline (Submit → Technical Review → Digital Sign Off → Budget Release) with resubmit tracking.',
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
            en: 'Multi project portfolio engine powered by 4 reusable templates for Smart Agriculture, Construction, Engineering, and IT Delivery.',
            bm: 'Enjin portfolio pelbagai projek disokong 4 template industri (Pertanian Pintar, Pembinaan, Kejuruteraan, Penyampaian IT).',
          },
        },
        {
          icon: 'fa-solid fa-bars-staggered',
          name: { en: 'WBS, Gantt & Milestones', bm: 'WBS, Gantt & Milestone' },
          desc: {
            en: '100% weighted Work Breakdown Structure with locked baselines, Critical Path Method (CPM) highlights, and milestone tracking.',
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
            en: 'Offline ready PWA daily logs capturing weather, crew, machinery, geotagged site photos, and SHA 256 verification checksums.',
            bm: 'Laporan harian tapak PWA mod offline merekod cuaca, tenaga kerja, jentera, foto bergeotag dan checksum SHA 256.',
          },
        },
        {
          icon: 'fa-solid fa-earth-asia',
          name: { en: 'GIS Map & 3D Terrain', bm: 'Peta GIS & Tapak 3D' },
          desc: {
            en: 'Split 2D and 3D geospatial console with Earth Satellite and Terrain basemaps, extruded plots, drainage, roads, IoT beacons, and distance measurement.',
            bm: 'Konsol spatial 2D dan 3D bersepadu dengan peta Satelit dan Rupa Bumi, poligon 3D, saliran, jalan ladang, menara IoT dan ukuran jarak.',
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
            en: 'Earned Value Management (CPI and SPI), BQ budget vs PO and invoice matching, cumulative cashflow charts, and IPC, PO, and VO tracking.',
            bm: 'Analitik Nilai Diperoleh (CPI dan SPI), padanan bajet BQ vs PO dan invois, graf aliran tunai dan penjejakan IPC, PO serta VO.',
          },
        },
        {
          icon: 'fa-solid fa-tractor',
          name: { en: 'Resources, Fleet & Stock', bm: 'Sumber & Jentera' },
          desc: {
            en: 'Machinery and field crew utilization monitoring with 90% overload alerts, downtime tracking, and low stock reorder alerts.',
            bm: 'Pemantauan penggunaan jentera dan pasukan dengan amaran beban lampau 90%, rekod masa rosak dan amaran stok rendah.',
          },
        },
      ],
    },
  ];

  function getStatusColor(pct) {
    if (pct >= 100) return { hex: '#10b981', num: 0x10b981, labelEn: 'Complete', labelBm: 'Siap' };
    if (pct >= 60)  return { hex: '#0ea5e9', num: 0x0ea5e9, labelEn: 'Advanced', labelBm: 'Maju' };
    if (pct > 0)    return { hex: '#f59e0b', num: 0xf59e0b, labelEn: 'In Progress', labelBm: 'Berjalan' };
    return { hex: '#64748b', num: 0x64748b, labelEn: 'Scheduled', labelBm: 'Belum Mula' };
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
    { code: 'BQ 01', wbs: '01.0', name: { en: 'Preliminaries & Survey', bm: 'Kerja Awalan & Ukur' }, start: 1, dur: 2, budgetK: 500, cpm: false },
    { code: 'BQ 02', wbs: '02.0', name: { en: '50 Ha Land Levelling', bm: 'Perataan Tanah 50 Ha' }, start: 2, dur: 4, budgetK: 1150, cpm: true },
    { code: 'BQ 03', wbs: '03.0', name: { en: 'Drainage & Sluice Gates', bm: 'Saliran & Pintu Air' }, start: 4, dur: 4, budgetK: 1450, cpm: true },
    { code: 'BQ 04', wbs: '04.0', name: { en: 'Farm Access Roads', bm: 'Jalan Akses Ladang' }, start: 5, dur: 4, budgetK: 850, cpm: false },
    { code: 'BQ 05', wbs: '05.0', name: { en: 'IoT Towers & Telemetry', bm: 'Menara IoT & Telemetri' }, start: 7, dur: 4, budgetK: 700, cpm: true },
    { code: 'BQ 06', wbs: '06.0', name: { en: 'Testing & Handover', bm: 'Pengujian & Penyerahan' }, start: 10, dur: 3, budgetK: 350, cpm: true },
  ];

  const RESOURCES_LABELS = [
    { en: 'Excavator A & B', bm: 'Jengkaut A & B' },
    { en: 'Laser Grader', bm: 'Perata Laser' },
    { en: 'Drainage Crew', bm: 'Pasukan Saliran' },
    { en: 'Road Roller', bm: 'Penggelek Jalan' },
    { en: 'IoT Field Team', bm: 'Pasukan IoT' },
    { en: 'Survey Unit', bm: 'Unit Ukur' },
  ];

  // Generic public demonstration paddy plain — aligned to the real diagonal paddy crop grid (~31.2 deg ENE)
  const DEMO_CENTER = { lat: 3.5304, lng: 101.1168 };
  const FIELD_ANGLE_RAD = (31.2 * Math.PI) / 180; // Matches real SW-to-NE paddy bund orientation
  const DEG_PER_M = 1 / 111132;
  const COS_A = Math.cos(FIELD_ANGLE_RAD);
  const SIN_A = Math.sin(FIELD_ANGLE_RAD);

  // Convert local field-aligned meters (u = SW->NE along road, v = SE->NW across plots) to [lat, lng]
  function fieldMetersToLatLng(uM, vM) {
    const eastM = uM * COS_A - vM * SIN_A;
    const northM = uM * SIN_A + vM * COS_A;
    return [
      DEMO_CENTER.lat + northM * DEG_PER_M,
      DEMO_CENTER.lng + eastM * DEG_PER_M,
    ];
  }

  function buildDemoPlots() {
    // 10 synthetic paddy plots (~5 Ha each: 185m x 260m) aligned tightly to the real rectangular crop grid
    const specs = [
      { id: 'P1', code: 'Plot 1', zone: 'A', col: -2, row:  1, iot: true,  pin: true },
      { id: 'P2', code: 'Plot 2', zone: 'A', col: -1, row:  1, iot: false, pin: false },
      { id: 'P3', code: 'Plot 3', zone: 'B', col:  0, row:  1, iot: true,  pin: true },
      { id: 'P4', code: 'Plot 4', zone: 'B', col:  1, row:  1, iot: false, pin: false },
      { id: 'P5', code: 'Plot 5', zone: 'C', col:  2, row:  1, iot: true,  pin: true },
      { id: 'P6', code: 'Plot 6', zone: 'C', col: -2, row: -1, iot: false, pin: false },
      { id: 'P7', code: 'Plot 7', zone: 'D', col: -1, row: -1, iot: true,  pin: true },
      { id: 'P8', code: 'Plot 8', zone: 'D', col:  0, row: -1, iot: false, pin: false },
      { id: 'P9', code: 'Plot 9', zone: 'E', col:  1, row: -1, iot: true,  pin: true },
      { id: 'P10', code: 'Plot 10', zone: 'E', col: 2, row: -1, iot: false, pin: false },
    ];
    const plotW = 180; // meters along road axis (u)
    const plotD = 250; // meters across bund axis (v)
    const gapU = 14;   // bund gap between adjacent plots
    const canalHalf = 18; // center irrigation canal half-width

    return specs.map((sp) => {
      const cu = sp.col * (plotW + gapU);
      const cv = sp.row * (plotD / 2 + canalHalf);
      const hu = plotW / 2;
      const hv = plotD / 2;
      const [cLat, cLng] = fieldMetersToLatLng(cu, cv);
      const [iotLat, iotLng] = fieldMetersToLatLng(cu + hu * 0.55, cv + hv * 0.55);
      const [pinLat, pinLng] = fieldMetersToLatLng(cu - hu * 0.55, cv - hv * 0.55);
      const ring = [
        fieldMetersToLatLng(cu - hu, cv + hv),
        fieldMetersToLatLng(cu + hu, cv + hv),
        fieldMetersToLatLng(cu + hu, cv - hv),
        fieldMetersToLatLng(cu - hu, cv - hv),
      ];
      return { ...sp, ha: 5.0, lat: cLat, lng: cLng, iotPos: [iotLat, iotLng], pinPos: [pinLat, pinLng], ring };
    });
  }

  const DEMO_PLOTS = buildDemoPlots();

  const DEMO_CANAL = [
    fieldMetersToLatLng(-520, 0),
    fieldMetersToLatLng(-170, 0),
    fieldMetersToLatLng(170, 0),
    fieldMetersToLatLng(520, 0),
  ];

  const DEMO_ROAD = [
    fieldMetersToLatLng(-510, -290),
    fieldMetersToLatLng(510, -290),
  ];

  const state = {
    lang: 'en',
    scenario: 'm6',
    plotFilter: 'all',
    showBaseline: true,
    highlightCpm: false,
    gisView: 'split',
    basemap: 'satellite', // Clean pure Earth Satellite by default (toggle Hybrid or Terrain anytime)
    selectedPlotId: 'P3',
    duskMode: false,
    measureMode: false,
    measurePts: [],
    layers: { plots: true, canals: true, roads: true, iot: true, pins: true },
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const pick = (obj) => obj[state.lang] || obj.en;
  const fmtShortRM = (k) => (k >= 1000 ? `RM ${(k / 1000).toFixed(2)}M` : `RM ${k}k`);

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
    updateLeafletOverlays();
    updateThreePlotStyles();
    renderPlotInspector();
    renderModules();
  }

  /* ==================== 1. EXECUTIVE DASHBOARD ==================== */
  function renderDashboard() {
    const s = SCENARIOS[state.scenario];
    const variance = +(s.actual - s.planned).toFixed(1);
    const releasedPct = Math.round((s.releasedK / 5000) * 100);
    const remainingK = Math.max(0, 5000 - s.releasedK - s.pendingK);

    const kpiGrid = document.getElementById('epKpiGrid');
    if (kpiGrid) {
      kpiGrid.innerHTML = `
        <div class="ep-kpi highlight">
          <div class="ep-kpi-top">
            <span class="ep-kpi-lbl">${state.lang === 'bm' ? 'Bajet Sedia Dilepaskan' : 'Budget Ready to Release'}</span>
            <span class="ep-kpi-ico white"><i class="fa-solid fa-money-bill-wave"></i></span>
          </div>
          <div class="ep-kpi-val-row">
            <span class="ep-kpi-val">${fmtShortRM(s.releasedK)}</span>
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
            <span class="ep-kpi-val" style="color:${variance < 0 ? '#e11d48' : '#059669'};">${
              variance < 0
                ? `${Math.abs(variance)} pp ${state.lang === 'bm' ? 'lewat' : 'behind'}`
                : variance > 0
                  ? `${variance} pp ${state.lang === 'bm' ? 'awal' : 'ahead'}`
                  : (state.lang === 'bm' ? 'Tepat' : 'On track')
            }</span>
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
          <div class="ep-kpi-sub"><i class="fa-solid fa-circle-check" style="color:#10b981;"></i> ${s.milestonesDone === 9 ? (state.lang === 'bm' ? 'Semua milestone selesai' : 'All milestones signed off') : (state.lang === 'bm' ? `Seterusnya: MS 0${s.milestonesDone + 1} (${s.monthLabel})` : `Next: MS 0${s.milestonesDone + 1} (${s.monthLabel})`)}</div>
        </div>
      `;
    }

    // S-Curve Chart (Chart.js 4 — smooth spline, crisp crosshair tooltips, vertical Current Month marker)
    const readout = document.getElementById('epScurveReadout');
    if (readout) readout.textContent = `${s.monthLabel}: ${s.actual.toFixed(1)}% (Plan ${s.planned.toFixed(1)}%)`;
    renderSCurveChart(s, readout);

    // 10-Plot Budget Tracker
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
        DEMO_PLOTS.map((p) => `<option value="${p.id}" ${state.plotFilter === p.id ? 'selected' : ''}>${p.code} (5 Ha · RM 500k)</option>`).join('');
      filterSel.value = state.plotFilter;
    }

    const plotsGrid = document.getElementById('epPlotsGrid');
    if (plotsGrid) {
      const visible = DEMO_PLOTS.filter((p) => state.plotFilter === 'all' || p.id === state.plotFilter);
      plotsGrid.innerHTML = visible.map((p) => {
        const idx = DEMO_PLOTS.indexOf(p);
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
          selectPlot(card.getAttribute('data-jump-plot'));
          document.getElementById('map3d')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }
  }

  /* ==================== 2. COMMERCIAL CHART.JS ANALYTICS SUITE ==================== */
  const chartInstances = {};
  const MONTHS_12 = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
  const CHART_FONT = "'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif";

  function destroyChart(key) {
    if (chartInstances[key]) {
      chartInstances[key].destroy();
      delete chartInstances[key];
    }
  }

  function renderSCurveChart(s, readout) {
    const canvas = document.getElementById('epScurveCanvas');
    if (!canvas || typeof window.Chart === 'undefined') return;
    destroyChart('scurve');

    const ctx = canvas.getContext('2d');
    const actualGrad = ctx.createLinearGradient(0, 0, 0, 260);
    actualGrad.addColorStop(0, 'rgba(16, 185, 129, 0.20)');
    actualGrad.addColorStop(1, 'rgba(16, 185, 129, 0.0)');

    const actualPadded = MONTHS_12.map((_, i) => (i < s.actualSeries.length ? s.actualSeries[i] : null));
    const forecastSeries = PLANNED_SERIES.map((pv, i) => {
      if (i < s.monthIdx) return null;
      if (i === s.monthIdx) return s.actual;
      const frac = (i - s.monthIdx) / Math.max(1, 11 - s.monthIdx);
      return Math.min(100, +(pv - (s.planned - s.actual) * (1 - frac)).toFixed(1));
    });

    const currentMonthPlugin = {
      id: 'currentMonthMarker',
      afterDatasetsDraw(chart) {
        const { ctx: c, chartArea, scales } = chart;
        if (!chartArea || !scales.x) return;
        const x = scales.x.getPixelForValue(s.monthIdx);
        c.save();
        c.beginPath();
        c.setLineDash([5, 4]);
        c.strokeStyle = '#94a3b8';
        c.lineWidth = 1.5;
        c.moveTo(x, chartArea.top);
        c.lineTo(x, chartArea.bottom);
        c.stroke();
        c.setLineDash([]);

        const lbl = state.lang === 'bm' ? `Semasa (${s.monthLabel})` : `Current (${s.monthLabel})`;
        c.font = `700 10.5px ${CHART_FONT}`;
        const tw = c.measureText(lbl).width + 14;
        const bx = Math.min(Math.max(chartArea.left, x - tw / 2), chartArea.right - tw);
        const by = chartArea.top + 4;
        c.fillStyle = '#f1f5f9';
        c.strokeStyle = '#cbd5e1';
        c.lineWidth = 1;
        c.beginPath();
        c.roundRect(bx, by, tw, 20, 6);
        c.fill();
        c.stroke();
        c.fillStyle = '#334155';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(lbl, bx + tw / 2, by + 10);
        c.restore();
      },
    };

    chartInstances.scurve = new window.Chart(ctx, {
      type: 'line',
      data: {
        labels: MONTHS_12,
        datasets: [
          {
            label: state.lang === 'bm' ? 'Dirancang (Baseline)' : 'Planned (Baseline)',
            data: PLANNED_SERIES,
            borderColor: '#0284c7',
            backgroundColor: '#0284c7',
            borderWidth: 2.2,
            tension: 0.34,
            pointRadius: 3,
            pointHoverRadius: 5,
          },
          {
            label: state.lang === 'bm' ? 'Sebenar Disahkan' : 'Verified Actual',
            data: actualPadded,
            borderColor: '#10b981',
            backgroundColor: actualGrad,
            fill: true,
            borderWidth: 3.2,
            tension: 0.34,
            pointRadius: 4.2,
            pointBackgroundColor: '#10b981',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 1.8,
            pointHoverRadius: 6,
            spanGaps: false,
          },
          {
            label: state.lang === 'bm' ? 'Ramalan' : 'Forecast',
            data: forecastSeries,
            borderColor: '#f59e0b',
            backgroundColor: '#f59e0b',
            borderWidth: 2.2,
            borderDash: [6, 4],
            tension: 0.34,
            pointRadius: 0,
            pointHoverRadius: 4,
            spanGaps: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        onHover: (_, elements) => {
          if (readout && elements.length > 0) {
            const i = elements[0].index;
            const act = actualPadded[i];
            const valTxt = act != null ? `${act}%` : `${forecastSeries[i]}% est`;
            readout.textContent = `${MONTHS_12[i]}: ${valTxt} (Plan ${PLANNED_SERIES[i]}%)`;
          }
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 7,
              boxHeight: 7,
              pointStyleWidth: 16,
              padding: 22,
              font: { family: CHART_FONT, size: 12, weight: '600' },
              color: '#475569',
            },
          },
          tooltip: {
            backgroundColor: '#0f172a',
            titleFont: { family: CHART_FONT, size: 12, weight: '700' },
            bodyFont: { family: CHART_FONT, size: 12 },
            padding: 10,
            cornerRadius: 9,
            callbacks: { label: (c) => (c.parsed.y != null ? ` ${c.dataset.label}: ${c.parsed.y}%` : '') },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: CHART_FONT, size: 11, weight: '600' }, color: '#64748b' },
          },
          y: {
            min: 0,
            max: 100,
            ticks: { stepSize: 25, callback: (v) => `${v}%`, font: { family: CHART_FONT, size: 11 }, color: '#64748b' },
            grid: { color: '#f1f5f9' },
            border: { display: false },
          },
        },
      },
      plugins: [currentMonthPlugin],
    });
  }

  function renderGraphs() {
    const s = SCENARIOS[state.scenario];
    const evmBadge = document.getElementById('epEvmBadge');
    if (evmBadge) evmBadge.textContent = `CPI ${s.cpi.toFixed(2)} • SPI ${s.spi.toFixed(2)}`;

    const cfReadout = document.getElementById('epCashflowReadout');
    const latestCf = s.cashflowAct[s.cashflowAct.length - 1];
    if (cfReadout) cfReadout.textContent = `RM ${latestCf.toFixed(2)}M / 5.00M`;

    if (typeof window.Chart !== 'undefined') {
      // Chart A: BQ Budget vs Stacked (Actual Invoice + Open PO) in RM '000
      const bqCanvas = document.getElementById('epBqCanvas');
      if (bqCanvas) {
        destroyChart('bq');
        chartInstances.bq = new window.Chart(bqCanvas.getContext('2d'), {
          type: 'bar',
          data: {
            labels: WBS_BASE.map((w) => w.code),
            datasets: [
              {
                label: state.lang === 'bm' ? 'Bajet BQ' : 'BQ Budget',
                data: WBS_BASE.map((w) => w.budgetK),
                backgroundColor: '#cbd5e1',
                borderRadius: { topLeft: 5, topRight: 5 },
                borderSkipped: 'bottom',
                stack: 'budget',
                barPercentage: 0.72,
                categoryPercentage: 0.66,
              },
              {
                label: state.lang === 'bm' ? 'Invois Sebenar' : 'Actual Invoice',
                data: s.bqInvK,
                backgroundColor: '#10b981',
                borderRadius: (ctx) => (s.bqPoOpenK[ctx.dataIndex] > 0 ? 0 : { topLeft: 5, topRight: 5 }),
                borderSkipped: 'bottom',
                stack: 'spend',
                barPercentage: 0.72,
                categoryPercentage: 0.66,
              },
              {
                label: state.lang === 'bm' ? 'Komitmen PO Aktif' : 'Open PO Committed',
                data: s.bqPoOpenK,
                backgroundColor: '#38bdf8',
                borderRadius: { topLeft: 5, topRight: 5 },
                borderSkipped: 'bottom',
                stack: 'spend',
                barPercentage: 0.72,
                categoryPercentage: 0.66,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  usePointStyle: true,
                  pointStyle: 'circle',
                  boxWidth: 7,
                  boxHeight: 7,
                  pointStyleWidth: 16,
                  padding: 22,
                  font: { family: CHART_FONT, size: 11.5, weight: '600' },
                  color: '#475569',
                },
              },
              tooltip: {
                backgroundColor: '#0f172a',
                padding: 10,
                cornerRadius: 9,
                titleFont: { family: CHART_FONT, size: 12, weight: '700' },
                bodyFont: { family: CHART_FONT, size: 11.5 },
                callbacks: {
                  title: (items) => {
                    const w = WBS_BASE[items[0].dataIndex];
                    return `${w.code}: ${pick(w.name)}`;
                  },
                  label: (c) => ` ${c.dataset.label}: RM ${(c.parsed.y * 1000).toLocaleString()}`,
                },
              },
            },
            scales: {
              x: {
                stacked: true,
                grid: { display: false },
                ticks: { font: { family: CHART_FONT, size: 11, weight: '600' }, color: '#475569' },
              },
              y: {
                stacked: true,
                min: 0,
                max: 1600,
                ticks: {
                  stepSize: 400,
                  callback: (v) => (v === 0 ? 'RM 0' : v >= 1000 ? `RM ${(v / 1000).toFixed(1)}M` : `RM ${v}k`),
                  font: { family: CHART_FONT, size: 10.5 },
                  color: '#64748b',
                },
                grid: { color: '#f1f5f9' },
                border: { display: false },
              },
            },
          },
        });
      }

      // Chart B: Cumulative Cashflow Curve (Clean 0M..5M integer ticks + smooth spline)
      const cfCanvas = document.getElementById('epCashflowCanvas');
      if (cfCanvas) {
        destroyChart('cashflow');
        const cctx = cfCanvas.getContext('2d');
        const cfGrad = cctx.createLinearGradient(0, 0, 0, 230);
        cfGrad.addColorStop(0, 'rgba(13, 148, 136, 0.26)');
        cfGrad.addColorStop(1, 'rgba(13, 148, 136, 0.01)');

        const cfActPadded = MONTHS_12.map((_, i) => (i < s.cashflowAct.length ? s.cashflowAct[i] : null));

        chartInstances.cashflow = new window.Chart(cctx, {
          type: 'line',
          data: {
            labels: MONTHS_12,
            datasets: [
              {
                label: state.lang === 'bm' ? 'Aliran Tunai Dirancang' : 'Planned Cashflow',
                data: CASHFLOW_PLAN,
                borderColor: '#0284c7',
                backgroundColor: '#0284c7',
                borderWidth: 2,
                borderDash: [5, 4],
                tension: 0.35,
                pointRadius: 0,
                pointHoverRadius: 4,
              },
              {
                label: state.lang === 'bm' ? 'Tuntutan Disahkan' : 'Certified Drawdown',
                data: cfActPadded,
                borderColor: '#0d9488',
                backgroundColor: cfGrad,
                fill: true,
                borderWidth: 3,
                tension: 0.35,
                pointRadius: 3.8,
                pointBackgroundColor: '#0d9488',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 1.6,
                pointHoverRadius: 5.5,
                spanGaps: false,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  usePointStyle: true,
                  pointStyle: 'circle',
                  boxWidth: 7,
                  boxHeight: 7,
                  pointStyleWidth: 16,
                  padding: 22,
                  font: { family: CHART_FONT, size: 11.5, weight: '600' },
                  color: '#475569',
                },
              },
              tooltip: {
                backgroundColor: '#0f172a',
                padding: 10,
                cornerRadius: 9,
                callbacks: { label: (c) => (c.parsed.y != null ? ` ${c.dataset.label}: RM ${c.parsed.y.toFixed(2)}M` : '') },
              },
            },
            scales: {
              x: {
                grid: { display: false },
                ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#64748b' },
              },
              y: {
                min: 0,
                max: 5,
                ticks: { stepSize: 1, callback: (v) => `RM ${v}M`, font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' },
                grid: { color: '#f1f5f9' },
                border: { display: false },
              },
            },
          },
        });
      }

      // Chart C: Fleet & Crew Capacity Utilization (Inside-bar white % labels + crisp 90% Limit line)
      const capCanvas = document.getElementById('epCapacityCanvas');
      if (capCanvas) {
        destroyChart('capacity');
        const limitPlugin = {
          id: 'capacityLimitAndLabels',
          afterDatasetsDraw(chart) {
            const { ctx: c, chartArea, scales } = chart;
            if (!chartArea || !scales.y) return;
            const meta = chart.getDatasetMeta(0);

            // 1. Crisp white value labels INSIDE each bar (never collides with 90% dashed line!)
            c.save();
            c.font = `700 11px ${CHART_FONT}`;
            c.textAlign = 'center';
            c.textBaseline = 'top';
            meta.data.forEach((bar, idx) => {
              const val = s.capacity[idx];
              const barH = bar.base - bar.y;
              if (barH >= 24) {
                c.fillStyle = '#ffffff';
                c.fillText(`${val}%`, bar.x, bar.y + 7);
              }
            });

            // 2. Crisp 90% Overload Threshold Line + right-aligned pill badge
            const y90 = scales.y.getPixelForValue(90);
            c.beginPath();
            c.setLineDash([6, 4]);
            c.strokeStyle = '#e11d48';
            c.lineWidth = 1.8;
            c.moveTo(chartArea.left, y90);
            c.lineTo(chartArea.right, y90);
            c.stroke();
            c.setLineDash([]);

            const pillTxt = state.lang === 'bm' ? 'Had 90%' : '90% Limit';
            c.font = `700 10px ${CHART_FONT}`;
            const pw = c.measureText(pillTxt).width + 12;
            const px = chartArea.right - pw - 2;
            const py = y90 - 21;
            c.fillStyle = '#fff1f2';
            c.strokeStyle = '#fda4af';
            c.lineWidth = 1;
            c.beginPath();
            c.roundRect(px, py, pw, 17, 5);
            c.fill();
            c.stroke();
            c.fillStyle = '#be123c';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(pillTxt, px + pw / 2, py + 8.5);
            c.restore();
          },
        };

        chartInstances.capacity = new window.Chart(capCanvas.getContext('2d'), {
          type: 'bar',
          data: {
            labels: RESOURCES_LABELS.map((r) => pick(r)),
            datasets: [
              {
                label: state.lang === 'bm' ? 'Penggunaan Kapasiti' : 'Utilization',
                data: s.capacity,
                backgroundColor: s.capacity.map((v) => (v >= 90 ? '#f59e0b' : '#10b981')),
                hoverBackgroundColor: s.capacity.map((v) => (v >= 90 ? '#d97706' : '#059669')),
                borderRadius: { topLeft: 6, topRight: 6 },
                borderSkipped: 'bottom',
                barPercentage: 0.62,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#0f172a',
                padding: 10,
                cornerRadius: 9,
                callbacks: {
                  label: (c) => {
                    const v = c.parsed.y;
                    const flag = v >= 90 ? (state.lang === 'bm' ? ' (Melebihi Had 90%)' : ' (Over 90% Limit)') : (state.lang === 'bm' ? ' (Normal)' : ' (Optimal)');
                    return ` ${v}%${flag}`;
                  },
                },
              },
            },
            scales: {
              x: {
                grid: { display: false },
                ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#475569' },
              },
              y: {
                min: 0,
                max: 110,
                ticks: {
                  stepSize: 25,
                  callback: (v) => (v <= 100 ? `${v}%` : ''),
                  font: { family: CHART_FONT, size: 10.5 },
                  color: '#64748b',
                },
                grid: { color: '#f1f5f9' },
                border: { display: false },
              },
            },
          },
          plugins: [limitPlugin],
        });
      }
    }

    // Chart D: Clean WBS & CPM Gantt with M1–M12 Ruler, Unclipped CPM Tags & Zero-Dot Fix
    const ganttEl = document.getElementById('epGanttList');
    if (ganttEl) {
      const ruler = `
        <div class="ep-gantt-ruler">
          <span class="ep-gantt-ruler-lbl">${state.lang === 'bm' ? 'Pakej Kerja (WBS)' : 'Work Package (WBS)'}</span>
          <div class="ep-gantt-months">${MONTHS_12.map((m) => `<span>${m}</span>`).join('')}</div>
          <span class="ep-gantt-ruler-lbl" style="text-align:right;">%</span>
        </div>
      `;

      ganttEl.innerHTML =
        ruler +
        WBS_BASE.map((w, i) => {
          const pct = s.wbsActual[i];
          const left = ((w.start - 1) / 12) * 100;
          const width = (w.dur / 12) * 100;
          const fillWidth = pct > 0 ? Math.max(3.5, width * (pct / 100)) : 0;
          const dim = state.highlightCpm && !w.cpm;
          return `
            <div class="ep-gantt-row ${dim ? 'is-dim' : ''}" title="WBS ${w.wbs} · ${pick(w.name)} (M${w.start} to M${w.start + w.dur - 1}) · ${pct}%">
              <div class="ep-gantt-meta">
                <span class="ep-gantt-code">${w.wbs}</span>
                <span class="ep-gantt-name">${pick(w.name)}</span>
                ${w.cpm ? '<span class="ep-cpm-tag">CPM</span>' : ''}
              </div>
              <div class="ep-gantt-track">
                ${state.showBaseline ? `<div class="ep-gantt-base" style="left:${left}%;width:${width}%;"></div>` : ''}
                ${fillWidth > 0 ? `<div class="ep-gantt-fill ${w.cpm ? 'cpm' : ''}" style="left:${left}%;width:${fillWidth}%;"></div>` : ''}
              </div>
              <strong style="text-align:right;font-variant-numeric:tabular-nums;color:${pct === 0 ? '#94a3b8' : '#0f172a'};">${pct}%</strong>
            </div>
          `;
        }).join('');
    }
  }

  /* ==================== 3A. REAL LEAFLET 2D EARTH & TERRAIN MAP ==================== */
  const TILE_CONFIGS = {
    hybrid: {
      leafletUrl: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
      subdomains: ['0', '1', '2', '3'],
      attr: 'Earth Hybrid Tiles',
      tileUrl3D: (tx, ty, z, sub) => `https://mt${sub}.google.com/vt/lyrs=y&x=${tx}&y=${ty}&z=${z}`,
    },
    satellite: {
      leafletUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      subdomains: [],
      attr: 'Esri World Imagery',
      tileUrl3D: (tx, ty, z) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${ty}/${tx}`,
    },
    terrain: {
      leafletUrl: 'https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
      subdomains: ['0', '1', '2', '3'],
      attr: 'Earth Relief Terrain Tiles',
      tileUrl3D: (tx, ty, z, sub) => `https://mt${sub}.google.com/vt/lyrs=p&x=${tx}&y=${ty}&z=${z}`,
    },
  };

  let leafMap = null;
  let leafTileLayer = null;
  let leafOverlayGroup = null;
  let leafMeasureGroup = null;

  function initLeafletMap() {
    const el = document.getElementById('ep2dMap');
    if (!el || typeof window.L === 'undefined') return;
    const L = window.L;

    leafMap = L.map(el, {
      center: [DEMO_CENTER.lat, DEMO_CENTER.lng],
      zoom: 16,
      zoomControl: true,
      attributionControl: false,
    });

    leafOverlayGroup = L.layerGroup().addTo(leafMap);
    leafMeasureGroup = L.layerGroup().addTo(leafMap);

    setLeafletBasemap(state.basemap);

    // Frame all 10 aligned paddy plots cleanly inside the 2D viewport
    const allPts = DEMO_PLOTS.flatMap((p) => p.ring);
    leafMap.fitBounds(L.latLngBounds(allPts), { padding: [26, 26], maxZoom: 16 });

    leafMap.on('click', (e) => {
      if (!state.measureMode) return;
      state.measurePts = state.measurePts.length >= 2 ? [e.latlng] : [...state.measurePts, e.latlng];
      updateMeasureLayer();
    });

    updateLeafletOverlays();
  }

  function setLeafletBasemap(key) {
    if (!leafMap || typeof window.L === 'undefined') return;
    const L = window.L;
    const cfg = TILE_CONFIGS[key] || TILE_CONFIGS.hybrid;
    if (leafTileLayer) leafMap.removeLayer(leafTileLayer);
    leafTileLayer = L.tileLayer(cfg.leafletUrl, {
      subdomains: cfg.subdomains.length ? cfg.subdomains : 'abc',
      maxZoom: 19,
    }).addTo(leafMap);
  }

  function updateMeasureLayer() {
    const readout = document.getElementById('epMeasureReadout');
    if (readout) {
      readout.style.display = state.measureMode ? 'inline-flex' : 'none';
    }
    if (!leafMeasureGroup || typeof window.L === 'undefined') return;
    const L = window.L;
    leafMeasureGroup.clearLayers();
    if (!state.measureMode) return;

    state.measurePts.forEach((pt) => {
      L.circleMarker(pt, {
        radius: 6,
        color: '#ffffff',
        weight: 2,
        fillColor: '#f59e0b',
        fillOpacity: 1,
      }).addTo(leafMeasureGroup);
    });

    if (state.measurePts.length === 2) {
      L.polyline(state.measurePts, {
        color: '#fbbf24',
        weight: 3,
        dashArray: '7 5',
      }).addTo(leafMeasureGroup);
      const dist = Math.round(leafMap.distance(state.measurePts[0], state.measurePts[1]));
      if (readout) readout.textContent = dist >= 1000 ? `${(dist / 1000).toFixed(2)} km` : `${dist} m`;
    } else if (readout) {
      readout.textContent = state.lang === 'bm' ? 'Klik 2 titik di peta' : 'Click 2 points on map';
    }
  }

  function updateLeafletOverlays() {
    if (!leafOverlayGroup || typeof window.L === 'undefined') return;
    const L = window.L;
    const s = SCENARIOS[state.scenario];
    leafOverlayGroup.clearLayers();

    if (state.layers.canals) {
      L.polyline(DEMO_CANAL, { color: '#0284c7', weight: 8, opacity: 0.78 }).addTo(leafOverlayGroup);
      L.polyline(DEMO_CANAL, { color: '#38bdf8', weight: 3, dashArray: '8 6', opacity: 0.9 }).addTo(leafOverlayGroup);
    }

    if (state.layers.roads) {
      L.polyline(DEMO_ROAD, { color: '#475569', weight: 6, opacity: 0.88 }).addTo(leafOverlayGroup);
      L.polyline(DEMO_ROAD, { color: '#f8fafc', weight: 1.5, dashArray: '6 6', opacity: 0.85 }).addTo(leafOverlayGroup);
    }

    if (state.layers.plots) {
      DEMO_PLOTS.forEach((p, idx) => {
        const pct = s.plotPct[idx];
        const st = getStatusColor(pct);
        const isSel = p.id === state.selectedPlotId;

        const poly = L.polygon(p.ring, {
          color: isSel ? '#ffffff' : '#67e8f9',
          weight: isSel ? 3 : 1.6,
          fillColor: st.hex,
          fillOpacity: isSel ? 0.62 : 0.36,
        }).addTo(leafOverlayGroup);

        poly.bindTooltip(`<span>${p.id}</span><br><small>${pct}%</small>`, {
          permanent: true,
          direction: 'center',
          className: 'ep-leaflet-label',
        });

        poly.on('click', () => {
          if (state.measureMode) return;
          selectPlot(p.id);
        });
      });
    }

    if (state.layers.iot) {
      DEMO_PLOTS.filter((p) => p.iot).forEach((p) => {
        L.circleMarker(p.iotPos, {
          radius: 5.5,
          color: '#ffffff',
          weight: 2,
          fillColor: '#f59e0b',
          fillOpacity: 1,
        })
          .bindTooltip(`${p.code} • IoT Telemetry Node (Mockup)`)
          .addTo(leafOverlayGroup);
      });
    }

    if (state.layers.pins) {
      DEMO_PLOTS.filter((p) => p.pin).forEach((p) => {
        L.circleMarker(p.pinPos, {
          radius: 4.8,
          color: '#ffffff',
          weight: 1.8,
          fillColor: '#2563eb',
          fillOpacity: 1,
        })
          .bindTooltip(`${p.code} • Geotagged Field Photo (Mockup)`)
          .addTo(leafOverlayGroup);
      });
    }

    updateMeasureLayer();
  }

  /* ==================== 3B. REAL THREE.JS WEBGL 3D EARTH TERRAIN ==================== */
  function latLngToMercatorPx(lat, lng, zoom) {
    const scale = 256 * Math.pow(2, zoom);
    const x = ((lng + 180) / 360) * scale;
    const sinLat = Math.sin((lat * Math.PI) / 180);
    const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
    return { x, y };
  }

  const threeState = {
    renderer: null,
    scene: null,
    camera: null,
    groundMat: null,
    ambientLight: null,
    sunLight: null,
    tileCancel: null,
    plotMeshes: [],
    iotGroup: null,
    pinGroup: null,
    canalGroup: null,
    roadGroup: null,
    beacons: [],
    theta: 0.42,
    phi: 0.86,
    radius: 17.5,
    autoRotate: true,
    gridMeta: null,
  };

  function stitchEarthCanvasTexture(meta, basemapKey) {
    const THREE = window.THREE;
    const cfg = TILE_CONFIGS[basemapKey] || TILE_CONFIGS.hybrid;
    const tilesX = meta.maxTx - meta.minTx + 1;
    const tilesY = meta.maxTy - meta.minTy + 1;
    const c = document.createElement('canvas');
    c.width = tilesX * 256;
    c.height = tilesY * 256;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#2d533d';
    ctx.fillRect(0, 0, c.width, c.height);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    tex.needsUpdate = true;

    let cancelled = false;
    let idx = 0;
    for (let ty = meta.minTy; ty <= meta.maxTy; ty++) {
      for (let tx = meta.minTx; tx <= meta.maxTx; tx++) {
        const sub = idx % 4;
        idx++;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        const dx = (tx - meta.minTx) * 256;
        const dy = (ty - meta.minTy) * 256;
        img.onload = () => {
          if (cancelled) return;
          ctx.drawImage(img, dx, dy, 256, 256);
          tex.needsUpdate = true;
        };
        img.src = cfg.tileUrl3D(tx, ty, meta.zoom, sub);
      }
    }

    return { texture: tex, cancel: () => { cancelled = true; } };
  }

  function initThreeScene() {
    const mount = document.getElementById('ep3dMount');
    if (!mount || typeof window.THREE === 'undefined') return;
    const THREE = window.THREE;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      mount.innerHTML = '<div style="padding:24px;text-align:center;color:#475569;font-size:13px;">WebGL 3D view unavailable in this browser.</div>';
      return;
    }

    const w = mount.clientWidth || 560;
    const h = mount.clientHeight || 430;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdbeafe);
    scene.fog = new THREE.FogExp2(0xdbeafe, 0.012);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 140);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.12);
    sunLight.position.set(14, 24, 12);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
    fillLight.position.set(-12, 10, -10);
    scene.add(fillLight);

    // Compute exact Web Mercator tile window around DEMO_PLOTS
    const allLats = DEMO_PLOTS.flatMap((p) => p.ring.map((pt) => pt[0]));
    const allLngs = DEMO_PLOTS.flatMap((p) => p.ring.map((pt) => pt[1]));
    const zoom = 16;
    const nwPx = latLngToMercatorPx(Math.max(...allLats), Math.min(...allLngs), zoom);
    const sePx = latLngToMercatorPx(Math.min(...allLats), Math.max(...allLngs), zoom);

    const minTx = Math.floor(nwPx.x / 256) - 1;
    const maxTx = Math.floor(sePx.x / 256) + 1;
    const minTy = Math.floor(nwPx.y / 256) - 1;
    const maxTy = Math.floor(sePx.y / 256) + 1;

    const gridMinX = minTx * 256;
    const gridMinY = minTy * 256;
    const gridW = (maxTx - minTx + 1) * 256;
    const gridH = (maxTy - minTy + 1) * 256;

    const worldScale = 22 / Math.max(gridW, gridH);
    const planeW = gridW * worldScale;
    const planeD = gridH * worldScale;

    const project = (lat, lng) => {
      const px = latLngToMercatorPx(lat, lng, zoom);
      return {
        x: ((px.x - gridMinX) / gridW - 0.5) * planeW,
        z: ((px.y - gridMinY) / gridH - 0.5) * planeD,
      };
    };

    threeState.gridMeta = { minTx, maxTx, minTy, maxTy, zoom, planeW, planeD, project };

    // 1. Stitched Real Earth Satellite / Hybrid / Terrain Ground Plane
    const bundle = stitchEarthCanvasTexture(threeState.gridMeta, state.basemap);
    threeState.tileCancel = bundle.cancel;

    const groundMat = new THREE.MeshStandardMaterial({
      map: bundle.texture,
      roughness: 0.92,
      metalness: 0.04,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(planeW, planeD), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Dark Slate 3D Terrain Pedestal Slab (exact match to RumahUnjah3DScene.jsx!)
    const pedestal = new THREE.Mesh(
      new THREE.BoxGeometry(planeW + 0.16, 0.72, planeD + 0.16),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 })
    );
    pedestal.position.y = -0.37;
    scene.add(pedestal);

    // 2. Irrigation Canal Ribbon
    const canalGroup = new THREE.Group();
    for (let i = 0; i < DEMO_CANAL.length - 1; i++) {
      const a = project(DEMO_CANAL[i][0], DEMO_CANAL[i][1]);
      const b = project(DEMO_CANAL[i + 1][0], DEMO_CANAL[i + 1][1]);
      const len = Math.hypot(b.x - a.x, b.z - a.z);
      const seg = new THREE.Mesh(
        new THREE.BoxGeometry(len, 0.04, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.78, roughness: 0.25 })
      );
      seg.position.set((a.x + b.x) / 2, 0.03, (a.z + b.z) / 2);
      seg.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
      canalGroup.add(seg);
    }
    scene.add(canalGroup);

    // 3. Farm Access Road Ribbon (rotated cleanly parallel to the diagonal paddy field road)
    const roadGroup = new THREE.Group();
    const rA = project(DEMO_ROAD[0][0], DEMO_ROAD[0][1]);
    const rB = project(DEMO_ROAD[1][0], DEMO_ROAD[1][1]);
    const rLen = Math.hypot(rB.x - rA.x, rB.z - rA.z);
    const roadMesh = new THREE.Mesh(
      new THREE.BoxGeometry(rLen, 0.04, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 })
    );
    roadMesh.position.set((rA.x + rB.x) / 2, 0.03, (rA.z + rB.z) / 2);
    roadMesh.rotation.y = -Math.atan2(rB.z - rA.z, rB.x - rA.x);
    roadGroup.add(roadMesh);
    scene.add(roadGroup);

    // 4. Extruded 3D Plot Polygons + Glowing Cyan Wireframes + IoT Masts + GPS Pins
    const iotGroup = new THREE.Group();
    const pinGroup = new THREE.Group();
    const plotMeshes = [];
    const beacons = [];
    const s = SCENARIOS[state.scenario];

    DEMO_PLOTS.forEach((plot, idx) => {
      const pct = s.plotPct[idx];
      const st = getStatusColor(pct);
      const extrudeH = 0.14 + (pct / 100) * 0.28;

      const shape = new THREE.Shape();
      plot.ring.forEach(([lat, lng], pIdx) => {
        const pt = project(lat, lng);
        if (pIdx === 0) shape.moveTo(pt.x, -pt.z);
        else shape.lineTo(pt.x, -pt.z);
      });
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, { depth: extrudeH, bevelEnabled: false });
      const mat = new THREE.MeshStandardMaterial({
        color: st.num,
        roughness: 0.42,
        metalness: 0.12,
        transparent: true,
        opacity: plot.id === state.selectedPlotId ? 0.78 : 0.46,
        emissive: st.num,
        emissiveIntensity: plot.id === state.selectedPlotId ? 0.34 : 0.08,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.02;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const edgeMat = new THREE.LineBasicMaterial({
        color: plot.id === state.selectedPlotId ? 0xffffff : 0x67e8f9,
      });
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
      mesh.add(wire);

      mesh.userData = { plotId: plot.id, idx, wireMat: edgeMat };
      scene.add(mesh);
      plotMeshes.push(mesh);

      if (plot.iot) {
        const ic = project(plot.iotPos[0], plot.iotPos[1]);
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.045, 1.05, 8),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.45, roughness: 0.3 })
        );
        pole.position.set(ic.x, 0.55, ic.z);
        iotGroup.add(pole);

        const beacon = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 14, 14),
          new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.85 })
        );
        beacon.position.set(ic.x, 1.12, ic.z);
        iotGroup.add(beacon);
        beacons.push(beacon);
      }

      if (plot.pin) {
        const pc = project(plot.pinPos[0], plot.pinPos[1]);
        const pin = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x2563eb, emissiveIntensity: 0.5 })
        );
        pin.position.set(pc.x, 0.52, pc.z);
        pinGroup.add(pin);
      }
    });

    scene.add(iotGroup);
    scene.add(pinGroup);

    threeState.renderer = renderer;
    threeState.scene = scene;
    threeState.camera = camera;
    threeState.groundMat = groundMat;
    threeState.ambientLight = ambientLight;
    threeState.sunLight = sunLight;
    threeState.plotMeshes = plotMeshes;
    threeState.iotGroup = iotGroup;
    threeState.pinGroup = pinGroup;
    threeState.canalGroup = canalGroup;
    threeState.roadGroup = roadGroup;
    threeState.beacons = beacons;

    // Pointer Orbit + Raycaster Click Picking
    const dom = renderer.domElement;
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let dragging = false, moved = false, lx = 0, ly = 0;

    dom.addEventListener('pointerdown', (e) => {
      dragging = true; moved = false; lx = e.clientX; ly = e.clientY;
      dom.setPointerCapture(e.pointerId);
    });
    dom.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
      threeState.theta -= dx * 0.0075;
      threeState.phi = Math.max(0.14, Math.min(1.38, threeState.phi - dy * 0.0065));
      lx = e.clientX; ly = e.clientY;
    });
    dom.addEventListener('pointerup', (e) => {
      dragging = false;
      if (!moved) {
        const r = dom.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(plotMeshes, false);
        if (hits.length > 0 && hits[0].object.userData.plotId) {
          selectPlot(hits[0].object.userData.plotId);
        }
      }
    });
    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      threeState.radius = Math.max(9.5, Math.min(28, threeState.radius + e.deltaY * 0.012));
    }, { passive: false });

    // Responsive resize observer
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => resizeThree()).observe(mount);
    }
    window.addEventListener('resize', resizeThree);

    // Animation loop
    const animate = (now) => {
      requestAnimationFrame(animate);
      if (threeState.autoRotate && !dragging) {
        threeState.theta += 0.0024;
      }
      const { radius, phi, theta } = threeState;
      camera.position.set(
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta)
      );
      camera.lookAt(0, 0.1, 0);

      beacons.forEach((b, i) => {
        const sc = 1 + Math.sin(now * 0.005 + i) * 0.22;
        b.scale.set(sc, sc, sc);
      });

      renderer.render(scene, camera);
    };
    requestAnimationFrame(animate);
  }

  function resizeThree() {
    const mount = document.getElementById('ep3dMount');
    if (!mount || !threeState.renderer || !threeState.camera) return;
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (w < 10 || h < 10) return;
    threeState.camera.aspect = w / h;
    threeState.camera.updateProjectionMatrix();
    threeState.renderer.setSize(w, h);
  }

  function setThreeBasemap(key) {
    if (!threeState.groundMat || !threeState.gridMeta) return;
    if (threeState.tileCancel) threeState.tileCancel();
    const bundle = stitchEarthCanvasTexture(threeState.gridMeta, key);
    threeState.tileCancel = bundle.cancel;
    if (threeState.groundMat.map) threeState.groundMat.map.dispose();
    threeState.groundMat.map = bundle.texture;
    threeState.groundMat.needsUpdate = true;
  }

  function updateThreePlotStyles() {
    if (!threeState.plotMeshes.length) return;
    const s = SCENARIOS[state.scenario];

    threeState.plotMeshes.forEach((mesh) => {
      const { plotId, idx, wireMat } = mesh.userData;
      const pct = s.plotPct[idx];
      const st = getStatusColor(pct);
      const isSel = plotId === state.selectedPlotId;
      mesh.visible = state.layers.plots;
      mesh.material.color.setHex(st.num);
      mesh.material.emissive.setHex(st.num);
      mesh.material.opacity = isSel ? 0.8 : 0.44;
      mesh.material.emissiveIntensity = isSel ? 0.36 : 0.08;
      mesh.scale.z = (0.14 + (pct / 100) * 0.28) / (0.14 + (SCENARIOS.m6.plotPct[idx] / 100) * 0.28 || 0.14);
      wireMat.color.setHex(isSel ? 0xffffff : 0x67e8f9);
    });

    if (threeState.iotGroup) threeState.iotGroup.visible = state.layers.iot;
    if (threeState.pinGroup) threeState.pinGroup.visible = state.layers.pins;
    if (threeState.canalGroup) threeState.canalGroup.visible = state.layers.canals;
    if (threeState.roadGroup) threeState.roadGroup.visible = state.layers.roads;
  }

  function applyDuskLighting() {
    if (!threeState.scene || typeof window.THREE === 'undefined') return;
    const THREE = window.THREE;
    const bgHex = state.duskMode ? 0x0f172a : 0xdbeafe;
    threeState.scene.background = new THREE.Color(bgHex);
    threeState.scene.fog = new THREE.FogExp2(bgHex, state.duskMode ? 0.018 : 0.012);
    if (threeState.ambientLight) threeState.ambientLight.intensity = state.duskMode ? 0.45 : 0.95;
    if (threeState.sunLight) {
      threeState.sunLight.color.setHex(state.duskMode ? 0xf59e0b : 0xfffbeb);
      threeState.sunLight.intensity = state.duskMode ? 0.72 : 1.12;
    }
  }

  function selectPlot(plotId) {
    state.selectedPlotId = plotId;
    updateLeafletOverlays();
    updateThreePlotStyles();
    renderPlotInspector();
  }

  /* ==================== PLOT INSPECTOR ==================== */
  function renderPlotInspector() {
    const el = document.getElementById('epPlotInspector');
    if (!el) return;
    const s = SCENARIOS[state.scenario];
    const idx = Math.max(0, DEMO_PLOTS.findIndex((x) => x.id === state.selectedPlotId));
    const p = DEMO_PLOTS[idx];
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
          <span>${state.lang === 'bm' ? 'Sumber Peta' : 'Basemap Mode'}</span>
          <strong style="text-transform:capitalize;">${state.basemap}</strong>
        </div>
      </div>
      <div class="ep-plot-pills">
        ${DEMO_PLOTS.map((pl) => `
          <button type="button" class="ep-plot-pill ${pl.id === state.selectedPlotId ? 'is-active' : ''}" data-pick-plot="${pl.id}">${pl.id}</button>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('[data-pick-plot]').forEach((btn) => {
      btn.addEventListener('click', () => selectPlot(btn.getAttribute('data-pick-plot')));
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

  /* ==================== CONTROLS ==================== */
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

  document.getElementById('epPlotFilterSelect')?.addEventListener('change', (e) => {
    state.plotFilter = e.target.value;
    renderDashboard();
  });

  document.getElementById('epToggleBaseline')?.addEventListener('click', (e) => {
    state.showBaseline = !state.showBaseline;
    e.currentTarget.classList.toggle('is-active', state.showBaseline);
    renderGraphs();
  });

  document.getElementById('epToggleCpm')?.addEventListener('click', (e) => {
    state.highlightCpm = !state.highlightCpm;
    e.currentTarget.classList.toggle('is-active', state.highlightCpm);
    renderGraphs();
  });

  document.querySelectorAll('[data-gis-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gisView = btn.getAttribute('data-gis-view');
      document.querySelectorAll('[data-gis-view]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const vp = document.getElementById('epGisViewports');
      if (vp) vp.className = `ep-gis-viewports mode-${state.gisView}`;
      setTimeout(() => {
        if (leafMap) leafMap.invalidateSize();
        resizeThree();
      }, 60);
    });
  });

  document.querySelectorAll('[data-basemap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.basemap = btn.getAttribute('data-basemap');
      document.querySelectorAll('[data-basemap]').forEach((b) => b.classList.toggle('is-active', b === btn));
      setLeafletBasemap(state.basemap);
      setThreeBasemap(state.basemap);
      renderPlotInspector();
    });
  });

  document.getElementById('epMeasureBtn')?.addEventListener('click', (e) => {
    state.measureMode = !state.measureMode;
    state.measurePts = [];
    e.currentTarget.classList.toggle('is-active', state.measureMode);
    if (state.measureMode && state.gisView === '3d') {
      state.gisView = 'split';
      document.querySelectorAll('[data-gis-view]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-gis-view') === 'split'));
      const vp = document.getElementById('epGisViewports');
      if (vp) vp.className = 'ep-gis-viewports mode-split';
      setTimeout(() => { if (leafMap) leafMap.invalidateSize(); resizeThree(); }, 60);
    }
    updateMeasureLayer();
  });

  document.getElementById('epDuskBtn')?.addEventListener('click', (e) => {
    state.duskMode = !state.duskMode;
    e.currentTarget.classList.toggle('is-active', state.duskMode);
    document.getElementById('epCanvasStage')?.classList.toggle('is-dusk', state.duskMode);
    applyDuskLighting();
  });

  document.getElementById('epAutoSpinBtn')?.addEventListener('click', (e) => {
    threeState.autoRotate = !threeState.autoRotate;
    e.currentTarget.classList.toggle('is-active', threeState.autoRotate);
  });

  document.querySelectorAll('[data-layer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-layer');
      state.layers[k] = !state.layers[k];
      btn.classList.toggle('is-on', state.layers[k]);
      updateLeafletOverlays();
      updateThreePlotStyles();
    });
  });

  document.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-cam');
      document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (mode === 'iso') { threeState.theta = 0.42; threeState.phi = 0.86; threeState.radius = 17.5; }
      if (mode === 'top') { threeState.theta = 0.001; threeState.phi = 0.16; threeState.radius = 20.5; }
      if (mode === 'low') { threeState.theta = -0.68; threeState.phi = 1.12; threeState.radius = 14.5; }
    });
  });

  document.getElementById('epZoomIn')?.addEventListener('click', () => { threeState.radius = Math.max(9.5, threeState.radius - 2); });
  document.getElementById('epZoomOut')?.addEventListener('click', () => { threeState.radius = Math.min(28, threeState.radius + 2); });
  document.getElementById('epCamReset')?.addEventListener('click', () => {
    threeState.theta = 0.42; threeState.phi = 0.86; threeState.radius = 17.5;
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'bm') state.lang = 'bm';

  initLeafletMap();
  initThreeScene();
  applyTranslations();
})();
