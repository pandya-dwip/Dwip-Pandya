import { useState, useEffect } from 'react';
import { motion as framerMotion } from 'framer-motion';
import { Network, Smartphone, Folder, Star, Sparkles, Activity, TrendingUp, Clock, FileText, Command, LayoutGrid, Wallet, MapPin, Search, Database, RefreshCw, CheckCircle2, ArrowRight, Layers, Cloud, Lock, Moon, Sun, ShieldCheck, KeyRound, Eye, Copy, Image, Globe, Calendar, Camera, Bell, Repeat, Flame, RotateCcw } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';

type ProjectTab = 'qa' | 'applications' | 'chrome-extensions';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  bullets: string[];
  github?: string;
  visual: 'dashboard' | 'telemetry' | 'mobile' | 'browser' | 'api' | 'nuvio' | 'notes' | 'kanban' | 'finance' | 'places' | 'orbit' | 'vault' | 'nestory' | 'taskflow' | 'bead';
  tab: ProjectTab | ProjectTab[];
}

const TABS: { id: ProjectTab; label: string }[] = [
  { id: 'qa', label: 'QA' },
  { id: 'applications', label: 'Applications' },
  { id: 'chrome-extensions', label: 'Chrome Extensions' },
];

const projects: Project[] = [
  {
    id: 11,
    title: 'Nuvora Enterprise CI/CD Pipeline',
    category: 'GitHub Actions, Playwright E2E, Self-Healing Rollback Engine',
    description: 'Engineered an enterprise-grade CI/CD pipeline featuring a 3-stage sequential quality gate (ESLint static analysis, Vite compilation, 53 Playwright E2E browser tests) with an autonomous self-healing rollback engine for zero-downtime Vercel production deployment.',
    bullets: [
      'Designed a 3-stage quality gate enforcing ESLint static code analysis, Vite build compilation, and 53 Playwright E2E browser test scenarios.',
      'Implemented an 80% passing boundary metric evaluator that halts the pipeline and blocks Vercel deployment if test compliance drops below 80.00%.',
      'Engineered an autonomous self-healing rollback engine using GitHub Actions & GitHub CLI (`gh workflow run`) that automatically reverts broken commits on main (`git revert HEAD`), restores clean code, and re-dispatches pipeline runs without human intervention.'
    ],
    tech: ['GitHub Actions', 'Playwright', 'Node.js', 'Vite', 'Vercel', 'CI/CD', 'ESLint', 'TypeScript'],
    github: 'https://github.com/pandya-dwip/Nuvora',
    visual: 'browser',
    tab: 'qa',
  },
  {
    id: 1,
    title: 'Custom Test Execution & Reporting Platform',
    category: 'Internal Tool — Vite, ExcelJS, Chart.js, Google Sheets API',
    description: 'Designed and developed a custom internal test execution and reporting platform to streamline QA reporting processes. The solution eliminated manual spreadsheet-based reporting efforts and introduced centralized historical test run tracking and comparison capabilities.',
    bullets: [
      'Provided the QA team with a centralized live dashboard displaying test execution results, pass rates, failure trends, and module-wise severity analysis.',
      'Implemented automated Excel and Google Sheets export functionality, generating structured multi-sheet reports with a single click.',
      'Configured execution log tracking for 80+ test cases, enabling efficient comparison and analysis across multiple test cycles.'
    ],
    tech: ['Vite', 'React', 'ExcelJS', 'Tailwind CSS'],
    github: 'https://github.com/pandya-dwip/qa-report-generator',
    visual: 'dashboard',
    tab: 'qa',
  },
  {
    id: 8,
    title: 'Clair',
    category: 'Chrome Extension (MV3) — Supabase Cloud Sync, Jira QA Automation & Project Tracker',
    description: 'A cloud-synced Chrome extension (MV3) uniting SQLite (Wasm) offline resilience with Supabase PostgreSQL & Google OAuth, automated Jira QA pipelines, interactive Gantt timelines, and 3-tier test case management.',
    bullets: [
      'Integrated Supabase Auth (Google PKCE OAuth & Email) with a 14-table RLS PostgreSQL sync engine featuring FNV-1a incremental hashing, LWW conflict resolution, and Guest Mode migration over SQLite (Wasm) + IndexedDB.',
      'Automated QA operations with scheduled Jira Cloud syncs generating consolidated QA tasks, in-task Verified/Reopen/Still-Open checklists with screenshot attachments, real-time 30s change notifications, and weekly QA reports.',
      'Built an end-to-end release & QA workspace with Kanban boards, Gantt timelines, auto-synced Release Points, 3-tier test case management, a > Command Palette, and an interactive onboarding tour.'
    ],
    tech: ['JavaScript', 'Chrome Extension MV3', 'Supabase & PostgreSQL', 'Google OAuth (PKCE)', 'SQLite (Wasm)', 'Jira Cloud API', 'Chart.js', 'ExcelJS'],
    github: 'https://github.com/pandya-dwip/project-extension',
    visual: 'kanban',
    tab: ['qa', 'chrome-extensions'],
  },
  {
    id: 2,
    title: 'RTU Sensor Data Monitoring & Automation System',
    category: 'Python Automation + Real-Time Dashboard',
    description: 'Developed a real-time automation system using Python to monitor live IoT sensor data from a web dashboard.',
    bullets: [
      'Designed a time-based polling and change-detection mechanism using timestamp comparison.',
      'Implemented a listener-based architecture to capture and log dynamic sensor data into structured JSON format.',
      'Enabled configurable test durations and dynamic sensor selections to reduce manual monitoring effort.'
    ],
    tech: ['Python', 'PyTest', 'MQTT', 'CSV'],
    github: 'https://github.com/pandya-dwip/RTU-Monitoring',
    visual: 'telemetry',
    tab: 'qa',
  },
  {
    id: 3,
    title: 'CIMTrack Mobile Application Automation Suite',
    category: 'Flutter integration_test + E2E Automation',
    description: 'Developed end-to-end mobile automation using Flutter integration_test for critical workflows and regression testing across Android and iOS.',
    bullets: [
      'Automated authentication, CRUD operations, history validation, and role-based workflows across application modules.',
      'Implemented Page Object Model (POM) architecture with centralized locators and modular automation utilities.',
      'Improved test stability using optimized wait strategies, GetIt dependency reset handling, and resilient assertions.'
    ],
    tech: ['Flutter', 'Dart', 'Integration Test', 'GetIt'],
    visual: 'mobile',
    tab: 'qa',
  },
  {
    id: 4,
    title: 'GSOS Web Application Automation',
    category: 'Playwright Automation Framework (JS/TS)',
    description: 'Designed and implemented a Playwright automation framework using Page Object Model (POM) with JavaScript.',
    bullets: [
      'Designed Page Object Model (POM) with JavaScript for type safety and improved maintainability.',
      'Implemented session handling to persist authentication state across test runs, reducing overall suite execution time.',
      'Handled dynamic elements using parameterized locators and flexible selectors for reliable cross-run stability.'
    ],
    tech: ['Playwright', 'TypeScript', 'JavaScript', 'Page Object Model'],
    visual: 'browser',
    tab: 'qa',
  },
  {
    id: 5,
    title: 'API Testing & Automation',
    category: 'Postman + JavaScript',
    description: 'Designed and executed API test suites using Postman collections for CRUD operations across multiple service endpoints.',
    bullets: [
      'Automated API validation using JavaScript pre-request and test scripts for token handling and chained requests.',
      'Validated authentication flows including token-based authorization and session handling.',
      'Performed response, schema, and business logic validation with status code and error checks.'
    ],
    tech: ['Postman', 'JavaScript', 'Newman', 'REST APIs'],
    visual: 'api',
    tab: 'qa',
  },
  {
    id: 14,
    title: 'Nestory',
    category: 'Mobile Application — Flutter, Drift (SQLite), Google Calendar Sync',
    description: 'An offline-first personal memory vault and calendar companion for Android built with Flutter, Material 3, and Drift (SQLite), styled in a custom Obsidian Ethereal monochrome glassmorphism design language.',
    bullets: [
      'Enforced physical database isolation between personal memories (nestory.sqlite) and cloud-synced events (calendar_cache.sqlite), enabling zero-leakage two-way Google Calendar delta sync with an offline outbox and HTTP 410/412 recovery.',
      'Built an infinite 100+ year rolling calendar displaying photo memory covers alongside a unified Day Agenda sheet, flexible photo framing modes (Fill, Fit, Landscape, Portrait), full-text search, and lossless .zip vault backup/restore.',
      'Backed by automated unit, repository, and widget tests covering schema migrations, idempotent base32hex mutation IDs, outbox persistence, and reactive cache consistency.'
    ],
    tech: ['Flutter', 'Dart', 'Drift (SQLite)', 'Material 3', 'Google Calendar API', 'Obsidian Ethereal UI'],
    visual: 'nestory',
    tab: 'applications',
  },
  {
    id: 15,
    title: 'TaskFlow',
    category: 'Mobile Application — Flutter, SQLite (sqflite), Provider, Material 3',
    description: 'A local-first personal task management mobile application built with Flutter, SQLite, and Material 3 featuring a recurring tasks engine, 110+ dynamic accent themes, device reminder & overdue notifications, and local SHA-256 authentication.',
    bullets: [
      'Engineered a Recurring Tasks Engine (Daily, Weekdays, Weekly, Monthly, Yearly, Custom) with month-end/leap-year clamping and automatic next-occurrence spawning, paired with undoable SnackBars and swipe-down modal forms.',
      'Implemented exact-alarm reminders and automated overdue notifications (flutter_local_notifications), real-time multi-taxonomy search/sorting, a collapsible Calendar accordion, and 110+ searchable accent color themes.',
      'Secured with salted SHA-256 local authentication, customizable Priority/Category/Status reordering, and automated unit, SQLite FFI integration, and widget tests.'
    ],
    tech: ['Flutter', 'Dart', 'SQLite (sqflite)', 'Provider', 'Material 3', 'Local Notifications', 'SHA-256'],
    visual: 'taskflow',
    tab: 'applications',
  },
  {
    id: 10,
    title: 'Expense Manager',
    category: 'Mobile Application — Flutter, Drift (SQLite), Provider',
    description: 'Designed and developed a modern offline-first personal finance management application with multi-account support, advanced budgeting, analytics, customizable themes, secure local storage, and comprehensive financial tracking.',
    bullets: [
      'Built a complete personal finance ecosystem featuring multi-account wallet management, income, expense and transfer tracking, budget planning, financial health scoring, interactive analytics, and customizable category management.',
      'Implemented a robust offline architecture using Drift (SQLite) with CSV export, database backup & restore, PIN authentication, profile management, world currency support, and secure on-device data storage.',
      'Developed a premium Material 3 interface with dynamic accent color customization, dark/light themes, interactive charts, advanced transaction filtering, and responsive state management using Provider.'
    ],
    tech: ['Flutter', 'Dart', 'Drift (SQLite)', 'Provider', 'Material 3', 'fl_chart', 'SharedPreferences', 'Google Fonts'],
    github: 'https://github.com/pandya-dwip/expense_manager',
    visual: 'finance',
    tab: 'applications',
  },
  {
    id: 6,
    title: 'Nuvio',
    category: 'Flutter (Dart) — Premium Notes App',
    description: 'A premium minimalist notes app designed to help you capture ideas, organize thoughts, and structure your life with elegance and ease. Nuvio is 100% offline — your data never leaves your device.',
    bullets: [
      'Rich block-based note editor supporting text, checklists, quotes, images, files, and 50 premium accent colors.',
      'Nested folder structure with custom color selections, pinned folders/notes, and dedicated favorite views.',
      'Offline data management: backup export/import, local manual/automated backup scheduling, and restore history.'
    ],
    tech: ['Flutter', 'Dart', 'Riverpod', 'SharedPreferences', 'Path Provider'],
    github: 'https://github.com/pandya-dwip/nuvio',
    visual: 'nuvio',
    tab: 'applications',
  },
  {
    id: 7,
    title: 'StickyNote',
    category: 'Chrome Extension — Manifest V3, Offline-First Productivity Workspace',
    description: 'Designed and developed a feature-rich offline-first Chrome extension for note-taking and productivity with a modern glassmorphism interface, dual-layout workspace, interactive Markdown editor, integrated fake data generator, and privacy-focused local storage.',
    bullets: [
      'Built a responsive dual-layout experience (Launcher & Workspace) with document management, favorites, templates, archive, trash, drag-and-drop organization, and a Raycast-inspired Command Palette.',
      'Implemented a real-time Markdown editor with live preview, synchronized interactive checklists, smart list continuation, autosave, comprehensive keyboard shortcuts, and customizable themes and typography.',
      'Developed an offline Fake Data Generator, JSON backup & restore, storage usage tracker, and a secure Manifest V3 architecture with zero external dependencies to ensure complete user privacy.'
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Chrome Extension Manifest V3', 'Chrome Storage API', 'Markdown', 'Lucide Icons'],
    github: 'https://github.com/pandya-dwip/Sticky-notes',
    visual: 'notes',
    tab: 'chrome-extensions',
  },
  {
    id: 12,
    title: 'Orbit UI',
    category: 'Chrome Extension (MV3) — Local-First New Tab OS & Productivity Workspace',
    description: 'A modular Chrome Extension (MV3) replacing the New Tab page with a frosted glassmorphism workspace featuring a live lock screen, dynamic Unsplash theme engine, multi-engine search, calendar & floating task dock, rich-text notepad, Polaroid memory board, and browser-wide dark mode.',
    bullets: [
      'Engineered a zero-build ES2020+ architecture that lazy-loads heavy workspaces after first paint, pairing a Shift+L lock screen with 23 weighted Unsplash categories, A/B crossfades, blur-to-HD loading, and 20-min rate-limit cache protection.',
      'Built an offline productivity suite with Month/Week/Day Calendar, a draggable Task Dock, a nested rich-text Notepad (1s auto-save, checklists, tables), Polaroid Memory Lane (5 MB local uploads), and a 21-app Google launcher + Bookmark dock.',
      'Implemented real-time Global Dark Mode across all open browser tabs via an MV3 service worker and document_start DarkReader content script broadcast backed by localStorage and chrome.storage.local.'
    ],
    tech: ['JavaScript (ES2020+)', 'HTML5', 'CSS3', 'Chrome Extension MV3', 'Unsplash API', 'DarkReader', 'Chrome Bookmarks & Storage'],
    visual: 'orbit',
    tab: 'chrome-extensions',
  },
  {
    id: 13,
    title: 'LockVault',
    category: 'Chrome Extension (MV3) — Local-First Credential Vault, Auto-Capture & Autofill',
    description: 'A local-first Chrome Extension (MV3) credential and notes workspace featuring a 6-theme × Light/Dark glassmorphism system, 6 interchangeable card density layouts, cryptographic password generation, login auto-capture, and React-safe in-page autofill.',
    bullets: [
      'Built a zero-flash 6-theme × Light/Dark design system (theme-init.js + dynamic Google Fonts) and 6 full-width vault layouts (Modern, Compact, Split Panel, List Table, Focused Security, Expandable Accordion) synced in real time to content scripts.',
      'Developed login auto-capture (save-popup.js) and a draggable SPA-compatible autofill widget (autofill.js) using exact-URL matching, native input prototype setters, and MutationObserver tracking.',
      'Implemented Master Password lock with privacy blur, crypto.getRandomValues() password generator (8–32 chars) with 4-tier strength meter, Global Find & Replace, auto-saving Notes, Trash recovery, .log audit export, and JSON backup.'
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Chrome Extension MV3', 'Web Crypto API', 'Content Scripts', 'Chrome Storage API'],
    visual: 'vault',
    tab: 'chrome-extensions',
  },
  {
    id: 9,
    title: 'GoNext',
    category: 'Mobile Application — Flutter, Riverpod, Hive',
    description: 'Designed and developed an offline-first Flutter application for organizing and managing favorite restaurants, shopping destinations, and travel locations with integrated maps, local storage, and privacy-focused architecture.',
    bullets: [
      'Built a unified dashboard featuring intelligent search, categorized directories, overview analytics, recent activity, and wishlist previews for restaurants, clothing stores, and travel destinations.',
      'Implemented complete CRUD functionality with Hive local database, Google Maps integration, reverse geocoding, GPS location retrieval, photo management, and one-tap navigation to saved places.',
      'Developed a modern, privacy-first architecture using Riverpod, GoRouter, and modular feature-based design with responsive UI, offline persistence, customizable themes, and zero cloud dependency.'
    ],
    tech: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'GoRouter', 'Google Maps Flutter', 'Geolocator', 'Geocoding'],
    github: 'https://github.com/pandya-dwip/gonext',
    visual: 'places',
    tab: 'applications',
  },
  {
    id: 16,
    title: 'Bead Tracker',
    category: 'Mobile Application — Flutter, Isar NoSQL, Riverpod, GoRouter',
    description: 'An offline-first Flutter application for spiritual practitioners to track Japa (mantra repetition) counts using traditional 108-bead malas, featuring a 24-hour haptic counter, streak analytics, and a heatmap calendar.',
    bullets: [
      'Built an interactive 0 → 108 touch ring counter with haptic feedback, automatic mala completion & 24-hour midnight rollover, quick -1 bead / reset safeguards, and live multi-screen Riverpod sync.',
      'Designed a practice dashboard with an animated lifetime progress ring, consecutive day streak counter, completion date prediction engine, and 7-day fl_chart trend visualizations.',
      'Implemented an embedded Isar NoSQL persistence layer with heatmap calendar session editing, bi-directional 1:108 Mala-to-Mantra goal settings, Material 3 themes, and JSON backup/restore.'
    ],
    tech: ['Flutter', 'Dart', 'Isar NoSQL', 'Riverpod', 'GoRouter', 'fl_chart', 'table_calendar', 'Material 3'],
    github: 'https://github.com/pandya-dwip/bead_tracker',
    visual: 'bead',
    tab: 'applications',
  },
];

const TEST_NAMES = [
  'auth_service.spec.ts',
  'payment_gateway.spec.ts',
  'api_endpoint_polling.spec.ts',
  'db_connection_pool.spec.ts',
  'user_profile_edit.spec.ts',
  'signup_validation.spec.ts',
  'cart_checkout_flow.spec.ts',
  'admin_stats_fetch.spec.ts',
  'notification_trigger.spec.ts',
  'search_indexing.spec.ts',
  'file_upload_s3.spec.ts',
  'security_headers_check.spec.ts'
];

function DashboardMockup() {
  const [passRate, setPassRate] = useState(99.2);
  const [duration, setDuration] = useState(8.2);
  const [cycle, setCycle] = useState(4812);
  const [tests, setTests] = useState([
    { name: 'auth_service.spec.ts', time: '142ms', status: 'Pass' },
    { name: 'payment_gateway.spec.ts', time: '894ms', status: 'Pass' },
    { name: 'api_endpoint_polling.spec.ts', time: '12ms', status: 'Pass' },
    { name: 'db_connection_pool.spec.ts', time: '---', status: 'Running' },
  ]);

  // Fast subtle numbers updater
  useEffect(() => {
    const interval = setInterval(() => {
      setPassRate((prev) => {
        const val = prev + (Math.random() > 0.6 ? 0.05 : -0.05);
        return Math.min(100, Math.max(98.5, Math.round(val * 100) / 100));
      });
      setDuration((prev) => Math.round((prev + 0.02) * 100) / 100);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  // Rolling test cases updater
  useEffect(() => {
    let testIndex = 4;
    const interval = setInterval(() => {
      setTests((prev) => {
        const updated = prev.map((t) => {
          if (t.status === 'Running') {
            const timeVal = Math.floor(50 + Math.random() * 850);
            return { ...t, time: `${timeVal}ms`, status: 'Pass' };
          }
          return t;
        });

        const nextTestName = TEST_NAMES[testIndex % TEST_NAMES.length];
        testIndex++;

        const nextList = [...updated, { name: nextTestName, time: '---', status: 'Running' }];
        if (nextList.length > 4) {
          nextList.shift();
        }
        return nextList;
      });

      setCycle((c) => c + 1);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-xl p-3 sm:p-4 text-slate-300 flex flex-col gap-3 overflow-hidden shadow-2xl relative select-none">
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2 text-left">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-success"></span>
          </span>
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono">Run Dashboard v2.4</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
          <Clock size={10} className="text-brand-primary animate-pulse" />
          <span>Cycle: #{cycle}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[48px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Pass Rate</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-xs font-black text-brand-success font-mono">{passRate}%</span>
            <TrendingUp size={10} className="text-brand-success" />
          </div>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[48px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Duration</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-xs font-black text-brand-primary font-mono">{duration}m</span>
            <Activity size={10} className="text-brand-primary" />
          </div>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[48px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Modules</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-xs font-black text-brand-accent font-mono">6 / 6</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
          </div>
        </div>
      </div>

      <div className="flex-grow bg-slate-900/40 rounded-lg border border-slate-900 p-2 flex flex-col justify-between h-[85px] text-left">
        <div className="flex justify-between items-center text-[7px] text-slate-500 uppercase font-mono">
          <span>Execution Waveform</span>
          <span className="text-brand-success flex items-center gap-1">
            <span className="w-1 h-1 bg-brand-success rounded-full animate-ping" />
            Live Polling
          </span>
        </div>
        <div className="h-10 w-full relative pt-1 overflow-hidden">
          <svg className="w-full h-full overflow-hidden" viewBox="0 0 100 30" preserveAspectRatio="none">
            <line x1="0" y1="5" x2="100" y2="5" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            <line x1="0" y1="15" x2="100" y2="15" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

            {/* Animated Wave 1 (Secondary Background Wave - slower) */}
            <g>
              <path
                d="M 0 15 C 15 28, 20 2, 35 15 S 55 28, 70 15 S 85 2, 100 15 C 115 28, 120 2, 135 15 S 155 28, 170 15 S 185 2, 200 15"
                fill="none"
                stroke="rgba(139, 92, 246, 0.15)"
                strokeWidth="1.0"
                strokeLinecap="round"
              />
              <path
                d="M 0 15 C 15 28, 20 2, 35 15 S 55 28, 70 15 S 85 2, 100 15 C 115 28, 120 2, 135 15 S 155 28, 170 15 S 185 2, 200 15 L 200 30 L 0 30 Z"
                fill="url(#secondaryAreaGlow)"
              />
              <animateTransform
                attributeName="transform"
                type="translate"
                from="0 0"
                to="-100 0"
                dur="8s"
                repeatCount="indefinite"
              />
            </g>

            {/* Animated Wave 2 (Primary Glowing Wave) */}
            <g>
              <path
                d="M 0 20 C 10 5, 15 25, 25 15 S 40 5, 50 18 S 65 25, 75 12 S 90 8, 100 20 C 110 5, 115 25, 125 15 S 140 5, 150 18 S 165 25, 175 12 S 190 8, 200 20"
                fill="none"
                stroke="url(#primaryGlow)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M 0 20 C 10 5, 15 25, 25 15 S 40 5, 50 18 S 65 25, 75 12 S 90 8, 100 20 C 110 5, 115 25, 125 15 S 140 5, 150 18 S 165 25, 175 12 S 190 8, 200 20 L 200 30 L 0 30 Z"
                fill="url(#primaryAreaGlow)"
              />

              <animateTransform
                attributeName="transform"
                type="translate"
                from="0 0"
                to="-100 0"
                dur="4s"
                repeatCount="indefinite"
              />
            </g>

            <defs>
              <linearGradient id="primaryGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgb(59, 130, 246)" />
                <stop offset="50%" stopColor="rgb(139, 92, 246)" />
                <stop offset="100%" stopColor="rgb(20, 184, 166)" />
              </linearGradient>
              <linearGradient id="primaryAreaGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
              </linearGradient>
              <linearGradient id="secondaryAreaGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.08)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="space-y-1 text-[8px] bg-slate-900/60 p-2 sm:p-2.5 rounded-lg border border-slate-800/80">
        <div className="flex justify-between items-center pb-1 border-b border-slate-800/50 text-[7px] text-slate-500 font-bold uppercase font-mono text-left">
          <span>Test Suite Target</span>
          <span>Response</span>
          <span>Status</span>
        </div>
        {tests.map((t, idx) => (
          <div key={idx} className="flex justify-between items-center text-slate-300 text-left py-0.5 border-b border-slate-800/20 last:border-none animate-fadeIn">
            <span className="font-mono truncate max-w-[130px]">{t.name}</span>
            <span className="font-mono text-slate-500">{t.time}</span>
            {t.status === 'Running' ? (
              <span className="px-1 py-0.5 rounded bg-brand-primary/10 text-brand-primary font-extrabold uppercase text-[6px] flex items-center gap-0.5 animate-pulse">
                <span className="w-1 h-1 rounded-full bg-brand-primary animate-ping" />
                RUN
              </span>
            ) : (
              <span className="px-1 py-0.5 rounded bg-brand-success/10 text-brand-success font-extrabold uppercase text-[6px]">
                PASS
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const MODBUS_LOG_TEMPLATES = [
  'POLLING_OK: read registers 40001-40003',
  'JSON_DUMP: serialized sensor_logs.json',
  'CSV_EXPORTER: appends telemetry data row',
  'MODBUS_CLIENT: transaction complete',
  'RTU_DATA_POLL: timestamp verified',
  'TCP_CONNECT: socket connection established',
  'MODBUS_WRITE: coils 00001-00004 reset',
  'POLLING_OK: read coil status (0x01)',
  'JSON_DUMP: auto-saved backup snapshot',
  'CSV_EXPORTER: live sync success',
];

function TelemetryMockup() {
  const [temp, setTemp] = useState(24.5);
  const [humidity, setHumidity] = useState(58.2);
  const [logs, setLogs] = useState([
    { time: '11:09:12', msg: 'POLLING_OK: registers 40001-40003 read success' },
    { time: '11:09:22', msg: 'JSON_DUMP: serialized sensor_logs.json (102 bytes)' },
    { time: '11:09:32', msg: 'CSV_EXPORTER: live sync to rtu_sensor_logs.csv' },
  ]);

  // Fast temp/humidity fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setTemp((prev) => {
        const diff = (Math.random() * 0.2 - 0.1);
        return Math.round((prev + diff) * 10) / 10;
      });
      setHumidity((prev) => {
        const diff = (Math.random() * 0.4 - 0.2);
        return Math.round((prev + diff) * 10) / 10;
      });
    }, 700);
    return () => clearInterval(interval);
  }, []);

  // Modbus transaction log rolling updater
  useEffect(() => {
    let logIndex = 0;
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      const nextMsg = MODBUS_LOG_TEMPLATES[logIndex % MODBUS_LOG_TEMPLATES.length];
      logIndex++;

      setLogs((prev) => {
        const nextList = [...prev, { time: timeStr, msg: nextMsg }];
        if (nextList.length > 3) {
          nextList.shift();
        }
        return nextList;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-xl p-3 sm:p-4 text-slate-300 flex flex-col gap-3 overflow-hidden shadow-2xl relative select-none">
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono">Device: RTU-AHM-01</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span>Modbus Active</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3 flex-grow items-stretch">
        <div className="col-span-2 flex flex-col justify-between gap-1.5 text-left">
          <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-center h-[36px]">
            <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Temperature</span>
            <span className="text-[10px] font-black text-amber-400 font-mono mt-0.5">{temp} °C</span>
          </div>
          <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-center h-[36px]">
            <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Humidity</span>
            <span className="text-[10px] font-black text-sky-400 font-mono mt-0.5">{humidity} %</span>
          </div>
          <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-center h-[36px]">
            <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Modbus Address</span>
            <span className="text-[8px] font-extrabold text-slate-400 font-mono mt-0.5 truncate">40001 (Hold Reg)</span>
          </div>
        </div>

        <div className="col-span-3 bg-slate-900/40 rounded-lg border border-slate-900/80 p-2 flex flex-col justify-between text-left overflow-hidden">
          <div className="flex justify-between items-center text-[7px] text-slate-500 font-mono">
            <span>Modbus Polling Wave</span>
            <span className="text-amber-500 flex items-center gap-1 animate-pulse">
              <span>●</span> Scanning
            </span>
          </div>
          <div className="h-14 w-full relative pt-1 overflow-hidden">
            <svg className="w-full h-full overflow-hidden" viewBox="0 0 100 30" preserveAspectRatio="none">
              <line x1="0" y1="15" x2="100" y2="15" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

              <g>
                <path
                  d="M 0 15 L 10 15 L 10 5 L 12 5 L 12 15 L 25 15 L 25 22 L 27 22 L 27 15 L 40 15 L 40 8 L 42 8 L 42 15 L 55 15 L 55 5 L 57 5 L 57 15 L 70 15 L 70 25 L 72 25 L 72 15 L 85 15 L 85 10 L 87 10 L 87 15 L 100 15 L 110 15 L 110 5 L 112 5 L 112 15 L 125 15 L 125 22 L 127 22 L 127 15 L 140 15 L 140 8 L 142 8 L 142 15 L 155 15 L 155 5 L 157 5 L 157 15 L 170 15 L 170 25 L 172 25 L 172 15 L 185 15 L 185 10 L 187 10 L 187 15 L 200 15"
                  fill="none"
                  stroke="rgb(245, 158, 11)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 0 15 L 10 15 L 10 5 L 12 5 L 12 15 L 25 15 L 25 22 L 27 22 L 27 15 L 40 15 L 40 8 L 42 8 L 42 15 L 55 15 L 55 5 L 57 5 L 57 15 L 70 15 L 70 25 L 72 25 L 72 15 L 85 15 L 85 10 L 87 10 L 87 15 L 100 15 L 110 15 L 110 5 L 112 5 L 112 15 L 125 15 L 125 22 L 127 22 L 127 15 L 140 15 L 140 8 L 142 8 L 142 15 L 155 15 L 155 5 L 157 5 L 157 15 L 170 15 L 170 25 L 172 25 L 172 15 L 185 15 L 185 10 L 187 10 L 187 15 L 200 15 L 200 30 L 0 30 Z"
                  fill="rgba(245, 158, 11, 0.04)"
                />

                <animateTransform
                  attributeName="transform"
                  type="translate"
                  from="0 0"
                  to="-100 0"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/60 p-2 sm:p-2.5 rounded-lg border border-slate-800/80 font-mono text-[7px] space-y-1 text-left min-h-[55px]">
        <div className="text-slate-500 pb-1 border-b border-slate-800/50 uppercase tracking-widest text-[6px] font-bold">Modbus Transactions</div>
        {logs.map((log, idx) => (
          <div key={idx} className="flex items-center gap-1 text-slate-350 py-0.5 border-b border-slate-800/10 last:border-none animate-fadeIn">
            <span className="text-amber-500 select-none">&gt;</span>
            <span className="text-slate-500">[{log.time}]</span>
            <span className="truncate">{log.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileMockup() {
  const [currentTest, setCurrentTest] = useState('auth_flow');
  const [status, setStatus] = useState<'running' | 'passed'>('running');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    'Initializing driver...',
    'Launching CIMTrack App...',
  ]);

  const testSteps = [
    { name: 'auth_flow', desc: 'Validating role-based login redirect', passLog: '✓ Auth flow passed' },
    { name: 'crud_operations', desc: 'Testing client profile updates', passLog: '✓ CRUD operations verified' },
    { name: 'history_validation', desc: 'Checking offline cache sync', passLog: '✓ History sync validated' },
    { name: 'role_access', desc: 'Verifying supervisor permissions', passLog: '✓ Role access controls pass' },
  ];

  useEffect(() => {
    let stepIndex = 0;
    let timer1: any;
    let timer2: any;

    const runStep = () => {
      const step = testSteps[stepIndex % testSteps.length];
      setCurrentTest(step.name);
      setStatus('running');
      setConsoleLogs((prev) => [
        ...prev.slice(-2),
        `Running: [integration_test] ${step.name}`
      ]);

      timer1 = setTimeout(() => {
        setStatus('passed');
        setConsoleLogs((prev) => [
          ...prev.slice(-2),
          step.passLog
        ]);
        stepIndex++;

        timer2 = setTimeout(runStep, 1200);
      }, 1500);
    };

    runStep();

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="w-[170px] h-[300px] rounded-[32px] bg-slate-900 border-4 border-slate-800 p-2 flex flex-col justify-between shadow-2xl relative select-none">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-full z-20" />

        <div className="w-full h-full rounded-[24px] bg-slate-950 border border-slate-900 p-3 font-mono text-[8px] text-slate-400 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center pt-2">
            <span className="text-[9px] font-bold text-slate-200 flex items-center gap-1">
              <Smartphone size={10} className="text-teal-400" /> CIMTrack
            </span>
            <span className={status === 'running' ? 'text-amber-500 animate-pulse' : 'text-green-500'}>
              {status === 'running' ? '● Testing' : '● Connected'}
            </span>
          </div>

          <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex flex-col items-center gap-1.5 my-3 min-h-[110px] justify-center text-center">
            {status === 'running' ? (
              <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <span className="w-4 h-4 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                <CheckCircleMock size={16} />
              </div>
            )}
            <span className="text-slate-250 text-[8px] font-bold uppercase tracking-wider">
              {currentTest.replace('_', ' ')}
            </span>
            <span className="text-slate-500 text-[7px] leading-tight px-1">
              {testSteps.find((s) => s.name === currentTest)?.desc}
            </span>
          </div>

          <div className="bg-slate-900/50 p-2 rounded border border-slate-900 space-y-1 text-[6px] min-h-[65px] flex flex-col justify-end">
            {consoleLogs.map((log, idx) => (
              <div key={idx} className={log.startsWith('✓') ? 'text-green-400 font-bold animate-fadeIn' : 'text-slate-400 truncate animate-fadeIn'}>
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserMockup() {
  const [tests, setTests] = useState([
    { name: 'auth_persistent.spec.ts', browser: 'chromium', time: '840ms', status: 'PASS' },
    { name: 'dashboard_load.spec.ts', browser: 'firefox', time: '1.2s', status: 'PASS' },
    { name: 'checkout_workflow.spec.ts', browser: 'webkit', time: '2.4s', status: 'PASS' },
    { name: 'user_permissions.spec.ts', browser: 'chromium', time: '---', status: 'RUNNING' }
  ]);
  const [progress, setProgress] = useState(72);
  const [totalExecuted, setTotalExecuted] = useState(482);

  const specNames = [
    'auth_persistent.spec.ts',
    'dashboard_load.spec.ts',
    'checkout_workflow.spec.ts',
    'user_permissions.spec.ts',
    'api_validation.spec.ts',
    'settings_profile.spec.ts',
    'payment_methods.spec.ts',
    'admin_analytics.spec.ts',
    'csv_reports_export.spec.ts',
    'socket_sync.spec.ts'
  ];

  useEffect(() => {
    let specIdx = 4;
    let timer: any;

    const runInterval = () => {
      timer = setInterval(() => {
        setTests((prev) => {
          const updated = prev.map((t) => {
            if (t.status === 'RUNNING') {
              const finalTime = `${Math.floor(400 + Math.random() * 2000)}ms`;
              return { ...t, time: finalTime, status: 'PASS' };
            }
            return t;
          });

          const nextSpec = specNames[specIdx % specNames.length];
          const nextBrowser = ['chromium', 'firefox', 'webkit'][Math.floor(Math.random() * 3)];
          specIdx++;

          const nextList = [...updated, { name: nextSpec, browser: nextBrowser, time: '---', status: 'RUNNING' }];
          if (nextList.length > 4) {
            nextList.shift();
          }
          return nextList;
        });

        setTotalExecuted((prev) => prev + 1);
        setProgress((prev) => {
          const nextProgress = prev + 5;
          return nextProgress > 100 ? 10 : nextProgress;
        });
      }, 2000);
    };

    runInterval();

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-xl p-3 sm:p-4 text-slate-300 flex flex-col gap-3 overflow-hidden shadow-2xl relative select-none">
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2 text-left">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono">Playwright Test Runner</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[8px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
          <span>Worker Pool: 4 Active</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[48px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Pass Rate</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-xs font-black text-green-400 font-mono">100%</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          </div>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[48px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Executed</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-xs font-black text-slate-250 font-mono">{totalExecuted}</span>
            <TrendingUp size={10} className="text-indigo-400 font-bold" />
          </div>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[48px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Target Domain</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-[9px] font-black text-slate-400 font-mono truncate">web.gsos.app</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/40 p-2 rounded-lg border border-slate-900 text-left flex flex-col gap-1">
        <div className="flex justify-between items-center text-[7px] font-mono text-slate-500">
          <span>Suite Execution Progress</span>
          <span>{progress}% Completed</span>
        </div>
        <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex-grow space-y-1 text-[8px] bg-slate-900/60 p-2 sm:p-2.5 rounded-lg border border-slate-800/80 min-h-[110px]">
        <div className="flex justify-between items-center pb-1 border-b border-slate-800/50 text-[7px] text-slate-500 font-bold uppercase font-mono text-left">
          <span>Browser / Spec File</span>
          <span>Response</span>
          <span>Status</span>
        </div>
        {tests.map((t, idx) => (
          <div key={idx} className="flex justify-between items-center text-slate-350 text-left py-0.5 border-b border-slate-800/25 last:border-none animate-fadeIn">
            <div className="flex items-center gap-1.5 font-mono truncate max-w-[145px]">
              <span className={`px-1 py-0.2 rounded font-sans uppercase font-bold text-[5px] ${t.browser === 'chromium' ? 'bg-blue-500/10 text-blue-400' :
                t.browser === 'firefox' ? 'bg-orange-500/10 text-orange-400' : 'bg-pink-500/10 text-pink-400'
                }`}>
                {t.browser}
              </span>
              <span className="truncate">{t.name}</span>
            </div>
            <span className="font-mono text-[7px] text-slate-500">{t.time}</span>
            {t.status === 'RUNNING' ? (
              <span className="px-1 py-0.5 rounded bg-amber-500/10 text-amber-500 font-extrabold uppercase text-[5.5px] flex items-center gap-0.5 animate-pulse">
                <span className="w-1 h-1 rounded-full bg-amber-500 animate-ping" />
                RUN
              </span>
            ) : (
              <span className="px-1 py-0.5 rounded bg-green-500/10 text-green-400 font-extrabold uppercase text-[5.5px]">
                PASS
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ApiMockup() {
  const [activeCall, setActiveCall] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    '✓ Schema validated successfully',
    '✓ Token chaining verified',
  ]);

  const calls = [
    {
      method: 'GET',
      path: '/api/v1/user',
      status: '200 OK',
      time: '14ms',
      json: { id: 481, name: 'Dwip Pandya', role: 'QA Engineer' }
    },
    {
      method: 'POST',
      path: '/api/v1/auth',
      status: '201 Created',
      time: '86ms',
      json: { token: 'jwt_secret_token', expires: 3600 }
    },
    {
      method: 'PUT',
      path: '/api/v1/settings',
      status: '200 OK',
      time: '32ms',
      json: { theme: 'dark', notifications: true }
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCall((prev) => (prev + 1) % calls.length);
      const call = calls[(activeCall + 1) % calls.length];
      setLogs([
        `✓ [${call.method}] ${call.path} response parsed`,
        `✓ Header authorization verified`
      ]);
    }, 2500);

    return () => clearInterval(interval);
  }, [activeCall]);

  const currentCall = calls[activeCall];

  return (
    <div className="w-full h-full bg-slate-900 border border-slate-800 rounded-xl p-3 font-mono text-[9px] text-slate-300 flex flex-col justify-between overflow-hidden shadow-inner select-none">
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <span className="text-[10px] font-bold text-slate-100 flex items-center gap-1.5">
          <Network size={11} className="text-indigo-400" /> POSTMAN API
        </span>
        <span className="text-[8px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded font-bold">NEWMAN</span>
      </div>

      <div className="grid grid-cols-5 gap-2 my-2 flex-grow">
        <div className="col-span-2 space-y-1 text-[6.5px]">
          {calls.map((c, idx) => {
            const isActive = idx === activeCall;
            const methodColors = c.method === 'GET' ? 'text-green-400' : c.method === 'POST' ? 'text-blue-400' : 'text-amber-400';
            return (
              <div
                key={idx}
                className={`flex items-center gap-1 p-1 rounded transition-all duration-300 ${isActive ? 'bg-slate-950 border border-indigo-500/30' : 'bg-slate-950/40 border border-slate-900'
                  }`}
              >
                <span className={`font-extrabold ${methodColors}`}>{c.method}</span>
                <span className="text-slate-400 truncate text-[6px]">{c.path}</span>
              </div>
            );
          })}
        </div>

        <div className="col-span-3 bg-slate-950 p-2 rounded border border-slate-850 flex flex-col justify-between text-[7px] text-slate-400 min-h-[85px]">
          <div>
            <div className="text-[6px] text-slate-650 uppercase font-bold tracking-wider mb-1">JSON_RESPONSE</div>
            <div className="text-indigo-400 font-semibold">{`{`}</div>
            {Object.entries(currentCall.json).map(([key, val]) => (
              <div key={key} className="pl-2.5 text-[6.5px]">
                <span className="text-slate-400">"{key}":</span>{' '}
                <span className="text-amber-450">"{String(val)}"</span>,
              </div>
            ))}
            <div className="text-indigo-400 font-semibold">{`}`}</div>
          </div>
          <div className="text-[6px] text-slate-500 flex justify-between border-t border-slate-900 pt-1 font-bold">
            <span className="text-green-400">{currentCall.status}</span>
            <span>{currentCall.time}</span>
          </div>
        </div>
      </div>

      <div className="space-y-0.5 text-[7.5px] bg-slate-950 p-1.5 rounded border border-slate-900 min-h-[34px] flex flex-col justify-center text-left">
        {logs.map((log, idx) => (
          <div key={idx} className="text-green-400 animate-fadeIn">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}

function NuvioMockup() {
  const [todoChecked, setTodoChecked] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [activeTab, setActiveTab] = useState('ideas');

  useEffect(() => {
    // 1. Toggle todo check
    const todoInterval = setInterval(() => {
      setTodoChecked((prev) => !prev);
    }, 3000);

    // 2. Type text
    const fullText = 'NextGen QA Platform...';
    let charIdx = 0;
    const typeInterval = setInterval(() => {
      setTypedText(fullText.slice(0, charIdx));
      charIdx++;
      if (charIdx > fullText.length) {
        setTimeout(() => {
          charIdx = 0;
        }, 1500);
      }
    }, 150);

    // 3. Cycle active folder
    const tabInterval = setInterval(() => {
      setActiveTab((prev) => (prev === 'ideas' ? 'life' : 'ideas'));
    }, 4500);

    return () => {
      clearInterval(todoInterval);
      clearInterval(typeInterval);
      clearInterval(tabInterval);
    };
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center select-none">
      <div className="w-[170px] h-[300px] rounded-[32px] bg-slate-900 border-4 border-slate-800 p-2 flex flex-col justify-between shadow-2xl relative">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-full z-20" />

        <div className="w-full h-full rounded-[24px] bg-slate-950 border border-slate-900 p-3 font-sans text-[8px] text-slate-400 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center pt-2">
            <span className="text-[10px] font-bold text-slate-100 flex items-center gap-1 font-outfit">
              <Sparkles size={10} className="text-amber-400 animate-pulse" />
              Nuvio
            </span>
            <span className="text-[7px] text-slate-500 font-mono">100% Offline</span>
          </div>

          <div className="mt-3">
            <span className="text-[7px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Folders</span>
            <div className="grid grid-cols-2 gap-1">
              <div
                className={`p-1.5 rounded-lg border transition-all duration-300 flex items-center gap-1.5 ${activeTab === 'ideas' ? 'bg-slate-900 border-blue-500/40 shadow-sm' : 'bg-slate-900/40 border-slate-800'
                  }`}
              >
                <Folder size={10} className="text-blue-400" />
                <div className="truncate">
                  <p className="text-[7px] text-slate-200 font-bold truncate">Ideas</p>
                  <p className="text-[5px] text-slate-500">12 notes</p>
                </div>
              </div>
              <div
                className={`p-1.5 rounded-lg border transition-all duration-300 flex items-center gap-1.5 ${activeTab === 'life' ? 'bg-slate-900 border-violet-500/40 shadow-sm' : 'bg-slate-900/40 border-slate-800'
                  }`}
              >
                <Folder size={10} className="text-violet-400" />
                <div className="truncate">
                  <p className="text-[7px] text-slate-200 font-bold truncate">Life</p>
                  <p className="text-[5px] text-slate-500">5 notes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-grow mt-3 overflow-hidden flex flex-col justify-start">
            <span className="text-[7px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              {activeTab === 'ideas' ? 'Ideas Editor' : 'Task List'}
            </span>

            <div className="bg-slate-900/70 p-2.5 rounded-xl border border-slate-800/80 flex-grow flex flex-col justify-between min-h-[95px]">
              {activeTab === 'ideas' ? (
                <div className="space-y-1.5 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[7.5px] text-slate-200 font-extrabold truncate">💡 App Dev Notes</span>
                    <Star size={7} className="text-amber-400 fill-amber-400" />
                  </div>
                  <p className="text-[6.5px] text-slate-400 font-mono flex items-center gap-0.5">
                    &gt; {typedText}
                    <span className="w-1 h-3 bg-brand-primary animate-pulse" />
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-[7.5px] text-slate-200 font-extrabold truncate">📝 Daily Tasks</span>
                    <Star size={7} className="text-slate-650" />
                  </div>
                  <div className="space-y-1 mt-1 font-sans">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={todoChecked}
                        readOnly
                        className="w-2 h-2 rounded-sm accent-violet-500 cursor-pointer pointer-events-none"
                      />
                      <span className={`text-[6.5px] transition-all duration-300 ${todoChecked ? 'line-through text-slate-600' : 'text-slate-350'}`}>
                        Release Flutter beta build
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={!todoChecked}
                        readOnly
                        className="w-2 h-2 rounded-sm accent-violet-500 cursor-pointer pointer-events-none"
                      />
                      <span className={`text-[6.5px] transition-all duration-300 ${!todoChecked ? 'line-through text-slate-600' : 'text-slate-350'}`}>
                        Review integration tests
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="text-[5.5px] text-slate-650 text-right mt-2 font-mono">
                {activeTab === 'ideas' ? 'Char count: 21' : 'Done: 1/2'}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-900/80 flex justify-between items-center">
            <div className="flex gap-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            </div>
            <span className="text-[6px] text-slate-500 font-bold uppercase">50+ Colors</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NotesMockup() {
  const [checked, setChecked] = useState([true, false, false]);
  const [typedText, setTypedText] = useState('');
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    const fullText = '## Q3 Launch Checklist\nDraft the release notes...';
    let charIdx = 0;
    const typeInterval = setInterval(() => {
      setSaved(false);
      setTypedText(fullText.slice(0, charIdx));
      charIdx++;
      if (charIdx > fullText.length) {
        charIdx = 0;
        setSaved(true);
      }
    }, 90);
    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setChecked((prev) => {
        const idx = Math.floor(Math.random() * prev.length);
        const next = [...prev];
        next[idx] = !next[idx];
        return next;
      });
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-xl p-3 sm:p-4 text-slate-300 flex flex-col gap-3 overflow-hidden shadow-2xl relative select-none">
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-2 text-left">
          <Command size={12} className="text-amber-400" />
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono">StickyNote — Workspace</span>
        </div>
        <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border ${saved ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 'text-amber-400 border-amber-500/20 bg-amber-500/10 animate-pulse'}`}>
          {saved ? 'Saved' : 'Saving…'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[40px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Docs</span>
          <span className="text-xs font-black text-slate-200 font-mono">38</span>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[40px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Favorites</span>
          <span className="text-xs font-black text-amber-400 font-mono">6</span>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[40px] text-left">
          <span className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">Storage</span>
          <span className="text-xs font-black text-brand-primary font-mono">1.2mb</span>
        </div>
      </div>

      <div className="flex-grow bg-slate-900/40 rounded-lg border border-slate-900 p-2.5 flex flex-col gap-1.5 text-left min-h-[95px]">
        <div className="flex items-center gap-1 text-[7px] text-slate-500 uppercase font-mono">
          <FileText size={9} className="text-slate-500" />
          <span>launch-notes.md</span>
        </div>
        <p className="text-[7px] text-slate-400 font-mono whitespace-pre-line leading-relaxed">
          {typedText}
          <span className="inline-block w-1 h-2.5 bg-brand-primary animate-pulse align-middle ml-0.5" />
        </p>
        <div className="mt-auto space-y-1">
          {['Draft release notes', 'Update changelog', 'Notify beta testers'].map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <input type="checkbox" checked={checked[idx]} readOnly className="w-2 h-2 rounded-sm accent-amber-500 pointer-events-none" />
              <span className={`text-[6.5px] transition-all duration-300 ${checked[idx] ? 'line-through text-slate-600' : 'text-slate-350'}`}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KanbanMockup() {
  const [syncState, setSyncState] = useState<'pending' | 'syncing' | 'synced'>('pending');
  const [checklist, setChecklist] = useState([true, true, false]);
  const [sqliteRows, setSqliteRows] = useState(1284);

  useEffect(() => {
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    let t3: ReturnType<typeof setTimeout>;

    const runLoop = () => {
      setSyncState('pending');
      setChecklist([true, true, false]);

      t1 = setTimeout(() => {
        setSyncState('syncing');

        t2 = setTimeout(() => {
          setSyncState('synced');
          setChecklist([true, true, true]);
          setSqliteRows((r) => r + 2);

          t3 = setTimeout(runLoop, 3200);
        }, 1400);
      }, 2600);
    };

    runLoop();

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const completedCount = checklist.filter(Boolean).length;
  const progressPct = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-xl p-3 sm:p-4 text-slate-300 flex flex-col justify-between overflow-hidden shadow-2xl relative select-none">
      {/* Top Header */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-1.5 text-left">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
          </span>
          <LayoutGrid size={11} className="text-sky-400" />
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono flex items-center gap-1.5">
            Clair <span className="text-[8px] text-sky-400 font-mono font-bold bg-sky-500/10 px-1 py-0.2 rounded border border-sky-500/20">v5.2</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 font-mono text-[7.5px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
            <Cloud size={8} />
            <span>Supabase</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 font-mono text-[7.5px] text-slate-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
            <Database size={8} className="text-sky-400" />
            <span>SQLite</span>
          </div>
          <div className={`flex items-center gap-1 font-mono text-[7.5px] px-1.5 py-0.5 rounded border transition-colors duration-300 ${syncState === 'syncing'
            ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
            : syncState === 'synced'
              ? 'text-sky-400 bg-sky-500/10 border-sky-500/20'
              : 'text-slate-400 bg-slate-900 border-slate-800'
            }`}>
            <RefreshCw size={8} className={syncState === 'syncing' ? 'animate-spin' : ''} />
            <span>{syncState === 'syncing' ? 'Syncing...' : syncState === 'synced' ? 'Cloud Synced' : '1 Pending'}</span>
          </div>
        </div>
      </div>

      {/* 3 Architecture Metric Cards */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[42px] text-left">
          <span className="text-[6.5px] text-slate-500 font-bold uppercase tracking-wider">Supabase RLS</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-[10px] font-black text-emerald-400 font-mono">14 Tables</span>
            <span className="text-[6.5px] text-slate-500 font-mono">{sqliteRows} rows</span>
          </div>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[42px] text-left">
          <span className="text-[6.5px] text-slate-500 font-bold uppercase tracking-wider">Jira QA Watcher</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-[10px] font-black text-sky-400 font-mono">727 Issues</span>
            <span className="text-[6.5px] text-slate-500 font-mono">30s poll</span>
          </div>
        </div>
        <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 flex flex-col justify-between h-[42px] text-left">
          <span className="text-[6.5px] text-slate-500 font-bold uppercase tracking-wider">Google OAuth</span>
          <div className="flex items-baseline justify-between leading-none">
            <span className="text-[10px] font-black text-indigo-400 font-mono">PKCE S256</span>
            <span className="text-[6.5px] text-indigo-400/80 font-mono">Verified</span>
          </div>
        </div>
      </div>

      {/* Jira QA Checklist & Cloud Sync Panel */}
      <div className="bg-slate-900/50 rounded-lg border border-slate-800/90 p-2 sm:p-2.5 flex flex-col gap-1.5 text-left">
        <div className="flex justify-between items-center text-[7px] font-mono">
          <div className="flex items-center gap-1.5">
            <span className="px-1 py-0.2 rounded bg-sky-500/20 text-sky-300 font-bold text-[6px]">AUTO QA TASK</span>
            <span className="text-slate-200 font-bold">CIM-482</span>
            <span className="text-slate-500 truncate max-w-[115px] sm:max-w-[160px]">Ticket Closing Checklist</span>
          </div>
          <span className="text-slate-500 text-[6.5px] font-mono">Jira REST v3</span>
        </div>

        <div className="bg-slate-950/70 p-2 rounded border border-slate-850 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-[7px] font-mono">
              <span className="text-slate-400">QA:</span>
              <span className="px-1 py-0.2 rounded bg-slate-800 text-slate-300 font-medium">Ready for QA</span>
              <ArrowRight size={8} className="text-slate-600" />
              <span className={`px-1 py-0.2 rounded font-bold transition-all duration-300 ${syncState === 'synced'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                {syncState === 'synced' ? 'Verified & Closed' : 'Verifying'}
              </span>
            </div>

            <div className={`px-1.5 py-0.5 rounded text-[6.5px] font-mono font-bold flex items-center gap-1 transition-all duration-300 ${syncState === 'syncing'
              ? 'bg-amber-500 text-slate-950'
              : syncState === 'synced'
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-sky-500/20 text-sky-300'
              }`}>
              {syncState === 'syncing' ? (
                <>
                  <RefreshCw size={7} className="animate-spin" />
                  <span>Pushing...</span>
                </>
              ) : syncState === 'synced' ? (
                <>
                  <CheckCircle2 size={7} />
                  <span>204 + DB Synced</span>
                </>
              ) : (
                <span>jiraPending: 1</span>
              )}
            </div>
          </div>

          <div className="text-[6.5px] font-mono text-slate-400 bg-slate-900/60 p-1 rounded border border-slate-800/60 flex items-center gap-1.5">
            <span className="text-indigo-400 font-bold select-none">[ADF+IMG]</span>
            <span className="truncate text-slate-300">
              {syncState === 'synced'
                ? '✓ Jira closed + screenshot attached · Supabase FNV-1a synced'
                : 'Queued: QA template comment + pasted evidence (build v5.2.0)'}
            </span>
          </div>
        </div>
      </div>

      {/* Release Points & QA Readiness */}
      <div className="bg-slate-900/60 p-2 sm:p-2.5 rounded-lg border border-slate-800/80 text-left space-y-1.5">
        <div className="flex justify-between items-center text-[7px] font-mono">
          <span className="text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
            <Layers size={8} className="text-sky-400" />
            Release & QA Sync Pipeline
          </span>
          <span className="text-emerald-400 font-bold">
            {completedCount}/{checklist.length} Complete ({progressPct}%)
          </span>
        </div>

        <div className="space-y-1">
          {[
            { key: 'SYNC', text: 'Supabase incremental pull/push & Google OAuth session', done: checklist[0] },
            { key: 'JIRA', text: 'Auto QA task routing, 2nd-RFQA reopen & weekly QA report', done: checklist[1] },
            { key: 'REL', text: 'Gantt timeline, Release Points work-item sync & 3-tier QA suite', done: checklist[2] }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-[7px] font-mono">
              <div className="flex items-center gap-1.5 truncate max-w-[210px] sm:max-w-[270px]">
                <span className={`w-2.5 h-2.5 rounded flex items-center justify-center text-[6px] font-bold ${item.done ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-500'
                  }`}>
                  {item.done ? '✓' : ''}
                </span>
                <span className="text-slate-400 font-bold">{item.key}:</span>
                <span className={`truncate ${item.done ? 'text-slate-400' : 'text-slate-200 font-medium'}`}>{item.text}</span>
              </div>
              <span className={`text-[6px] uppercase font-bold px-1 py-0.2 rounded ${item.done ? 'text-emerald-400' : 'text-amber-400 bg-amber-500/10'}`}>
                {item.done ? 'DONE' : 'IN QA'}
              </span>
            </div>
          ))}
        </div>

        <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-850 mt-1">
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 rounded-full transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function FinanceMockup() {
  const [balance, setBalance] = useState(48210);
  const [bars] = useState([40, 65, 30, 80, 55, 90, 45]);
  const [txns, setTxns] = useState([
    { label: 'Grocery Store', amount: -840, type: 'expense' },
    { label: 'Salary Credit', amount: 52000, type: 'income' },
    { label: 'Electricity Bill', amount: -1240, type: 'expense' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const isIncome = Math.random() > 0.7;
      const amount = isIncome ? Math.floor(500 + Math.random() * 4000) : -Math.floor(100 + Math.random() * 900);
      setBalance((prev) => prev + amount);
      setTxns((prev) => {
        const labels = ['Coffee Shop', 'Fuel', 'Freelance Payment', 'Subscription', 'Dining Out'];
        const next = [{ label: labels[Math.floor(Math.random() * labels.length)], amount, type: isIncome ? 'income' : 'expense' }, ...prev];
        next.length = 3;
        return next;
      });
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center select-none">
      <div className="w-[170px] h-[300px] rounded-[32px] bg-slate-900 border-4 border-slate-800 p-2 flex flex-col justify-between shadow-2xl relative">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-full z-20" />

        <div className="w-full h-full rounded-[24px] bg-slate-950 border border-slate-900 p-3 font-sans text-[8px] text-slate-400 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center pt-2">
            <span className="text-[10px] font-bold text-slate-100 flex items-center gap-1">
              <Wallet size={10} className="text-teal-400" /> Expense
            </span>
            <span className="text-[7px] text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded border border-teal-500/20 font-mono">Offline</span>
          </div>

          <div className="mt-2 bg-slate-900/70 rounded-lg border border-slate-800 p-2 text-left">
            <span className="text-[6.5px] text-slate-500 font-bold uppercase tracking-wider">Total Balance</span>
            <div className="text-[13px] font-black text-teal-400 font-mono leading-tight">₹{balance.toLocaleString('en-IN')}</div>
          </div>

          <div className="mt-2 bg-slate-900/40 rounded-lg border border-slate-900 p-1.5 flex items-end gap-1 h-[52px]">
            {bars.map((h, idx) => (
              <div key={idx} className="flex-1 bg-gradient-to-t from-teal-500/70 to-brand-primary/60 rounded-sm transition-all duration-500" style={{ height: `${h}%` }} />
            ))}
          </div>

          <div className="flex-grow mt-2 space-y-1 text-[7px] bg-slate-900/60 p-2 rounded-lg border border-slate-800/80 min-h-[70px] flex flex-col justify-start">
            <span className="text-[6px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Recent</span>
            {txns.map((t, idx) => (
              <div key={idx} className="flex justify-between items-center text-left py-0.5 border-b border-slate-800/20 last:border-none animate-fadeIn">
                <span className="truncate max-w-[75px] text-slate-300">{t.label}</span>
                <span className={`font-mono font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {t.type === 'income' ? '+' : '−'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const GONEXT_CATEGORIES = [
  { name: 'Restaurants', count: 14, color: 'text-rose-400', border: 'border-rose-500/40' },
  { name: 'Shopping', count: 9, color: 'text-amber-400', border: 'border-amber-500/40' },
  { name: 'Travel', count: 7, color: 'text-sky-400', border: 'border-sky-500/40' },
];

function PlacesMockup() {
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCategory((prev) => (prev + 1) % GONEXT_CATEGORIES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const active = GONEXT_CATEGORIES[activeCategory];

  return (
    <div className="w-full h-full flex justify-center items-center select-none">
      <div className="w-[170px] h-[300px] rounded-[32px] bg-slate-900 border-4 border-slate-800 p-2 flex flex-col justify-between shadow-2xl relative">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-full z-20" />

        <div className="w-full h-full rounded-[24px] bg-slate-950 border border-slate-900 p-3 font-sans text-[8px] text-slate-400 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center pt-2">
            <span className="text-[10px] font-bold text-slate-100 flex items-center gap-1">
              <MapPin size={10} className="text-teal-400" /> GoNext
            </span>
            <span className="text-[7px] text-slate-500 font-mono">Offline</span>
          </div>

          <div className="mt-2 bg-slate-900/70 rounded-lg border border-slate-800 px-2 py-1.5 flex items-center gap-1.5">
            <Search size={9} className="text-slate-500" />
            <span className="text-[6.5px] text-slate-500">Search saved places…</span>
          </div>

          <div className="mt-3 flex-grow flex flex-col gap-1.5">
            {GONEXT_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.name}
                className={`p-1.5 rounded-lg border transition-all duration-300 flex items-center justify-between ${idx === activeCategory ? `bg-slate-900 shadow-sm ${cat.border}` : 'bg-slate-900/40 border-slate-800'
                  }`}
              >
                <span className={`text-[7px] font-bold ${idx === activeCategory ? cat.color : 'text-slate-300'}`}>{cat.name}</span>
                <span className="text-[6px] text-slate-500 font-mono">{cat.count} saved</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-900/80 flex items-center gap-1.5">
            <MapPin size={9} className={active.color} />
            <span className="text-[6px] text-slate-500 truncate">Nearest: {active.name} · 1.2km</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const ORBIT_THEMES = ['Atmosphere', 'Alpine Dusk', 'Minimal Mono'] as const;

function OrbitMockup() {
  const [darkSites, setDarkSites] = useState(true);
  const [themeIdx, setThemeIdx] = useState(0);
  const [dockDone, setDockDone] = useState([true, false]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDarkSites((prev) => !prev);
      setThemeIdx((prev) => (prev + 1) % ORBIT_THEMES.length);
      setDockDone((prev) => [prev[0], !prev[1]]);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-xl p-3 sm:p-4 text-slate-300 flex flex-col justify-between overflow-hidden shadow-2xl relative select-none">
      {/* Subtle atmospheric gradient */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

      {/* Top Glass Nav */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80 relative z-10">
        <div className="flex items-center gap-1.5">
          <Globe size={11} className="text-indigo-400" />
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono">Orbit UI — New Tab</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 font-mono text-[7px] text-slate-400 bg-slate-900/90 px-1.5 py-0.5 rounded border border-slate-800">
            <Lock size={8} className="text-indigo-400" />
            <span>Shift+L</span>
          </div>
          <div className={`flex items-center gap-1 font-mono text-[7px] px-1.5 py-0.5 rounded border transition-colors duration-300 ${darkSites
            ? 'text-indigo-300 bg-indigo-500/15 border-indigo-500/30'
            : 'text-amber-300 bg-amber-500/10 border-amber-500/20'
            }`}>
            {darkSites ? <Moon size={8} /> : <Sun size={8} />}
            <span>{darkSites ? 'DarkReader ON' : 'Light Sites'}</span>
          </div>
        </div>
      </div>

      {/* Center Hero Clock + Multi-Engine Search */}
      <div className="my-auto py-2 flex flex-col items-center gap-2 relative z-10">
        <div className="text-center">
          <div className="text-2xl sm:text-3xl font-black tracking-tight text-slate-100 font-mono leading-none flex items-center justify-center gap-1.5">
            <span>09:42</span>
            <span className="text-[9px] font-bold text-indigo-400 bg-indigo-500/10 px-1 py-0.5 rounded">AM</span>
          </div>
          <div className="text-[7px] font-mono text-slate-500 mt-1 flex items-center justify-center gap-1">
            <Image size={8} className="text-teal-400" />
            <span>Unsplash Blend: {ORBIT_THEMES[themeIdx]} · HD Ready</span>
          </div>
        </div>

        <div className="w-full max-w-[260px] bg-slate-900/80 border border-slate-700/70 rounded-full px-2.5 py-1.5 flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-1.5">
            <Search size={9} className="text-slate-400" />
            <span className="text-[7.5px] text-slate-400 font-mono">Search with Google, DDG, YouTube…</span>
          </div>
          <span className="text-[6px] font-mono text-indigo-300 bg-indigo-500/15 px-1.5 py-0.2 rounded-full">G</span>
        </div>
      </div>

      {/* Bottom Row: Floating Task Dock + Workspace Widgets */}
      <div className="grid grid-cols-5 gap-2 relative z-10">
        <div className="col-span-3 bg-slate-900/70 backdrop-blur-sm rounded-lg border border-slate-800/90 p-2 text-left space-y-1">
          <div className="flex justify-between items-center text-[6.5px] font-mono text-slate-400 pb-0.5 border-b border-slate-800/60">
            <span className="font-bold text-slate-200 flex items-center gap-1">
              <Clock size={8} className="text-sky-400" /> Task Dock · Today
            </span>
            <span className="text-sky-400">Draggable</span>
          </div>
          {[
            { text: 'Sync DarkReader across tabs', prio: 'HIGH', done: dockDone[0] },
            { text: 'Review Memory Lane uploads', prio: 'MED', done: dockDone[1] },
          ].map((task, idx) => (
            <div key={idx} className="flex items-center justify-between text-[6.5px] font-mono">
              <div className="flex items-center gap-1.5 truncate max-w-[125px]">
                <span className={`w-2 h-2 rounded-sm flex items-center justify-center text-[5px] ${task.done ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'border border-slate-600'
                  }`}>
                  {task.done ? '✓' : ''}
                </span>
                <span className={`truncate ${task.done ? 'line-through text-slate-500' : 'text-slate-300'}`}>{task.text}</span>
              </div>
              <span className={`text-[5.5px] px-1 rounded font-bold ${task.prio === 'HIGH' ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'
                }`}>
                {task.prio}
              </span>
            </div>
          ))}
        </div>

        <div className="col-span-2 bg-slate-900/70 rounded-lg border border-slate-800/90 p-2 text-left flex flex-col justify-between">
          <span className="text-[6.5px] font-mono text-slate-400 font-bold uppercase">Modules</span>
          <div className="grid grid-cols-2 gap-1 mt-1 text-[6px] font-mono text-slate-300">
            <span className="bg-slate-950/70 border border-slate-800 rounded px-1 py-0.5 truncate text-center">Calendar</span>
            <span className="bg-slate-950/70 border border-slate-800 rounded px-1 py-0.5 truncate text-center">Notepad</span>
            <span className="bg-slate-950/70 border border-slate-800 rounded px-1 py-0.5 truncate text-center">Memories</span>
            <span className="bg-slate-950/70 border border-slate-800 rounded px-1 py-0.5 truncate text-center">Themes</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const VAULT_THEMES = ['Obsidian Vault', 'Dark Glass', 'Obsidian Protocol'] as const;

function VaultMockup() {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [themeIdx, setThemeIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRevealed((prev) => !prev);
      setCopied((prev) => !prev);
      setThemeIdx((prev) => (prev + 1) % VAULT_THEMES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-xl p-3 sm:p-4 text-slate-300 flex flex-col justify-between overflow-hidden shadow-2xl relative select-none">
      {/* Top Bar */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={12} className="text-sky-400" />
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest font-mono">LockVault v2.6</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[7px] font-mono text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">
            {VAULT_THEMES[themeIdx]}
          </span>
          <span className="text-[7px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
            <Lock size={7} /> CSPRNG
          </span>
        </div>
      </div>

      {/* Category Chips + Density Mode */}
      <div className="flex items-center justify-between gap-1 text-[6.5px] font-mono">
        <div className="flex items-center gap-1">
          <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 font-bold">ALL (42)</span>
          <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">DEV (16)</span>
          <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">FINANCE (9)</span>
        </div>
        <span className="text-slate-500">Split Layout</span>
      </div>

      {/* Active Credential Glass Card */}
      <div className="bg-slate-900/70 rounded-xl border border-slate-800/90 p-2.5 flex flex-col gap-2 text-left">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <KeyRound size={11} />
            </div>
            <div>
              <div className="text-[9px] font-bold text-slate-100 leading-tight">GitHub Enterprise</div>
              <div className="text-[6.5px] font-mono text-slate-500">github.com · DEVELOPMENT</div>
            </div>
          </div>
          <span className="text-[6.5px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
            STRONG
          </span>
        </div>

        {/* Credential Rows */}
        <div className="space-y-1 bg-slate-950/80 p-2 rounded-lg border border-slate-800/80 font-mono text-[7px]">
          <div className="flex justify-between items-center">
            <span className="text-slate-500">USER</span>
            <span className="text-slate-200">dwip.pandya@work.dev</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">PASS</span>
            <div className="flex items-center gap-1.5">
              <span className="text-sky-300 tracking-wider">{revealed ? 'K9#vQ2!xLp8$mZ' : '••••••••••••••'}</span>
              <Eye size={8} className="text-slate-400" />
              <Copy size={8} className={copied ? 'text-emerald-400' : 'text-slate-400'} />
            </div>
          </div>
        </div>

        {/* 4-Level Entropy Meter */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[6px] font-mono text-slate-500">
            <span>4-Tier Strength · Web Crypto (8–32)</span>
            <span className={copied ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
              {copied ? '✓ Copied to clipboard' : 'SPA Autofill Ready'}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            <div className="h-1 rounded-full bg-emerald-400" />
            <div className="h-1 rounded-full bg-emerald-400" />
            <div className="h-1 rounded-full bg-emerald-400" />
            <div className="h-1 rounded-full bg-emerald-400" />
          </div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="flex justify-between items-center text-[6.5px] font-mono text-slate-500 pt-1 border-t border-slate-900">
        <span>Local-First · chrome.storage.local</span>
        <span className="text-sky-400">Auto-Capture & Autofill On</span>
      </div>
    </div>
  );
}

function NestoryMockup() {
  const [selectedDay, setSelectedDay] = useState(14);
  const [outboxCount, setOutboxCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedDay((prev) => (prev === 14 ? 18 : 14));
      setOutboxCount((prev) => (prev === 0 ? 1 : 0));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center select-none">
      <div className="w-[170px] h-[300px] rounded-[32px] bg-neutral-900 border-4 border-neutral-800 p-2 flex flex-col justify-between shadow-2xl relative">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-neutral-800 rounded-full z-20" />

        <div className="w-full h-full rounded-[24px] bg-[#0A0A0A] border border-white/10 p-3 font-sans text-[8px] text-neutral-400 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center pt-2">
            <span className="text-[10px] font-bold text-neutral-100 flex items-center gap-1">
              <Calendar size={10} className="text-neutral-200" /> Nestory
            </span>
            <span className="text-[6px] font-mono text-neutral-300 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
              Isolated DB
            </span>
          </div>

          {/* Mini Obsidian Ethereal Calendar Strip */}
          <div className="mt-2 bg-white/[0.04] rounded-xl border border-white/10 p-2">
            <div className="flex justify-between items-center text-[6.5px] font-mono text-neutral-400 mb-1.5">
              <span className="text-neutral-200 font-bold">December 2026</span>
            </div>
            <div className="grid grid-cols-5 gap-1 text-center font-mono text-[7px]">
              {[12, 13, 14, 15, 18].map((day) => {
                const isSelected = day === selectedDay;
                const hasPhoto = day === 14 || day === 18;
                return (
                  <div
                    key={day}
                    className={`py-1 rounded-md border flex flex-col items-center justify-center transition-all duration-300 ${isSelected
                      ? 'bg-neutral-100 text-neutral-950 border-white font-bold'
                      : hasPhoto
                        ? 'bg-white/10 text-neutral-200 border-white/20'
                        : 'bg-white/[0.02] text-neutral-500 border-white/5'
                      }`}
                  >
                    <span>{day}</span>
                    {hasPhoto && (
                      <span className={`w-1 h-1 rounded-full mt-0.5 ${isSelected ? 'bg-neutral-950' : 'bg-neutral-300'}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Unified Day Agenda */}
          <div className="mt-2 flex-grow flex flex-col gap-1.5 text-left">
            <div className="bg-white/[0.05] rounded-lg border border-white/10 p-1.5 flex items-center gap-1.5">
              <div className="w-5 h-5 rounded bg-white/10 border border-white/15 flex items-center justify-center text-neutral-200 shrink-0">
                <Camera size={9} />
              </div>
              <div className="truncate">
                <div className="text-[7px] font-bold text-neutral-100 truncate">
                  {selectedDay === 14 ? 'Evening Coffee Walk' : 'Expo Demo Rehearsal'}
                </div>
                <div className="text-[5.5px] font-mono text-neutral-400">nestory.sqlite · 2 photos</div>
              </div>
            </div>

            <div className="bg-white/[0.03] rounded-lg border border-white/10 p-1.5 flex items-center justify-between">
              <div className="truncate">
                <div className="text-[6.5px] font-bold text-neutral-200 truncate">Google Calendar Sync</div>
                <div className="text-[5.5px] font-mono text-neutral-500">calendar_cache.sqlite</div>
              </div>
              <span className="text-[5.5px] font-mono text-neutral-300 bg-white/10 px-1 py-0.5 rounded shrink-0">
                {outboxCount === 0 ? 'Synced' : 'Outbox: 1'}
              </span>
            </div>
          </div>

          <div className="pt-1.5 border-t border-white/10 flex justify-between items-center text-[6px] font-mono text-neutral-500">
            <span>Obsidian Ethereal</span>
            <span className="text-neutral-300">ZIP Backup</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const TASKFLOW_ACCENTS = [
  { name: 'Sky', text: 'text-sky-400', bg: 'bg-sky-500', soft: 'bg-sky-500/15 border-sky-500/30 text-sky-300' },
  { name: 'Emerald', text: 'text-emerald-400', bg: 'bg-emerald-500', soft: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' },
  { name: 'Violet', text: 'text-violet-400', bg: 'bg-violet-500', soft: 'bg-violet-500/15 border-violet-500/30 text-violet-300' },
] as const;

function TaskFlowMockup() {
  const [accentIdx, setAccentIdx] = useState(0);
  const [doneCount, setDoneCount] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setAccentIdx((prev) => (prev + 1) % TASKFLOW_ACCENTS.length);
      setDoneCount((prev) => (prev === 3 ? 4 : 3));
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const accent = TASKFLOW_ACCENTS[accentIdx];
  const pct = Math.round((doneCount / 4) * 100);

  return (
    <div className="w-full h-full flex justify-center items-center select-none">
      <div className="w-[170px] h-[300px] rounded-[32px] bg-slate-900 border-4 border-slate-800 p-2 flex flex-col justify-between shadow-2xl relative">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-full z-20" />

        <div className="w-full h-full rounded-[24px] bg-slate-950 border border-slate-900 p-3 font-sans text-[8px] text-slate-400 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center pt-2">
            <span className="text-[10px] font-bold text-slate-100 flex items-center gap-1">
              <CheckCircle2 size={10} className={accent.text} /> TaskFlow
            </span>
            <span className={`text-[6px] px-1.5 py-0.5 rounded border font-mono ${accent.soft}`}>
              110+ Themes
            </span>
          </div>

          {/* Progress Card */}
          <div className="mt-2 bg-slate-900/70 rounded-xl border border-slate-800 p-2 flex items-center justify-between text-left">
            <div>
              <div className="text-[6px] text-slate-500 font-bold uppercase">Today&apos;s Progress</div>
              <div className={`text-[13px] font-black font-mono ${accent.text}`}>{pct}%</div>
              <div className="text-[6px] text-slate-400">{doneCount} of 4 done</div>
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-slate-800 flex items-center justify-center relative">
              <div className={`w-6 h-6 rounded-full ${accent.bg}/20 flex items-center justify-center`}>
                <CheckCircle2 size={11} className={accent.text} />
              </div>
            </div>
          </div>

          {/* Task Items */}
          <div className="mt-2 flex-grow space-y-1.5 text-left">
            <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[7px] font-bold text-slate-200 truncate">Daily QA Standup</span>
                <span className={`w-1.5 h-1.5 rounded-full ${accent.bg}`} />
              </div>
              <div className="flex items-center gap-1 text-[5.5px] font-mono">
                <span className={`px-1 py-0.2 rounded border flex items-center gap-0.5 ${accent.soft}`}>
                  <Repeat size={6} /> Daily
                </span>
                <span className="text-slate-400 flex items-center gap-0.5">
                  <Bell size={6} className="text-amber-400" /> 15m
                </span>
              </div>
            </div>

            <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/80 space-y-1">
              <div className="flex items-center justify-between">
                <span className={`text-[7px] font-bold truncate ${doneCount === 4 ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                  Regression Suite Signoff
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              </div>
              <div className="flex items-center justify-between text-[5.5px] font-mono text-slate-500">
                <span>Work · High</span>
                <span>{doneCount === 4 ? 'Completed' : 'Pending'}</span>
              </div>
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-900/80 flex justify-between items-center text-[6px] font-mono text-slate-500">
            <span>SQLite · SHA-256</span>
            <span className="text-emerald-400">Material 3</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BeadMockup() {
  const [beads, setBeads] = useState(42);
  const [malas, setMalas] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setBeads((prev) => {
        if (prev >= 108) {
          setMalas((m) => m + 1);
          return 1;
        }
        return prev + 9;
      });
    }, 900);
    return () => clearInterval(interval);
  }, []);

  const ringPct = Math.round((beads / 108) * 100);

  return (
    <div className="w-full h-full flex justify-center items-center select-none">
      <div className="w-[170px] h-[300px] rounded-[32px] bg-slate-900 border-4 border-slate-800 p-2 flex flex-col justify-between shadow-2xl relative">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-800 rounded-full z-20" />

        <div className="w-full h-full rounded-[24px] bg-slate-950 border border-slate-900 p-3 font-sans text-[8px] text-slate-400 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-center pt-2">
            <span className="text-[10px] font-bold text-slate-100 flex items-center gap-1">
              <Sparkles size={10} className="text-amber-400" /> Bead Tracker
            </span>
            <span className="text-[6px] text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 font-mono">
              Isar DB
            </span>
          </div>

          {/* 0 -> 108 Interactive Ring */}
          <div className="my-auto flex flex-col items-center justify-center py-2">
            <div
              className="w-24 h-24 rounded-full p-[4px] flex items-center justify-center shadow-lg transition-all duration-300"
              style={{
                background: `conic-gradient(#fb923c ${ringPct}%, rgba(255,255,255,0.08) ${ringPct}% 100%)`
              }}
            >
              <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center border border-slate-800/80">
                <span className="text-xl font-black text-amber-400 font-mono leading-none">{beads}</span>
                <span className="text-[6.5px] font-mono text-slate-500 mt-1">/ 108 beads</span>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2 text-[6.5px] font-mono text-slate-400">
              <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">-1 Bead</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 flex items-center gap-0.5">
                <RotateCcw size={7} /> Reset
              </span>
            </div>
          </div>

          {/* Malas + Streak */}
          <div className="grid grid-cols-2 gap-1.5 text-left">
            <div className="bg-slate-900/70 rounded-lg border border-slate-800 p-1.5">
              <div className="text-[5.5px] text-slate-500 uppercase font-bold">Today</div>
              <div className="text-[10px] font-black text-amber-400 font-mono">{malas} Malas</div>
            </div>
            <div className="bg-slate-900/70 rounded-lg border border-slate-800 p-1.5">
              <div className="text-[5.5px] text-slate-500 uppercase font-bold">Streak</div>
              <div className="text-[10px] font-black text-emerald-400 font-mono flex items-center gap-0.5">
                <Flame size={9} className="text-orange-400" /> 14d
              </div>
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-900/80 flex justify-between items-center text-[6px] font-mono text-slate-500">
            <span>1 Mala = 108 Mantras</span>
            <span className="text-amber-400">Offline</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<ProjectTab>('qa');
  const visibleProjects = projects.filter((p) =>
    Array.isArray(p.tab) ? p.tab.includes(activeTab) : p.tab === activeTab
  );

  const renderVisualMockup = (type: string) => {
    switch (type) {
      case 'dashboard':
        return <DashboardMockup />;
      case 'telemetry':
        return <TelemetryMockup />;
      case 'mobile':
        return <MobileMockup />;
      case 'browser':
        return <BrowserMockup />;
      case 'api':
        return <ApiMockup />;
      case 'nuvio':
        return <NuvioMockup />;
      case 'notes':
        return <NotesMockup />;
      case 'kanban':
        return <KanbanMockup />;
      case 'finance':
        return <FinanceMockup />;
      case 'places':
        return <PlacesMockup />;
      case 'orbit':
        return <OrbitMockup />;
      case 'vault':
        return <VaultMockup />;
      case 'nestory':
        return <NestoryMockup />;
      case 'taskflow':
        return <TaskFlowMockup />;
      case 'bead':
        return <BeadMockup />;
      default:
        return null;
    }
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 md:px-12 overflow-hidden"
    >
      {/* Glow details */}
      <div className="absolute w-[45vw] h-[45vw] rounded-full bg-brand-primary/5 glow-blob top-10 left-10 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-left mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-brand-primary" />
            <span className="text-xs font-mono font-bold tracking-widest text-brand-primary uppercase">Case Studies</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-brand-text">
            Featured Projects.
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 border cursor-pointer ${activeTab === tab.id
                ? 'bg-brand-text text-brand-bg border-brand-text shadow-sm'
                : 'bg-brand-surface text-brand-text-muted border-brand-border hover:text-brand-text hover:border-brand-text/40'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects List with Alternating Layouts */}
        <framerMotion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
          className="space-y-32"
        >
          {visibleProjects.length === 0 && (
            <div className="text-center py-24 text-brand-text-muted text-sm sm:text-base">
              No Chrome Extensions available yet.
            </div>
          )}
          {visibleProjects.map((proj, index) => {
            const isEven = index % 2 === 0;
            return (
              <framerMotion.div
                key={proj.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${isEven ? '' : 'lg:flex-row-reverse'
                  }`}
              >
                {/* Visual Mockup Column */}
                <div className={`col-span-1 lg:col-span-6 w-full h-[320px] sm:h-[400px] glass-panel rounded-2xl p-6 relative group overflow-hidden ${isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}>
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/5 via-transparent to-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="w-full h-full flex justify-center items-center transform group-hover:scale-[1.02] transition-transform duration-500">
                    {renderVisualMockup(proj.visual)}
                  </div>
                </div>

                {/* Details Column */}
                <div className={`col-span-1 lg:col-span-6 flex flex-col items-start text-left ${isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}>
                  {/* Project Tag */}
                  <span className="text-xs font-mono font-bold text-brand-primary tracking-widest uppercase mb-3 block">
                    {proj.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight mb-3 hover:text-brand-primary transition-colors duration-300">
                    {proj.title}
                  </h3>

                  {/* Description */}
                  <p className="text-brand-text-muted text-sm sm:text-base leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  {/* Bullet Achievements */}
                  <ul className="space-y-2 text-xs sm:text-sm text-brand-text-muted mb-6">
                    {proj.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-brand-primary select-none mt-0.5">▪</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-3 py-1 rounded-full border border-brand-border bg-brand-surface text-brand-text font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  {proj.github && (
                    <div className="flex items-center gap-4">
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="magnetic px-5 py-2.5 rounded-xl bg-brand-text text-brand-bg hover:bg-brand-surface hover:text-brand-text border border-brand-text text-xs font-bold tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-sm"
                      >
                        <GitHubIcon size={14} />
                        <span>Source Code</span>
                      </a>
                    </div>
                  )}
                </div>
              </framerMotion.div>
            );
          })}
        </framerMotion.div>
      </div>
    </section>
  );
}

// Simple internal icon for checkmark mockup
function CheckCircleMock({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
