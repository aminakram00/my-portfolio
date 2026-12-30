/* ============================================================================
   LAUT — Sanitized Maritime Showcase Engine
   5 KPI Maritime Cockpit, Chart.js 4 Analytics (clean circular HTML legends),
   Real Leaflet Coastal Satellite/Hybrid/Terrain Geofencing Map, and 8 core
   operational modules (Admin, Security Audit & API Manager excluded).
   100% synthetic mockup data — zero real agency, vessel, or officer records.
   ============================================================================ */

(function () {
  'use strict';

  const I18N = {
    en: {
      'nav.back': 'back to portfolio',
      'nav.sub': 'Maritime System Showcase',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Analytics Graphs',
      'nav.map': 'Maritime GIS Map',
      'nav.modules': 'Modules',
      'nav.safe': 'Mockup Data Only',
      'hero.kicker': 'MARITIME VESSEL MANAGEMENT AND LICENSING • MOCKUP SHOWCASE',
      'hero.title': 'LAUT: Maritime Dashboard, LNAV Licensing and Geofencing GIS',
      'hero.desc':
        'An interactive overview of the LAUT maritime platform covering vessel registration, digital safety inspections, QR verified navigation licensing, FPX fee analytics, live coastal geofencing maps, and all 8 operational modules using sample mockup data with no real agency records shown.',
      'hero.stat1Label': 'Operational Modules',
      'hero.stat1Sub': '4 core groups (Admin and Audit excluded)',
      'hero.stat2Label': 'Mockup Fleet Scale',
      'hero.stat2Sub': '3 monitored maritime zones',
      'hero.stat3Label': 'Digital Workflow',
      'hero.stat3Sub': 'End to end inspection and pass',
      'hero.stat4Label': 'Language Support',
      'hero.stat4Sub': 'Full bilingual interface',
      'dash.kicker': '01 • MARITIME EXECUTIVE DASHBOARD (MOCKUP)',
      'dash.title': '5 KPI Overview, Fleet Telemetry and LNAV Status',
      'dash.q1': 'Q1 2026',
      'dash.q2': 'Q2 2026',
      'dash.q3': 'Q3 2026',
      'dash.fleetTitle': 'Active Sample Fleet and LNAV Permit Status',
      'dash.fleetSub': 'Click any sample vessel to highlight its live position on the Maritime GIS Map below.',
      'gr.kicker': '02 • LICENSING, REVENUE AND COMPLIANCE GRAPHS',
      'gr.title': 'LNAV Issuance Trends, FPX Fee Revenue and Inspection Compliance',
      'gr.lnavTitle': 'Monthly LNAV Licensing Activity',
      'gr.lnavSub': 'New navigation permits issued vs annual renewals across the year.',
      'gr.legNew': 'New Permits',
      'gr.legRenew': 'Renewals',
      'gr.revTitle': 'Fee Collection Revenue by Channel',
      'gr.revSub': 'Online FPX settlement vs counter collection across licensing tiers (RM).',
      'gr.legFpx': 'Online FPX',
      'gr.legCounter': 'Counter Settlement',
      'gr.inspTitle': 'Inspection Pass Rate by Vessel Category',
      'gr.inspSub': 'Seaworthiness and safety equipment pass rates against the 85% benchmark.',
      'gr.targetBadge': '85% Target',
      'gr.pipeTitle': 'Digital Licensing and QR Pass Pipeline',
      'gr.pipeSub': 'Sample progression from online submission through verified QR certificate issuance.',
      'gr.pipeBadge': '5 Stage Flow',
      'map.kicker': '03 • LIVE COASTAL GIS AND GEOFENCING MAP (MOCKUP)',
      'map.title': 'Interactive Maritime Zones, AIS Vessel Tracking and Jetties',
      'map.baseSat': 'Satellite',
      'map.baseHybrid': 'Earth Hybrid',
      'map.baseTerrain': 'Terrain',
      'map.measure': 'Measure',
      'map.layZones': 'Operating Zones',
      'map.layVessels': 'Live Vessels',
      'map.layRoutes': 'Patrol Routes',
      'map.layJetties': 'Jetty Checkpoints',
      'map.legZoneA': 'Zone A: Commercial Navigation',
      'map.legZoneB': 'Zone B: Tourism Corridor',
      'map.legZoneC': 'Zone C: Restricted Conservation',
      'map.disclaimer': 'Public coastal demo bay with sample vessels. No real agency tracking feeds are exposed.',
      'mod.kicker': '04 • SYSTEM ARCHITECTURE (ADMIN AND AUDIT EXCLUDED)',
      'mod.title': 'All 8 Operational Modules at a Glance',
      'mod.excludedNote': 'Admin and System Settings Excluded',
      'foot.note': 'Sample mockup data only. No real client or agency information is shown.',
      'foot.cta': 'book a call →',
    },
    bm: {
      'nav.back': 'kembali ke portfolio',
      'nav.sub': 'Paparan Sistem Maritim',
      'nav.dashboard': 'Dashboard',
      'nav.graphs': 'Graf Analitik',
      'nav.map': 'Peta GIS Maritim',
      'nav.modules': 'Modul',
      'nav.safe': 'Data Mockup Sahaja',
      'hero.kicker': 'PENGURUSAN VESEL & PELESENAN MARITIM • PAPARAN MOCKUP',
      'hero.title': 'LAUT: Dashboard Maritim, Pelesenan LNAV & Peta Geofencing',
      'hero.desc':
        'Paparan ringkas interaktif platform maritim LAUT merangkumi pendaftaran vesel, pemeriksaan keselamatan digital, lesen navigasi QR, analitik kutipan FPX, peta geofencing pesisir dan semua 8 modul operasi menggunakan data mockup sahaja.',
      'hero.stat1Label': 'Modul Operasi',
      'hero.stat1Sub': '4 kumpulan teras (tanpa Admin & Audit)',
      'hero.stat2Label': 'Skala Armada Mockup',
      'hero.stat2Sub': '3 zon perairan dipantau',
      'hero.stat3Label': 'Aliran Digital',
      'hero.stat3Sub': 'Pemeriksaan hingga sijil QR',
      'hero.stat4Label': 'Sokongan Bahasa',
      'hero.stat4Sub': 'Antaramuka dwibahasa penuh',
      'dash.kicker': '01 • DASHBOARD EKSEKUTIF MARITIM (MOCKUP)',
      'dash.title': 'Ringkasan 5 KPI, Telemetri Armada & Status LNAV',
      'dash.q1': 'S1 2026',
      'dash.q2': 'S2 2026',
      'dash.q3': 'S3 2026',
      'dash.fleetTitle': 'Armada Contoh Aktif & Status Permit LNAV',
      'dash.fleetSub': 'Klik mana mana vesel contoh untuk melihat kedudukan pada Peta GIS Maritim di bawah.',
      'gr.kicker': '02 • GRAF PELESENAN, HASIL & PEMATUHAN',
      'gr.title': 'Trend Pengeluaran LNAV, Kutipan FPX & Pematuhan Pemeriksaan',
      'gr.lnavTitle': 'Aktiviti Pelesenan LNAV Bulanan',
      'gr.lnavSub': 'Permit navigasi baharu berbanding pembaharuan tahunan.',
      'gr.legNew': 'Permit Baharu',
      'gr.legRenew': 'Pembaharuan',
      'gr.revTitle': 'Kutipan Hasil Fi Mengikut Saluran',
      'gr.revSub': 'Penyelesaian FPX dalam talian berbanding kaunter mengikut kategori (RM).',
      'gr.legFpx': 'FPX Dalam Talian',
      'gr.legCounter': 'Bayaran Kaunter',
      'gr.inspTitle': 'Kadar Lulus Pemeriksaan Mengikut Kategori Vesel',
      'gr.inspSub': 'Kadar lulus kelayakan laut dan peralatan keselamatan berbanding sasaran 85%.',
      'gr.targetBadge': 'Sasaran 85%',
      'gr.pipeTitle': 'Aliran Kerja Pelesenan Digital & Pas QR',
      'gr.pipeSub': 'Kemajuan contoh daripada permohonan dalam talian hingga pengeluaran sijil QR.',
      'gr.pipeBadge': 'Aliran 5 Peringkat',
      'map.kicker': '03 • PETA GIS PESISIR & GEOFENCING (MOCKUP)',
      'map.title': 'Zon Operasi Maritim, Penjejakan AIS & Jeti Pemeriksaan',
      'map.baseSat': 'Satelit',
      'map.baseHybrid': 'Bumi Hibrid',
      'map.baseTerrain': 'Rupa Bumi',
      'map.measure': 'Ukur Jarak',
      'map.layZones': 'Zon Operasi',
      'map.layVessels': 'Vesel Aktif',
      'map.layRoutes': 'Laluan Rondaan',
      'map.layJetties': 'Jeti Pemeriksaan',
      'map.legZoneA': 'Zon A: Navigasi Komersial',
      'map.legZoneB': 'Zon B: Koridor Pelancongan',
      'map.legZoneC': 'Zon C: Zon Larangan Konservasi',
      'map.disclaimer': 'Teluk pesisir umum untuk demonstrasi dengan vesel contoh. Tiada suapan penjejakan agensi sebenar.',
      'mod.kicker': '04 • SENI BINA SISTEM (TANPA ADMIN & AUDIT)',
      'mod.title': 'Ringkasan Semua 8 Modul Operasi',
      'mod.excludedNote': 'Admin & Tetapan Sistem Dikecualikan',
      'foot.note': 'Data mockup sahaja. Tiada maklumat sebenar klien atau agensi dipaparkan.',
      'foot.cta': 'hubungi saya →',
    },
  };

  // All 8 operational modules (User Management, Security Audit, API Manager & System Settings excluded)
  const MODULE_GROUPS = [
    {
      title: { en: 'Overview & Licensing', bm: 'Utama & Pelesenan' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-gauge-high',
          name: { en: 'Maritime Executive Dashboard', bm: 'Dashboard Eksekutif Maritim' },
          desc: {
            en: 'Role tailored command summary displaying active LNAV permits, fee settlements, inspection queues, and geofencing alerts.',
            bm: 'Ringkasan eksekutif mengikut peranan memaparkan permit LNAV aktif, kutipan fi, pemeriksaan dan amaran geofencing.',
          },
        },
        {
          icon: 'fa-solid fa-qrcode',
          name: { en: 'Navigation License (LNAV)', bm: 'Lesen Navigasi (LNAV)' },
          desc: {
            en: 'Full permit lifecycle from online application and endorsement review through digital QR certificate issuance and validity checks.',
            bm: 'Kitaran penuh permit daripada permohonan dalam talian dan pengesyoran hingga sijil digital QR dan semakan kesahan.',
          },
        },
      ],
    },
    {
      title: { en: 'Fleet & Inspections', bm: 'Armada & Pemeriksaan' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-ship',
          name: { en: 'Vessel Registry & Categories', bm: 'Pendaftaran & Kategori Vesel' },
          desc: {
            en: 'Central fleet directory managing vessel specifications, owner registrations, assigned skippers, and seaworthiness standards.',
            bm: 'Direktori armada berpusat mengurus spesifikasi vesel, pendaftaran pemilik, nakhoda dan standard kelayakan laut.',
          },
        },
        {
          icon: 'fa-solid fa-clipboard-check',
          name: { en: 'Vessel Physical Inspection', bm: 'Pemeriksaan Fizikal Vesel' },
          desc: {
            en: 'Jetty inspection scheduling, safety equipment checklists, compliance dossiers, and non compliance report tracking.',
            bm: 'Penjadualan pemeriksaan di jeti, senarai semak peralatan keselamatan, dossier pematuhan dan log NCR.',
          },
        },
      ],
    },
    {
      title: { en: 'Revenue & Enforcement', bm: 'Hasil & Penguatkuasaan' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-credit-card',
          name: { en: 'Fees & FPX Payments', bm: 'Fi & Pembayaran FPX' },
          desc: {
            en: 'Integrated online FPX settlement, digital receipt generation, arrears reminders, and revenue reconciliation.',
            bm: 'Pembayaran FPX dalam talian, penjanaan resit digital, peringatan tunggakan dan rekonsiliasi hasil.',
          },
        },
        {
          icon: 'fa-solid fa-shield-halved',
          name: { en: 'Maritime Enforcement', bm: 'Penguatkuasaan Maritim' },
          desc: {
            en: 'Field inspection logging, restricted zone infringement cases, compound issuance, and QR pass verification.',
            bm: 'Rekod pemeriksaan operasi lapangan, kes pencerobohan zon larangan, kompaun dan pengesahan pas QR.',
          },
        },
      ],
    },
    {
      title: { en: 'Spatial & Analytics', bm: 'Spatial & Analitik' },
      badge: '02',
      items: [
        {
          icon: 'fa-solid fa-compass',
          name: { en: 'GPS & Digital Maritime Map', bm: 'GPS & Peta Digital Maritim' },
          desc: {
            en: 'Live AIS vessel tracking, route playback history, geofenced operating boundaries, and spatial breach alerts.',
            bm: 'Penjejakan vesel AIS masa nyata, main semula laluan, sempadan zon geofence dan amaran pencerobohan.',
          },
        },
        {
          icon: 'fa-solid fa-chart-column',
          name: { en: 'Reports & Maritime Analytics', bm: 'Laporan & Analisis Maritim' },
          desc: {
            en: 'Automated licensing statistics, revenue trends, inspection compliance analytics, and executive reporting.',
            bm: 'Statistik pelesenan automatik, trend kutipan hasil, analitik pematuhan pemeriksaan dan laporan eksekutif.',
          },
        },
      ],
    },
  ];

  const SCENARIOS = {
    q1: {
      activeLicenses: 428,
      totalVessels: 460,
      revenueM: 1.48,
      passRate: 94.2,
      inspCleared: 312,
      geoAlerts: 3,
      openCases: 14,
      resolvedPct: 88,
      newPermits: [34, 41, 38, 46, 52, 49, 55, 58, 51, 47, 44, 53],
      renewals: [62, 70, 68, 74, 80, 77, 84, 86, 79, 75, 71, 82],
      fpxK: [340, 290, 240, 195, 135],
      counterK: [70, 55, 65, 50, 40],
      inspRates: [96, 94, 91, 83, 89],
      pipeline: [460, 448, 439, 432, 428],
    },
    q2: {
      activeLicenses: 442,
      totalVessels: 468,
      revenueM: 1.84,
      passRate: 95.6,
      inspCleared: 368,
      geoAlerts: 2,
      openCases: 10,
      resolvedPct: 92,
      newPermits: [38, 45, 44, 50, 58, 55, 61, 64, 59, 54, 50, 60],
      renewals: [68, 74, 72, 79, 85, 82, 88, 91, 84, 80, 76, 87],
      fpxK: [420, 360, 305, 250, 185],
      counterK: [75, 60, 70, 60, 55],
      inspRates: [97, 96, 93, 87, 92],
      pipeline: [468, 458, 451, 446, 442],
    },
    q3: {
      activeLicenses: 456,
      totalVessels: 472,
      revenueM: 2.26,
      passRate: 96.8,
      inspCleared: 424,
      geoAlerts: 1,
      openCases: 6,
      resolvedPct: 96,
      newPermits: [42, 49, 48, 55, 62, 60, 68, 70, 66, 61, 58, 67],
      renewals: [72, 79, 78, 84, 90, 88, 94, 96, 90, 86, 82, 92],
      fpxK: [510, 445, 385, 320, 240],
      counterK: [80, 70, 75, 68, 67],
      inspRates: [98, 97, 95, 91, 94],
      pipeline: [472, 468, 463, 459, 456],
    },
  };

  // Generic public coastal strait demonstration area — all zones, vessels & routes strictly on open sea
  const BAY_CENTER = { lat: 4.198, lng: 100.582 };

  const DEMO_VESSELS = [
    { id: 'V01', name: 'Sample Ferry 01', type: { en: 'Passenger Ferry', bm: 'Feri Penumpang' }, zone: 'Zone A', speed: 14.2, status: 'valid', qr: 'LNAV 2026 0104', pos: [4.231, 100.591] },
    { id: 'V02', name: 'Sample Cruiser 02', type: { en: 'Tourism Boat', bm: 'Bot Pelancongan' }, zone: 'Zone B', speed: 11.8, status: 'valid', qr: 'LNAV 2026 0219', pos: [4.196, 100.592] },
    { id: 'V03', name: 'Sample Cargo 03', type: { en: 'Coastal Cargo', bm: 'Kargo Pesisir' }, zone: 'Zone A', speed: 9.4, status: 'valid', qr: 'LNAV 2026 0312', pos: [4.218, 100.589] },
    { id: 'V04', name: 'Sample Patrol 04', type: { en: 'Patrol Craft', bm: 'Bot Rondaan' }, zone: 'Zone C', speed: 18.5, status: 'patrol', qr: 'UNIT PATROL 04', pos: [4.174, 100.556] },
    { id: 'V05', name: 'Sample Charter 05', type: { en: 'Charter Vessel', bm: 'Vesel Sewa Khas' }, zone: 'Zone B', speed: 7.2, status: 'expiring', qr: 'LNAV 2026 0408', pos: [4.183, 100.599] },
    { id: 'V06', name: 'Sample Utility 06', type: { en: 'Utility Barge', bm: 'Barge Utiliti' }, zone: 'Zone C', speed: 4.1, status: 'alert', qr: 'LNAV 2026 0511', pos: [4.167, 100.569] },
  ];

  const DEMO_ZONES = [
    {
      id: 'ZA',
      name: 'Zone A: Commercial Navigation',
      color: '#0284c7',
      ring: [[4.240, 100.585], [4.240, 100.597], [4.210, 100.597], [4.210, 100.583]],
    },
    {
      id: 'ZB',
      name: 'Zone B: Tourism Corridor',
      color: '#10b981',
      ring: [[4.208, 100.583], [4.208, 100.596], [4.194, 100.606], [4.174, 100.610], [4.174, 100.583]],
    },
    {
      id: 'ZC',
      name: 'Zone C: Restricted Conservation',
      color: '#e11d48',
      ring: [[4.182, 100.542], [4.182, 100.578], [4.160, 100.578], [4.160, 100.542]],
    },
  ];

  const DEMO_PATROL_ROUTE = [
    [4.236, 100.592],
    [4.216, 100.590],
    [4.196, 100.592],
    [4.178, 100.584],
    [4.172, 100.558],
  ];

  const DEMO_JETTIES = [
    { name: 'Sample Jetty North', pos: [4.228, 100.582] },
    { name: 'Sample Jetty Central', pos: [4.210, 100.600] },
    { name: 'Sample Jetty South', pos: [4.186, 100.579] },
  ];

  const state = {
    lang: 'en',
    scenario: 'q1',
    basemap: 'satellite',
    selectedVesselId: 'V01',
    measureMode: false,
    measurePts: [],
    layers: { zones: true, vessels: true, routes: true, jetties: true },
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
    updateMapOverlays();
    renderVesselInspector();
    renderModules();
  }

  function statusBadgeHtml(st) {
    const map = {
      valid: ['emerald', state.lang === 'bm' ? 'Sah QR' : 'QR Verified'],
      patrol: ['ocean', state.lang === 'bm' ? 'Rondaan' : 'On Patrol'],
      expiring: ['amber', state.lang === 'bm' ? 'Hampir Tamat' : 'Due Renewal'],
      alert: ['rose', state.lang === 'bm' ? 'Amaran Zon' : 'Zone Alert'],
    };
    const [cls, lbl] = map[st] || ['slate', st];
    return `<span class="lt-chip ${cls}" style="font-size:10px;padding:2px 8px;">${lbl}</span>`;
  }

  function renderDashboard() {
    const s = SCENARIOS[state.scenario];
    const pctLic = Math.round((s.activeLicenses / s.totalVessels) * 100);

    const kpiGrid = document.getElementById('ltKpiGrid');
    if (kpiGrid) {
      kpiGrid.innerHTML = `
        <div class="lt-kpi highlight">
          <div class="lt-kpi-top">
            <span class="lt-kpi-lbl">${state.lang === 'bm' ? 'Lesen LNAV Aktif' : 'Active LNAV Licenses'}</span>
            <span class="lt-kpi-ico white"><i class="fa-solid fa-qrcode"></i></span>
          </div>
          <div class="lt-kpi-val-row">
            <span class="lt-kpi-val">${s.activeLicenses}</span>
            <span class="lt-kpi-unit">/ ${s.totalVessels} ${state.lang === 'bm' ? 'vesel' : 'vessels'}</span>
          </div>
          <div class="lt-kpi-bar"><span style="width:${pctLic}%;"></span></div>
          <div class="lt-kpi-sub">${pctLic}% ${state.lang === 'bm' ? 'patuh permit digital' : 'digital permit compliance'}</div>
        </div>

        <div class="lt-kpi">
          <div class="lt-kpi-top">
            <span class="lt-kpi-lbl">${state.lang === 'bm' ? 'Kutipan Hasil Fi' : 'Fee Revenue Collected'}</span>
            <span class="lt-kpi-ico green"><i class="fa-solid fa-credit-card"></i></span>
          </div>
          <div class="lt-kpi-val-row">
            <span class="lt-kpi-val" style="color:#047857;">RM ${s.revenueM.toFixed(2)}M</span>
          </div>
          <div class="lt-kpi-sub">${state.lang === 'bm' ? 'FPX dalam talian & kaunter' : 'Online FPX and counter'}</div>
        </div>

        <div class="lt-kpi">
          <div class="lt-kpi-top">
            <span class="lt-kpi-lbl">${state.lang === 'bm' ? 'Lulus Pemeriksaan' : 'Inspections Passed'}</span>
            <span class="lt-kpi-ico ocean"><i class="fa-solid fa-clipboard-check"></i></span>
          </div>
          <div class="lt-kpi-val-row">
            <span class="lt-kpi-val">${s.passRate.toFixed(1)}%</span>
          </div>
          <div class="lt-kpi-bar"><span style="width:${s.passRate}%;"></span></div>
          <div class="lt-kpi-sub">${s.inspCleared} ${state.lang === 'bm' ? 'vesel disahkan' : 'vessels cleared'}</div>
        </div>

        <div class="lt-kpi">
          <div class="lt-kpi-top">
            <span class="lt-kpi-lbl">${state.lang === 'bm' ? 'Amaran Geofence' : 'Geofence Alerts'}</span>
            <span class="lt-kpi-ico amber"><i class="fa-solid fa-tower-broadcast"></i></span>
          </div>
          <div class="lt-kpi-val-row">
            <span class="lt-kpi-val" style="color:#d97706;">${s.geoAlerts}</span>
            <span class="lt-kpi-unit">${state.lang === 'bm' ? 'aktif' : 'active'}</span>
          </div>
          <div class="lt-kpi-sub">${state.lang === 'bm' ? 'Sempadan zon larangan' : 'Restricted boundary watch'}</div>
        </div>

        <div class="lt-kpi">
          <div class="lt-kpi-top">
            <span class="lt-kpi-lbl">${state.lang === 'bm' ? 'Kes Penguatkuasaan' : 'Enforcement Cases'}</span>
            <span class="lt-kpi-ico rose"><i class="fa-solid fa-shield-halved"></i></span>
          </div>
          <div class="lt-kpi-val-row">
            <span class="lt-kpi-val">${s.openCases}</span>
            <span class="lt-kpi-unit">${state.lang === 'bm' ? 'terbuka' : 'open'}</span>
          </div>
          <div class="lt-kpi-sub">${s.resolvedPct}% ${state.lang === 'bm' ? 'selesai tahun ini' : 'resolved this period'}</div>
        </div>
      `;
    }

    const fleetGrid = document.getElementById('ltFleetGrid');
    if (fleetGrid) {
      fleetGrid.innerHTML = DEMO_VESSELS.map((v) => `
        <div class="lt-vessel-card" data-jump-vessel="${v.id}">
          <div class="lt-vessel-top">
            <strong>${v.id} · ${v.name}</strong>
            ${statusBadgeHtml(v.status)}
          </div>
          <div class="lt-vessel-meta">
            <span>${pick(v.type)} · ${v.zone}</span>
            <strong>${v.speed} kn</strong>
          </div>
        </div>
      `).join('');

      fleetGrid.querySelectorAll('[data-jump-vessel]').forEach((card) => {
        card.addEventListener('click', () => {
          selectVessel(card.getAttribute('data-jump-vessel'));
          document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }
  }

  function renderGraphs() {
    const s = SCENARIOS[state.scenario];
    const compBadge = document.getElementById('ltCompBadge');
    if (compBadge) compBadge.textContent = `${s.passRate.toFixed(1)}% ${state.lang === 'bm' ? 'Pematuhan' : 'Compliance'}`;
    const lnavRead = document.getElementById('ltLnavReadout');
    if (lnavRead) lnavRead.textContent = `${s.activeLicenses} ${state.lang === 'bm' ? 'Aktif' : 'Active'}`;
    const revRead = document.getElementById('ltRevReadout');
    if (revRead) revRead.textContent = `RM ${s.revenueM.toFixed(2)}M`;

    if (typeof window.Chart !== 'undefined') {
      // Chart A: Monthly LNAV Licensing
      const c1 = document.getElementById('ltLnavCanvas');
      if (c1) {
        destroyChart('lnav');
        const ctx1 = c1.getContext('2d');
        const grad = ctx1.createLinearGradient(0, 0, 0, 240);
        grad.addColorStop(0, 'rgba(2, 132, 199, 0.22)');
        grad.addColorStop(1, 'rgba(2, 132, 199, 0.0)');
        chartInstances.lnav = new window.Chart(ctx1, {
          type: 'line',
          data: {
            labels: MONTHS,
            datasets: [
              {
                label: state.lang === 'bm' ? 'Permit Baharu' : 'New Permits',
                data: s.newPermits,
                borderColor: '#0284c7',
                backgroundColor: grad,
                fill: true,
                borderWidth: 2.8,
                tension: 0.35,
                pointRadius: 3.4,
                pointBackgroundColor: '#0284c7',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 1.5,
              },
              {
                label: state.lang === 'bm' ? 'Pembaharuan' : 'Renewals',
                data: s.renewals,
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
              tooltip: { backgroundColor: '#091e3a', padding: 10, cornerRadius: 9 },
            },
            scales: {
              x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#64748b' } },
              y: { min: 0, max: 110, ticks: { stepSize: 25, font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' }, grid: { color: '#f1f5f9' }, border: { display: false } },
            },
          },
        });
      }

      // Chart B: Revenue by Channel
      const c2 = document.getElementById('ltRevCanvas');
      if (c2) {
        destroyChart('rev');
        const cats = state.lang === 'bm'
          ? ['Feri', 'Pelancongan', 'Kargo', 'Sewa Khas', 'Utiliti']
          : ['Ferries', 'Tourism', 'Cargo', 'Charter', 'Utility'];
        chartInstances.rev = new window.Chart(c2.getContext('2d'), {
          type: 'bar',
          data: {
            labels: cats,
            datasets: [
              {
                label: state.lang === 'bm' ? 'FPX Dalam Talian' : 'Online FPX',
                data: s.fpxK,
                backgroundColor: '#103362',
                borderRadius: 0,
                stack: 'rev',
                barPercentage: 0.62,
              },
              {
                label: state.lang === 'bm' ? 'Bayaran Kaunter' : 'Counter Settlement',
                data: s.counterK,
                backgroundColor: '#38bdf8',
                borderRadius: { topLeft: 6, topRight: 6 },
                borderSkipped: 'bottom',
                stack: 'rev',
                barPercentage: 0.62,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#091e3a',
                padding: 10,
                cornerRadius: 9,
                callbacks: { label: (c) => ` ${c.dataset.label}: RM ${(c.parsed.y * 1000).toLocaleString()}` },
              },
            },
            scales: {
              x: { stacked: true, grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#475569' } },
              y: {
                stacked: true,
                min: 0,
                max: 600,
                ticks: { stepSize: 150, callback: (v) => (v === 0 ? 'RM 0' : `RM ${v}k`), font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' },
                grid: { color: '#f1f5f9' },
                border: { display: false },
              },
            },
          },
        });
      }

      // Chart C: Inspection Pass Rate with 85% Target Line & Inside-Bar White Labels
      const c3 = document.getElementById('ltInspCanvas');
      if (c3) {
        destroyChart('insp');
        const cats = state.lang === 'bm'
          ? ['Feri', 'Pelancongan', 'Kargo', 'Sewa Khas', 'Utiliti']
          : ['Ferries', 'Tourism', 'Cargo', 'Charter', 'Utility'];
        const targetPlugin = {
          id: 'inspTargetPlugin',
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
              c.fillText(`${s.inspRates[i]}%`, bar.x, bar.y + 8);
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

        chartInstances.insp = new window.Chart(c3.getContext('2d'), {
          type: 'bar',
          data: {
            labels: cats,
            datasets: [
              {
                label: state.lang === 'bm' ? 'Kadar Lulus' : 'Pass Rate',
                data: s.inspRates,
                backgroundColor: s.inspRates.map((v) => (v >= 85 ? '#0284c7' : '#f59e0b')),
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
              tooltip: { backgroundColor: '#091e3a', padding: 10, cornerRadius: 9, callbacks: { label: (c) => ` ${c.parsed.y}%` } },
            },
            scales: {
              x: { grid: { display: false }, ticks: { font: { family: CHART_FONT, size: 10.5, weight: '600' }, color: '#475569' } },
              y: { min: 0, max: 110, ticks: { stepSize: 25, callback: (v) => (v <= 100 ? `${v}%` : ''), font: { family: CHART_FONT, size: 10.5 }, color: '#64748b' }, grid: { color: '#f1f5f9' }, border: { display: false } },
            },
          },
          plugins: [targetPlugin],
        });
      }
    }

    // Chart D: 5 Stage Digital Pipeline
    const pipeEl = document.getElementById('ltPipeline');
    if (pipeEl) {
      const stages = [
        { lbl: state.lang === 'bm' ? '1. Permohonan Dalam Talian' : '1. Online Application Submitted', color: '#103362' },
        { lbl: state.lang === 'bm' ? '2. Semakan Dokumen & Spesifikasi' : '2. Document and Specification Review', color: '#0284c7' },
        { lbl: state.lang === 'bm' ? '3. Pemeriksaan Fizikal di Jeti' : '3. Physical Jetty Inspection', color: '#0ea5e9' },
        { lbl: state.lang === 'bm' ? '4. Penyelesaian Fi FPX' : '4. FPX Fee Settlement', color: '#14b8a6' },
        { lbl: state.lang === 'bm' ? '5. Sijil Digital & Pas QR LNAV' : '5. Digital QR LNAV Certificate Issued', color: '#10b981' },
      ];
      const maxVal = s.pipeline[0];
      pipeEl.innerHTML = stages.map((st, idx) => {
        const val = s.pipeline[idx];
        const w = Math.round((val / maxVal) * 100);
        return `
          <div class="lt-pipe-row">
            <div class="lt-pipe-head">
              <span>${st.lbl}</span>
              <span>${val} (${w}%)</span>
            </div>
            <div class="lt-pipe-bar"><span style="width:${w}%;background:${st.color};"></span></div>
          </div>
        `;
      }).join('');
    }
  }

  /* ==================== LEAFLET COASTAL GEOFENCING MAP ==================== */
  const TILE_CONFIGS = {
    satellite: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', sub: 'abc' },
    hybrid: { url: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', sub: ['0', '1', '2', '3'] },
    terrain: { url: 'https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', sub: ['0', '1', '2', '3'] },
  };

  let leafMap = null, leafTiles = null, leafOverlays = null, leafMeasure = null;

  function initMap() {
    const el = document.getElementById('ltMap');
    if (!el || typeof window.L === 'undefined') return;
    const L = window.L;
    leafMap = L.map(el, { center: [BAY_CENTER.lat, BAY_CENTER.lng], zoom: 13, attributionControl: false });
    leafOverlays = L.layerGroup().addTo(leafMap);
    leafMeasure = L.layerGroup().addTo(leafMap);
    setBasemap(state.basemap);

    const allZonePts = DEMO_ZONES.flatMap((z) => z.ring);
    leafMap.fitBounds(L.latLngBounds(allZonePts), { padding: [24, 24] });

    leafMap.on('click', (e) => {
      if (!state.measureMode) return;
      state.measurePts = state.measurePts.length >= 2 ? [e.latlng] : [...state.measurePts, e.latlng];
      updateMeasure();
    });
  }

  function setBasemap(key) {
    if (!leafMap || typeof window.L === 'undefined') return;
    const cfg = TILE_CONFIGS[key] || TILE_CONFIGS.satellite;
    if (leafTiles) leafMap.removeLayer(leafTiles);
    leafTiles = window.L.tileLayer(cfg.url, { subdomains: cfg.sub, maxZoom: 18 }).addTo(leafMap);
  }

  function updateMeasure() {
    const out = document.getElementById('ltMeasureReadout');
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
      const distM = leafMap.distance(state.measurePts[0], state.measurePts[1]);
      const nm = (distM / 1852).toFixed(2);
      if (out) out.textContent = `${(distM / 1000).toFixed(2)} km (${nm} nm)`;
    } else if (out) {
      out.textContent = state.lang === 'bm' ? 'Klik 2 titik di peta' : 'Click 2 points on map';
    }
  }

  function updateMapOverlays() {
    if (!leafOverlays || typeof window.L === 'undefined') return;
    const L = window.L;
    leafOverlays.clearLayers();

    if (state.layers.zones) {
      DEMO_ZONES.forEach((z) => {
        L.polygon(z.ring, {
          color: z.color,
          weight: 2,
          dashArray: z.id === 'ZC' ? '6 5' : null,
          fillColor: z.color,
          fillOpacity: z.id === 'ZC' ? 0.24 : 0.16,
        })
          .bindTooltip(z.name)
          .addTo(leafOverlays);
      });
    }

    if (state.layers.routes) {
      L.polyline(DEMO_PATROL_ROUTE, { color: '#38bdf8', weight: 3, dashArray: '8 6', opacity: 0.9 }).addTo(leafOverlays);
    }

    if (state.layers.jetties) {
      DEMO_JETTIES.forEach((j) => {
        L.circleMarker(j.pos, { radius: 6, color: '#ffffff', weight: 2, fillColor: '#103362', fillOpacity: 1 })
          .bindTooltip(j.name)
          .addTo(leafOverlays);
      });
    }

    if (state.layers.vessels) {
      DEMO_VESSELS.forEach((v) => {
        const isSel = v.id === state.selectedVesselId;
        const fill = v.status === 'alert' ? '#e11d48' : v.status === 'expiring' ? '#f59e0b' : v.status === 'patrol' ? '#0284c7' : '#10b981';
        const mk = L.circleMarker(v.pos, {
          radius: isSel ? 9 : 7,
          color: '#ffffff',
          weight: isSel ? 3 : 2,
          fillColor: fill,
          fillOpacity: 1,
        }).addTo(leafOverlays);
        mk.bindTooltip(`${v.id} · ${v.speed} kn`, { permanent: true, direction: 'top', offset: [0, -8], className: 'lt-vessel-label' });
        mk.on('click', () => {
          if (state.measureMode) return;
          selectVessel(v.id);
        });
      });
    }

    updateMeasure();
  }

  function selectVessel(id) {
    state.selectedVesselId = id;
    updateMapOverlays();
    renderVesselInspector();
  }

  function renderVesselInspector() {
    const el = document.getElementById('ltVesselInspector');
    if (!el) return;
    const v = DEMO_VESSELS.find((x) => x.id === state.selectedVesselId) || DEMO_VESSELS[0];
    el.innerHTML = `
      <div class="lt-insp-head">
        <span class="lt-chip ocean">${v.id} · ${v.zone}</span>
        ${statusBadgeHtml(v.status)}
      </div>
      <h3 class="lt-insp-title">${v.name}</h3>
      <div class="lt-insp-list">
        <div class="lt-insp-row">
          <span>${state.lang === 'bm' ? 'Kategori Vesel' : 'Vessel Category'}</span>
          <strong>${pick(v.type)}</strong>
        </div>
        <div class="lt-insp-row">
          <span>${state.lang === 'bm' ? 'Kelajuan AIS' : 'AIS Speed'}</span>
          <strong>${v.speed} knots</strong>
        </div>
        <div class="lt-insp-row">
          <span>${state.lang === 'bm' ? 'Zon Semasa' : 'Current Zone'}</span>
          <strong>${v.zone}</strong>
        </div>
        <div class="lt-insp-row">
          <span>${state.lang === 'bm' ? 'Peta Dasar' : 'Basemap'}</span>
          <strong style="text-transform:capitalize;">${state.basemap}</strong>
        </div>
      </div>
      <div class="lt-qr-box">
        <i class="fa-solid fa-qrcode"></i>
        <div>
          <strong style="display:block;color:#091e3a;">${v.qr}</strong>
          <span style="color:#64748b;font-size:11px;">${state.lang === 'bm' ? 'Sijil Digital QR Contoh' : 'Sample QR Permit Record'}</span>
        </div>
      </div>
      <div class="lt-vessel-pills">
        ${DEMO_VESSELS.map((vs) => `
          <button type="button" class="lt-vessel-pill ${vs.id === state.selectedVesselId ? 'is-active' : ''}" data-pick-vessel="${vs.id}">${vs.id}</button>
        `).join('')}
      </div>
    `;
    el.querySelectorAll('[data-pick-vessel]').forEach((b) => {
      b.addEventListener('click', () => selectVessel(b.getAttribute('data-pick-vessel')));
    });
  }

  function renderModules() {
    const el = document.getElementById('ltModuleGroups');
    if (!el) return;
    el.innerHTML = MODULE_GROUPS.map((g) => `
      <div class="lt-group-card">
        <div class="lt-group-head">
          <h3>${pick(g.title)}</h3>
          <span class="lt-chip ocean">${g.badge} ${state.lang === 'bm' ? 'Modul' : 'Modules'}</span>
        </div>
        <div class="lt-mod-list">
          ${g.items.map((it) => `
            <div class="lt-mod-item">
              <span class="lt-mod-ico"><i class="${it.icon}"></i></span>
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
      renderVesselInspector();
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

  document.getElementById('ltMeasureBtn')?.addEventListener('click', (e) => {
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
