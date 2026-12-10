/**
 * Technical Capability Matrix & Architecture Stack Data
 * Updated to reflect active 2026 engineering projects.
 */
export const SKILL_ITEMS = Object.freeze([
  {
    groupKey: 'groupAI',
    skills: [
      { name: 'MediaPipe WASM & WebGL', badge: 'On-Device', context: 'Inferensi pose & gestur 33-titik real-time tanpa upload server (PostureLens, el_gestur_v2)' },
      { name: 'PostgreSQL pgvector & Research AI', badge: 'Semantic Search', context: 'Pencarian & normalisasi literatur ilmiah SINTA, Scopus, dan OpenAlex (LiteraX)' },
      { name: 'YOLOv8 & UI Reverse-Engineering', badge: 'Computer Vision', context: 'Pelacakan objek lokal & ekstraksi komponen antarmuka otomatis (sabarschool)' },
      { name: 'Gemini 2.5 Flash & Agent Rules', badge: 'LLM Integration', context: 'Structured spec generation dan filter kualitas kode AI agent (VibeDoc, anti-slop)' },
    ]
  },
  {
    groupKey: 'groupWeb',
    skills: [
      { name: 'Next.js 15 & React 19', badge: 'Production', context: 'App Router, Neumorphism UI, dan web interaktif performa tinggi (Telco-Health, VibeDoc)' },
      { name: 'TypeScript & Tailwind CSS', badge: 'Design System', context: 'Strong typing, design tokens konsisten, dan autentikasi token tertutup (Generatics 2026)' },
      { name: 'Python FastAPI & aiogram 3.x', badge: 'Backend & Bots', context: 'Async APIs, Telegram editorial & media pipeline bots (LiteraX, WebAssetify, Tele Prodi)' },
      { name: 'Go / Golang & Firebase / Supabase', badge: 'Realtime & Cloud', context: 'Backend microservices, httpOnly JWT sessions, Firestore, dan WebSocket sync' },
    ]
  },
  {
    groupKey: 'groupSec',
    skills: [
      { name: 'Threat Modeling & AppSec', badge: 'Security Audit', context: 'Analisis ancaman STRIDE, DFD, dan mitigasi kerentanan sistem (NusaMart Threat Model)' },
      { name: 'Offline-First Cryptography', badge: 'Local Security', context: 'AES-128 Fernet & derivasi kunci PBKDF2 serta hashing SHA-256 (VaultSentinel)' },
      { name: 'Docker & CI/CD Pipelines', badge: 'DevOps', context: 'Multi-stage container builds, GitHub Actions, dan Firebase Hosting deployment' },
      { name: 'Socket Programming & TCP/IP', badge: 'Networking', context: 'Socket duplex client-server dan transmisi paket jaringan konkuren' },
    ]
  },
  {
    groupKey: 'groupLead',
    skills: [
      { name: 'Editorial & Academic Automation', badge: 'Prodi & Riset', context: 'Otomasi artikel SEO Prodi IF & audit rekapitulasi publikasi Scopus' },
      { name: 'Test-Driven Development', badge: 'Quality Assurance', context: '95.8% automated test coverage menggunakan Pytest & Vitest' },
      { name: 'System Architecture & PRD', badge: 'Engineering', context: 'Penyusunan spesifikasi teknis modular, ERD, dan standar API' },
      { name: 'Informatics Student (TUP)', badge: 'Telkom University', context: 'S1 Teknik Informatika — aktif membangun sistem produksi dan riset terapan' },
    ]
  }
]);
