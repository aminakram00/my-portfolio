/* ============================================================================
   eProjek360 — Sanitized Interactive System Summary (Zero-Leak Sandbox)
   Covers all 9 operational modules across 4 groups (Utama, Perancangan,
   Tapak & GIS, Kos & Sumber). Excludes 'Tadbir & Sistem' completely.
   All records, names, figures, and spatial grids are 100% synthetic demo data.
   ============================================================================ */

(function () {
  'use strict';

  const NAV_SECTIONS = [
    {
      key: 'main',
      title: { bm: 'UTAMA', en: 'MAIN' },
      items: [
        { id: 'dashboard', icon: 'fa-solid fa-chart-pie', label: { bm: 'Dashboard & 3D', en: 'Executive & 3D' } },
        { id: 'approvals', icon: 'fa-solid fa-stamp', label: { bm: 'Kelulusan & Bajet', en: 'Approvals & Budget' }, badgeType: 'approvals' },
      ],
    },
    {
      key: 'planning',
      title: { bm: 'PERANCANGAN', en: 'PLANNING' },
      items: [
        { id: 'portfolio', icon: 'fa-solid fa-briefcase', label: { bm: 'Portfolio & Template', en: 'Portfolio & Templates' } },
        { id: 'gantt', icon: 'fa-solid fa-bars-staggered', label: { bm: 'WBS, Gantt & Milestone', en: 'WBS & Milestones' } },
        { id: 'tasks', icon: 'fa-solid fa-table-columns', label: { bm: 'Tugasan & Kalendar', en: 'Tasks & Calendar' } },
      ],
    },
    {
      key: 'field',
      title: { bm: 'TAPAK & GIS', en: 'FIELD & GIS' },
      items: [
        { id: 'reports', icon: 'fa-solid fa-clipboard-check', label: { bm: 'Laporan Tapak & Foto', en: 'Site Reports' }, badgeType: 'offline' },
        { id: 'gis', icon: 'fa-solid fa-earth-asia', label: { bm: 'Peta GIS & Tapak 3D', en: 'GIS & 3D Terrain' } },
      ],
    },
    {
      key: 'cost',
      title: { bm: 'KOS & SUMBER', en: 'COST & ASSETS' },
      items: [
        { id: 'cost', icon: 'fa-solid fa-wallet', label: { bm: 'Bajet, BQ & Kontrak', en: 'Budget & Contracts' } },
        { id: 'resources', icon: 'fa-solid fa-tractor', label: { bm: 'Sumber & Jentera', en: 'Resources & Fleet' } },
      ],
    },
  ];

  const ROLES = [
    { id: 'project_manager', label: { bm: 'Pengurus Projek (Demo)', en: 'Project Manager (Demo)' } },
    { id: 'assistant_pm', label: { bm: 'Penolong PM (Demo)', en: 'Assistant PM (Demo)' } },
    { id: 'reviewer', label: { bm: 'Pegawai Penyemak (Demo)', en: 'Review Officer (Demo)' } },
    { id: 'approver', label: { bm: 'Pegawai Pelulus (Demo)', en: 'Approving Officer (Demo)' } },
  ];

  // 100% synthetic demo state — zero real agencies, people, sites, or budgets
  const createInitialState = () => ({
    open: false,
    lang: document.documentElement.getAttribute('data-lang') === 'bm' ? 'bm' : 'en',
    role: 'project_manager',
    activeModule: 'dashboard',
    mobileNavOpen: false,

    // Module-specific interactive UI states
    dashVisualTab: 'scurve', // 'scurve' | '3d'
    selectedDashZone: 'Z-B',
    approvalFilter: 'all',
    selectedClaimId: 'CLM-102',
    portfolioTab: 'projects', // 'projects' | 'templates'
    portfolioFilter: 'all',
    selectedProjectId: 'PRJ-01',
    ganttTab: 'gantt', // 'gantt' | 'milestones'
    showBaseline: true,
    highlightCpm: false,
    selectedWbsCode: '03.0',
    tasksTab: 'kanban', // 'kanban' | 'calendar'
    offlineMode: false,
    gisMode: 'split', // 'split' | '2d' | '3d'
    gisLayers: { plots: true, drainage: true, roads: true, iot: true, pins: true },
    selectedPlotId: 'P3',
    costTab: 'bq', // 'bq' | 'procurement'
    bqSearch: '',
    procFilter: 'ALL',
    resourceFilter: 'all',
    lowStockOnly: false,

    // Synthetic interactive records
    claims: [
      {
        id: 'CLM-101',
        type: 'IPC',
        plot: 'Plot P1–P2',
        title: { bm: 'Tuntutan Kemajuan #01 — Kerja Tanah & Perataan', en: 'Progress Claim #01 — Earthworks & Levelling' },
        wbs: '02.0',
        amount: 680000,
        progressBoost: 12,
        status: 'approved',
        submittedBy: 'PM (Demo)',
        note: { bm: 'Disahkan lengkap dengan bacaan aras & bukti foto ber-hash.', en: 'Verified complete with level readings & hashed photo proof.' },
      },
      {
        id: 'CLM-102',
        type: 'IPC',
        plot: 'Plot P3–P4',
        title: { bm: 'Tuntutan Kemajuan #02 — Saliran Utama & Pintu Air', en: 'Progress Claim #02 — Main Drainage & Sluice Gates' },
        wbs: '03.0',
        amount: 540000,
        progressBoost: 9,
        status: 'pending_review',
        submittedBy: 'PM (Demo)',
        note: { bm: 'Menunggu semakan teknikal Pegawai Penyemak.', en: 'Awaiting technical verification by Review Officer.' },
      },
      {
        id: 'CLM-103',
        type: 'MILESTONE',
        plot: 'Plot P5',
        title: { bm: 'Pemasangan Awal Nod Sensor IoT & Telemetri', en: 'Initial IoT Sensor Node & Telemetry Setup' },
        wbs: '05.0',
        amount: 310000,
        progressBoost: 6,
        status: 'pending_approval',
        submittedBy: 'Assistant PM (Demo)',
        note: { bm: 'Lulus semakan teknikal — menunggu tandatangan & pelepasan bajet.', en: 'Passed technical review — awaiting sign-off & budget release.' },
      },
      {
        id: 'CLM-104',
        type: 'VO',
        plot: 'Plot P6',
        title: { bm: 'Pelarasan Laluan Akses Ladang Sektor Utara', en: 'North Sector Farm Access Road Alignment' },
        wbs: '04.0',
        amount: 145000,
        progressBoost: 3,
        status: 'returned',
        submittedBy: 'PM (Demo)',
        note: { bm: 'Dipulangkan untuk lampiran semula lukisan keratan rentas.', en: 'Returned to re-attach updated cross-section sketch.' },
      },
    ],

    projects: [
      {
        id: 'PRJ-01',
        code: 'DEMO-AGR-01',
        industry: 'agriculture',
        name: { bm: 'Perintis Sawah Pintar 50 Ha (Zon Demo A)', en: 'Smart Paddy Pilot 50 Ha (Demo Zone A)' },
        value: 'RM 5.0M',
        progress: 64,
        status: 'on_track',
        summary: {
          bm: 'Projek contoh merangkumi 10 plot sawah (5 Ha setiap plot), saliran automatik, jalan ladang dan pemantauan IoT.',
          en: 'Sample project spanning 10 paddy plots (5 Ha each), automated drainage, farm roads, and IoT monitoring.',
        },
      },
      {
        id: 'PRJ-02',
        code: 'DEMO-CON-02',
        industry: 'construction',
        name: { bm: 'Hab Pengumpulan Hasil & Stor Pintar (Demo)', en: 'Smart Agro Collection Hub & Warehouse (Demo)' },
        value: 'RM 3.2M',
        progress: 48,
        status: 'attention',
        summary: {
          bm: 'Pembinaan fasiliti pemprosesan dengan pemantauan WBS, BQ dan kawalan mutu tapak.',
          en: 'Processing facility build tracked via WBS scheduling, BQ cost control, and field QA.',
        },
      },
      {
        id: 'PRJ-03',
        code: 'DEMO-ENG-03',
        industry: 'engineering',
        name: { bm: 'Naik Taraf Rumah Pam & Saliran Solar (Demo)', en: 'Solar Pump House & Canal Upgrade (Demo)' },
        value: 'RM 2.4M',
        progress: 82,
        status: 'on_track',
        summary: {
          bm: 'Integrasi sistem pam bertenaga solar dan kawalan aras air automatik.',
          en: 'Solar-powered irrigation pumps with automated water-level telemetry.',
        },
      },
      {
        id: 'PRJ-04',
        code: 'DEMO-IT-04',
        industry: 'it',
        name: { bm: 'Portal Analitik & Papan Pemuka GIS (Demo)', en: 'GIS Analytics & Executive Portal (Demo)' },
        value: 'RM 1.1M',
        progress: 91,
        status: 'on_track',
        summary: {
          bm: 'Pembangunan sistem web dwibahasa dengan integrasi peta spatial 2D/3D dan aliran kelulusan digital.',
          en: 'Bilingual web platform with 2D/3D spatial layers and role-based digital approvals.',
        },
      },
    ],

    wbsItems: [
      { code: '01.0', name: { bm: 'Kerja Awalan & Ukur Tapak', en: 'Preliminaries & Site Survey' }, weight: 10.0, start: 1, dur: 2, planned: 100, actual: 100, cpm: false },
      { code: '02.0', name: { bm: 'Pembersihan & Perataan Tanah (50 Ha)', en: 'Land Clearing & Levelling (50 Ha)' }, weight: 22.0, start: 2, dur: 4, planned: 100, actual: 94, cpm: true },
      { code: '03.0', name: { bm: 'Sistem Saliran, Parit & Pintu Air', en: 'Drainage, Canals & Sluice Gates' }, weight: 26.0, start: 4, dur: 4, planned: 72, actual: 66, cpm: true },
      { code: '04.0', name: { bm: 'Pembinaan Jalan Akses Ladang', en: 'Farm Access Road Construction' }, weight: 16.0, start: 5, dur: 4, planned: 55, actual: 52, cpm: false },
      { code: '05.0', name: { bm: 'Pemasangan Menara IoT & Sensor', en: 'IoT Towers & Sensor Deployment' }, weight: 16.0, start: 7, dur: 4, planned: 30, actual: 28, cpm: true },
      { code: '06.0', name: { bm: 'Pengujian & Penyerahan Operasi', en: 'Commissioning & Operational Handover' }, weight: 10.0, start: 10, dur: 3, planned: 0, actual: 0, cpm: true },
    ],

    milestones: [
      { id: 'M1', target: 'M2', title: { bm: 'Kunci Baseline & Ukur Sempadan', en: 'Baseline Lock & Boundary Survey' }, status: 'achieved', pct: 100 },
      { id: 'M2', target: 'M5', title: { bm: 'Siap Perataan 50 Ha (Plot P1–P10)', en: '50-Ha Land Levelling Complete (P1–P10)' }, status: 'achieved', pct: 100 },
      { id: 'M3', target: 'M7', title: { bm: 'Ujian Aliran Saliran & Pintu Air', en: 'Drainage & Sluice Gate Flow Test' }, status: 'in_progress', pct: 68 },
      { id: 'M4', target: 'M9', title: { bm: 'Rangkaian Jalan Ladang Lengkap', en: 'Farm Road Network Completed' }, status: 'in_progress', pct: 52 },
      { id: 'M5', target: 'M11', title: { bm: 'Kalibrasi Sensor IoT & Telemetri', en: 'IoT Sensor & Telemetry Calibration' }, status: 'pending', pct: 25 },
      { id: 'M6', target: 'M12', title: { bm: 'Pentauliahan & Serahan Akhir', en: 'Final Commissioning & Handover' }, status: 'pending', pct: 0 },
    ],

    tasks: [
      { id: 'T-01', wbs: '03.0', title: { bm: 'Semak aras parit Plot P4', en: 'Verify canal invert level at Plot P4' }, tag: 'GIS', status: 'todo' },
      { id: 'T-02', wbs: '04.0', title: { bm: 'Pemadatan batu kasaran jalan ladang', en: 'Compact crusher-run on access road' }, tag: 'Field', status: 'in_progress' },
      { id: 'T-03', wbs: '05.0', title: { bm: 'Uji kekuatan isyarat gateway LoRa', en: 'Test LoRa gateway signal coverage' }, tag: 'IoT', status: 'in_progress' },
      { id: 'T-04', wbs: '03.0', title: { bm: 'Sahkan bukti foto tuntutan IPC #02', en: 'Verify geotagged photos for IPC #02' }, tag: 'Claims', status: 'under_review' },
      { id: 'T-05', wbs: '02.0', title: { bm: 'Laporan perataan akhir Plot P1–P2', en: 'Final levelling sign-off Plots P1–P2' }, tag: 'QA', status: 'approved' },
    ],

    siteReports: [
      {
        id: 'SR-204',
        date: 'Day 182',
        plot: 'Plot P3',
        weather: 'sunny',
        manpower: 18,
        machinery: 4,
        summary: { bm: 'Pemasangan konkrit saliran sekunder sepanjang 120m siap diperiksa.', en: '120m secondary concrete drainage lining installed and inspected.' },
        hash: 'sha256:9f4b…c812',
        synced: true,
      },
      {
        id: 'SR-203',
        date: 'Day 181',
        plot: 'Plot P5',
        weather: 'cloudy',
        manpower: 14,
        machinery: 3,
        summary: { bm: 'Kerja tapak tiang telemetri IoT & ujian pembumian.', en: 'IoT telemetry mast footing and grounding check completed.' },
        hash: 'sha256:4a1e…d093',
        synced: true,
      },
      {
        id: 'SR-202',
        date: 'Day 180',
        plot: 'Plot P4',
        weather: 'rain',
        manpower: 10,
        machinery: 2,
        summary: { bm: 'Kerja tanah ditangguh 2 jam akibat hujan; pemantauan pam saliran aktif.', en: 'Earthworks paused 2h due to rain; dewatering pumps monitored.' },
        hash: 'sha256:7c29…e514',
        synced: true,
      },
    ],

    plots: [
      { id: 'P1', zone: 'Z-A', ha: 5.0, pct: 96, drainage: 'Complete', iot: 2, status: 'done' },
      { id: 'P2', zone: 'Z-A', ha: 5.0, pct: 92, drainage: 'Complete', iot: 2, status: 'done' },
      { id: 'P3', zone: 'Z-B', ha: 5.0, pct: 78, drainage: 'In Progress', iot: 2, status: 'active' },
      { id: 'P4', zone: 'Z-B', ha: 5.0, pct: 70, drainage: 'In Progress', iot: 1, status: 'active' },
      { id: 'P5', zone: 'Z-C', ha: 5.0, pct: 64, drainage: 'In Progress', iot: 2, status: 'active' },
      { id: 'P6', zone: 'Z-C', ha: 5.0, pct: 55, drainage: 'Scheduled', iot: 1, status: 'active' },
      { id: 'P7', zone: 'Z-D', ha: 5.0, pct: 48, drainage: 'Scheduled', iot: 1, status: 'early' },
      { id: 'P8', zone: 'Z-D', ha: 5.0, pct: 44, drainage: 'Scheduled', iot: 1, status: 'early' },
      { id: 'P9', zone: 'Z-E', ha: 5.0, pct: 32, drainage: 'Planned', iot: 0, status: 'early' },
      { id: 'P10', zone: 'Z-E', ha: 5.0, pct: 26, drainage: 'Planned', iot: 0, status: 'early' },
    ],

    bqItems: [
      { code: 'BQ-01', desc: { bm: 'Kerja Awalan, Ukur & Pengurusan Tapak', en: 'Preliminaries, Survey & Site Setup' }, budget: 500000, spent: 485000 },
      { code: 'BQ-02', desc: { bm: 'Pembersihan & Perataan 50 Ha', en: '50-Ha Land Clearing & Laser Levelling' }, budget: 1150000, spent: 1060000 },
      { code: 'BQ-03', desc: { bm: 'Saliran Utama, Parit Konkrit & Pintu Air', en: 'Main Canals, Culverts & Sluice Gates' }, budget: 1450000, spent: 890000 },
      { code: 'BQ-04', desc: { bm: 'Jalan Akses Ladang & Pembetung', en: 'Farm Access Roads & Box Culverts' }, budget: 850000, spent: 440000 },
      { code: 'BQ-05', desc: { bm: 'Infrastruktur IoT, Solar & Telemetri', en: 'IoT Towers, Solar Power & Telemetry' }, budget: 700000, spent: 210000 },
      { code: 'BQ-06', desc: { bm: 'Ujian, Pentauliahan & Latihan', en: 'Testing, Commissioning & Training' }, budget: 350000, spent: 45000 },
    ],

    procurement: [
      { ref: 'IPC-001', type: 'IPC', vendor: 'Vendor Alpha (Sample)', desc: { bm: 'Bayaran Kemajuan #1 — Kerja Tanah', en: 'Interim Payment #1 — Earthworks' }, amount: 680000, status: 'paid' },
      { ref: 'PO-014', type: 'PO', vendor: 'Vendor Beta Hydro (Sample)', desc: { bm: 'Bekalan Pintu Air Keluli Tahan Karat', en: 'Stainless Sluice Gate Supply' }, amount: 295000, status: 'delivered' },
      { ref: 'VO-001', type: 'VO', vendor: 'Vendor Alpha (Sample)', desc: { bm: 'Tambahan Pembetung Sektor Utara', en: 'Additional North Sector Culvert' }, amount: 145000, status: 'review' },
      { ref: 'PO-019', type: 'PO', vendor: 'Vendor Gamma IoT (Sample)', desc: { bm: 'Kit Sensor Aras Air & Cuaca', en: 'Water-Level & Weather Sensor Kits' }, amount: 210000, status: 'ordered' },
    ],

    resources: [
      { id: 'R-01', type: 'machinery', name: { bm: 'Jengkaut Hidraulik (Unit A–B)', en: 'Hydraulic Excavators (Unit A–B)' }, hours: 148, cap: 160 },
      { id: 'R-02', type: 'machinery', name: { bm: 'Jentolak Perata Laser', en: 'Laser Grading Bulldozer' }, hours: 124, cap: 160 },
      { id: 'R-03', type: 'crew', name: { bm: 'Pasukan Sivil & Saliran (12 pax)', en: 'Civil & Drainage Crew (12 pax)' }, hours: 136, cap: 160 },
      { id: 'R-04', type: 'crew', name: { bm: 'Pasukan Telemetri & IoT (5 pax)', en: 'Telemetry & IoT Crew (5 pax)' }, hours: 92, cap: 160 },
    ],

    stock: [
      { id: 'S-01', name: { bm: 'Pembetung Konkrit Pratuang', en: 'Precast Concrete Culverts' }, qty: 18, min: 12, unit: 'units' },
      { id: 'S-02', name: { bm: 'Batu Kasaran (Crusher Run)', en: 'Crusher Run Aggregate' }, qty: 42, min: 60, unit: 'tons' },
      { id: 'S-03', name: { bm: 'Nod Sensor Aras Air IoT', en: 'IoT Water-Level Sensor Nodes' }, qty: 14, min: 10, unit: 'sets' },
      { id: 'S-04', name: { bm: 'Geotekstil Penstabil Tanah', en: 'Soil Stabilization Geotextile' }, qty: 6, min: 10, unit: 'rolls' },
    ],
  });

  let state = createInitialState();

  const fmtRM = (val) => 'RM ' + Number(val).toLocaleString('en-MY');
  const txt = (obj) => (typeof obj === 'string' ? obj : obj[state.lang] || obj.en);
  const t = (bm, en) => (state.lang === 'bm' ? bm : en);

  function getComputedMetrics() {
    const released = state.claims
      .filter((c) => c.status === 'approved')
      .reduce((acc, c) => acc + c.amount, 0);
    const pendingCount = state.claims.filter((c) => c.status === 'pending_review' || c.status === 'pending_approval').length;
    const offlineCount = state.siteReports.filter((r) => !r.synced).length;
    const bonusPct = state.claims.filter((c) => c.status === 'approved' && c.id !== 'CLM-101').reduce((s, c) => s + Math.round(c.progressBoost / 2), 0);
    const planned = 66.0;
    const actual = Math.min(98, 63.5 + bonusPct);
    const variance = +(actual - planned).toFixed(1);
    return { released, pendingCount, offlineCount, planned, actual, variance };
  }

  function ensureRoot() {
    let root = document.getElementById('ep360DemoRoot');
    if (!root) {
      root = document.createElement('div');
      root.id = 'ep360DemoRoot';
      document.body.appendChild(root);
    }
    return root;
  }

  function openDemo(initialModule) {
    if (initialModule) state.activeModule = initialModule;
    state.lang = document.documentElement.getAttribute('data-lang') === 'bm' ? 'bm' : 'en';
    state.open = true;
    document.body.style.overflow = 'hidden';
    render();
  }

  function closeDemo() {
    state.open = false;
    state.mobileNavOpen = false;
    document.body.style.overflow = '';
    const backdrop = document.getElementById('ep360Backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
  }

  /* ==================== MODULE RENDERERS ==================== */

  function renderSCurveSvg() {
    const months = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
    const planned = [4, 11, 22, 36, 51, 66, 78, 86, 92, 96, 99, 100];
    const m = getComputedMetrics();
    const actual = [4, 10, 21, 34, 49, m.actual];
    const forecast = [null, null, null, null, null, m.actual, 76, 85, 92, 96, 99, 100];
    const W = 680, H = 220, padL = 38, padR = 16, padT = 16, padB = 28;
    const xAt = (i) => padL + (i / 11) * (W - padL - padR);
    const yAt = (v) => padT + (1 - v / 100) * (H - padT - padB);

    const toPts = (arr) =>
      arr
        .map((v, i) => (v == null ? null : `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`))
        .filter(Boolean)
        .join(' ');

    const actualArea = `M ${xAt(0)},${yAt(0)} ` + actual.map((v, i) => `L ${xAt(i)},${yAt(v)}`).join(' ') + ` L ${xAt(actual.length - 1)},${yAt(0)} Z`;

    return `
      <div class="ep360-svg-box">
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
          <defs>
            <linearGradient id="ep360AreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${[0, 25, 50, 75, 100].map((tick) => `
            <line x1="${padL}" y1="${yAt(tick)}" x2="${W - padR}" y2="${yAt(tick)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
            <text x="${padL - 8}" y="${yAt(tick) + 4}" text-anchor="end" font-size="10" fill="#64748b">${tick}%</text>
          `).join('')}
          ${months.map((lbl, i) => `
            <text x="${xAt(i)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#64748b">${lbl}</text>
          `).join('')}
          <path d="${actualArea}" fill="url(#ep360AreaGrad)"/>
          <polyline fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4" points="${toPts(planned)}"/>
          <polyline fill="none" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="3 3" points="${toPts(forecast)}"/>
          <polyline fill="none" stroke="#059669" stroke-width="3" points="${toPts(actual)}"/>
          ${actual.map((v, i) => `<circle cx="${xAt(i)}" cy="${yAt(v)}" r="4" fill="#059669" stroke="#ffffff" stroke-width="1.5"/>`).join('')}
        </svg>
        <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:11.5px;color:#475569;">
          <span><strong style="color:#94a3b8;">---</strong> ${t('Baseline Dirancang', 'Planned Baseline')}</span>
          <span><strong style="color:#059669;">━━</strong> ${t('Kemajuan Disahkan', 'Verified Actual')} (${m.actual}%)</span>
          <span><strong style="color:#0ea5e9;">···</strong> ${t('Unjuran Siap', 'Forecast Completion')}</span>
        </div>
      </div>
    `;
  }

  function renderIsometricGrid(interactivePlotSelect) {
    const zones = ['Z-A', 'Z-B', 'Z-C', 'Z-D', 'Z-E'];
    const selectedPlot = state.plots.find((p) => p.id === state.selectedPlotId) || state.plots[0];
    return `
      <div class="ep360-iso-scene">
        <svg viewBox="0 0 640 245" style="width:100%;height:auto;display:block;">
          <!-- Simulated Irrigation Canal -->
          ${(!interactivePlotSelect || state.gisLayers.drainage) ? `
            <polygon points="35,148 315,38 338,47 58,157" fill="#38bdf8" opacity="0.65"/>
            <polygon points="58,157 338,47 605,152 325,232" fill="#bae6fd" opacity="0.22"/>
          ` : ''}
          <!-- Simulated 10 Plots in Isometric 2x5 Grid -->
          ${state.plots.map((p, idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const cx = 140 + col * 86 + row * 48;
            const cy = 96 + col * 14 + row * 68;
            const fill = p.pct >= 85 ? '#10b981' : p.pct >= 55 ? '#14b8a6' : '#34d399';
            const isSel = interactivePlotSelect ? state.selectedPlotId === p.id : state.selectedDashZone === p.zone;
            const pts = `${cx},${cy - 22} ${cx + 42},${cy - 6} ${cx},${cy + 14} ${cx - 42},${cy - 2}`;
            const sideL = `${cx - 42},${cy - 2} ${cx},${cy + 14} ${cx},${cy + 22} ${cx - 42},${cy + 6}`;
            const sideR = `${cx + 42},${cy - 6} ${cx},${cy + 14} ${cx},${cy + 22} ${cx + 42},${cy + 2}`;
            return `
              <g class="ep360-plot-tile" data-action="${interactivePlotSelect ? 'select-plot' : 'select-dash-zone'}" data-value="${interactivePlotSelect ? p.id : p.zone}">
                <polygon points="${sideL}" fill="#0f766e" opacity="0.72"/>
                <polygon points="${sideR}" fill="#115e59" opacity="0.82"/>
                <polygon points="${pts}" fill="${fill}" stroke="${isSel ? '#0f172a' : '#ecfdf5'}" stroke-width="${isSel ? '2.8' : '1.2'}"/>
                <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${p.id}</text>
                <text x="${cx}" y="${cy + 8}" text-anchor="middle" font-size="9" fill="#ecfdf5">${p.pct}%</text>
                ${(!interactivePlotSelect || state.gisLayers.iot) && p.iot > 0 ? `
                  <circle cx="${cx + 22}" cy="${cy - 10}" r="4.5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.4"/>
                ` : ''}
                ${interactivePlotSelect && state.gisLayers.pins && idx % 2 === 0 ? `
                  <circle cx="${cx - 18}" cy="${cy - 7}" r="3.8" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/>
                ` : ''}
              </g>
            `;
          }).join('')}
          ${(!interactivePlotSelect || state.gisLayers.roads) ? `
            <polyline points="72,174 335,236 592,158" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="7 4" opacity="0.78"/>
          ` : ''}
        </svg>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px;font-size:11.5px;color:#0f172a;">
          <span><i class="fa-solid fa-cube" style="color:#0d9488;"></i> ${
            interactivePlotSelect
              ? t(`Plot dipilih: ${selectedPlot.id} (${selectedPlot.ha} Ha • ${selectedPlot.pct}%)`, `Selected plot: ${selectedPlot.id} (${selectedPlot.ha} Ha • ${selectedPlot.pct}%)`)
              : t(`Zon aktif: ${state.selectedDashZone} — Klik mana-mana plot untuk inspeksi 3D simulasi`, `Active zone: ${state.selectedDashZone} — Click any plot to inspect simulated 3D status`)
          }</span>
          <div style="display:flex;gap:6px;">
            ${!interactivePlotSelect ? zones.map((z) => `
              <button type="button" class="ep360-chip ${state.selectedDashZone === z ? 'is-active' : ''}" data-action="select-dash-zone" data-value="${z}">${z}</button>
            `).join('') : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderDashboard() {
    const m = getComputedMetrics();
    const pendingList = state.claims.filter((c) => c.status !== 'approved').slice(0, 3);
    return `
      <div class="ep360-banner">
        <div>
          <h3>${t('Ringkasan Eksekutif — Projek Perintis 50 Ha (Simulasi)', 'Executive Summary — 50-Ha Pilot Project (Simulated)')}</h3>
          <p>${t('Paparan ringkas interaktif semua modul operasi tanpa data sulit agensi atau projek sebenar.', 'Interactive architectural overview of all operational modules with 100% synthetic demo data.')}</p>
        </div>
        <span class="ep360-pill green" style="background:rgba(255,255,255,0.16);color:#ffffff;border-color:rgba(255,255,255,0.28);">
          <i class="fa-solid fa-shield-halved"></i> ${t('Bulan 6 / 12 • Baseline BL-1.0', 'Month 6 / 12 • Baseline BL-1.0')}
        </span>
      </div>

      <div class="ep360-kpi-grid">
        <div class="ep360-kpi accent">
          <div class="ep360-kpi-label">${t('Kemajuan Disahkan', 'Verified Progress')}</div>
          <div class="ep360-kpi-val">${m.actual}%</div>
          <div class="ep360-kpi-sub">${t('Dirancang', 'Planned')}: ${m.planned}%</div>
        </div>
        <div class="ep360-kpi">
          <div class="ep360-kpi-label">${t('Varians Jadual', 'Schedule Variance')}</div>
          <div class="ep360-kpi-val" style="color:${m.variance >= 0 ? '#059669' : '#d97706'};">${m.variance >= 0 ? '+' : ''}${m.variance}%</div>
          <div class="ep360-kpi-sub">${m.variance >= 0 ? t('Mendahului jadual', 'Ahead of baseline') : t('Dalam had kawalan', 'Within tolerance')}</div>
        </div>
        <div class="ep360-kpi">
          <div class="ep360-kpi-label">${t('Bajet Sedia Dilepaskan', 'Budget Ready to Release')}</div>
          <div class="ep360-kpi-val" style="color:#0f766e;">${fmtRM(m.released)}</div>
          <div class="ep360-kpi-sub">${t('Lulus dalam demo ini', 'Approved in this sandbox')}</div>
        </div>
        <div class="ep360-kpi">
          <div class="ep360-kpi-label">${t('Tindakan Kelulusan', 'Pending Approvals')}</div>
          <div class="ep360-kpi-val">${m.pendingCount}</div>
          <div class="ep360-kpi-sub">${t('Tukar peranan untuk luluskan', 'Switch role to review/sign')}</div>
        </div>
      </div>

      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${state.dashVisualTab === 'scurve' ? t('Keluk-S (S-Curve): Baseline vs Sebenar vs Unjuran', 'S-Curve: Baseline vs Verified Actual vs Forecast') : t('Pratonton Tapak 3D Isometrik (50 Ha • 10 Plot)', '3D Isometric Site Preview (50 Ha • 10 Plots)')}</h4>
            <p class="ep360-card-sub">${t('Tukar paparan antara analitik Keluk-S dan model spatial 3D simulasi.', 'Switch between weighted S-Curve analytics and simulated 3D spatial terrain.')}</p>
          </div>
          <div class="ep360-tabs">
            <button type="button" class="ep360-tab ${state.dashVisualTab === 'scurve' ? 'is-active' : ''}" data-action="dash-tab" data-value="scurve"><i class="fa-solid fa-chart-area"></i> S-Curve</button>
            <button type="button" class="ep360-tab ${state.dashVisualTab === '3d' ? 'is-active' : ''}" data-action="dash-tab" data-value="3d"><i class="fa-solid fa-cubes"></i> ${t('Paparan 3D', '3D View')}</button>
          </div>
        </div>
        ${state.dashVisualTab === 'scurve' ? renderSCurveSvg() : renderIsometricGrid(false)}
      </div>

      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('Baris Gilir Kelulusan & Tuntutan', 'Approval & Claim Queue')}</h4>
            <p class="ep360-card-sub">${t('Klik modul Kelulusan untuk menguji aliran semakan dan tandatangan mengikut peranan.', 'Open Approvals to test multi-tier review and budget release by role.')}</p>
          </div>
          <button type="button" class="ep360-btn primary sm" data-action="nav" data-value="approvals">${t('Buka Kelulusan', 'Open Approvals')} →</button>
        </div>
        <div class="ep360-table-wrap">
          <table class="ep360-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>${t('Permohonan', 'Submission')}</th>
                <th>${t('Plot', 'Plot')}</th>
                <th>${t('Nilai (Simulasi)', 'Amount (Demo)')}</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${pendingList.length ? pendingList.map((c) => `
                <tr>
                  <td><strong>${c.id}</strong></td>
                  <td>${txt(c.title)}</td>
                  <td>${c.plot}</td>
                  <td><strong>${fmtRM(c.amount)}</strong></td>
                  <td>${renderClaimStatusPill(c.status)}</td>
                </tr>
              `).join('') : `<tr><td colspan="5" style="text-align:center;color:#059669;font-weight:600;">${t('Semua tuntutan demo telah diluluskan!', 'All demo claims approved!')}</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderClaimStatusPill(status) {
    const map = {
      pending_review: ['amber', t('Menunggu Penyemak', 'Pending Review')],
      pending_approval: ['blue', t('Menunggu Pelulus', 'Pending Approval')],
      approved: ['green', t('Diluluskan • Sedia Bayar', 'Approved • Ready to Release')],
      returned: ['rose', t('Dipulangkan • Resubmit', 'Returned • Resubmit')],
    };
    const [cls, lbl] = map[status] || ['slate', status];
    return `<span class="ep360-pill ${cls}">${lbl}</span>`;
  }

  function renderApprovals() {
    const filtered = state.claims.filter((c) => state.approvalFilter === 'all' || c.status === state.approvalFilter);
    const activeClaim = state.claims.find((c) => c.id === state.selectedClaimId) || filtered[0] || state.claims[0];
    const isPM = state.role === 'project_manager' || state.role === 'assistant_pm';
    const isReviewer = state.role === 'reviewer';
    const isApprover = state.role === 'approver';

    return `
      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('Aliran Kelulusan Digital & Pelepasan Bajet', 'Digital Approval Workflow & Budget Release')}</h4>
            <p class="ep360-card-sub">${t('Tukar peranan di bar atas (PM → Penyemak → Pelulus) untuk mencuba setiap langkah kelulusan.', 'Switch your role in the top bar (PM → Reviewer → Approver) to test every stage live.')}</p>
          </div>
          ${isPM ? `<button type="button" class="ep360-btn primary sm" data-action="new-claim"><i class="fa-solid fa-plus"></i> ${t('Hantar Tuntutan Simulasi', 'Submit Sample Claim')}</button>` : ''}
        </div>

        <div class="ep360-filter-row">
          ${[
            ['all', t('Semua', 'All')],
            ['pending_review', t('Menunggu Penyemak', 'Pending Review')],
            ['pending_approval', t('Menunggu Pelulus', 'Pending Approval')],
            ['approved', t('Diluluskan', 'Approved')],
            ['returned', t('Dipulangkan', 'Returned')],
          ].map(([key, lbl]) => `
            <button type="button" class="ep360-chip ${state.approvalFilter === key ? 'is-active' : ''}" data-action="approval-filter" data-value="${key}">${lbl}</button>
          `).join('')}
        </div>

        <div class="ep360-grid-2">
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${filtered.map((c) => `
              <div class="ep360-card" style="margin:0;padding:12px;cursor:pointer;border-color:${activeClaim && activeClaim.id === c.id ? '#0d9488' : '#e2e8f0'};background:${activeClaim && activeClaim.id === c.id ? '#f0fdfa' : '#ffffff'};" data-action="select-claim" data-value="${c.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                  <span style="font-size:11.5px;font-weight:700;color:#0f766e;">${c.id} • ${c.type} • ${c.plot}</span>
                  ${renderClaimStatusPill(c.status)}
                </div>
                <div style="font-size:13px;font-weight:600;color:#0f172a;">${txt(c.title)}</div>
                <div style="font-size:12px;color:#475569;margin-top:4px;font-variant-numeric:tabular-nums;"><strong>${fmtRM(c.amount)}</strong> • WBS ${c.wbs}</div>
              </div>
            `).join('')}
          </div>

          ${activeClaim ? `
            <div class="ep360-card" style="margin:0;background:#f8fafc;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="ep360-pill slate">${activeClaim.id} • WBS ${activeClaim.wbs}</span>
                ${renderClaimStatusPill(activeClaim.status)}
              </div>
              <h4 style="margin:0 0 6px;font-size:14.5px;font-weight:700;">${txt(activeClaim.title)}</h4>
              <p style="margin:0 0 12px;font-size:12.5px;color:#475569;">${txt(activeClaim.note)}</p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
                <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;">
                  <div style="font-size:10.5px;color:#64748b;">${t('Nilai Simulasi', 'Simulated Value')}</div>
                  <strong style="font-size:14px;color:#0f766e;">${fmtRM(activeClaim.amount)}</strong>
                </div>
                <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;">
                  <div style="font-size:10.5px;color:#64748b;">${t('Zon / Plot', 'Zone / Plot')}</div>
                  <strong style="font-size:14px;">${activeClaim.plot}</strong>
                </div>
              </div>

              <div style="padding-top:10px;border-top:1px dashed #cbd5e1;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                ${isReviewer && activeClaim.status === 'pending_review' ? `
                  <button type="button" class="ep360-btn primary sm" data-action="claim-advance" data-value="${activeClaim.id}"><i class="fa-solid fa-check"></i> ${t('Sahkan → Hantar ke Pelulus', 'Verify → Forward to Approver')}</button>
                  <button type="button" class="ep360-btn danger sm" data-action="claim-return" data-value="${activeClaim.id}"><i class="fa-solid fa-rotate-left"></i> ${t('Pulangkan', 'Return')}</button>
                ` : isApprover && activeClaim.status === 'pending_approval' ? `
                  <button type="button" class="ep360-btn primary sm" data-action="claim-approve" data-value="${activeClaim.id}"><i class="fa-solid fa-signature"></i> ${t('Tandatangan & Lepas Bajet', 'Sign & Release Budget')}</button>
                  <button type="button" class="ep360-btn danger sm" data-action="claim-return" data-value="${activeClaim.id}"><i class="fa-solid fa-rotate-left"></i> ${t('Pulangkan', 'Return')}</button>
                ` : isPM && activeClaim.status === 'returned' ? `
                  <button type="button" class="ep360-btn primary sm" data-action="claim-resubmit" data-value="${activeClaim.id}"><i class="fa-solid fa-paper-plane"></i> ${t('Hantar Semula (Resubmit)', 'Resubmit Claim')}</button>
                ` : `
                  <span style="font-size:12px;color:#64748b;">
                    <i class="fa-solid fa-circle-info" style="color:#0d9488;"></i>
                    ${activeClaim.status === 'approved'
                      ? t('Tuntutan ini telah diluluskan & direkod dalam bajet dilepaskan.', 'This claim is approved & counted in Budget Released.')
                      : t('Tukar peranan di bahagian atas kanan untuk mengambil tindakan pada peringkat ini.', 'Switch the role selector in the top-right to act on this approval stage.')}
                  </span>
                `}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderPortfolio() {
    const templates = [
      { key: 'agriculture', icon: 'fa-solid fa-seedling', title: { bm: 'Pertanian Pintar', en: 'Smart Agriculture' }, desc: { bm: 'Plot hektar, saliran, jalan ladang & nod IoT.', en: 'Hectare plots, irrigation, farm roads & IoT nodes.' } },
      { key: 'construction', icon: 'fa-solid fa-helmet-safety', title: { bm: 'Pembinaan', en: 'Construction' }, desc: { bm: 'WBS fizikal, tuntutan IPC, BQ & log tapak harian.', en: 'Physical WBS, IPC claims, BQ & daily site logs.' } },
      { key: 'engineering', icon: 'fa-solid fa-gears', title: { bm: 'Kejuruteraan', en: 'Engineering' }, desc: { bm: 'Pengujian jentera, semakan teknikal & pentauliahan.', en: 'Equipment testing, technical review & commissioning.' } },
      { key: 'it', icon: 'fa-solid fa-code', title: { bm: 'Penyampaian IT', en: 'IT Delivery' }, desc: { bm: 'Pencapaian modular, UAT & penyerahan sistem.', en: 'Modular milestones, UAT & system handover.' } },
    ];
    const items = state.projects.filter((p) => state.portfolioFilter === 'all' || p.industry === state.portfolioFilter);

    return `
      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('Portfolio Projek & 4 Template Industri', 'Project Portfolio & 4 Industry Templates')}</h4>
            <p class="ep360-card-sub">${t('Satu enjin teras menyokong pelbagai sektor tanpa menukar kod sistem.', 'One core engine supporting multiple sectors without changing system code.')}</p>
          </div>
          <div class="ep360-tabs">
            <button type="button" class="ep360-tab ${state.portfolioTab === 'projects' ? 'is-active' : ''}" data-action="portfolio-tab" data-value="projects">${t('Projek Contoh', 'Sample Projects')} (${state.projects.length})</button>
            <button type="button" class="ep360-tab ${state.portfolioTab === 'templates' ? 'is-active' : ''}" data-action="portfolio-tab" data-value="templates">${t('4 Template Industri', '4 Industry Templates')}</button>
          </div>
        </div>

        ${state.portfolioTab === 'projects' ? `
          <div class="ep360-filter-row">
            ${[['all', t('Semua', 'All')], ['agriculture', t('Pertanian', 'Agriculture')], ['construction', t('Pembinaan', 'Construction')], ['engineering', t('Kejuruteraan', 'Engineering')], ['it', 'IT']].map(([k, lbl]) => `
              <button type="button" class="ep360-chip ${state.portfolioFilter === k ? 'is-active' : ''}" data-action="portfolio-filter" data-value="${k}">${lbl}</button>
            `).join('')}
          </div>
          <div class="ep360-grid-2">
            ${items.map((p) => `
              <div class="ep360-card" style="margin:0;border-color:${state.selectedProjectId === p.id ? '#0d9488' : '#e2e8f0'};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                  <span class="ep360-pill slate">${p.code}</span>
                  <span class="ep360-pill ${p.status === 'on_track' ? 'green' : 'amber'}">${p.status === 'on_track' ? t('Mengikut Jadual', 'On Track') : t('Perlu Perhatian', 'Watch')}</span>
                </div>
                <h5 style="margin:0 0 6px;font-size:14px;font-weight:700;">${txt(p.name)}</h5>
                <p style="margin:0 0 10px;font-size:12px;color:#475569;">${txt(p.summary)}</p>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
                  <span>${t('Nilai Simulasi', 'Demo Value')}: <strong>${p.value}</strong></span>
                  <strong>${p.progress}%</strong>
                </div>
                <div class="ep360-progress"><span style="width:${p.progress}%;"></span></div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="ep360-grid-2">
            ${templates.map((tpl) => `
              <div class="ep360-card" style="margin:0;background:#f8fafc;">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                  <span class="ep360-logo-mark" style="width:32px;height:32px;font-size:14px;"><i class="${tpl.icon}"></i></span>
                  <strong style="font-size:14px;">${txt(tpl.title)}</strong>
                </div>
                <p style="margin:0;font-size:12.5px;color:#475569;">${txt(tpl.desc)}</p>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderGantt() {
    const selected = state.wbsItems.find((w) => w.code === state.selectedWbsCode) || state.wbsItems[0];
    return `
      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('WBS, Carta Gantt CPM & Kawalan Milestone', 'WBS, CPM Gantt Chart & Milestone Control')}</h4>
            <p class="ep360-card-sub">${t('Jumlah pemberat ΣW = 100.0% • Klik baris WBS untuk melihat butiran.', 'Weighted sum ΣW = 100.0% • Click any WBS row to inspect details.')}</p>
          </div>
          <div class="ep360-tabs">
            <button type="button" class="ep360-tab ${state.ganttTab === 'gantt' ? 'is-active' : ''}" data-action="gantt-tab" data-value="gantt">${t('WBS & Gantt', 'WBS & Gantt')}</button>
            <button type="button" class="ep360-tab ${state.ganttTab === 'milestones' ? 'is-active' : ''}" data-action="gantt-tab" data-value="milestones">${t('Milestone (6)', 'Milestones (6)')}</button>
          </div>
        </div>

        ${state.ganttTab === 'gantt' ? `
          <div class="ep360-filter-row">
            <button type="button" class="ep360-chip ${state.showBaseline ? 'is-active' : ''}" data-action="toggle-baseline"><i class="fa-solid fa-layer-group"></i> ${t('Tunjuk Baseline', 'Show Baseline Ghost')}</button>
            <button type="button" class="ep360-chip ${state.highlightCpm ? 'is-active' : ''}" data-action="toggle-cpm"><i class="fa-solid fa-fire"></i> ${t('Serlah Laluan Kritikal (CPM)', 'Highlight Critical Path (CPM)')}</button>
          </div>
          <div class="ep360-table-wrap">
            <table class="ep360-table">
              <thead>
                <tr>
                  <th>WBS</th>
                  <th>${t('Pakej Kerja', 'Work Package')}</th>
                  <th>ΣW</th>
                  <th>${t('Sah (%)', 'Actual')}</th>
                  <th>${t('Garis Masa 12 Bulan (M1–M12)', '12-Month Timeline (M1–M12)')}</th>
                </tr>
              </thead>
              <tbody>
                ${state.wbsItems.map((w) => {
                  const leftPct = ((w.start - 1) / 12) * 100;
                  const widthPct = (w.dur / 12) * 100;
                  const dimmed = state.highlightCpm && !w.cpm;
                  return `
                    <tr style="cursor:pointer;opacity:${dimmed ? 0.35 : 1};background:${state.selectedWbsCode === w.code ? '#f0fdfa' : ''};" data-action="select-wbs" data-value="${w.code}">
                      <td><strong>${w.code}</strong></td>
                      <td>${txt(w.name)} ${w.cpm ? '<span class="ep360-pill rose" style="font-size:9.5px;padding:1px 6px;">CPM</span>' : ''}</td>
                      <td>${w.weight.toFixed(1)}%</td>
                      <td><strong>${w.actual}%</strong></td>
                      <td>
                        <div class="ep360-gantt-bar-track">
                          ${state.showBaseline ? `<div class="ep360-gantt-ghost" style="left:${leftPct}%;width:${widthPct}%;"></div>` : ''}
                          <div class="ep360-gantt-bar ${w.cpm ? 'cpm' : ''}" style="left:${leftPct}%;width:${Math.max(4, widthPct * (w.actual / 100 || 0.15))}%;"></div>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div style="margin-top:12px;padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;font-size:12px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <span><strong>WBS ${selected.code}:</strong> ${txt(selected.name)}</span>
            <span>${t('Dirancang', 'Planned')}: <strong>${selected.planned}%</strong> • ${t('Sebenar', 'Actual')}: <strong style="color:#059669;">${selected.actual}%</strong> • ${t('Tempoh', 'Span')}: M${selected.start}–M${selected.start + selected.dur - 1}</span>
          </div>
        ` : `
          <div class="ep360-grid-2">
            ${state.milestones.map((ms) => `
              <div class="ep360-card" style="margin:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <strong>${ms.id} • ${t('Sasaran', 'Target')} ${ms.target}</strong>
                  <span class="ep360-pill ${ms.status === 'achieved' ? 'green' : ms.status === 'in_progress' ? 'amber' : 'slate'}">${ms.status === 'achieved' ? t('Dicapai', 'Achieved') : ms.status === 'in_progress' ? t('Berjalan', 'In Progress') : t('Belum Mula', 'Pending')}</span>
                </div>
                <div style="font-size:13px;font-weight:600;margin-bottom:8px;">${txt(ms.title)}</div>
                <div class="ep360-progress"><span style="width:${ms.pct}%;"></span></div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderTasks() {
    const cols = [
      { id: 'todo', label: { bm: 'Untuk Dibuat', en: 'To Do' } },
      { id: 'in_progress', label: { bm: 'Sedang Jalan', en: 'In Progress' } },
      { id: 'under_review', label: { bm: 'Dalam Semakan', en: 'Under Review' } },
      { id: 'approved', label: { bm: 'Diluluskan', en: 'Approved' } },
    ];
    const calEvents = {
      3: { label: t('Ukur Plot P3', 'Plot P3 Survey'), cls: '' },
      8: { label: t('Tutup Tuntutan IPC', 'IPC Cutoff'), cls: 'amber' },
      14: { label: t('Semakan Saliran', 'Drainage QA'), cls: '' },
      21: { label: t('Ujian IoT', 'IoT Field Test'), cls: '' },
      26: { label: t('Mesyuarat Kemajuan', 'Progress Review'), cls: 'amber' },
    };

    return `
      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('Papan Kanban Tugasan & Kalendar Jadual', 'Task Kanban Board & Schedule Calendar')}</h4>
            <p class="ep360-card-sub">${t('Klik anak panah pada kad tugasan untuk menggerakkan status aliran kerja secara langsung.', 'Click the arrows on any task card to advance or move it across workflow columns live.')}</p>
          </div>
          <div class="ep360-tabs">
            <button type="button" class="ep360-tab ${state.tasksTab === 'kanban' ? 'is-active' : ''}" data-action="tasks-tab" data-value="kanban"><i class="fa-solid fa-table-columns"></i> Kanban</button>
            <button type="button" class="ep360-tab ${state.tasksTab === 'calendar' ? 'is-active' : ''}" data-action="tasks-tab" data-value="calendar"><i class="fa-regular fa-calendar"></i> ${t('Kalendar', 'Calendar')}</button>
          </div>
        </div>

        ${state.tasksTab === 'kanban' ? `
          <div class="ep360-kanban">
            ${cols.map((col, colIdx) => {
              const list = state.tasks.filter((tk) => tk.status === col.id);
              return `
                <div class="ep360-kanban-col">
                  <div class="ep360-kanban-head">
                    <span>${txt(col.label)}</span>
                    <span class="ep360-pill slate">${list.length}</span>
                  </div>
                  ${list.map((tk) => `
                    <div class="ep360-task-card">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span style="font-size:10.5px;font-weight:700;color:#0d9488;">${tk.id} • WBS ${tk.wbs}</span>
                        <span class="ep360-pill slate" style="font-size:10px;padding:1px 6px;">${tk.tag}</span>
                      </div>
                      <h5>${txt(tk.title)}</h5>
                      <div class="ep360-task-foot">
                        <button type="button" class="ep360-btn sm" ${colIdx === 0 ? 'disabled style="opacity:0.35;cursor:not-allowed;"' : `data-action="move-task" data-value="${tk.id}:${cols[colIdx - 1].id}"`}>←</button>
                        <button type="button" class="ep360-btn sm primary" ${colIdx === cols.length - 1 ? 'disabled style="opacity:0.35;cursor:not-allowed;"' : `data-action="move-task" data-value="${tk.id}:${cols[colIdx + 1].id}"`}>→</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="ep360-calendar-grid">
            ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<div class="ep360-cal-head">${d}</div>`).join('')}
            ${Array.from({ length: 28 }, (_, i) => {
              const day = i + 1;
              const ev = calEvents[day];
              return `
                <div class="ep360-cal-cell">
                  <strong>${day}</strong>
                  ${ev ? `<div class="ep360-cal-event ${ev.cls}">${ev.label}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderReports() {
    const queued = state.siteReports.filter((r) => !r.synced).length;
    const weatherIcon = { sunny: '☀️', cloudy: '⛅', rain: '🌧️' };

    return `
      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('Laporan Harian Tapak (Offline PWA) & Bukti Ber-Hash', 'Daily Site Reports (Offline PWA) & Hashed Evidence')}</h4>
            <p class="ep360-card-sub">${t('Cuba togol Mod Offline dan rekod laporan simulasi untuk melihat baris gilir sync PWA.', 'Toggle Offline Mode and log a sample report to see the PWA sync queue in action.')}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="ep360-btn sm ${state.offlineMode ? 'danger' : ''}" data-action="toggle-offline">
              <i class="fa-solid ${state.offlineMode ? 'fa-wifi' : 'fa-signal'}"></i>
              ${state.offlineMode ? t('Mod Offline Aktif', 'Offline Mode On') : t('Dalam Talian', 'Online Mode')}
            </button>
            ${queued > 0 ? `<button type="button" class="ep360-btn primary sm" data-action="sync-reports"><i class="fa-solid fa-arrows-rotate"></i> ${t('Sync Sekarang', 'Sync Now')} (${queued})</button>` : ''}
            <button type="button" class="ep360-btn primary sm" data-action="add-report"><i class="fa-solid fa-plus"></i> ${t('Rekod Laporan Simulasi', 'Log Sample Report')}</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${state.siteReports.map((r) => `
            <div class="ep360-card" style="margin:0;background:#f8fafc;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong>${r.id}</strong>
                  <span class="ep360-pill slate">${r.date} • ${r.plot}</span>
                  <span>${weatherIcon[r.weather] || '☀️'}</span>
                </div>
                <span class="ep360-pill ${r.synced ? 'green' : 'amber'}">${r.synced ? t('Disahkan & Disync', 'Verified & Synced') : t('Baris Gilir Offline (Pending Sync)', 'Queued Offline (Pending Sync)')}</span>
              </div>
              <p style="margin:0 0 8px;font-size:13px;color:#0f172a;">${txt(r.summary)}</p>
              <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;color:#64748b;">
                <span><i class="fa-solid fa-users"></i> ${r.manpower} ${t('pekerja', 'crew')}</span>
                <span><i class="fa-solid fa-tractor"></i> ${r.machinery} ${t('jentera', 'units')}</span>
                <span><i class="fa-solid fa-location-dot" style="color:#0d9488;"></i> GPS Simulated</span>
                <span><i class="fa-solid fa-fingerprint" style="color:#0d9488;"></i> ${r.hash}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderGis() {
    const plot = state.plots.find((p) => p.id === state.selectedPlotId) || state.plots[0];
    return `
      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('Peta Spatial GIS 2D & Model Tapak 3D (Simulasi 50 Ha)', '2D GIS Spatial Map & 3D Terrain Model (Simulated 50 Ha)')}</h4>
            <p class="ep360-card-sub">${t('Grid simulasi 10 plot tanpa koordinat sebenar — togol lapisan dan klik mana-mana plot.', 'Simulated 10-plot grid with zero real coordinates — toggle layers and click any plot.')}</p>
          </div>
          <div class="ep360-tabs">
            ${[['split', t('Split 2D/3D', 'Split 2D/3D')], ['2d', '2D Map'], ['3d', '3D Terrain']].map(([k, lbl]) => `
              <button type="button" class="ep360-tab ${state.gisMode === k ? 'is-active' : ''}" data-action="gis-mode" data-value="${k}">${lbl}</button>
            `).join('')}
          </div>
        </div>

        <div class="ep360-layer-row">
          ${[
            ['plots', t('Poligon Plot (P1–P10)', 'Plot Polygons (P1–P10)')],
            ['drainage', t('Saliran & Parit', 'Drainage Canals')],
            ['roads', t('Jalan Ladang', 'Farm Roads')],
            ['iot', t('Menara IoT', 'IoT Towers')],
            ['pins', t('Pin Foto GPS', 'GPS Photo Pins')],
          ].map(([k, lbl]) => `
            <button type="button" class="ep360-layer-toggle ${state.gisLayers[k] ? 'is-on' : ''}" data-action="gis-layer" data-value="${k}">
              <i class="fa-solid ${state.gisLayers[k] ? 'fa-square-check' : 'fa-regular fa-square'}"></i> ${lbl}
            </button>
          `).join('')}
        </div>

        <div class="ep360-gis-layout">
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${state.gisMode !== '3d' ? `
              <div class="ep360-svg-box" style="background:#f0fdf4;">
                <div style="font-size:11px;font-weight:700;color:#0f766e;margin-bottom:6px;">${t('PAPARAN 2D PELAN PLOT (SIMULASI)', '2D PLOT OVERLAY (SIMULATED)')}</div>
                <div style="display:grid;grid-template-columns:repeat(5, minmax(0,1fr));gap:6px;">
                  ${state.plots.map((p) => `
                    <button type="button" data-action="select-plot" data-value="${p.id}" style="border:2px solid ${state.selectedPlotId === p.id ? '#0f172a' : '#86efac'};background:${state.gisLayers.plots ? (p.pct >= 80 ? '#10b981' : p.pct >= 50 ? '#14b8a6' : '#6ee7b7') : '#ffffff'};color:${state.gisLayers.plots && p.pct >= 50 ? '#ffffff' : '#0f172a'};border-radius:8px;padding:10px 6px;cursor:pointer;text-align:center;">
                      <div style="font-weight:700;font-size:12px;">${p.id}</div>
                      <div style="font-size:10.5px;opacity:0.92;">${p.pct}%</div>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}
            ${state.gisMode !== '2d' ? renderIsometricGrid(true) : ''}
          </div>

          <div class="ep360-card" style="margin:0;background:#f8fafc;">
            <span class="ep360-pill green" style="margin-bottom:8px;">${t('Inspektor Plot', 'Plot Inspector')} • ${plot.zone}</span>
            <h4 style="margin:0 0 8px;font-size:16px;font-weight:700;">Plot ${plot.id} (5.0 Ha)</h4>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
              <div>
                <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>${t('Kemajuan Spatial', 'Spatial Progress')}</span><strong>${plot.pct}%</strong></div>
                <div class="ep360-progress"><span style="width:${plot.pct}%;"></span></div>
              </div>
              <div style="display:flex;justify-content:space-between;padding-top:6px;border-top:1px solid #e2e8f0;">
                <span style="color:#64748b;">${t('Status Saliran', 'Drainage Status')}</span>
                <strong>${plot.drainage}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;">
                <span style="color:#64748b;">${t('Nod IoT Terpasang', 'Installed IoT Nodes')}</span>
                <strong>${plot.iot} ${t('unit', 'units')}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;">
                <span style="color:#64748b;">${t('Koordinat', 'Coordinates')}</span>
                <span class="ep360-pill slate">${t('Disembunyikan (Demo)', 'Masked (Demo)')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCost() {
    const totalBudget = state.bqItems.reduce((s, i) => s + i.budget, 0);
    const totalSpent = state.bqItems.reduce((s, i) => s + i.spent, 0);
    const filteredBq = state.bqItems.filter((i) =>
      !state.bqSearch || txt(i.desc).toLowerCase().includes(state.bqSearch.toLowerCase()) || i.code.toLowerCase().includes(state.bqSearch.toLowerCase())
    );
    const filteredProc = state.procurement.filter((p) => state.procFilter === 'ALL' || p.type === state.procFilter);

    return `
      <div class="ep360-kpi-grid">
        <div class="ep360-kpi accent">
          <div class="ep360-kpi-label">${t('Jumlah Bajet (Simulasi)', 'Total Budget (Demo)')}</div>
          <div class="ep360-kpi-val">${fmtRM(totalBudget)}</div>
          <div class="ep360-kpi-sub">${t('Peruntukan Kontrak', 'Baseline Allocation')}</div>
        </div>
        <div class="ep360-kpi">
          <div class="ep360-kpi-label">${t('Belanja Sebenar (AC)', 'Actual Cost (AC)')}</div>
          <div class="ep360-kpi-val">${fmtRM(totalSpent)}</div>
          <div class="ep360-kpi-sub">${Math.round((totalSpent / totalBudget) * 100)}% ${t('digunakan', 'utilized')}</div>
        </div>
        <div class="ep360-kpi">
          <div class="ep360-kpi-label">CPI (Cost Perf.)</div>
          <div class="ep360-kpi-val" style="color:#059669;">1.04</div>
          <div class="ep360-kpi-sub">${t('Cekap kos (> 1.0)', 'Under budget (> 1.0)')}</div>
        </div>
        <div class="ep360-kpi">
          <div class="ep360-kpi-label">SPI (Schedule Perf.)</div>
          <div class="ep360-kpi-val" style="color:#0d9488;">0.98</div>
          <div class="ep360-kpi-sub">${t('Stabil mengikut jadual', 'Stable on schedule')}</div>
        </div>
      </div>

      <div class="ep360-card">
        <div class="ep360-card-head">
          <div>
            <h4 class="ep360-card-title">${t('Bajet, Senarai Kuantiti (BQ) & Kontrak Perolehan', 'Budget, Bill of Quantities (BQ) & Procurement')}</h4>
            <p class="ep360-card-sub">${t('Semua angka dan nama vendor adalah data contoh untuk demonstrasi aliran EVM & BQ.', 'All figures and vendor labels are synthetic samples demonstrating EVM & BQ workflows.')}</p>
          </div>
          <div class="ep360-tabs">
            <button type="button" class="ep360-tab ${state.costTab === 'bq' ? 'is-active' : ''}" data-action="cost-tab" data-value="bq">${t('EVM & BQ', 'EVM & BQ')}</button>
            <button type="button" class="ep360-tab ${state.costTab === 'procurement' ? 'is-active' : ''}" data-action="cost-tab" data-value="procurement">${t('Kontrak & Perolehan', 'Procurement')}</button>
          </div>
        </div>

        ${state.costTab === 'bq' ? `
          <div class="ep360-filter-row">
            <input type="text" class="ep360-input" id="ep360BqSearch" value="${state.bqSearch}" placeholder="${t('Cari item BQ...', 'Search BQ items...')}" style="min-width:220px;">
          </div>
          <div class="ep360-table-wrap">
            <table class="ep360-table">
              <thead>
                <tr>
                  <th>${t('Kod', 'Code')}</th>
                  <th>${t('Butiran Kerja', 'Work Item')}</th>
                  <th>${t('Bajet (Demo)', 'Budget (Demo)')}</th>
                  <th>${t('Belanja (Demo)', 'Actual (Demo)')}</th>
                  <th>${t('Penggunaan', 'Utilization')}</th>
                </tr>
              </thead>
              <tbody>
                ${filteredBq.map((b) => {
                  const pct = Math.round((b.spent / b.budget) * 100);
                  return `
                    <tr>
                      <td><strong>${b.code}</strong></td>
                      <td>${txt(b.desc)}</td>
                      <td>${fmtRM(b.budget)}</td>
                      <td><strong>${fmtRM(b.spent)}</strong></td>
                      <td style="min-width:130px;">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <div class="ep360-progress"><span style="width:${pct}%;"></span></div>
                          <strong style="font-size:11.5px;">${pct}%</strong>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="ep360-filter-row">
            ${['ALL', 'IPC', 'PO', 'VO'].map((type) => `
              <button type="button" class="ep360-chip ${state.procFilter === type ? 'is-active' : ''}" data-action="proc-filter" data-value="${type}">${type}</button>
            `).join('')}
          </div>
          <div class="ep360-table-wrap">
            <table class="ep360-table">
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>${t('Jenis', 'Type')}</th>
                  <th>Vendor</th>
                  <th>${t('Perihal', 'Description')}</th>
                  <th>${t('Amaun (Demo)', 'Amount (Demo)')}</th>
                </tr>
              </thead>
              <tbody>
                ${filteredProc.map((p) => `
                  <tr>
                    <td><strong>${p.ref}</strong></td>
                    <td><span class="ep360-pill blue">${p.type}</span></td>
                    <td>${p.vendor}</td>
                    <td>${txt(p.desc)}</td>
                    <td><strong>${fmtRM(p.amount)}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  function renderResources() {
    const filteredRes = state.resources.filter((r) => {
      const pct = (r.hours / r.cap) * 100;
      if (state.resourceFilter === 'over') return pct >= 90;
      if (state.resourceFilter === 'all') return true;
      return r.type === state.resourceFilter;
    });
    const filteredStock = state.stock.filter((s) => !state.lowStockOnly || s.qty < s.min);

    return `
      <div class="ep360-grid-2">
        <div class="ep360-card" style="margin:0;">
          <div class="ep360-card-head">
            <div>
              <h4 class="ep360-card-title">${t('Penggunaan Jentera & Pasukan', 'Machinery & Crew Utilization')}</h4>
              <p class="ep360-card-sub">${t('Ambang amaran beban lampau: 90% • Klik +4j untuk simulasi log.', 'Overload threshold: 90% • Click +4h to simulate usage logging.')}</p>
            </div>
          </div>
          <div class="ep360-filter-row">
            ${[
              ['all', t('Semua', 'All')],
              ['machinery', t('Jentera', 'Machinery')],
              ['crew', t('Pasukan', 'Crew')],
              ['over', '≥ 90%'],
            ].map(([k, lbl]) => `
              <button type="button" class="ep360-chip ${state.resourceFilter === k ? 'is-active' : ''}" data-action="res-filter" data-value="${k}">${lbl}</button>
            `).join('')}
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${filteredRes.map((r) => {
              const pct = Math.min(100, Math.round((r.hours / r.cap) * 100));
              const isOver = pct >= 90;
              return `
                <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                    <strong style="font-size:13px;">${txt(r.name)}</strong>
                    <button type="button" class="ep360-btn sm" data-action="log-hours" data-value="${r.id}">+4h</button>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#475569;margin-bottom:4px;">
                    <span>${r.hours} / ${r.cap} hrs</span>
                    <strong style="color:${isOver ? '#e11d48' : '#059669'};">${pct}% ${isOver ? '⚠' : ''}</strong>
                  </div>
                  <div class="ep360-progress ${isOver ? 'warn' : ''}"><span style="width:${pct}%;"></span></div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="ep360-card" style="margin:0;">
          <div class="ep360-card-head">
            <div>
              <h4 class="ep360-card-title">${t('Inventori Bahan Tapak', 'Site Material Inventory')}</h4>
              <p class="ep360-card-sub">${t('Pantau tahap stok minimum & simulasi tambah stok.', 'Track reorder levels & simulate quick restocking.')}</p>
            </div>
            <button type="button" class="ep360-chip ${state.lowStockOnly ? 'is-active' : ''}" data-action="toggle-low-stock">${t('Stok Rendah Sahaja', 'Low Stock Only')}</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${filteredStock.map((s) => {
              const low = s.qty < s.min;
              return `
                <div style="padding:10px 12px;border:1px solid ${low ? '#fecdd3' : '#e2e8f0'};border-radius:10px;background:${low ? '#fff1f2' : '#f8fafc'};display:flex;justify-content:space-between;align-items:center;gap:10px;">
                  <div>
                    <div style="font-size:13px;font-weight:600;">${txt(s.name)}</div>
                    <div style="font-size:11.5px;color:#64748b;">${t('Baki', 'Stock')}: <strong>${s.qty} ${s.unit}</strong> • Min: ${s.min}</div>
                  </div>
                  <button type="button" class="ep360-btn sm primary" data-action="restock" data-value="${s.id}">+10</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderActiveModule() {
    switch (state.activeModule) {
      case 'dashboard': return renderDashboard();
      case 'approvals': return renderApprovals();
      case 'portfolio': return renderPortfolio();
      case 'gantt': return renderGantt();
      case 'tasks': return renderTasks();
      case 'reports': return renderReports();
      case 'gis': return renderGis();
      case 'cost': return renderCost();
      case 'resources': return renderResources();
      default: return renderDashboard();
    }
  }

  function getActiveTitle() {
    for (const sec of NAV_SECTIONS) {
      for (const item of sec.items) {
        if (item.id === state.activeModule) return txt(item.label);
      }
    }
    return 'eProjek360';
  }

  function render() {
    const root = ensureRoot();
    const m = getComputedMetrics();

    root.innerHTML = `
      <div class="ep360-backdrop ${state.open ? 'is-open' : ''}" id="ep360Backdrop" role="dialog" aria-modal="true" aria-label="eProjek360 Interactive Summary">
        <div class="ep360-window">
          <div class="ep360-drawer-mask ${state.mobileNavOpen ? 'is-open' : ''}" data-action="close-mobile-nav"></div>
          <aside class="ep360-sidebar ${state.mobileNavOpen ? 'is-open' : ''}">
            <div class="ep360-brand">
              <span class="ep360-logo-mark"><i class="fa-solid fa-arrows-spin"></i></span>
              <div class="ep360-brand-text">
                <strong>eProjek360</strong>
                <span>${t('Ringkasan Sistem Interaktif', 'Interactive System Summary')}</span>
              </div>
            </div>
            <nav class="ep360-nav" aria-label="eProjek360 Modules">
              ${NAV_SECTIONS.map((sec) => `
                <div class="ep360-nav-group">
                  <div class="ep360-nav-group-title">${txt(sec.title)}</div>
                  ${sec.items.map((item) => {
                    const badgeVal = item.badgeType === 'approvals' ? m.pendingCount : item.badgeType === 'offline' ? m.offlineCount : 0;
                    return `
                      <button type="button" class="ep360-nav-btn ${state.activeModule === item.id ? 'is-active' : ''}" data-action="nav" data-value="${item.id}">
                        <i class="${item.icon}"></i>
                        <span>${txt(item.label)}</span>
                        ${badgeVal > 0 ? `<span class="ep360-nav-badge ${item.badgeType === 'offline' ? 'warn' : ''}">${badgeVal}</span>` : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
              `).join('')}
            </nav>
            <div class="ep360-sidebar-foot">
              <div class="ep360-safe-note">
                <i class="fa-solid fa-lock"></i>
                <span>${t('Mod ringkasan portfolio: data simulasi sahaja. Bahagian Tadbir & Sistem disembunyikan.', 'Portfolio summary mode: simulated data only. Governance & Admin modules excluded.')}</span>
              </div>
            </div>
          </aside>

          <section class="ep360-main">
            <header class="ep360-topbar">
              <div class="ep360-topbar-left">
                <button type="button" class="ep360-menu-toggle" data-action="toggle-mobile-nav" aria-label="Toggle sidebar"><i class="fa-solid fa-bars"></i></button>
                <span class="ep360-page-heading">${getActiveTitle()}</span>
                <span class="ep360-sandbox-pill"><i class="fa-solid fa-shield-check"></i> ${t('Data Simulasi', 'Simulated Data')}</span>
              </div>
              <div class="ep360-topbar-right">
                <label class="ep360-role-select-wrap" title="Switch Demo Role">
                  <i class="fa-solid fa-user-shield"></i>
                  <select class="ep360-role-select" id="ep360RoleSelect" aria-label="Demo Role">
                    ${ROLES.map((r) => `<option value="${r.id}" ${state.role === r.id ? 'selected' : ''}>${txt(r.label)}</option>`).join('')}
                  </select>
                </label>
                <div class="ep360-lang-toggle" role="group" aria-label="Language">
                  <button type="button" class="ep360-lang-btn ${state.lang === 'bm' ? 'is-active' : ''}" data-action="set-lang" data-value="bm">BM</button>
                  <button type="button" class="ep360-lang-btn ${state.lang === 'en' ? 'is-active' : ''}" data-action="set-lang" data-value="en">EN</button>
                </div>
                <button type="button" class="ep360-close-x" data-action="close-demo" aria-label="Close eProjek360 Demo">✕</button>
              </div>
            </header>
            <div class="ep360-body">
              ${renderActiveModule()}
            </div>
          </section>
        </div>
      </div>
    `;

    bindEvents(root);
  }

  function bindEvents(root) {
    const backdrop = root.querySelector('#ep360Backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeDemo();
      });
    }

    const roleSel = root.querySelector('#ep360RoleSelect');
    if (roleSel) {
      roleSel.addEventListener('change', (e) => {
        state.role = e.target.value;
        render();
      });
    }

    const bqInput = root.querySelector('#ep360BqSearch');
    if (bqInput) {
      bqInput.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.bqSearch = e.target.value;
        render();
        const next = document.getElementById('ep360BqSearch');
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    root.querySelectorAll('[data-action]').forEach((el) => {
      el.addEventListener('click', () => {
        const action = el.getAttribute('data-action');
        const val = el.getAttribute('data-value');

        switch (action) {
          case 'close-demo': closeDemo(); return;
          case 'toggle-mobile-nav': state.mobileNavOpen = !state.mobileNavOpen; break;
          case 'close-mobile-nav': state.mobileNavOpen = false; break;
          case 'nav': state.activeModule = val; state.mobileNavOpen = false; break;
          case 'set-lang': state.lang = val; break;
          case 'dash-tab': state.dashVisualTab = val; break;
          case 'select-dash-zone': state.selectedDashZone = val; break;
          case 'approval-filter': state.approvalFilter = val; break;
          case 'select-claim': state.selectedClaimId = val; break;
          case 'claim-advance': {
            const c = state.claims.find((x) => x.id === val);
            if (c) { c.status = 'pending_approval'; c.note = { bm: 'Disemak oleh Pegawai Penyemak (Demo) — dihantar ke Pelulus.', en: 'Verified by Review Officer (Demo) — forwarded to Approver.' }; }
            break;
          }
          case 'claim-approve': {
            const c = state.claims.find((x) => x.id === val);
            if (c) { c.status = 'approved'; c.note = { bm: 'Diluluskan & ditandatangani secara digital — sedia untuk pelepasan bajet.', en: 'Digitally signed & approved — budget ready to release.' }; }
            break;
          }
          case 'claim-return': {
            const c = state.claims.find((x) => x.id === val);
            if (c) { c.status = 'returned'; c.note = { bm: 'Dipulangkan kepada PM untuk kemas kini dokumen sokongan.', en: 'Returned to PM for supporting document revision.' }; }
            break;
          }
          case 'claim-resubmit': {
            const c = state.claims.find((x) => x.id === val);
            if (c) { c.status = 'pending_review'; c.note = { bm: 'Dihantar semula oleh PM — menunggu semakan.', en: 'Resubmitted by PM — awaiting review.' }; }
            break;
          }
          case 'new-claim': {
            const nextNum = 101 + state.claims.length;
            const id = `CLM-${nextNum}`;
            state.claims.unshift({
              id,
              type: 'IPC',
              plot: `Plot P${Math.min(10, state.claims.length + 3)}`,
              title: { bm: `Tuntutan Kemajuan Simulasi #${state.claims.length + 1}`, en: `Simulated Progress Claim #${state.claims.length + 1}` },
              wbs: '03.0',
              amount: 225000,
              progressBoost: 4,
              status: 'pending_review',
              submittedBy: 'PM (Demo)',
              note: { bm: 'Tuntutan contoh baharu — tukar peranan ke Penyemak untuk sahkan.', en: 'New sample claim — switch role to Reviewer to verify.' },
            });
            state.selectedClaimId = id;
            break;
          }
          case 'portfolio-tab': state.portfolioTab = val; break;
          case 'portfolio-filter': state.portfolioFilter = val; break;
          case 'gantt-tab': state.ganttTab = val; break;
          case 'toggle-baseline': state.showBaseline = !state.showBaseline; break;
          case 'toggle-cpm': state.highlightCpm = !state.highlightCpm; break;
          case 'select-wbs': state.selectedWbsCode = val; break;
          case 'tasks-tab': state.tasksTab = val; break;
          case 'move-task': {
            const [tid, nextStatus] = val.split(':');
            const tk = state.tasks.find((x) => x.id === tid);
            if (tk) tk.status = nextStatus;
            break;
          }
          case 'toggle-offline': state.offlineMode = !state.offlineMode; break;
          case 'sync-reports': state.siteReports.forEach((r) => { r.synced = true; }); break;
          case 'add-report': {
            const nextId = `SR-${205 + state.siteReports.length}`;
            state.siteReports.unshift({
              id: nextId,
              date: `Day ${183 + state.siteReports.length}`,
              plot: `Plot P${(state.siteReports.length % 10) + 1}`,
              weather: 'sunny',
              manpower: 16,
              machinery: 3,
              summary: {
                bm: 'Laporan harian contoh direkodkan dengan bukti GPS & checksum simulasi.',
                en: 'Sample daily progress log captured with simulated GPS & SHA-256 checksum.',
              },
              hash: 'sha256:demo…' + String(1000 + state.siteReports.length),
              synced: !state.offlineMode,
            });
            break;
          }
          case 'gis-mode': state.gisMode = val; break;
          case 'gis-layer': state.gisLayers[val] = !state.gisLayers[val]; break;
          case 'select-plot': state.selectedPlotId = val; break;
          case 'cost-tab': state.costTab = val; break;
          case 'proc-filter': state.procFilter = val; break;
          case 'res-filter': state.resourceFilter = val; break;
          case 'log-hours': {
            const r = state.resources.find((x) => x.id === val);
            if (r) r.hours = Math.min(r.cap, r.hours + 4);
            break;
          }
          case 'toggle-low-stock': state.lowStockOnly = !state.lowStockOnly; break;
          case 'restock': {
            const s = state.stock.find((x) => x.id === val);
            if (s) s.qty += 10;
            break;
          }
          default: break;
        }

        render();
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.open) closeDemo();
  });

  // Wire triggers cleanly via event delegation so dynamically inserted buttons (e.g. inside Case Study modal) work too
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-eprojek360-demo');
    if (trigger) {
      e.preventDefault();
      // If triggered from inside the case study modal, close the case study modal first
      const csModal = document.getElementById('caseStudyModal');
      if (csModal && csModal.classList.contains('active')) {
        csModal.classList.remove('active');
        csModal.setAttribute('aria-hidden', 'true');
      }
      openDemo(trigger.getAttribute('data-module') || 'dashboard');
    }
  });

  window.openEProjek360Demo = openDemo;
})();
