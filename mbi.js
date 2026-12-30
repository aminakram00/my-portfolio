/* ============================================================================
   MBI Smart GIS — Sanitized 4-Department Municipal Showcase Engine
   Covers all 11 applications across PKS (2), PJB (5), PLB (2), and PNB (2):
   - Live department switcher updating 5-KPI dashboard & 4 Chart.js graphs
   - Real Leaflet Ipoh city GIS map with multi department layers, field crew
     dispatch routing, and distance measurement
   - 100% synthetic mockup data, zero dashes in visible English copy
   ============================================================================ */

(function () {
  'use strict';

  const I18N = {
    en: {
      'nav.back': 'back to portfolio',
      'nav.sub': 'Municipal Suite Showcase',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Analytics Graphs',
      'nav.map': 'Interactive GIS',
      'nav.modules': '11 Systems',
      'nav.safe': 'Mockup Data Only',
      'hero.kicker': 'MUNICIPAL GEOSPATIAL SUITE • MOCKUP SHOWCASE',
      'hero.title': 'MBI Smart GIS: 4 Municipal Departments, 11 Dashboards and Maps',
      'hero.desc':
        'An interactive overview of the municipal web dashboards and GIS maps spanning PKS Compounds, PJB Flash Flood and Waze Pothole monitoring, PLB MyNoRisk risk mapping, and PNB Assessment Tax tracking using sample mockup data with no real taxpayer or municipal records shown.',
      'hero.stat1Label': 'Municipal Systems',
      'hero.stat1Sub': 'Across PKS, PJB, PLB and PNB',
      'hero.stat2Label': 'Departments',
      'hero.stat2Sub': 'Unified dashboard & GIS view',
      'hero.stat3Label': 'Live Telemetry',
      'hero.stat3Sub': 'Waze alerts & flood history',
      'hero.stat4Label': 'Language Support',
      'hero.stat4Sub': 'Full bilingual interface',
      'dash.kicker': '01 • MUNICIPAL EXECUTIVE DASHBOARD (MOCKUP)',
      'gr.kicker': '02 • LIVE DEPARTMENT ANALYTICS GRAPHS',
      'gr.zonesBadge': '5 City Zones',
      'gr.mixBadge': 'Status Share',
      'gr.slaBadge': '85% Target',
      'map.kicker': '03 • INTERACTIVE IPOH MUNICIPAL GIS AND ROUTING (MOCKUP)',
      'map.title': 'Multi Department Pins, Flood & Waze Hazards, Tax Parcels and Dispatch Routing',
      'map.baseHybrid': 'Earth Hybrid',
      'map.baseSat': 'Satellite',
      'map.baseTerrain': 'Terrain',
      'map.route': 'Field Route',
      'map.measure': 'Measure',
      'map.disclaimer': 'Public Ipoh city map with sample pins. No real municipal or taxpayer records are exposed.',
      'mod.kicker': '04 • COMPLETE MUNICIPAL SUITE ARCHITECTURE',
      'mod.title': 'All 11 Dashboards and GIS Applications Across 4 Departments',
      'mod.hintChip': 'Click any department to preview live',
      'foot.note': 'Sample mockup data only. No real municipal or taxpayer information is shown.',
      'foot.cta': 'book a call →',
    },
    bm: {
      'nav.back': 'kembali ke portfolio',
      'nav.sub': 'Paparan Sistem Perbandaran',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Graf Analitik',
      'nav.map': 'GIS Interaktif',
      'nav.modules': '11 Sistem',
      'nav.safe': 'Data Mockup Sahaja',
      'hero.kicker': 'SUIT GEOSPATIAL PERBANDARAN • PAPARAN MOCKUP',
      'hero.title': 'MBI Smart GIS: 4 Jabatan Perbandaran, 11 Papan Pemuka & Peta',
      'hero.desc':
        'Paparan ringkas interaktif bagi papan pemuka web dan peta GIS merangkumi Kompaun PKS, Banjir Kilat & Lubang Jalan Waze PJB, pemetaan risiko MyNoRisk PLB serta Cukai Taksiran PNB menggunakan data mockup sahaja.',
      'hero.stat1Label': 'Sistem Perbandaran',
      'hero.stat1Sub': 'Merangkumi PKS, PJB, PLB dan PNB',
      'hero.stat2Label': 'Jabatan',
      'hero.stat2Sub': 'Paparan dashboard & GIS bersepadu',
      'hero.stat3Label': 'Telemetri Langsung',
      'hero.stat3Sub': 'Amaran Waze & rekod banjir',
      'hero.stat4Label': 'Sokongan Bahasa',
      'hero.stat4Sub': 'Antaramuka dwibahasa penuh',
      'dash.kicker': '01 • DASHBOARD EKSEKUTIF PERBANDARAN (MOCKUP)',
      'gr.kicker': '02 • GRAF ANALITIK JABATAN',
      'gr.zonesBadge': '5 Zon Bandar',
      'gr.mixBadge': 'Bahagian Status',
      'gr.slaBadge': 'Sasaran 85%',
      'map.kicker': '03 • PETA GIS BANDARAYA IPOH & LALUAN LAPANGAN (MOCKUP)',
      'map.title': 'Pin Pelbagai Jabatan, Banjir & Waze, Lot Cukai serta Laluan Pasukan',
      'map.baseHybrid': 'Bumi Hibrid',
      'map.baseSat': 'Satelit',
      'map.baseTerrain': 'Rupa Bumi',
      'map.route': 'Laluan Pasukan',
      'map.measure': 'Ukur Jarak',
      'map.disclaimer': 'Peta awam bandar Ipoh dengan pin contoh. Tiada rekod sebenar pembayar cukai atau majlis.',
      'mod.kicker': '04 • SENI BINA LENGKAP SUIT PERBANDARAN',
      'mod.title': 'Semua 11 Papan Pemuka & Aplikasi GIS Merentasi 4 Jabatan',
      'mod.hintChip': 'Klik jabatan untuk pratonton langsung',
      'foot.note': 'Data mockup sahaja. Tiada maklumat sebenar perbandaran atau pembayar cukai dipaparkan.',
      'foot.cta': 'hubungi saya →',
    },
  };

  // All 4 departments & exact 11 applications from the user's MBI list
  const DEPARTMENTS = {
    pks: {
      chip: { en: 'PKS · 2 Applications', bm: 'PKS · 2 Aplikasi' },
      heading: { en: 'PKS: Enforcement Compound Dashboard and GIS', bm: 'PKS: Papan Pemuka & GIS Kompaun' },
      kpis: [
        { lbl: { en: 'Compounds Issued', bm: 'Kompaun Dikeluarkan' }, val: '1,840', sub: { en: '82% settled on time', bm: '82% dijelaskan tepat masa' }, pct: 82, ico: 'fa-file-invoice-dollar', cls: 'white', hi: true },
        { lbl: { en: 'Sample Collection', bm: 'Kutipan Contoh' }, val: 'RM 412k', sub: { en: 'Online and counter', bm: 'Dalam talian & kaunter' }, ico: 'fa-coins', cls: 'green' },
        { lbl: { en: 'Active Hotspots', bm: 'Kawasan Tumpuan' }, val: '14', sub: { en: 'Monitored on GIS map', bm: 'Dipantau di peta GIS' }, ico: 'fa-map-pin', cls: 'amber' },
        { lbl: { en: 'Field Inspections', bm: 'Pemeriksaan Lapangan' }, val: '620', sub: { en: 'Logged this quarter', bm: 'Direkod suku ini' }, ico: 'fa-clipboard-check', cls: 'blue' },
        { lbl: { en: 'Pending Follow Up', bm: 'Tindakan Susulan' }, val: '328', sub: { en: 'Automated reminders', bm: 'Peringatan automatik' }, ico: 'fa-bell', cls: 'rose' },
      ],
      trend: {
        title: { en: 'Monthly Compounds Issued vs Settled', bm: 'Kompaun Dikeluarkan vs Dijelaskan' },
        sub: { en: 'Sample monthly compound volume across 12 months.', bm: 'Contoh jumlah kompaun bulanan sepanjang 12 bulan.' },
        aLabel: { en: 'Issued', bm: 'Dikeluarkan' },
        bLabel: { en: 'Settled', bm: 'Dijelaskan' },
        aColor: '#f59e0b',
        bColor: '#10b981',
        aData: [130, 145, 160, 152, 168, 174, 165, 158, 170, 162, 148, 155],
        bData: [104, 118, 134, 126, 142, 148, 139, 132, 144, 136, 124, 130],
      },
      zones: [420, 510, 340, 290, 280],
      mix: {
        title: { en: 'Compound Settlement Mix', bm: 'Pecahan Status Kompaun' },
        labels: [
          { en: 'Paid Online', bm: 'Bayar Dalam Talian', color: '#10b981' },
          { en: 'Paid Counter', bm: 'Bayar Kaunter', color: '#2563eb' },
          { en: 'Pending', bm: 'Belum Selesai', color: '#f59e0b' },
          { en: 'Escalated', bm: 'Tindakan Lanjut', color: '#e11d48' },
        ],
        data: [54, 28, 13, 5],
      },
      sla: [92, 88, 86, 81, 90],
      apps: [
        { icon: 'fa-solid fa-map-location-dot', name: 'PKS GIS Kompaun', desc: { en: 'Interactive compound map displaying color coded enforcement pins, heatmaps, and multi criteria search.', bm: 'Peta interaktif kompaun memaparkan pin berkod warna, peta haba dan carian berbilang kriteria.' } },
        { icon: 'fa-solid fa-chart-pie', name: 'PKS Dashboard Kompaun', desc: { en: 'Executive compound analytics tracking issuance trends, settlement rates, and zone summaries.', bm: 'Papan pemuka analitik kompaun menjejak trend pengeluaran, kadar bayaran dan ringkasan zon.' } },
      ],
    },
    pjb: {
      chip: { en: 'PJB · 5 Applications', bm: 'PJB · 5 Aplikasi' },
      heading: { en: 'PJB: Flash Flood and Waze Pothole Telemetry Suite', bm: 'PJB: Banjir Kilat & Lubang Jalan Waze' },
      kpis: [
        { lbl: { en: 'Live Waze Potholes', bm: 'Lubang Jalan Waze' }, val: '28', sub: { en: '91% patched within SLA', bm: '91% ditampal ikut SLA' }, pct: 91, ico: 'fa-road-barrier', cls: 'white', hi: true },
        { lbl: { en: 'Flood Hotspots', bm: 'Lokasi Banjir Kilat' }, val: '9', sub: { en: 'Monitored drainage basins', bm: 'Lembangan saliran dipantau' }, ico: 'fa-cloud-showers-heavy', cls: 'blue' },
        { lbl: { en: 'Repaired This Year', bm: 'Dibaiki Tahun Ini' }, val: '1,140', sub: { en: 'Verified Waze reports', bm: 'Laporan Waze disahkan' }, ico: 'fa-screwdriver-wrench', cls: 'green' },
        { lbl: { en: 'Avg Response Time', bm: 'Purata Masa Tindakan' }, val: '14 hrs', sub: { en: 'Target under 24 hours', bm: 'Sasaran bawah 24 jam' }, ico: 'fa-clock', cls: 'amber' },
        { lbl: { en: 'Drainage Alerts', bm: 'Amaran Saliran' }, val: '3', sub: { en: 'Heavy rain watch active', bm: 'Pemantauan hujan lebat' }, ico: 'fa-triangle-exclamation', cls: 'rose' },
      ],
      trend: {
        title: { en: 'Monthly Waze Pothole Reports vs Repaired', bm: 'Laporan Lubang Jalan Waze vs Dibaiki' },
        sub: { en: 'Sample realtime and historical Waze pothole resolution across 12 months.', bm: 'Contoh laporan Waze dan pembaikan sepanjang 12 bulan.' },
        aLabel: { en: 'Reported via Waze', bm: 'Laporan Waze' },
        bLabel: { en: 'Patched & Verified', bm: 'Ditampal & Sah' },
        aColor: '#e11d48',
        bColor: '#10b981',
        aData: [88, 96, 112, 104, 120, 98, 92, 105, 118, 126, 134, 115],
        bData: [82, 90, 104, 98, 112, 94, 88, 99, 108, 116, 121, 106],
      },
      zones: [280, 345, 240, 195, 210],
      mix: {
        title: { en: 'PJB Incident Breakdown', bm: 'Pecahan Insiden PJB' },
        labels: [
          { en: 'Waze Potholes', bm: 'Lubang Jalan Waze', color: '#e11d48' },
          { en: 'Flash Flood', bm: 'Banjir Kilat', color: '#2563eb' },
          { en: 'Drainage Clog', bm: 'Saliran Tersumbat', color: '#f59e0b' },
          { en: 'Cleared', bm: 'Selesai', color: '#10b981' },
        ],
        data: [44, 18, 14, 24],
      },
      sla: [94, 91, 88, 84, 92],
      apps: [
        { icon: 'fa-solid fa-cloud-showers-heavy', name: 'PJB Dashboard Banjir Kilat Ipoh', desc: { en: 'Flash flood incident dashboard tracking rainfall triggers, affected roads, and mitigation status.', bm: 'Papan pemuka banjir kilat memantau lokasi terjejas, trend hujan dan status mitigasi.' } },
        { icon: 'fa-solid fa-water', name: 'PJB GIS Banjir Kilat Ipoh', desc: { en: 'Spatial flood hazard map pinpointing low lying drainage hotspots and response zones.', bm: 'Peta GIS banjir kilat memetakan kawasan berisiko rendah dan zon saliran utama.' } },
        { icon: 'fa-solid fa-bolt', name: 'PJB Dashboard Pothole via Waze (Realtime)', desc: { en: 'Live feed dashboard ingesting realtime Waze road hazard reports for immediate dispatch.', bm: 'Papan pemuka masa nyata menerima laporan lubang jalan Waze untuk tindakan segera.' } },
        { icon: 'fa-solid fa-clock-rotate-left', name: 'PJB Dashboard Pothole via Waze (Report)', desc: { en: 'Historical reporting console analyzing recurring pothole corridors and repair turnaround.', bm: 'Konsol laporan sejarah menganalisis laluan kerap rosak dan tempoh pembaikan.' } },
        { icon: 'fa-solid fa-map-pin', name: 'PJB GIS Pothole via Waze', desc: { en: 'Interactive Waze pothole GIS layer with cluster markers and road crew routing.', bm: 'Peta GIS lubang jalan Waze dengan kluster penanda dan laluan pasukan penyelenggaraan.' } },
      ],
    },
    plb: {
      chip: { en: 'PLB · 2 Applications', bm: 'PLB · 2 Aplikasi' },
      heading: { en: 'PLB: MyNoRisk Risk Assessment Dashboard and GIS', bm: 'PLB: Papan Pemuka & GIS MyNoRisk' },
      kpis: [
        { lbl: { en: 'Premises Graded', bm: 'Premis Dinilai' }, val: '2,450', sub: { en: '89% low risk compliant', bm: '89% patuh risiko rendah' }, pct: 89, ico: 'fa-shield-heart', cls: 'white', hi: true },
        { lbl: { en: 'Low Risk Grade', bm: 'Risiko Rendah' }, val: '2,180', sub: { en: 'Passed routine audit', bm: 'Lulus audit berkala' }, ico: 'fa-circle-check', cls: 'green' },
        { lbl: { en: 'Medium Watch', bm: 'Pemantauan Sederhana' }, val: '210', sub: { en: 'Scheduled recheck', bm: 'Semakan semula dijadual' }, ico: 'fa-eye', cls: 'amber' },
        { lbl: { en: 'High Risk Alerts', bm: 'Amaran Risiko Tinggi' }, val: '60', sub: { en: 'Priority field action', bm: 'Keutamaan tindakan tapak' }, ico: 'fa-triangle-exclamation', cls: 'rose' },
        { lbl: { en: 'Digital Reports', bm: 'Laporan Digital' }, val: '97.4%', sub: { en: 'Synced via REST API', bm: 'Disync melalui REST API' }, ico: 'fa-server', cls: 'blue' },
      ],
      trend: {
        title: { en: 'Monthly MyNoRisk Assessments vs Cleared', bm: 'Penilaian MyNoRisk Bulanan vs Lulus' },
        sub: { en: 'Sample monthly premises risk screenings and compliance clearances.', bm: 'Contoh saringan risiko premis dan pelepasan pematuhan bulanan.' },
        aLabel: { en: 'Assessments', bm: 'Penilaian' },
        bLabel: { en: 'Cleared Low Risk', bm: 'Lulus Risiko Rendah' },
        aColor: '#2563eb',
        bColor: '#10b981',
        aData: [185, 198, 210, 204, 218, 224, 215, 220, 228, 216, 208, 212],
        bData: [162, 176, 188, 182, 196, 202, 194, 198, 206, 195, 188, 192],
      },
      zones: [560, 610, 480, 410, 390],
      mix: {
        title: { en: 'MyNoRisk Tier Distribution', bm: 'Taburan Tahap Risiko MyNoRisk' },
        labels: [
          { en: 'Low Risk', bm: 'Risiko Rendah', color: '#10b981' },
          { en: 'Moderate', bm: 'Sederhana', color: '#f59e0b' },
          { en: 'High Risk', bm: 'Risiko Tinggi', color: '#e11d48' },
          { en: 'Pending Audit', bm: 'Menunggu Audit', color: '#2563eb' },
        ],
        data: [74, 15, 6, 5],
      },
      sla: [95, 92, 89, 87, 93],
      apps: [
        { icon: 'fa-solid fa-shield-heart', name: 'PLB MyNoRisk', desc: { en: 'Risk grading dashboard tracking inspection scores, risk tiers, and renewal compliance.', bm: 'Papan pemuka penilaian risiko menjejak skor pemeriksaan, tahap risiko dan pematuhan.' } },
        { icon: 'fa-solid fa-map', name: 'PLB MyNoRiskGIS', desc: { en: 'Geospatial risk map highlighting color coded premises clusters and high priority zones.', bm: 'Peta risiko geospatial memaparkan kluster premis berkod warna dan zon keutamaan.' } },
      ],
    },
    pnb: {
      chip: { en: 'PNB · 2 Applications', bm: 'PNB · 2 Aplikasi' },
      heading: { en: 'PNB: Assessment Tax Dashboard and Interactive GIS', bm: 'PNB: Papan Pemuka & GIS Cukai Taksiran' },
      kpis: [
        { lbl: { en: 'Tax Collection Rate', bm: 'Kadar Kutipan Cukai' }, val: '86.4%', sub: { en: 'RM 18.40M mockup total', bm: 'Jumlah mockup RM 18.40M' }, pct: 86, ico: 'fa-building-columns', cls: 'white', hi: true },
        { lbl: { en: 'Paid Accounts', bm: 'Akaun Dijelaskan' }, val: '24,820', sub: { en: 'Sample residential & commercial', bm: 'Contoh kediaman & komersial' }, ico: 'fa-circle-check', cls: 'green' },
        { lbl: { en: 'Arrears Parcels', bm: 'Lot Tunggakan' }, val: '3,910', sub: { en: 'Mapped on parcel GIS', bm: 'Dipetakan di GIS lot' }, ico: 'fa-clock', cls: 'amber' },
        { lbl: { en: 'eBilling Adoption', bm: 'Penggunaan eBil' }, val: '71.2%', sub: { en: 'Digital statements active', bm: 'Penyata digital aktif' }, ico: 'fa-laptop', cls: 'blue' },
        { lbl: { en: 'Mapped Tax Lots', bm: 'Lot Cukai Dipeta' }, val: '28,730', sub: { en: 'Indexed for fast search', bm: 'Diindeks untuk carian pantas' }, ico: 'fa-layer-group', cls: 'rose' },
      ],
      trend: {
        title: { en: 'Monthly Assessment Tax Collection (RM Millions)', bm: 'Kutipan Cukai Taksiran Bulanan (RM Juta)' },
        sub: { en: 'Sample monthly collection progress against municipal target.', bm: 'Contoh kutipan bulanan berbanding sasaran perbandaran.' },
        aLabel: { en: 'Target (RM M)', bm: 'Sasaran (RM J)' },
        bLabel: { en: 'Collected (RM M)', bm: 'Dikutip (RM J)' },
        aColor: '#64748b',
        bColor: '#2563eb',
        aData: [1.6, 2.2, 1.8, 1.4, 1.5, 1.7, 1.8, 2.4, 1.9, 1.5, 1.4, 1.6],
        bData: [1.5, 2.1, 1.7, 1.3, 1.4, 1.6, 1.7, 2.2, 1.8, 1.4, 1.3, 1.5],
      },
      zones: [4.8, 5.4, 3.6, 2.5, 2.1],
      mix: {
        title: { en: 'Assessment Account Mix', bm: 'Pecahan Akaun Cukai' },
        labels: [
          { en: 'Paid Full', bm: 'Bayar Penuh', color: '#10b981' },
          { en: 'Installment', bm: 'Ansuran', color: '#2563eb' },
          { en: 'Arrears', bm: 'Tunggakan', color: '#f59e0b' },
          { en: 'Notice Issued', bm: 'Notis Dikeluar', color: '#e11d48' },
        ],
        data: [68, 18, 10, 4],
      },
      sla: [91, 89, 86, 82, 88],
      apps: [
        { icon: 'fa-solid fa-building-columns', name: 'PNB Dashboard Cukai Taksiran', desc: { en: 'Assessment tax revenue dashboard monitoring collections, arrears trends, and zone targets.', bm: 'Papan pemuka cukai taksiran memantau kutipan hasil, trend tunggakan dan sasaran zon.' } },
        { icon: 'fa-solid fa-layer-group', name: 'PNB GIS Cukai Taksiran', desc: { en: 'Interactive parcel GIS map filtering paid and overdue property lots with instant routing.', bm: 'Peta GIS lot cukai interaktif menapis lot berbayar dan tertunggak berserta laluan.' } },
      ],
    },
  };

  // Sample Ipoh city GIS markers across all 4 departments (zero real private records!)
  const HUB_POS = [4.5975, 101.0901];
  const GIS_MARKERS = [
    { id: 'M1', dept: 'pks', code: 'PKS 01', title: 'Sample Enforcement Zone A', status: 'Active', color: '#f59e0b', pos: [4.6012, 101.0842], detail: '18 sample compound pins logged' },
    { id: 'M2', dept: 'pks', code: 'PKS 02', title: 'Sample Enforcement Zone B', status: 'Cleared', color: '#f59e0b', pos: [4.5924, 101.0968], detail: '12 sample notices settled online' },
    { id: 'M3', dept: 'pjb', code: 'PJB Waze', title: 'Sample Waze Pothole Alert', status: 'Realtime', color: '#e11d48', pos: [4.6054, 101.0952], detail: 'Live Waze hazard report · crew dispatched' },
    { id: 'M4', dept: 'pjb', code: 'PJB Flood', title: 'Sample Flood Basin Monitor', status: 'Watch', color: '#e11d48', pos: [4.5888, 101.0856], detail: 'Drainage water level sensor normal' },
    { id: 'M5', dept: 'plb', code: 'PLB Risk', title: 'Sample MyNoRisk Cluster', status: 'Low Risk', color: '#10b981', pos: [4.6026, 101.1024], detail: '94% premises graded low risk' },
    { id: 'M6', dept: 'plb', code: 'PLB Audit', title: 'Sample MyNoRisk Inspection', status: 'Scheduled', color: '#10b981', pos: [4.5948, 101.0792], detail: 'Routine public health audit' },
    { id: 'M7', dept: 'pnb', code: 'PNB Lot A', title: 'Sample Tax Parcel Block A', status: '89% Paid', color: '#2563eb', pos: [4.5988, 101.0918], detail: 'Commercial assessment lot cluster' },
    { id: 'M8', dept: 'pnb', code: 'PNB Lot B', title: 'Sample Tax Parcel Block B', status: 'Arrears Watch', color: '#2563eb', pos: [4.5862, 101.0994], detail: 'Follow up notice batch scheduled' },
  ];

  const state = {
    lang: 'en',
    dept: 'pks',
    basemap: 'hybrid',
    selectedMarkerId: 'M1',
    showRoute: true,
    measureMode: false,
    measurePts: [],
    layers: { pks: true, pjb: true, plb: true, pnb: true },
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const pick = (obj) => (typeof obj === 'string' ? obj : obj[state.lang] || obj.en);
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
    updateMapOverlays();
    renderInspector();
    renderModules();
  }

  function renderDashboard() {
    const d = DEPARTMENTS[state.dept];
    const h = document.getElementById('mbDeptHeading');
    if (h) h.textContent = pick(d.heading);
    const chip = document.getElementById('mbDeptChip');
    if (chip) chip.textContent = pick(d.chip);

    const grid = document.getElementById('mbKpiGrid');
    if (!grid) return;
    grid.innerHTML = d.kpis.map((k) => `
      <div class="mb-kpi ${k.hi ? 'highlight' : ''}">
        <div class="mb-kpi-top">
          <span class="mb-kpi-lbl">${pick(k.lbl)}</span>
          <span class="mb-kpi-ico ${k.cls}"><i class="fa-solid ${k.ico}"></i></span>
        </div>
        <div class="mb-kpi-val">${k.val}</div>
        ${k.pct ? `<div class="mb-kpi-bar"><span style="width:${k.pct}%;"></span></div>` : ''}
        <div class="mb-kpi-sub">${pick(k.sub)}</div>
      </div>
    `).join('');
  }

  function renderGraphs() {
    const d = DEPARTMENTS[state.dept];
    document.getElementById('mbTrendTitle').textContent = pick(d.trend.title);
    document.getElementById('mbTrendSub').textContent = pick(d.trend.sub);
    document.getElementById('mbMixTitle').textContent = pick(d.mix.title);

    const tLeg = document.getElementById('mbTrendLegend');
    if (tLeg) {
      tLeg.innerHTML = `
        <span><i class="dot" style="background:${d.trend.aColor};"></i><span>${pick(d.trend.aLabel)}</span></span>
        <span><i class="dot" style="background:${d.trend.bColor};"></i><span>${pick(d.trend.bLabel)}</span></span>
      `;
    }

    const mLeg = document.getElementById('mbMixLegend');
    if (mLeg) {
      mLeg.innerHTML = d.mix.labels.map((m) => `
        <span><i class="dot" style="background:${m.color};"></i><span>${pick(m)}</span></span>
      `).join('');
    }

    if (typeof window.Chart === 'undefined') return;

    // Chart A: Monthly Trend
    const c1 = document.getElementById('mbTrendCanvas');
    if (c1) {
      destroyChart('trend');
      chartInstances.trend = new window.Chart(c1.getContext('2d'), {
        type: 'line',
        data: {
          labels: MONTHS,
          datasets: [
            {
              label: pick(d.trend.aLabel),
              data: d.trend.aData,
              borderColor: d.trend.aColor,
              backgroundColor: d.trend.aColor,
              borderWidth: 2.6,
              tension: 0.35,
              pointRadius: 3.4,
              pointBorderColor: '#ffffff',
              pointBorderWidth: 1.5,
            },
            {
              label: pick(d.trend.bLabel),
              data: d.trend.bData,
              borderColor: d.trend.bColor,
              backgroundColor: d.trend.bColor,
              borderWidth: 2.8,
              tension: 0.35,
              pointRadius: 3.4,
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
            tooltip: { backgroundColor: '#0f172a', padding: 10, cornerRadius: 9 },
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#64748b' } },
            y: { beginAtZero: true, grid: { color: '#f1f5f9' }, border: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' } },
          },
        },
      });
    }

    // Chart B: Zone Comparison
    const c2 = document.getElementById('mbZoneCanvas');
    if (c2) {
      destroyChart('zone');
      const zLabels = state.lang === 'bm'
        ? ['Zon Utara', 'Zon Pusat', 'Zon Selatan', 'Zon Timur', 'Zon Barat']
        : ['Zone North', 'Zone Central', 'Zone South', 'Zone East', 'Zone West'];
      const isTax = state.dept === 'pnb';
      chartInstances.zone = new window.Chart(c2.getContext('2d'), {
        type: 'bar',
        data: {
          labels: zLabels,
          datasets: [
            {
              label: isTax ? 'RM Millions' : 'Records',
              data: d.zones,
              backgroundColor: ['#1e293b', '#d97706', '#2563eb', '#0ea5e9', '#10b981'],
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
            tooltip: {
              backgroundColor: '#0f172a',
              padding: 10,
              cornerRadius: 9,
              callbacks: { label: (c) => (isTax ? ` RM ${c.parsed.y.toFixed(1)}M` : ` ${c.parsed.y.toLocaleString()}`) },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#475569' } },
            y: {
              beginAtZero: true,
              grid: { color: '#f1f5f9' },
              border: { display: false },
              ticks: { callback: (v) => (isTax ? `RM ${v}M` : v), font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' },
            },
          },
        },
      });
    }

    // Chart C: Mix Doughnut
    const c3 = document.getElementById('mbMixCanvas');
    if (c3) {
      destroyChart('mix');
      chartInstances.mix = new window.Chart(c3.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: d.mix.labels.map((m) => pick(m)),
          datasets: [
            {
              data: d.mix.data,
              backgroundColor: d.mix.labels.map((m) => m.color),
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
              backgroundColor: '#0f172a',
              padding: 10,
              cornerRadius: 9,
              callbacks: { label: (c) => ` ${c.label}: ${c.parsed}%` },
            },
          },
        },
      });
    }

    // Chart D: Field SLA Benchmark with 85% Target Line & Inside-Bar White Labels
    const c4 = document.getElementById('mbSlaCanvas');
    if (c4) {
      destroyChart('sla');
      const zLabels = state.lang === 'bm'
        ? ['Utara', 'Pusat', 'Selatan', 'Timur', 'Barat']
        : ['North', 'Central', 'South', 'East', 'West'];
      const slaPlugin = {
        id: 'mbiSlaLine',
        afterDatasetsDraw(chart) {
          const { ctx: c, chartArea, scales } = chart;
          if (!chartArea || !scales.y) return;
          const meta = chart.getDatasetMeta(0);
          c.save();
          c.font = `700 11px ${CHART_FONT}`;
          c.textAlign = 'center';
          c.textBaseline = 'top';
          meta.data.forEach((bar, i) => {
            c.fillStyle = '#ffffff';
            c.fillText(`${d.sla[i]}%`, bar.x, bar.y + 8);
          });
          const y85 = scales.y.getPixelForValue(85);
          c.beginPath();
          c.setLineDash([6, 4]);
          c.strokeStyle = '#d97706';
          c.lineWidth = 1.8;
          c.moveTo(chartArea.left, y85);
          c.lineTo(chartArea.right, y85);
          c.stroke();
          c.restore();
        },
      };
      chartInstances.sla = new window.Chart(c4.getContext('2d'), {
        type: 'bar',
        data: {
          labels: zLabels,
          datasets: [
            {
              label: 'SLA',
              data: d.sla,
              backgroundColor: d.sla.map((v) => (v >= 85 ? '#10b981' : '#f59e0b')),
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
            tooltip: { backgroundColor: '#0f172a', padding: 10, cornerRadius: 9, callbacks: { label: (c) => ` ${c.parsed.y}%` } },
          },
          scales: {
            x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#475569' } },
            y: { min: 0, max: 110, ticks: { stepSize: 25, callback: (v) => (v <= 100 ? `${v}%` : ''), font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' }, grid: { color: '#f1f5f9' }, border: { display: false } },
          },
        },
        plugins: [slaPlugin],
      });
    }
  }

  /* ==================== LEAFLET IPOH GIS & ROUTING MAP ==================== */
  const TILE_CONFIGS = {
    hybrid: { url: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', sub: ['0', '1', '2', '3'] },
    satellite: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', sub: 'abc' },
    terrain: { url: 'https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', sub: ['0', '1', '2', '3'] },
  };

  let leafMap = null, leafTiles = null, leafOverlays = null, leafMeasure = null;

  function initMap() {
    const el = document.getElementById('mbMap');
    if (!el || typeof window.L === 'undefined') return;
    const L = window.L;
    leafMap = L.map(el, { center: HUB_POS, zoom: 14, attributionControl: false });
    leafOverlays = L.layerGroup().addTo(leafMap);
    leafMeasure = L.layerGroup().addTo(leafMap);
    setBasemap(state.basemap);

    const pts = GIS_MARKERS.map((m) => m.pos);
    leafMap.fitBounds(L.latLngBounds(pts), { padding: [32, 32], maxZoom: 15 });

    leafMap.on('click', (e) => {
      if (!state.measureMode) return;
      state.measurePts = state.measurePts.length >= 2 ? [e.latlng] : [...state.measurePts, e.latlng];
      updateMeasure();
    });
  }

  function setBasemap(key) {
    if (!leafMap || typeof window.L === 'undefined') return;
    const cfg = TILE_CONFIGS[key] || TILE_CONFIGS.hybrid;
    if (leafTiles) leafMap.removeLayer(leafTiles);
    leafTiles = window.L.tileLayer(cfg.url, { subdomains: cfg.sub, maxZoom: 18 }).addTo(leafMap);
  }

  function updateMeasure() {
    const out = document.getElementById('mbMeasureReadout');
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

  function updateMapOverlays() {
    if (!leafOverlays || typeof window.L === 'undefined') return;
    const L = window.L;
    leafOverlays.clearLayers();

    // Central Dispatch Hub marker
    L.circleMarker(HUB_POS, { radius: 7, color: '#ffffff', weight: 2.5, fillColor: '#0f172a', fillOpacity: 1 })
      .bindTooltip('City Operations Hub (Sample)')
      .addTo(leafOverlays);

    const active = GIS_MARKERS.find((m) => m.id === state.selectedMarkerId) || GIS_MARKERS[0];

    // Simulated Field Dispatch Route from Hub to selected marker
    if (state.showRoute && active) {
      const midLat = (HUB_POS[0] + active.pos[0]) / 2 + 0.0014;
      const midLng = (HUB_POS[1] + active.pos[1]) / 2 - 0.0012;
      L.polyline([HUB_POS, [midLat, midLng], active.pos], {
        color: '#f59e0b',
        weight: 4,
        dashArray: '8 6',
        opacity: 0.92,
      }).addTo(leafOverlays);
    }

    // Department Markers & Zones
    GIS_MARKERS.filter((m) => state.layers[m.dept]).forEach((m) => {
      const isSel = m.id === state.selectedMarkerId;
      if (m.id === 'M4') {
        L.circle(m.pos, { radius: 240, color: '#2563eb', weight: 1.5, fillColor: '#3b82f6', fillOpacity: 0.2 }).addTo(leafOverlays);
      }
      const mk = L.circleMarker(m.pos, {
        radius: isSel ? 9 : 7,
        color: '#ffffff',
        weight: isSel ? 3 : 2,
        fillColor: m.color,
        fillOpacity: 1,
      }).addTo(leafOverlays);

      mk.bindTooltip(m.code, { permanent: true, direction: 'top', offset: [0, -8], className: 'mb-pin-label' });
      mk.on('click', () => {
        if (state.measureMode) return;
        state.selectedMarkerId = m.id;
        updateMapOverlays();
        renderInspector();
      });
    });

    updateMeasure();
  }

  function renderInspector() {
    const el = document.getElementById('mbInspector');
    if (!el) return;
    const m = GIS_MARKERS.find((x) => x.id === state.selectedMarkerId) || GIS_MARKERS[0];
    const distM = leafMap ? Math.round(leafMap.distance(HUB_POS, m.pos)) : 950;
    const etaMin = Math.max(2, Math.round(distM / 450));

    el.innerHTML = `
      <div class="mb-insp-head">
        <span class="mb-chip amber">${m.dept.toUpperCase()} · ${m.code}</span>
        <span class="mb-chip slate">${m.status}</span>
      </div>
      <h3 class="mb-insp-title">${m.title}</h3>
      <p style="margin:0;font-size:12.5px;color:#475569;">${m.detail}</p>
      <div class="mb-insp-list">
        <div class="mb-insp-row">
          <span>${state.lang === 'bm' ? 'Jabatan' : 'Department'}</span>
          <strong>${m.dept.toUpperCase()}</strong>
        </div>
        <div class="mb-insp-row">
          <span>${state.lang === 'bm' ? 'Jarak dari Hab' : 'Distance from Hub'}</span>
          <strong>${distM >= 1000 ? `${(distM / 1000).toFixed(2)} km` : `${distM} m`}</strong>
        </div>
        <div class="mb-insp-row">
          <span>${state.lang === 'bm' ? 'Anggaran Masa' : 'Est. Crew ETA'}</span>
          <strong>${etaMin} min</strong>
        </div>
        <div class="mb-insp-row">
          <span>${state.lang === 'bm' ? 'Laluan Pasukan' : 'Dispatch Route'}</span>
          <strong>${state.showRoute ? (state.lang === 'bm' ? 'Aktif' : 'Active') : (state.lang === 'bm' ? 'Sembunyi' : 'Hidden')}</strong>
        </div>
      </div>
      <div class="mb-pin-pills">
        ${GIS_MARKERS.map((mk) => `
          <button type="button" class="mb-pin-pill ${mk.id === state.selectedMarkerId ? 'is-active' : ''}" data-pick-pin="${mk.id}">${mk.code}</button>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('[data-pick-pin]').forEach((b) => {
      b.addEventListener('click', () => {
        state.selectedMarkerId = b.getAttribute('data-pick-pin');
        const target = GIS_MARKERS.find((x) => x.id === state.selectedMarkerId);
        if (target && leafMap) leafMap.panTo(target.pos, { animate: true });
        updateMapOverlays();
        renderInspector();
      });
    });
  }

  function renderModules() {
    const el = document.getElementById('mbModuleGroups');
    if (!el) return;
    const order = ['pks', 'pjb', 'plb', 'pnb'];
    const titles = {
      pks: { en: 'PKS · Compounds & Enforcement (2)', bm: 'PKS · Kompaun & Penguatkuasaan (2)' },
      pjb: { en: 'PJB · Flash Flood & Waze Potholes (5)', bm: 'PJB · Banjir Kilat & Lubang Jalan Waze (5)' },
      plb: { en: 'PLB · MyNoRisk Assessment (2)', bm: 'PLB · Penilaian Risiko MyNoRisk (2)' },
      pnb: { en: 'PNB · Assessment Tax / Cukai Taksiran (2)', bm: 'PNB · Cukai Taksiran (2)' },
    };

    el.innerHTML = order.map((key) => {
      const dept = DEPARTMENTS[key];
      return `
        <div class="mb-group-card ${state.dept === key ? 'is-selected' : ''}">
          <div class="mb-group-head">
            <h3>${pick(titles[key])}</h3>
            <button type="button" class="mb-preview-btn" data-jump-dept="${key}">${state.lang === 'bm' ? 'Pratonton' : 'Preview'} ↑</button>
          </div>
          <div class="mb-mod-list">
            ${dept.apps.map((app) => `
              <div class="mb-mod-item">
                <span class="mb-mod-ico"><i class="${app.icon}"></i></span>
                <div>
                  <strong>${app.name}</strong>
                  <p>${pick(app.desc)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    el.querySelectorAll('[data-jump-dept]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setDepartment(btn.getAttribute('data-jump-dept'));
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function setDepartment(deptKey) {
    state.dept = deptKey;
    document.querySelectorAll('[data-dept]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-dept') === deptKey));
    const firstPin = GIS_MARKERS.find((m) => m.dept === deptKey);
    if (firstPin) state.selectedMarkerId = firstPin.id;
    renderAll();
  }

  /* ==================== EVENTS ==================== */
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.getAttribute('data-lang-btn');
      applyTranslations();
    });
  });

  document.querySelectorAll('[data-dept]').forEach((btn) => {
    btn.addEventListener('click', () => setDepartment(btn.getAttribute('data-dept')));
  });

  document.querySelectorAll('[data-basemap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.basemap = btn.getAttribute('data-basemap');
      document.querySelectorAll('[data-basemap]').forEach((b) => b.classList.toggle('is-active', b === btn));
      setBasemap(state.basemap);
    });
  });

  document.querySelectorAll('[data-layer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-layer');
      state.layers[k] = !state.layers[k];
      btn.classList.toggle('is-on', state.layers[k]);
      updateMapOverlays();
    });
  });

  const routeBtn = document.getElementById('mbRouteBtn');
  if (routeBtn) {
    routeBtn.classList.add('is-active');
    routeBtn.addEventListener('click', () => {
      state.showRoute = !state.showRoute;
      routeBtn.classList.toggle('is-active', state.showRoute);
      updateMapOverlays();
      renderInspector();
    });
  }

  document.getElementById('mbMeasureBtn')?.addEventListener('click', (e) => {
    state.measureMode = !state.measureMode;
    state.measurePts = [];
    e.currentTarget.classList.toggle('is-active', state.measureMode);
    updateMeasure();
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'bm') state.lang = 'bm';

  initMap();
  applyTranslations();
})();
