/**
 * AL-AMIN AKRAM PORTFOLIO INTERACTION ENGINE
 * Multilingual (EN/BM), Theme Switcher, Modals
 * Updated with Latest Resume: Junior Solutions Engineer | AI-Assisted Software Developer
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

      "hero.status": "Junior Solutions Engineer • AI-Assisted Software Developer",
      "hero.greeting": "Hello, I'm",
      "hero.rolePrefix": "Specialized in",
      "hero.bio": "Enthusiastic junior tech professional with a passion for problem-solving and continuous learning. Experienced in bridging hardware and software, using AI tools to build working prototypes, and delivering practical solutions in a collaborative team.",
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

      "about.tag": "PROFESSIONAL PROFILE",
      "about.title": "Bridging Hardware, Software & AI-Assisted Development",
      "about.subtitle": "An enthusiastic Junior Solutions Engineer and AI-Assisted Software Developer turning technical requirements into practical prototypes and field-ready systems.",
      "about.bioTitle": "Professional Background",
      "about.bioP1": "I am a Junior Solutions Engineer and AI-Assisted Software Developer holding a Bachelor of Information Systems (Hons.) in Business Computing from UiTM Shah Alam (Final CGPA 3.30, July 2022 – Dec 2025). With a strong passion for problem-solving and continuous learning, I bridge hardware and software to deliver practical, collaborative solutions.",
      "about.bioP2": "At Simple Advantage Sdn. Bhd., I build Proof-of-Concept (PoC) system prototypes for government and regulatory agencies using AI-assisted coding workflows (Antigravity IDE), handle on-site IoT hardware deployments for an in-house smart agriculture monitoring system, and support network hardware deployment coordination. Previously at Majlis Bandaraya Ipoh, I designed and built three full-cycle interactive web dashboards and multi-layer geospatial mapping applications powered by REST APIs and Google Maps routing.",
      "about.v1Title": "AI-Assisted Rapid Prototyping",
      "about.v1Desc": "Building working Proof-of-Concept (PoC) system prototypes from government and regulatory agency requirements using Antigravity IDE and modern web frameworks.",
      "about.v2Title": "Hardware & IoT Integration",
      "about.v2Desc": "Handling IoT hardware deployment, on-site field installation, device communication checks, and government network hardware project coordination.",
      "about.v3Title": "Geospatial Web & REST API Solutions",
      "about.v3Desc": "Designing full-cycle interactive dashboards with color-coded spatial plotting, heatmaps, dynamic search, Google Maps routing, and optimized database queries.",
      "about.refTitle": "Key Institutional References",
      "about.refSubtitle": "Endorsed by faculty leaders and university principals for technical rigor, execution speed, and executive discipline:",
      "about.ref1Role": "Faculty Dean | Faculty of Computer & Mathematical Sciences (FSKM)",
      "about.ref2Role": "Principal (Pengetua) | Kolej Kediaman Teratai",
      "about.verifyNote": "Based in Ipoh, Perak • Available for on-site & hybrid engagements.",
      "about.contactAction": "Contact Al-Amin",

      "edu.tag": "ACADEMIC FOUNDATION",
      "edu.title": "Education & Relevant Coursework",
      "edu.degree": "Bachelor of Information Systems (Hons.) Business Computing",
      "edu.courseworkTitle": "Relevant Courses:",

      "exp.tag": "INDUSTRY RECORD",
      "exp.title": "Work & Engineering Experience",
      "exp.simpleAdvSummary": "Bridging hardware and software through AI-assisted Proof-of-Concept prototyping, smart agriculture IoT deployments, and government network hardware coordination.",
      "exp.sa1": "Built Proof-of-Concept (PoC) system prototypes based on project requirements provided by government and regulatory agencies using AI-assisted coding workflows (Antigravity IDE).",
      "exp.sa2": "Handled IoT hardware deployment, on-site field installation, and device communication checks for an in-house smart agriculture monitoring system.",
      "exp.sa3": "Assisted in project coordination and requirement gathering for a network hardware deployment with a government agency, supporting stakeholder communication and project documentation.",
      "exp.mbiSummary": "Designed and developed full-cycle interactive municipal web dashboards, multi-layer geospatial mapping applications, and optimized REST API integrations.",
      "exp.m1": "Designed and developed three full-cycle interactive web dashboards and mapping applications for municipal departments, taking projects from wireframing to final stakeholder presentation.",
      "exp.m2": "Built multi-layer geospatial visualizations featuring color-coded spatial plotting, heatmaps, dynamic record search, and Google Maps routing to support field operations and data monitoring.",
      "exp.m3": "Connected front-end interfaces to internal databases via REST APIs, optimizing query requests and high-volume coordinate rendering to substantially reduce dashboard load times.",

      "proj.tag": "ENGINEERING PORTFOLIO",
      "proj.title": "Featured Systems & Technical Innovations",
      "proj.subtitle": "From in-house smart agriculture IoT deployments and AI-assisted PoC prototypes to municipal geospatial mapping dashboards and web applications.",
      "proj.tabAll": "All Systems",
      "proj.tabIot": "IoT & Agriculture",
      "proj.tabDashboards": "Dashboards & Analytics",
      "proj.tabWeb": "Web Applications",
      "proj.tabCommunity": "Community Initiatives",
      "proj.viewDetails": "View Case Study",
      "proj.exploreArchitecture": "Explore IoT & PoC Scope",
      "proj.exploreMbi": "Explore Municipal Analytics",
      "proj.exploreImpact": "Explore Community Impact",
      "proj.esawahTitle": "Smart Agriculture IoT Monitoring & PoC Prototyping",
      "proj.esawahDesc": "Handled IoT hardware deployment, on-site field installation, and device communication checks for an in-house smart agriculture monitoring system, alongside AI-assisted PoC system prototyping for government and regulatory agencies.",
      "proj.mbiTitle": "MBI Interactive Web Dashboards & Geospatial Mapping Suite",
      "proj.mbiDesc": "Designed and developed three full-cycle interactive web dashboards and mapping applications for Majlis Bandaraya Ipoh departments—featuring color-coded spatial plotting, heatmaps, dynamic record search, Google Maps routing, and optimized REST APIs.",
      "proj.mikerTitle": "Miker Signature Employee Performance Assessment System",
      "proj.mikerDesc": "A full-featured web application engineered for Miker Signature. Streamlines performance appraisals via self-evaluations, supervisor scoring, weighted metrics, real-time KPI dashboards, and administrative auditing.",
      "proj.wargaTitle": "Warga Emas Celik Digital (SULAM x JPKK)",
      "proj.wargaDesc": "Served as Program Director in collaboration with JPKK Kg. Budiman. Directed hands-on digital literacy modules for senior citizens, training them on Shopee e-commerce, TikTok digital safety, and Google Calendar scheduling.",

      "lead.tag": "EXECUTIVE LEADERSHIP",
      "lead.title": "Proven High-Impact Governance & Student Leadership",
      "lead.subtitle": "Demonstrated track record of orchestrating 60+ university initiatives and representing UiTM across four countries.",
      "lead.ydpBadge": "PRESIDENT • 2024–2025",
      "lead.ydpTitle": "President, College Representative Committee",
      "lead.ydpDesc": "Spearheaded the executive governance of Kolej Kediaman Teratai, leading the committee to successfully accomplish over 60 high-impact programmes. Managed institutional budgets, residential student welfare, crisis protocols, and inter-university collaborations.",
      "lead.programsCompleted": "Programs Executed",
      "lead.countriesEngaged": "Countries Engaged",
      "lead.auditCompliance": "Audit Governance",
      "lead.directorRoles": "Key Strategic Directorships:",
      "lead.intlRoles": "International Diplomatic Missions:",

      "pub.tag": "ACADEMIC RIGOR",
      "pub.title": "Published Research & Academic Papers",
      "pub.subtitle": "Co-author of 3 peer-reviewed articles indexed in the Malaysian Citation Index (MyCite) with dual Best Paper Awards at ISDev 2024.",
      "pub.readArticle": "Read Journal Article",

      "skills.tag": "TECHNICAL ARSENAL",
      "skills.title": "Technical Stack, Tools & Competencies",
      "skills.catLangDb": "Languages & Databases",
      "skills.catFrameworks": "Frameworks & Libraries",
      "skills.catTools": "Tools & APIs",
      "skills.catOther": "Other Skills & Spoken Languages",
      "skills.fluentMalay": "Fluent / Native",
      "skills.fluentEng": "Fluent (Professional)",

      "contact.tag": "GET IN TOUCH",
      "contact.title": "Let's Connect & Build Impact Together",
      "contact.subtitle": "Open for solutions engineering, AI-assisted software development, IoT integration, and full-stack web dashboard collaborations.",
      "contact.infoHeading": "Contact Information",
      "contact.infoSub": "Feel free to reach out directly via WhatsApp, email, or LinkedIn. I typically respond within 24 hours.",
      "contact.cvBoxTitle": "Latest Resume (PDF)",
      "contact.cvBoxSub": "Updated with Simple Advantage, MBI geospatial dashboards, technical stack, and UiTM degree.",
      "contact.formHeading": "Send a Direct Inquiry",
      "contact.nameLabel": "Your Name / Organization",
      "contact.emailLabel": "Your Email Address",
      "contact.subjectLabel": "Subject",
      "contact.messageLabel": "Your Message",
      "contact.sendBtn": "Send Message via Email / WhatsApp",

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
      "lab.subtitle": "Instead of only reading bullet points, click through interactive simulations of the real systems I build — from AI-assisted PoCs to IoT field checks and municipal GIS mapping.",
      "lab.tabPoc": "AI PoC Studio",
      "lab.tabIot": "IoT Field Monitor",
      "lab.tabGis": "Municipal GIS Map",
      "lab.liveBadge": "Interactive Demo",
      "lab.pocSelectLabel": "1. Select Agency Requirement Preset:",
      "lab.presetRegTitle": "Regulatory Compliance PoC",
      "lab.presetRegSub": "Rapid prototype from agency specs",
      "lab.presetNetTitle": "Government Network Hardware",
      "lab.presetNetSub": "Deployment tracker & documentation",
      "lab.presetAgriTitle": "Smart Agriculture Telemetry",
      "lab.presetAgriSub": "Hardware-to-cloud monitoring dashboard",
      "lab.pocPipelineLabel": "2. Live AI-Assisted Delivery Pipeline:",
      "lab.iotSelectLabel": "Select Field Sensor Node:",
      "lab.iotPingBtn": "Run Device Communication Check",
      "lab.gisLayersLabel": "Toggle Multi-Layer Map Controls:",
      "lab.gisHeatmap": "Heatmap Layer",
      "lab.gisPins": "Color-Coded Pins",
      "lab.gisRoute": "Google Maps Route",
      "lab.gisOpt": "Optimized REST API",
      "lab.gisLatency": "Dashboard Load Time",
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

      "hero.status": "Jurutera Penyelesaian Muda • Pembangun Perisian Berbantukan AI",
      "hero.greeting": "Salam Sejahtera, Saya",
      "hero.rolePrefix": "Pengkhususan dalam",
      "hero.bio": "Profesional teknologi muda yang bersemangat dalam penyelesaian masalah dan pembelajaran berterusan. Berpengalaman menghubungkan perkakasan dan perisian, menggunakan alatan AI untuk membina prototaip berfungsi, serta menyampaikan penyelesaian praktikal dalam pasukan kolaboratif.",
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

      "about.tag": "PROFIL PROFESIONAL",
      "about.title": "Menghubungkan Perkakasan, Perisian & Pembangunan Berbantukan AI",
      "about.subtitle": "Jurutera Penyelesaian Muda dan Pembangun Perisian Berbantukan AI yang menterjemah keperluan teknikal kepada prototaip berfungsi dan sistem sedia lapangan.",
      "about.bioTitle": "Latar Belakang Profesional",
      "about.bioP1": "Saya merupakan Jurutera Penyelesaian Muda dan Pembangun Perisian Berbantukan AI berkelulusan Ijazah Sarjana Muda Sistem Maklumat (Kepujian) Pengkomputeran Perniagaan dari UiTM Shah Alam (CGPA Akhir 3.30, Julai 2022 – Dis 2025). Dengan minat mendalam terhadap penyelesaian masalah dan pembelajaran berterusan, saya menghubungkan perkakasan dan perisian untuk menyampaikan penyelesaian praktikal.",
      "about.bioP2": "Di Simple Advantage Sdn. Bhd., saya membina prototaip sistem Bukti Konsep (PoC) untuk agensi kerajaan dan badan kawal selia menggunakan aliran kerja pengaturcaraan berbantukan AI (Antigravity IDE), mengendalikan penempatan perkakasan IoT di lapangan bagi sistem pemantauan pertanian pintar dalaman, serta membantu penyelarasan projek perkakasan rangkaian. Sebelum ini di Majlis Bandaraya Ipoh, saya mereka bentuk dan membangunkan tiga papan pemuka web interaktif kitaran penuh serta aplikasi pemetaan geospatial berbilang lapisan berasaskan REST API dan laluan Google Maps.",
      "about.v1Title": "Prototaip Pantas Berbantukan AI",
      "about.v1Desc": "Membina prototaip sistem Bukti Konsep (PoC) berdasarkan keperluan agensi kerajaan dan kawal selia menggunakan Antigravity IDE serta rangka kerja web moden.",
      "about.v2Title": "Integrasi Perkakasan & IoT",
      "about.v2Desc": "Mengendalikan penempatan perkakasan IoT, pemasangan di lapangan, semakan komunikasi peranti, dan penyelarasan projek perkakasan rangkaian kerajaan.",
      "about.v3Title": "Web Geospatial & Penyelesaian REST API",
      "about.v3Desc": "Mereka bentuk papan pemuka interaktif kitaran penuh dengan pemetaan berkod warna, peta haba, carian dinamik, laluan Google Maps, dan pengoptimuman pangkalan data.",
      "about.refTitle": "Rujukan Institusi Utama",
      "about.refSubtitle": "Disokong oleh barisan kepimpinan fakulti dan pengetua universiti atas ketelitian teknikal dan disiplin pelaksanaan:",
      "about.ref1Role": "Dekan Fakulti | Fakulti Sains Komputer dan Matematik (FSKM)",
      "about.ref2Role": "Pengetua | Kolej Kediaman Teratai",
      "about.verifyNote": "Berpangkalan di Ipoh, Perak • Terbuka untuk penempatan hibrid dan di lokasi.",
      "about.contactAction": "Hubungi Al-Amin",

      "edu.tag": "ASAS AKADEMIK",
      "edu.title": "Pendidikan & Kursus Berkaitan",
      "edu.degree": "Sarjana Muda Sistem Maklumat (Kepujian) Pengkomputeran Perniagaan",
      "edu.courseworkTitle": "Kursus Berkaitan:",

      "exp.tag": "REKOD INDUSTRI",
      "exp.title": "Pengalaman Kerja & Kejuruteraan",
      "exp.simpleAdvSummary": "Menghubungkan perkakasan dan perisian melalui prototaip Bukti Konsep (PoC) berbantukan AI, penempatan IoT pertanian pintar, dan penyelarasan perkakasan rangkaian kerajaan.",
      "exp.sa1": "Membina prototaip sistem Bukti Konsep (PoC) berdasarkan keperluan projek agensi kerajaan dan kawal selia menggunakan aliran kerja pengaturcaraan berbantukan AI (Antigravity IDE).",
      "exp.sa2": "Mengendalikan penempatan perkakasan IoT, pemasangan di lapangan, dan semakan komunikasi peranti bagi sistem pemantauan pertanian pintar dalaman.",
      "exp.sa3": "Membantu penyelarasan projek dan pengumpulan keperluan bagi penempatan perkakasan rangkaian bersama agensi kerajaan, menyokong komunikasi pihak berkepentingan dan dokumentasi projek.",
      "exp.mbiSummary": "Mereka bentuk dan membangunkan papan pemuka web perbandaran interaktif kitaran penuh, aplikasi pemetaan geospatial berbilang lapisan, dan integrasi REST API yang dioptimumkan.",
      "exp.m1": "Mereka bentuk dan membangunkan tiga papan pemuka web interaktif dan aplikasi pemetaan kitaran penuh untuk jabatan perbandaran, dari lakaran rangka (wireframing) hingga pembentangan akhir kepada pihak berkepentingan.",
      "exp.m2": "Membina visualisasi geospatial berbilang lapisan yang menampilkan pemetaan ruang berkod warna, peta haba (heatmaps), carian rekod dinamik, dan laluan Google Maps bagi menyokong operasi lapangan dan pemantauan data.",
      "exp.m3": "Menghubungkan antara muka hadapan ke pangkalan data dalaman melalui REST API, mengoptimumkan permintaan kueri dan pemaparan koordinat bervolum tinggi untuk mengurangkan masa muat papan pemuka dengan ketara.",

      "proj.tag": "PORTFOLIO KEJURUTERAAN",
      "proj.title": "Sistem Pilihan & Inovasi Teknikal",
      "proj.subtitle": "Dari penempatan IoT pertanian pintar dalaman dan prototaip PoC berbantukan AI hingga papan pemuka pemetaan geospatial perbandaran serta aplikasi web.",
      "proj.tabAll": "Semua Sistem",
      "proj.tabIot": "IoT & Pertanian",
      "proj.tabDashboards": "Papan Pemuka & Analitik",
      "proj.tabWeb": "Aplikasi Web",
      "proj.tabCommunity": "Inisiatif Komuniti",
      "proj.viewDetails": "Lihat Kajian Kes",
      "proj.exploreArchitecture": "Terokai Skop IoT & PoC",
      "proj.exploreMbi": "Terokai Analitik Perbandaran",
      "proj.exploreImpact": "Lihat Impak Komuniti",
      "proj.esawahTitle": "Sistem Pemantauan IoT Pertanian Pintar & Prototaip PoC",
      "proj.esawahDesc": "Mengendalikan penempatan perkakasan IoT, pemasangan di lapangan, dan semakan komunikasi peranti bagi sistem pemantauan pertanian pintar dalaman, di samping pembinaan prototaip PoC berbantukan AI untuk agensi kerajaan dan kawal selia.",
      "proj.mbiTitle": "Papan Pemuka Web Interaktif & Pemetaan Geospatial MBI",
      "proj.mbiDesc": "Mereka bentuk dan membangunkan tiga papan pemuka web interaktif dan aplikasi pemetaan kitaran penuh untuk jabatan Majlis Bandaraya Ipoh—merangkumi pemetaan berkod warna, peta haba, carian rekod dinamik, laluan Google Maps, dan REST API yang dioptimumkan.",
      "proj.mikerTitle": "Sistem Penilaian Prestasi Pekerja Miker Signature",
      "proj.mikerDesc": "Aplikasi web perusahaan yang dibangunkan untuk Miker Signature. Menyelaraskan penilaian kendiri, penskoran penyelia, papan pemuka analitik KPI masa nyata, dan laporan pengauditan pentadbir.",
      "proj.wargaTitle": "Warga Emas Celik Digital (SULAM x JPKK)",
      "proj.wargaDesc": "Pengarah Program dengan kerjasama JPKK Kg. Budiman. Menerajui modul celik digital praktikal untuk warga emas meliputi transaksi Shopee yang selamat, panduan keselamatan TikTok, dan penjadualan Google Calendar.",

      "lead.tag": "TADBIR URUS EKSEKUTIF",
      "lead.title": "Kepimpinan Mahasiswa Berimpak Tinggi",
      "lead.subtitle": "Rekod kepimpinan yang terbukti dengan kejayaan menganjurkan 60+ program universiti dan mewakili UiTM merentasi empat negara.",
      "lead.ydpBadge": "PRESIDEN • 2024–2025",
      "lead.ydpTitle": "Presiden, Jawatankuasa Perwakilan Kolej",
      "lead.ydpDesc": "Menerajui kepimpinan tertinggi Kolej Kediaman Teratai, memimpin jawatankuasa menjayakan lebih 60 program kokurikulum berimpak tinggi. Mengurus belanjawan universiti, kebajikan ribuan mahasiswa, protokol keselamatan, dan kerjasama agensi luar.",
      "lead.programsCompleted": "Program Dijayakan",
      "lead.countriesEngaged": "Negara Dihubungkan",
      "lead.auditCompliance": "Tadbir Urus Audit",
      "lead.directorRoles": "Peneraju Strategik Utama:",
      "lead.intlRoles": "Misi Diplomasi Antarabangsa:",

      "pub.tag": "PENYELIDIKAN AKADEMIK",
      "pub.title": "Kertas Penyelidikan & Penerbitan Ilmiah",
      "pub.subtitle": "Penulis bersama 3 artikel berindeks Malaysian Citation Index (MyCite) dengan anugerah berganda Best Paper di ISDev 2024.",
      "pub.readArticle": "Baca Artikel Jurnal",

      "skills.tag": "SENJATA TEKNIKAL",
      "skills.title": "Teknologi, Alatan & Kompetensi Teknikal",
      "skills.catLangDb": "Bahasa Pengaturcaraan & Pangkalan Data",
      "skills.catFrameworks": "Rangka Kerja & Pustaka",
      "skills.catTools": "Alatan & API",
      "skills.catOther": "Kemahiran Lain & Bahasa Pertuturan",
      "skills.fluentMalay": "Fasih / Bahasa Ibunda",
      "skills.fluentEng": "Kefasihan Profesional",

      "contact.tag": "HUBUNGI SAYA",
      "contact.title": "Mari Berhubung & Cipta Impak Bersama",
      "contact.subtitle": "Terbuka untuk peranan kejuruteraan penyelesaian, pembangunan perisian berbantukan AI, integrasi IoT, dan kolaborasi papan pemuka web.",
      "contact.infoHeading": "Maklumat Perhubungan",
      "contact.infoSub": "Sila hubungi saya terus melalui WhatsApp, e-mel, atau LinkedIn. Saya biasanya membalas dalam tempoh 24 jam.",
      "contact.cvBoxTitle": "Resume Terkini (PDF)",
      "contact.cvBoxSub": "Dikemas kini dengan pengalaman Simple Advantage, papan pemuka geospatial MBI, kemahiran teknikal, dan ijazah UiTM.",
      "contact.formHeading": "Hantar Pertanyaan Terus",
      "contact.nameLabel": "Nama / Organisasi Anda",
      "contact.emailLabel": "Alamat E-mel Anda",
      "contact.subjectLabel": "Subjek",
      "contact.messageLabel": "Mesej Anda",
      "contact.sendBtn": "Hantar Mesej melalui E-mel / WhatsApp",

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
      "lab.subtitle": "Selain membaca ringkasan pengalaman, cuba sendiri simulasi interaktif sistem sebenar yang saya bangunkan — daripada prototaip PoC AI hingga semakan peranti IoT dan pemetaan GIS perbandaran.",
      "lab.tabPoc": "Studio PoC AI",
      "lab.tabIot": "Pemantau IoT",
      "lab.tabGis": "Peta GIS MBI",
      "lab.liveBadge": "Demo Interaktif",
      "lab.pocSelectLabel": "1. Pilih Keperluan Agensi:",
      "lab.presetRegTitle": "PoC Pematuhan Kawal Selia",
      "lab.presetRegSub": "Prototaip pantas daripada spesifikasi",
      "lab.presetNetTitle": "Perkakasan Rangkaian Kerajaan",
      "lab.presetNetSub": "Penjejak penempatan & dokumentasi",
      "lab.presetAgriTitle": "Telemetri Pertanian Pintar",
      "lab.presetAgriSub": "Papan pemuka perkakasan-ke-awan",
      "lab.pocPipelineLabel": "2. Aliran Penyampaian Berbantukan AI:",
      "lab.iotSelectLabel": "Pilih Nod Sensor Lapangan:",
      "lab.iotPingBtn": "Jalankan Semakan Komunikasi Peranti",
      "lab.gisLayersLabel": "Kawal Lapisan Peta Berbilang:",
      "lab.gisHeatmap": "Lapisan Peta Haba",
      "lab.gisPins": "Pin Berkod Warna",
      "lab.gisRoute": "Laluan Google Maps",
      "lab.gisOpt": "REST API Dioptimumkan",
      "lab.gisLatency": "Masa Muat Papan Pemuka",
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
    "AI-Assisted Rapid Prototyping",
    "Hardware & IoT Integration",
    "Multi-Layer Geospatial Dashboards",
    "Full-Stack Web & REST APIs",
    "Solutions Engineering & Coordination"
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
  const idCardSheen = document.getElementById('idCardSheen');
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

    // Mouse hover 3D tilt + holographic specular glare
    idBadgeCard.addEventListener('pointermove', (e) => {
      if (isDragging) return;
      const rect = idBadgeCard.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;

      targetTiltY = normX * 13;
      targetTiltX = -normY * 11;

      if (idCardSheen) {
        const px = ((normX + 0.5) * 100).toFixed(1);
        const py = ((normY + 0.5) * 100).toFixed(1);
        idCardSheen.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(147, 197, 253, 0.45) 0%, rgba(167, 139, 250, 0.16) 34%, rgba(255, 255, 255, 0) 66%)`;
        idCardSheen.style.opacity = '0.58';
      }
    });

    idBadgeCard.addEventListener('pointerleave', () => {
      if (!isDragging) {
        targetTiltX = 0;
        targetTiltY = 0;
        if (idCardSheen) idCardSheen.style.opacity = '0.32';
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
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const credentialSections = new Set(['education', 'leadership', 'publications']);

  function handleScrollUI() {
    const scrollY = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      scrollProgressBar.style.width = `${pct}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    let inCredentialSection = false;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 130;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinksList.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
        dropdownItems.forEach(item => {
          item.classList.toggle('active', item.getAttribute('href') === `#${sectionId}`);
        });
        if (credentialSections.has(sectionId)) {
          inCredentialSection = true;
        }
      }
    });

    if (navDropdownBtn) {
      navDropdownBtn.classList.toggle('active', inCredentialSection);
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
  // 13. Work-Experience Video Background Reel & Interactive Scene HUD
  // -------------------------------------------------------------------------
  const heroBgVideo = document.getElementById('heroBgVideo');
  const expBgVideo = document.getElementById('expBgVideo');
  const bgVideos = [heroBgVideo, expBgVideo].filter(Boolean);
  const heroVideoHud = document.getElementById('heroVideoHud');
  const reelSceneLabel = document.getElementById('reelSceneLabel');
  const reelDots = document.querySelectorAll('.reel-dot');
  const bgVideoToggleBtn = document.getElementById('bgVideoToggleBtn');
  const bgVideoToggleIcon = document.getElementById('bgVideoToggleIcon');

  const SCENE_DURATION = 6; // 3 scenes x 6s = 18s seamless loop
  let activeSceneIdx = 0;

  function updateReelSceneUI(sceneIdx) {
    activeSceneIdx = sceneIdx;
    const key = `reel.scene${sceneIdx}`;
    if (reelSceneLabel) {
      reelSceneLabel.setAttribute('data-i18n', key);
      if (translations[currentLang] && translations[currentLang][key]) {
        reelSceneLabel.textContent = translations[currentLang][key];
      }
    }
    reelDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === sceneIdx);
    });
  }

  function setBgVideosPaused(paused) {
    bgVideos.forEach(v => {
      if (paused) {
        v.pause();
      } else {
        v.play().catch(() => {});
      }
    });
    if (heroVideoHud) heroVideoHud.classList.toggle('is-paused', paused);
    if (bgVideoToggleIcon) {
      bgVideoToggleIcon.className = paused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
    }
    if (bgVideoToggleBtn) {
      bgVideoToggleBtn.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
    }
  }

  // Respect OS reduced-motion preference on initial load
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    setBgVideosPaused(true);
  } else {
    bgVideos.forEach(v => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }

  if (heroBgVideo) {
    heroBgVideo.addEventListener('timeupdate', () => {
      const idx = Math.floor((heroBgVideo.currentTime % (SCENE_DURATION * 3)) / SCENE_DURATION);
      if (idx !== activeSceneIdx && idx >= 0 && idx < 3) {
        updateReelSceneUI(idx);
      }
    });
  }

  reelDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetScene = parseInt(dot.getAttribute('data-scene'), 10);
      if (!Number.isNaN(targetScene) && heroBgVideo) {
        heroBgVideo.currentTime = targetScene * SCENE_DURATION + 0.1;
        if (expBgVideo) expBgVideo.currentTime = heroBgVideo.currentTime;
        updateReelSceneUI(targetScene);
        if (heroBgVideo.paused) setBgVideosPaused(false);
      }
    });
  });

  if (bgVideoToggleBtn && heroBgVideo) {
    bgVideoToggleBtn.addEventListener('click', () => {
      setBgVideosPaused(!heroBgVideo.paused);
    });
  }

  updateReelSceneUI(0);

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
  // 16. Interactive Solutions Lab (PoC Studio, IoT Monitor, Municipal GIS)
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

  // Mode 1: AI PoC Studio Presets
  const pocPresets = {
    regulatory: {
      tag: "Antigravity IDE Workflow",
      speed: "Prototype Ready",
      title: "Regulatory Compliance Portal Prototype",
      desc: "Translates government & regulatory agency requirement specifications into an interactive full-stack prototype with role-based workflows, searchable case records, and stakeholder-ready UI.",
      stack: ["Antigravity IDE", "React / Next.js", "REST APIs", "PostgreSQL"]
    },
    network: {
      tag: "Project Coordination & Docs",
      speed: "Stakeholder Aligned",
      title: "Government Network Hardware Rollout Tracker",
      desc: "Centralizes requirement gathering, site readiness checklists, hardware inventory status, and stakeholder sign-off documentation for multi-site government network hardware deployments.",
      stack: ["Requirement Gathering", "Project Documentation", "Node.js", "MySQL"]
    },
    agri: {
      tag: "Hardware + Software Bridge",
      speed: "Field Verified",
      title: "Smart Agriculture IoT Monitoring Platform",
      desc: "Pairs on-site IoT sensor hardware installation and device communication verification with an intuitive web dashboard streaming live moisture, water level, and battery health.",
      stack: ["Hardware Integration", "IoT Deployment", "Python", "Express.js", "MongoDB"]
    }
  };

  const pocPresetBtns = document.querySelectorAll('.poc-preset-btn');
  const pipeNodes = document.querySelectorAll('#pocPipeline .pipe-node');
  const pocOutTag = document.getElementById('pocOutTag');
  const pocOutSpeed = document.getElementById('pocOutSpeed');
  const pocOutTitle = document.getElementById('pocOutTitle');
  const pocOutDesc = document.getElementById('pocOutDesc');
  const pocOutStack = document.getElementById('pocOutStack');

  function runPipelinePulse() {
    pipeNodes.forEach((node, idx) => {
      node.classList.remove('pulse-step');
      setTimeout(() => {
        node.classList.add('pulse-step');
        setTimeout(() => node.classList.remove('pulse-step'), 450);
      }, idx * 140);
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
      if (pocOutDesc) pocOutDesc.textContent = data.desc;
      if (pocOutStack) {
        pocOutStack.innerHTML = data.stack.map(s => `<span class="tech-tag">${s}</span>`).join('');
      }
    });
  });

  // Mode 2: Smart Agriculture IoT Field Monitor
  const iotNodes = {
    north: { name: "Node A-01 (Paddy North)", moisture: 78, water: "14.5 cm", waterPct: 72, signal: "-76 dBm", sigPct: 88, battery: "94%", status: "HEALTHY" },
    gate:  { name: "Node B-02 (Irrigation Gate)", moisture: 84, water: "18.2 cm", waterPct: 86, signal: "-71 dBm", sigPct: 92, battery: "91%", status: "HEALTHY" },
    south: { name: "Node C-03 (South Plot Edge)", moisture: 63, water: "10.8 cm", waterPct: 54, signal: "-89 dBm", sigPct: 68, battery: "82%", status: "CHECKING LINK" }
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
      appendIotLog('SELECT', `Switched to ${node.name} • Battery ${node.battery} • ${node.status}`);
    });
  });

  if (iotPingBtn) {
    iotPingBtn.addEventListener('click', () => {
      const node = iotNodes[currentIotNode];
      const ms = Math.floor(32 + Math.random() * 26);
      appendIotLog('PING', `Sending diagnostic handshake to ${node.name}...`);
      setTimeout(() => {
        appendIotLog('ACK', `Device communication verified (${ms}ms) • Signal ${node.signal} • Telemetry OK`);
      }, 360);
    });
  }

  // Mode 3: Municipal GIS & Route Explorer (MBI)
  const toggleGisHeatmap = document.getElementById('toggleGisHeatmap');
  const toggleGisPins = document.getElementById('toggleGisPins');
  const toggleGisRoute = document.getElementById('toggleGisRoute');
  const toggleGisOpt = document.getElementById('toggleGisOpt');
  const gisLayerHeatmap = document.getElementById('gisLayerHeatmap');
  const gisLayerPins = document.getElementById('gisLayerPins');
  const gisLayerRoute = document.getElementById('gisLayerRoute');
  const gisLatencyVal = document.getElementById('gisLatencyVal');
  const gisPerfFill = document.getElementById('gisPerfFill');
  const gisPerfNote = document.getElementById('gisPerfNote');
  const gisZoneBadge = document.getElementById('gisZoneBadge');
  const gisZoneInfo = document.getElementById('gisZoneInfo');

  const gisZones = {
    greentown: { title: "Greentown Commercial Zone", info: "42 active records plotted • High heatmap density • Google Maps Route ETA 9 min" },
    oldtown:   { title: "Ipoh Old Town Heritage Sector", info: "27 premise records synced via REST API • Dynamic search indexed • ETA 6 min" },
    canning:   { title: "Canning Garden Residential", info: "19 field monitoring points • Color-coded status active • ETA 12 min" },
    station:   { title: "MBI Operations Dispatch Hub", info: "Route origin • Connected to internal municipal databases via REST API" }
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
  if (toggleGisOpt && gisLatencyVal && gisPerfFill && gisPerfNote) {
    toggleGisOpt.addEventListener('change', () => {
      const optimized = toggleGisOpt.checked;
      gisLatencyVal.textContent = optimized ? '260 ms' : '1,420 ms';
      gisLatencyVal.classList.toggle('slow', !optimized);
      gisPerfFill.style.width = optimized ? '18%' : '92%';
      gisPerfFill.classList.toggle('slow', !optimized);
      gisPerfNote.textContent = optimized
        ? 'High-volume coordinate batching & optimized REST queries active'
        : 'Unoptimized full-table coordinate fetch (toggle ON to compare)';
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
    { group: 'Quick Actions', icon: 'fa-solid fa-file-arrow-down', label: 'Download Latest Resume (PDF)', hint: 'PDF', run: () => { const a = document.createElement('a'); a.href = 'assets/resume.pdf'; a.download = 'Muhammad_Noor_Al-Amin_Resume.pdf'; a.click(); } },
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
