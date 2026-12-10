/**
 * Static Data Repository for all 20 Projects
 * Includes verified UI/UX capture paths, deployment status, and key feature highlights.
 */

export const ALL_PROJECTS = Object.freeze([
  {
    id: 'posturelens',
    title: 'PostureLens',
    role: 'Edge AI & Lead Dev',
    badge: 'On-Device AI',
    status: 'Local Build',
    category: 'ai',
    image: '/images/projects/posturelens.jpg',
    demoTab: 'posturelens',
    desc: 'Monitor postur & ergonomi real-time untuk developer yang berjalan 100% di browser (MediaPipe Pose WebAssembly). Menghitung sudut inklinasi leher, jarak layar, dan timer aturan 20-20-20 tanpa mengirim video ke server.',
    descEn: 'Real-time ergonomics and posture monitor for developers running 100% in-browser via MediaPipe Pose WebAssembly. Tracks neck inclination, screen distance, and 20-20-20 break timers with zero video uploads.',
    highlights: [
      'Workspace Monitor & Analytics terpisah dengan indikator 30 FPS WASM',
      'Kalibrasi baseline 1-klik, pengukur sudut leher, dan timer sesi fokus',
      'Sensitivitas adaptif (Strict, Balanced, Relaxed) dan audio chime lokal'
    ],
    highlightsEn: [
      'Split Monitor & Analytics workspace with live 30 FPS WASM telemetry',
      'One-click baseline calibration, neck inclination gauge, and focus timer',
      'Adaptive sensitivity presets and zero-latency Web Audio chime alerts'
    ],
    tech: ['Next.js 14', 'MediaPipe Pose', 'WebAssembly', 'IndexedDB', 'Web Audio API'],
    repoLink: 'https://github.com/FatirGibran/PostureLens'
  },
  {
    id: 'vaultsentinel',
    title: 'VaultSentinel',
    role: 'DevOps & CyberSec',
    badge: '95.8% Coverage',
    status: 'Local Build',
    category: 'cybersec',
    image: '/images/projects/vaultsentinel.jpg',
    demoTab: 'vaultsentinel',
    desc: 'Sistem pemantauan kesehatan perangkat dan otomasi backup terenkripsi offline-first. Menggunakan hashing inkremental SHA-256, enkripsi AES-128 Fernet + PBKDF2, dashboard Claymorphism, serta container Docker.',
    descEn: 'Offline-first local system health monitor and encrypted backup automation. Built with SHA-256 incremental hashing, AES-128 Fernet + PBKDF2 key derivation, Claymorphism dashboard UI, and Docker.',
    highlights: [
      'Dashboard Claymorphism dengan metrik CPU, RAM, dan kapasitas disk real-time',
      'Sentinel Actions Hub: Dry-Run, Incremental Backup, dan Ekspor Audit Sistem',
      'Terminal log streaming terintegrasi dan 95.8% automated test coverage'
    ],
    highlightsEn: [
      'Claymorphism dashboard tracking CPU, RAM, and disk utilization live',
      'Sentinel Actions Hub for Dry-Run, Incremental Backup, and Audit Export',
      'Embedded session log terminal backed by 95.8% PyTest coverage'
    ],
    tech: ['Python 3.10+', 'FastAPI', 'Claymorphism UI', 'AES-128 Fernet', 'PBKDF2', 'Docker'],
    repoLink: 'https://github.com/FatirGibran/kilas-app'
  },
  {
    id: 'vibedoc',
    title: 'VibeDoc',
    role: 'Full-Stack & AI Arch',
    badge: 'Gemini 2.5 Flash',
    status: 'Local Build',
    category: 'fullstack',
    image: '/images/projects/vibedoc.jpg',
    demoTab: 'vibedoc',
    desc: 'Generator dokumen spesifikasi teknis dan arsitektur 7-seksi dari ide produk mentah menggunakan Gemini 2.5 Flash. Dirancang agar ringkas untuk context window AI coding assistant.',
    descEn: 'Technical specification and 7-section architecture generator powered by Gemini 2.5 Flash. Produces structured, token-efficient Markdown specs tailored for AI coding assistants.',
    highlights: [
      'Panel split-view: input konsep & preferensi stack di kiri, streaming spec di kanan',
      'Struktur 7 seksi otomatis termasuk diagram alur Mermaid dan skema database',
      'Shortcut Cmd+Enter dan ekspor Markdown siap salin'
    ],
    highlightsEn: [
      'Split-pane workspace with concept prompt on left and live streaming spec on right',
      'Structured 7-section output including Mermaid diagrams and DB schemas',
      'Cmd+Enter generation shortcut and one-click Markdown export'
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Gemini 2.5 Flash', 'Mermaid.js'],
    repoLink: 'https://github.com/FatirGibran/Vibedoc'
  },
  {
    id: 'salin-gaya-web',
    title: 'Salin Gaya E-Commerce',
    role: 'Lead Developer',
    badge: 'Commercial Platform',
    status: 'Live',
    category: 'fullstack',
    image: '/images/projects/salin-gaya-web.jpg',
    demoTab: 'salin_gaya',
    desc: 'Platform e-commerce thrifting dengan kurasi kualitas gambar berbasis Gemini Flash, verifikasi 2FA WhatsApp OTP (Fonnte), chat C2C real-time, dan pembayaran Midtrans.',
    descEn: 'Curated thrifting e-commerce platform integrating Gemini Flash image quality grading, WhatsApp OTP 2FA (Fonnte), real-time C2C chat, and Midtrans payments.',
    highlights: [
      'Etalase editorial hangat dengan navigasi kategori Fashion, Accessories, Shoes',
      'Kurasi kondisi foto produk otomatis dan chat pembeli-penjual real-time',
      'Checkout terintegrasi Midtrans API dan verifikasi WhatsApp OTP'
    ],
    highlightsEn: [
      'Editorial storefront UI with Fashion, Accessories, and Shoes filtering',
      'Automated product image grading and real-time buyer-seller chat',
      'Midtrans payment gateway and WhatsApp OTP authentication'
    ],
    tech: ['React 18', 'Firebase RTDB', 'Gemini Flash', 'WhatsApp Gateway', 'Midtrans API'],
    repoLink: 'https://github.com/FatirGibran/salin-gaya-web',
    liveLink: 'https://salin-gaya.web.app/'
  },
  {
    id: 'focusync',
    title: 'FocuSync',
    role: 'Product & Full-Stack',
    badge: 'Deep Work PWA',
    status: 'Local Build',
    category: 'fullstack',
    image: '/images/projects/focusync.jpg',
    desc: 'Aplikasi fokus lintas perangkat untuk sesi deep work. Menyinkronkan status kunci layar antara laptop dan ponsel secara real-time melalui QR pairing, Supabase Realtime, dan pembaca PDF bawaan.',
    descEn: 'Cross-device focus web app for deep work sessions. Synchronizes lock state between laptop and phone in real time via QR pairing, Supabase Realtime, and an embedded PDF reader.',
    highlights: [
      'Antarmuka gelap minimalis berlatar grid perspektif untuk mengurangi distraksi',
      'Pairing instan laptop-ponsel via QR Chamber dan sinkronisasi state real-time',
      'Pembaca materi PDF terintegrasi untuk sesi belajar tanpa berpindah tab'
    ],
    highlightsEn: [
      'Minimal dark interface with subtle perspective grid to minimize visual clutter',
      'Instant laptop-to-phone QR pairing with real-time presence sync',
      'Built-in PDF reader for distraction-free study sessions'
    ],
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Supabase Realtime', 'PDF.js'],
    repoLink: 'https://github.com/FatirGibran/FocuSync'
  },
  {
    id: 'perintis',
    title: 'Perintis AI Validator',
    role: 'Full Stack Dev',
    badge: 'UMKM Platform',
    status: 'Local Build',
    category: 'fullstack',
    image: '/images/projects/perintis.jpg',
    desc: 'Platform validasi ide bisnis dan simulasi finansial untuk UMKM Indonesia berbasis FastAPI dan Gemini AI. Menyediakan kalkulator HPP resep, simulasi plafon KUR, pemantau harga pangan, dan peta lokasi Leaflet.',
    descEn: 'Business idea validation and financial simulation platform for Indonesian MSMEs built with FastAPI and Gemini AI. Includes COGS/HPP calculators, KUR loan simulation, food price monitoring, and Leaflet maps.',
    highlights: [
      'Navigasi terpadu: Pantau Harga, Peta Lokasi, Alat Bisnis, Forum, dan Blog',
      'Kalkulator HPP, Break-Even Point (BEP), dan proyeksi ROI otomatis',
      'Analisis kelayakan usaha berbasis data komoditas pangan lokal'
    ],
    highlightsEn: [
      'Unified navigation for Price Monitor, Location Map, Business Tools, and Forum',
      'Automated HPP, Break-Even Point (BEP), and ROI financial calculators',
      'Feasibility analysis grounded in local food commodity pricing'
    ],
    tech: ['React 19', 'FastAPI', 'Gemini AI', 'Tailwind CSS 4', 'Leaflet Map'],
    repoLink: 'https://github.com/marzhendo/Perintis'
  },
  {
    id: 'gumam',
    title: 'Gumam (Voice Journal PWA)',
    role: 'Frontend & AI Dev',
    badge: 'BitsMikro VibeCode 2026',
    status: 'Local Build',
    category: 'fullstack',
    image: '/images/projects/gumam.jpg',
    desc: 'Aplikasi Voice Journal PWA untuk kompetisi BitsMikro Innovative VibeCode 2026. Merekam catatan suara harian lalu mengubahnya menjadi transkrip dan ringkasan terstruktur melalui Gemini API dan Firestore.',
    descEn: 'Voice Journal PWA built for BitsMikro Innovative VibeCode 2026. Records daily voice notes and converts them into structured transcripts and summaries via Gemini API and Firestore.',
    highlights: [
      'Alur onboarding 3-langkah yang tenang dan bebas friksi dengan progress bar',
      'Rekam suara satu ketukan dengan transkripsi dan penataan poin otomatis',
      'Sinkronisasi akun privat berbasis Firebase Auth & Firestore'
    ],
    highlightsEn: [
      'Calm 3-step onboarding flow with clear progress indicator',
      'One-tap voice capture with automated transcription and structuring',
      'Private cloud sync powered by Firebase Auth and Firestore'
    ],
    tech: ['Vite', 'React 18', 'TypeScript', 'Gemini API', 'Firebase Auth', 'Firestore'],
    repoLink: 'https://github.com/FatirGibran'
  },
  {
    id: 'space_unbound',
    title: 'A Space for the Unbound',
    role: 'Frontend Creative',
    badge: 'IT FEST UNW 2026',
    status: 'Local Build',
    category: 'org',
    image: '/images/projects/space_unbound.jpg',
    desc: 'Website showcase interaktif bertema retro 1999 untuk lomba Web Development IT FEST UNW 2026. Menampilkan pemutar Walkman interaktif, mode CRT 90s, transisi Dive Mind, dan Lenis smooth scroll.',
    descEn: 'Interactive 1999 retro-themed showcase built for the IT FEST UNW 2026 Web Development competition. Features an interactive Walkman deck, 90s CRT toggle, Dive Mind transitions, and Lenis smooth scroll.',
    highlights: [
      'Header HUD terinspirasi era 1999 lengkap dengan pemutar Walkman & indikator Dive',
      'Tata letak split-reality dengan kartu polaroid dan toggle filter CRT 90s',
      'Navigasi Karakter, Gameplay, Linimasa, serta galeri trailer interaktif'
    ],
    highlightsEn: [
      '1999-inspired HUD bar with working Walkman audio deck and Dive meter',
      'Split-reality hero composition with polaroid framing and 90s CRT toggle',
      'Dedicated Character, Gameplay, Timeline, and trailer showcase views'
    ],
    tech: ['Next.js 14', 'Tailwind CSS', 'Framer Motion', 'HTML5 Canvas', 'Lenis Scroll'],
    repoLink: 'https://github.com/FatirGibran'
  },
  {
    id: 'hmif_eval',
    title: 'HMIF Executive Portal & Eval',
    role: 'Chairman & Arch',
    badge: 'HMIF 2025/2026',
    status: 'Local Build',
    category: 'org',
    image: '/images/projects/hmif_eval.jpg',
    desc: 'Platform evaluasi kinerja dan papan apresiasi triwulanan anggota pengurus HMIF Telkom University Purwokerto, lengkap dengan pencarian anggota, filter departemen, dan autentikasi NIM.',
    descEn: 'Quarterly evaluation and appreciation portal for HMIF Telkom University Purwokerto board members, featuring member search, department filtering, and NIM-based card access.',
    highlights: [
      'Pencarian cepat anggota & filter lintas 8 departemen Kabinet Astravia',
      'Akses surat apresiasi personal terverifikasi NIM & tanggal lahir',
      'Integrasi sistem persuratan otomatis (WEB_SECRETARY) berbasis Next.js & Supabase'
    ],
    highlightsEn: [
      'Instant member search and filtering across 8 cabinet departments',
      'Verified personal appreciation letters unlocked via NIM and birth date',
      'Integrated with automated document numbering (WEB_SECRETARY)'
    ],
    tech: ['Next.js', 'Supabase Auth & Database', 'Tailwind CSS', 'Document Automation'],
    repoLink: 'https://github.com/FatirGibran/Web_HMIF'
  },
  {
    id: 'exec_board',
    title: 'Executive Board Website',
    role: 'Frontend Dev',
    badge: 'Vercel Deployed',
    status: 'Live',
    category: 'org',
    image: '/images/projects/exec_board.jpg',
    desc: 'Aplikasi web pembuat nomor surat resmi otomatis untuk Executive Board HMIF Telkom University Purwokerto, dengan deteksi bulan Romawi, penomoran berurutan, dan status koneksi Google Drive.',
    descEn: 'Automated official document numbering web app for the HMIF Executive Board at Telkom University Purwokerto, featuring Roman numeral month detection, batch numbering, and Google Drive integration.',
    highlights: [
      'Form generator nomor surat dengan pratinjau format real-time di panel kanan',
      'Deteksi otomatis bulan Romawi, tahun berjalan, dan urutan nomor surat',
      'Indikator status sinkronisasi Google Drive untuk arsip kesekretariatan'
    ],
    highlightsEn: [
      'Split form and live document number preview panel',
      'Automatic Roman numeral month detection and batch sequence generation',
      'Google Drive sync status indicator for secretarial archiving'
    ],
    tech: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Responsive UI'],
    liveLink: 'https://website-executive-board.vercel.app/'
  },
  {
    id: 'fotokitablur',
    title: 'Foto Kita Blur',
    role: 'Vision & Frontend',
    badge: 'AI Gesture Filter',
    status: 'Local Build',
    category: 'ai',
    image: '/images/projects/fotokitablur.jpg',
    desc: 'Filter kamera web interaktif berbasis MediaPipe Hand Tracking yang memicu efek dreamy blur, partikel visual, dan pemutar audio kaset retro saat mendeteksi gestur tangan tertentu.',
    descEn: 'Interactive web camera filter powered by MediaPipe Hand Tracking that triggers dreamy blur, canvas particles, and a retro cassette player upon detecting specific hand gestures.',
    highlights: [
      'Deteksi gestur Peace Sign real-time via MediaPipe Hands di browser',
      'Efek lensa blur sinematik yang tersinkronisasi dengan pemutar audio',
      'Onboarding modal ringkas untuk aktivasi izin kamera & Web Audio'
    ],
    highlightsEn: [
      'Real-time Peace Sign gesture detection in-browser via MediaPipe Hands',
      'Cinematic lens blur synchronized with interactive audio playback',
      'Clean onboarding modal for camera and Web Audio permission flow'
    ],
    tech: ['HTML5 Canvas', 'MediaPipe Hands', 'JavaScript ES6', 'Audio Deck'],
    repoLink: 'https://github.com/FatirGibran'
  },
  {
    id: 'prodi_if',
    title: 'Portal Kurikulum Prodi IF',
    role: 'Frontend Dev',
    badge: 'Campus Portal',
    status: 'Local Build',
    category: 'org',
    image: '/images/projects/prodi_if.jpg',
    desc: 'Portal web informasi Program Studi S1 Teknik Informatika Telkom University Purwokerto yang menyajikan struktur kurikulum, rencana studi semester, dan deskripsi RPS mata kuliah.',
    descEn: 'Academic information portal for the Informatics Engineering department at Telkom University Purwokerto presenting curriculum structure, semester study plans, and course syllabi.',
    highlights: [
      'Tautan cepat ekosistem kampus (i-Gracias, E-Learning, Open Library)',
      'Navigasi terstruktur untuk Akademik, Riset, Berita, dan Kurikulum',
      'Parser data RPS terstruktur per semester untuk mahasiswa baru'
    ],
    highlightsEn: [
      'Quick access bar to campus systems (i-Gracias, E-Learning, Open Library)',
      'Structured navigation for Academics, Research, News, and Curriculum',
      'Structured semester syllabus (RPS) data viewer'
    ],
    tech: ['HTML5', 'CSS3 Custom', 'JavaScript', 'RPS Data Parser'],
    repoLink: 'https://github.com/FatirGibran'
  },
  {
    id: 'el_gestur_v2',
    title: 'el_gestur_v2',
    role: 'Lead Developer',
    badge: 'Computer Vision',
    status: 'Repository',
    category: 'ai',
    demoTab: 'el_gestur',
    desc: 'Asisten presentasi hands-free berbasis YOLOv8 + DeepSORT untuk mengunci pelacakan presenter utama serta MediaPipe Hands untuk 9 kontrol gestur dan perintah suara Bahasa Indonesia.',
    descEn: 'Hands-free presentation controller using YOLOv8 + DeepSORT to lock onto the primary presenter and MediaPipe Hands for 9 gesture commands plus Indonesian voice input.',
    tech: ['Python 3.10', 'YOLOv8', 'DeepSORT', 'MediaPipe', 'Flask', 'AppleScript'],
    repoLink: 'https://github.com/aariffaqiih/el_gestur_v2'
  },
  {
    id: 'fittrack',
    title: 'FitTrack AI Telegram',
    role: 'AI & Backend Bot',
    badge: 'Telegram Bot 24/7',
    status: 'Repository',
    category: 'ai',
    desc: 'Bot Telegram asisten nutrisi dan kebugaran 24/7 dengan basis data kuliner Indonesia, pemindai foto makanan berbasis Vision AI, OCR label nutrisi, dan estimasi kalori latihan MET.',
    descEn: '24/7 Telegram nutrition and fitness assistant featuring an Indonesian food database, Vision AI meal photo scanner, nutrition label OCR, and MET-based calorie estimation.',
    tech: ['Python 3.11+', 'aiogram 3.x', 'Firebase Firestore', 'Vision AI', 'Telegram API'],
    repoLink: 'https://github.com/FatirGibran/Monitoring-Kesehatan'
  },
  {
    id: 'librarypro',
    title: 'LibraryPro Management System',
    role: 'Backend & Arch',
    badge: 'MVC Java Web',
    status: 'Repository',
    category: 'cybersec',
    demoTab: 'library_pro',
    desc: 'Sistem informasi perpustakaan berbasis arsitektur MVC Java Web dengan MySQL relasional, pencarian katalog fuzzy Levenshtein, dan konfigurasi container Docker.',
    descEn: 'MVC Java Web library management system featuring relational MySQL schemas, Levenshtein fuzzy catalog search, and Docker container configuration.',
    tech: ['Java 17', 'Jakarta Servlet', 'JSP 3.1', 'MySQL', 'Docker'],
    repoLink: 'https://github.com/FatirGibran/Library-Pro'
  },
  {
    id: 'smart_finance',
    title: 'smart-student-finance',
    role: 'Lead Developer',
    badge: 'Finance Tracking',
    status: 'Repository',
    category: 'cybersec',
    desc: 'Aplikasi pencatatan keuangan dan target tabungan mahasiswa berbasis JSP & Servlets dengan grafik analitik dan autentikasi multi-akun.',
    descEn: 'Student expense and savings-goal tracking web app built with Java JSP & Servlets, analytics charts, and multi-account authentication.',
    tech: ['Java Web', 'Servlets', 'JSP', 'MySQL', 'JavaScript'],
    repoLink: 'https://github.com/FatirGibran/smart-student-finance'
  },
  {
    id: 'perpus_swing',
    title: 'Perpus (Java Swing Desktop)',
    role: 'Desktop OOP Dev',
    badge: 'Academic Project',
    status: 'Repository',
    category: 'cybersec',
    desc: 'Aplikasi desktop sirkulasi buku perpustakaan berbasis GUI Java Swing yang terhubung langsung ke basis data MySQL lokal.',
    descEn: 'Desktop library circulation application built with Java Swing GUI connected to a local MySQL relational database.',
    tech: ['Java 17', 'Java Swing GUI', 'MySQL Database', 'OOP Architecture'],
    repoLink: 'https://github.com/FatirGibran/Perpus'
  },
  {
    id: 'jarkom_tubes',
    title: 'JARKOM-TUBES (TCP/IP Sockets)',
    role: 'Network Programmer',
    badge: 'Networks Project',
    status: 'Repository',
    category: 'cybersec',
    desc: 'Implementasi socket programming TCP/IP client-server multithreaded dengan Python untuk pertukaran pesan jaringan secara simultan.',
    descEn: 'Multithreaded TCP/IP client-server socket programming implementation in Python for concurrent network message exchange.',
    tech: ['Python Sockets', 'TCP/IP Protocol', 'Client-Server Architecture'],
    repoLink: 'https://github.com/FatirGibran/JARKOM-TUBES'
  },
  {
    id: 'aka',
    title: 'AKA (Analisis Kompleksitas Algoritma)',
    role: 'Algorithmic Dev',
    badge: 'Complexity Benchmark',
    status: 'Repository',
    category: 'cybersec',
    desc: 'Benchmark komparatif kompleksitas waktu dan ruang (Big O) antara implementasi algoritma rekursif dan iteratif pada Python.',
    descEn: 'Comparative time and space complexity benchmark (Big O) evaluating recursive versus iterative algorithms in Python.',
    tech: ['Python', 'Time & Space Complexity', 'Algorithmic Benchmarking'],
    repoLink: 'https://github.com/FatirGibran/AKA'
  },
  {
    id: 'generatics',
    title: 'Generatics 2026 (Debate Platform)',
    role: 'Full-Stack Developer',
    badge: 'Firebase & JWT',
    status: 'Repository',
    category: 'org',
    desc: 'Platform pengundian mosi dan posisi debat Babak I untuk rangkaian GENERATICS 2026 (Teknik Informatika, HMIF, HCCB Telkom University) dengan autentikasi Token Akses dan sesi httpOnly JWT.',
    descEn: 'Debate motion & position draw platform for GENERATICS 2026 (Informatics Engineering, HMIF, HCCB Telkom University) featuring closed token authentication and httpOnly JWT sessions.',
    tech: ['TypeScript', 'Firebase', 'JWT (jose)', 'Access Token Auth'],
    repoLink: 'https://github.com/FatirGibran/Generatics'
  },
  {
    id: 'literax',
    title: 'LiteraX (AI Research Assistant)',
    role: 'AI & Backend Engineer',
    badge: 'pgvector & FastAPI',
    status: 'Repository',
    category: 'ai',
    desc: 'Asisten riset akademik otomatis untuk penemuan, normalisasi, analisis, dan sitasi literatur ilmiah dari SINTA, Scopus, OpenAlex, Semantic Scholar, dan Crossref.',
    descEn: 'AI-powered academic research assistant automating discovery, normalization, analysis, and citation of scientific papers from SINTA, Scopus, OpenAlex, Semantic Scholar, and Crossref.',
    tech: ['Python 3.12+', 'FastAPI', 'aiogram 3.x', 'PostgreSQL + pgvector'],
    repoLink: 'https://github.com/FatirGibran/LiteraX'
  },
  {
    id: 'automation_tele_prodi',
    title: 'Automation Tele Prodi',
    role: 'Automation Engineer',
    badge: 'Editorial Bot',
    status: 'Repository',
    category: 'org',
    desc: 'Sistem otomasi produksi artikel berita dan riset mingguan Program Studi S1 Teknik Informatika Telkom University Purwokerto dengan output HTML Elementor dan metadata Yoast SEO.',
    descEn: 'Weekly editorial and research article automation system for Informatics Engineering at Telkom University Purwokerto producing Elementor-ready HTML and Yoast SEO metadata.',
    tech: ['Python', 'Telegram Bot API', 'HTML/SEO Automation'],
    repoLink: 'https://github.com/FatirGibran/Autimation-Tele-Prodi'
  },
  {
    id: 'webassetify',
    title: 'WebAssetify',
    role: 'Backend & Media Pipeline',
    badge: 'WebP / WebM Bot',
    status: 'Repository',
    category: 'fullstack',
    desc: 'Bot Telegram asinkron untuk harvesting media dari dokumen dan tautan web, optimasi otomatis ke WebP/WebM, pengemasan zip dengan manifest, dan unggah langsung ke Google Drive.',
    descEn: 'Asynchronous Telegram media harvester that ingests documents and links, optimizes images to WebP and videos to WebM, bundles manifests, and uploads to Google Drive.',
    tech: ['Python 3.11', 'python-telegram-bot', 'WebP / WebM', 'Google Drive API'],
    repoLink: 'https://github.com/FatirGibran/WebAssetify'
  },
  {
    id: 'sabarschool',
    title: 'UI Screenshot Extractor (sabarschool)',
    role: 'Tooling & Vision Dev',
    badge: 'Design Reverse-Eng',
    status: 'Repository',
    category: 'ai',
    desc: 'Pipeline ekstraksi struktur UI dari screenshot dengan pemotongan komponen otomatis dan crop_manifest.json untuk analisis desain antarmuka.',
    descEn: 'UI screenshot reverse-engineering pipeline with automatic section/component cropping and structured crop_manifest.json output.',
    tech: ['Python', 'Image Processing', 'Crop Manifest'],
    repoLink: 'https://github.com/FatirGibran/sabarschool'
  },
  {
    id: 'anti_slop',
    title: 'anti-slop (AI Coding Rules)',
    role: 'Author',
    badge: 'Dev Tooling',
    status: 'Repository',
    category: 'fullstack',
    desc: 'Kumpulan aturan dan filter rekayasa perangkat lunak untuk menjaga kode yang dihasilkan AI coding agent tetap ringkas, idiomatis, dan bebas boilerplate berlebihan.',
    descEn: 'Engineering ruleset and quality filter for AI coding agents to keep generated code concise, idiomatic, and free of boilerplate slop.',
    tech: ['JavaScript', 'Agent Rules', 'Code Quality'],
    repoLink: 'https://github.com/FatirGibran/anti-slop'
  },
  {
    id: 'telco_health',
    title: 'Telco-Health Connect',
    role: 'Frontend & UI Architect',
    badge: 'Neumorphism UI',
    status: 'Local Build',
    category: 'fullstack',
    desc: 'Platform single-page yang menghubungkan ekosistem loyalitas pelanggan telekomunikasi dengan layanan kesehatan digital menggunakan desain Pure Neumorphism, efek audio Web Audio API, dan SRE Command Center.',
    descEn: 'Single-page platform bridging telecom subscriber loyalty with digital health services using Pure Neumorphism dual-shadow physics, Web Audio API haptics, and a synchronized SRE Command Center.',
    tech: ['React 19', 'TypeScript', 'Vite', 'Web Audio API', 'Neumorphism UI'],
    repoLink: 'https://github.com/FatirGibran'
  },
  {
    id: 'nusamart_threat_model',
    title: 'NusaMart Threat Modeling',
    role: 'Security Analyst',
    badge: 'STRIDE & AppSec',
    status: 'Repository',
    category: 'cybersec',
    desc: 'Pemodelan ancaman keamanan siber menyeluruh untuk arsitektur e-commerce NusaMart mencakup identifikasi aset, diagram alur data, mitigasi kerentanan, dan laporan audit terstruktur.',
    descEn: 'Comprehensive cybersecurity threat modeling for the NusaMart e-commerce architecture covering asset inventory, data-flow diagrams, vulnerability mitigation, and structured audit documentation.',
    tech: ['Threat Modeling', 'STRIDE', 'Python', 'Security Audit'],
    repoLink: 'https://github.com/FatirGibran/Tugas-2---Threat-Modeling'
  },
  {
    id: 'scopus_analyzer',
    title: 'Scopus Publication Analyzer',
    role: 'Data & Automation Dev',
    badge: 'Academic Analytics',
    status: 'Repository',
    category: 'ai',
    desc: 'Pipeline Python untuk analisis, pencocokan metadata, dan audit rekapitulasi publikasi ilmiah terindeks Scopus program studi ke dalam laporan Excel terstruktur.',
    descEn: 'Python pipeline for resolving, matching metadata, and auditing Scopus-indexed academic publications into structured Excel recap reports.',
    tech: ['Python', 'JSON Metadata', 'Excel Automation', 'Data Audit'],
    repoLink: 'https://github.com/FatirGibran'
  },
  {
    id: 'portfolio_web',
    title: 'Personal Portfolio (fatirgibran.my.id)',
    role: 'Lead Developer',
    badge: 'Current Site',
    status: 'Live',
    category: 'fullstack',
    desc: 'Situs portofolio personal berbasis React, Vite, dan Tailwind CSS yang mendokumentasikan proyek, arsitektur sistem, dan hasil tangkapan antarmuka UI/UX.',
    descEn: 'Personal portfolio built with React, Vite, and Tailwind CSS documenting software projects, system architectures, and UI/UX captures.',
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Firebase Hosting'],
    repoLink: 'https://github.com/FatirGibran/Portofolio',
    liveLink: 'https://fatirgibran.my.id/'
  }
]);
