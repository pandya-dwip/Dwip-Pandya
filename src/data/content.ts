// Single source of truth for portfolio content. Facts here come from the
// previous version of the site; wording is edited, meaning is not.

export const profile = {
  name: 'Dwip Pandya',
  roles: ['Software QA Engineer', 'QA Automation Engineer'],
  location: 'Ahmedabad, India',
  timeZone: 'Asia/Kolkata',
  careerStart: '2025-11-01', // start of QA career, drives the dynamic experience text
  availability: 'Open to QA Automation roles',
  email: 'aydnapdwip@gmail.com',
  phone: '+91 83200 36370',
  phoneHref: 'tel:+918320036370',
  github: 'https://github.com/pandya-dwip',
  linkedin: 'https://www.linkedin.com/in/pandya-dwip/',
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: 2600, suffix: '+', label: 'Automated tests', note: 'Written and maintained' },
  { value: 35, suffix: 's', label: 'Regression run', note: 'Down from a 10-minute manual cycle' },
  { value: 4, suffix: '×', label: 'Faster suites', note: 'Through parallel execution' },
];

export const focus = [
  {
    title: 'Full-stack automation',
    body: 'End-to-end suites across web (Playwright, JS/TS), mobile (Flutter integration_test on Android & iOS) and APIs (Postman).',
  },
  {
    title: 'Self-healing CI/CD',
    body: 'GitHub Actions workflows with quality gates, an 80% pass-threshold evaluator and automatic commit rollback.',
  },
  {
    title: 'Custom QA tooling',
    body: 'An internal test reporting platform that centralized run history and eliminated weekly manual reporting.',
  },
  {
    title: 'Backend debugging',
    body: 'A Laravel & PHP background that helps trace defects down to the API and database early.',
  },
];

export const education = {
  school: 'Gujarat Technological University',
  degree: 'B.Tech in Computer Engineering',
  period: '2021 — 2025',
  score: 'CGPA 9.18 / 10',
};

export type Role = {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    role: 'Software Quality Assurance Engineer',
    company: 'CIMCON Software India Pvt. Ltd.',
    period: 'Apr 2026 — Present',
    location: 'Ahmedabad',
    points: [
      'Architecting Playwright (TS/JS) automation wrappers for end-to-end web application testing.',
      'Designing self-healing CI/CD pipelines in GitHub Actions with 80% metric threshold gates and autonomous commit rollback workflows.',
      'Building mobile E2E automation suites with Flutter integration_test on Android and iOS.',
      'Configuring automated API test beds in Postman and mock validation pipelines.',
      'Developing custom test execution and reporting portals with Vite and ExcelJS to replace manual reporting.',
      'Using AI across the QA lifecycle: test suites from SRS, locators and Page Objects from inspected HTML, plus defect reports, QA verification comments, release notes, sprint summaries and Minutes of Meeting.',
      'Handling customer support queries, client and management meetings for requirements, and cross-team QA coordination across concurrent projects.',
    ],
    stack: ['Playwright · TS', 'Playwright · Python', 'GitHub Actions', 'Flutter', 'ExcelJS', 'Vite', 'JIRA', 'Bitbucket'],
  },
  {
    role: 'QA & Testing Engineer',
    company: 'Infopercept Consulting Pvt. Ltd.',
    period: 'Nov 2025 — Apr 2026',
    location: 'Ahmedabad',
    points: [
      'Designed and executed test suites across 7 core modules, covering functional, edge-case, boundary and negative scenarios on cyber security panels.',
      'Owned the full defect lifecycle — logging, tracking and validating patches.',
      'Collaborated through GitLab pipelines, JIRA, ClickUp and Trello for agile team tracking.',
    ],
    stack: ['Manual Testing', 'Playwright · JS', 'POM', 'Postman', 'GitLab', 'Trello'],
  },
  {
    role: 'Back End Developer',
    company: 'Viaansh Infotech LLP',
    period: 'Apr 2025 — Jul 2025',
    location: 'Ahmedabad',
    points: [
      'Engineered MVC RESTful APIs and backend routes in Laravel and PHP.',
      'Optimized MySQL schemas, indexes and queries, reducing query load times by ~30%.',
      'Developed multi-tenant backend architectures with detailed diagnostics and system logs.',
      'Sanjivani HMS: a multi-tenant hospital management system where multiple hospitals and clinics run independently in one instance, with isolated data and customizable access.',
      'Built its patient, appointment, billing, medical-record and user-role modules, streamlining end-to-end hospital operations.',
      'Implemented secure authentication and RBAC for admins, doctors, receptionists and patients, with HIPAA-style privacy awareness.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'REST APIs', 'RBAC', 'Postman'],
  },
  {
    role: 'Laravel & PHP Developer Intern',
    company: 'Akash TechnoLabs',
    period: 'Oct 2024 — Apr 2025',
    location: 'Ahmedabad',
    points: [
      'Designed databases and built custom plugins as Laravel backend modules.',
      'Developed MVC architectures and PHP configurations for administrative tools.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Postman'],
  },
  {
    role: 'WordPress Developer Intern',
    company: 'Viaansh Infotech LLP',
    period: 'Mar 2024 — Jul 2024',
    location: 'Ahmedabad',
    points: [
      'Customized WordPress themes, templates and backend admin hooks.',
      'Wrote clean PHP templates, styles and custom widgets.',
      'Sanjivani: a fast, scalable WordPress theme for doctors in core PHP and custom CSS, with Redux theme options, TGM Plugin Activation and one-click demo import.',
      'Resolved critical Redux and TGMPA conflicts and tuned Elementor styling compatibility without disabling core features.',
    ],
    stack: ['WordPress', 'PHP', 'CSS3', 'Redux Framework', 'Elementor'],
  },
];

export type Skill = { name: string; notes: string[] };
export type SkillGroup = { group: string; skills: Skill[] };

export const skills: SkillGroup[] = [
  {
    group: 'Testing & Automation',
    skills: [
      { name: 'Playwright', notes: ['JavaScript, TypeScript & Python', 'Page Object Model', 'Framework design', 'Locator & wait strategies', 'E2E quality gates & HTML reports'] },
      { name: 'Manual Testing', notes: ['Positive & negative functional testing', 'Smoke, sanity & regression', 'Exploratory testing', 'Boundary, negative & security testing', 'Integration & end-to-end flows'] },
      { name: 'Flutter integration_test', notes: ['flutter_test & integration_test', 'Mobile application automation', 'Android & iOS E2E flows', 'Dart'] },
      { name: 'API Testing · Postman', notes: ['Collections & scripts', 'REST API automation', 'Request chaining', 'Response & schema validation', 'Token-based auth testing'] },
      { name: 'Test Reporting', notes: ['Custom reporting platform', 'Excel & Google Sheets reports', 'Module-wise analytics', 'Severity & priority dashboards'] },
      { name: 'AI-Assisted QA', notes: ['Test case generation from SRS', 'Locator & Page Object scaffolding', 'Defect reports & QA documentation', 'Release notes & sprint summaries'] },
    ],
  },
  {
    group: 'Languages & Data',
    skills: [
      { name: 'JavaScript', notes: ['Automation scripting', 'Asynchronous programming'] },
      { name: 'TypeScript', notes: ['Type-safe automation wrappers', 'Strict type assertions'] },
      { name: 'Python · PyTest', notes: ['Automation scripting', 'PyTest execution', 'Telemetry polling & listeners'] },
      { name: 'SQL · MySQL', notes: ['Relational data design', 'SQL query validation', 'Query & index optimization'] },
      { name: 'PHP · Laravel', notes: ['MVC architecture', 'REST API integration', 'Backend debugging'] },
      { name: 'React', notes: ['Component-based UIs for internal tools'] },
    ],
  },
  {
    group: 'Delivery & Tooling',
    skills: [
      { name: 'GitHub Actions · CI/CD', notes: ['Workflow automation', 'Quality gates & threshold evaluation', 'Self-healing rollbacks (git revert, gh CLI)', 'Vercel deployment integration'] },
      { name: 'Git & GitHub', notes: ['Version control', 'Branching & merging workflows'] },
      { name: 'GitLab · Bitbucket', notes: ['GitLab CI pipelines', 'Pull request reviews'] },
      { name: 'JIRA · ClickUp · Trello', notes: ['Defect tracking', 'Agile & Scrum sprint boards', 'QA timeline tracking'] },
      { name: 'Vite', notes: ['Fast tooling for internal QA apps'] },
    ],
  },
];

export type CaseStudy = {
  title: string;
  kind: string;
  color: string;
  summary: string;
  points: string[];
  flow: string[];
  stack: string[];
  github?: string;
  npm?: string;
};

// Engineering case studies, shown large.
export const caseStudies: CaseStudy[] = [
  {
    title: 'ReportWright',
    kind: 'Open-source npm package · v1.0.0',
    color: '#FFE45E',
    summary:
      'My first published npm package: turns Playwright and pytest runs into an offline HTML report that also shows the tests that never ran.',
    points: [
      'Static discovery parses JS/TS and Python via AST without executing code, merged with results by SHA-256 test IDs.',
      'Zero-framework dashboard over file:// with retries, flaky analysis, failure groups and a strict CSP.',
      'Hardened and verified: XXE-safe XML reader, 40,000-testcase imports, Node 22/24/26 on Linux and Windows CI.',
    ],
    flow: ['Discover (AST)', 'Run / import', 'Merge by ID', 'Offline report'],
    stack: ['TypeScript', 'Node.js', 'Playwright', 'pytest', 'Babel', 'Lezer', 'Vitest'],
    github: 'https://github.com/pandya-dwip/reportwright',
    npm: 'https://www.npmjs.com/package/reportwright',
  },
  {
    title: 'Nuvora CI/CD',
    kind: 'Self-healing delivery pipeline',
    color: '#FF5A1F',
    summary:
      'An enterprise-grade pipeline with a three-stage sequential quality gate and an autonomous self-healing rollback engine guarding zero-downtime production deploys to Vercel.',
    points: [
      'Quality gate runs ESLint static analysis, a Vite build and 53 Playwright E2E browser scenarios.',
      'An 80% pass-rate evaluator halts the pipeline and blocks deployment when compliance drops below the bar.',
      'A rollback engine (GitHub Actions + gh CLI) reverts the broken commit on main and re-dispatches the pipeline, recovering in under 2 minutes with zero human intervention.',
      'Full observability: HTML reports, failure screenshots, DOM snapshots and video recordings kept as CI artifacts.',
    ],
    flow: ['ESLint', 'Vite build', '53 E2E tests', '≥ 80% gate', 'Deploy / revert'],
    stack: ['GitHub Actions', 'Playwright', 'TypeScript', 'Node.js', 'Vite', 'Vercel'],
    github: 'https://github.com/pandya-dwip/Nuvora',
  },
  {
    title: 'QA Reporting Platform',
    kind: 'Internal test execution & reporting tool',
    color: '#C6F24E',
    summary:
      'A custom internal platform that replaced spreadsheet-based QA reporting with centralized, comparable history of every test run.',
    points: [
      'Live dashboard of execution results, pass rates, failure trends and module-wise severity.',
      'One-click, multi-sheet Excel and Google Sheets exports.',
      'Execution-log tracking for 80+ test cases, compared across test cycles.',
    ],
    flow: ['Test runs', '2000+ case logs', 'Trends & severity', 'Excel / Sheets'],
    stack: ['React', 'Vite', 'ExcelJS', 'Chart.js', 'Google Sheets API'],
    github: 'https://github.com/pandya-dwip/qa-report-generator',
  },
  {
    title: 'CIMTrack Mobile',
    kind: 'Flutter E2E automation suite',
    color: '#FFC53D',
    summary:
      'End-to-end mobile automation with Flutter integration_test covering critical workflows and regression on Android and iOS.',
    points: [
      'Automated authentication, CRUD, history validation and role-based workflows across modules.',
      'Page Object Model architecture with centralized locators and modular utilities.',
      'Stability through tuned wait strategies, GetIt dependency resets and resilient assertions.',
    ],
    flow: ['Auth', 'CRUD', 'History', 'Role access', 'Android + iOS'],
    stack: ['Flutter', 'Dart', 'integration_test', 'GetIt', 'POM'],
  },
  {
    title: 'GSOS Web Automation',
    kind: 'Playwright framework',
    color: '#4ADE80',
    summary:
      'A Playwright automation framework for the GSOS web application, built on the Page Object Model in JavaScript and TypeScript.',
    points: [
      'Page Object Model structure for cleaner, more maintainable tests.',
      'Session handling persists authentication state across runs, reducing overall suite execution time.',
      'Parameterized locators and flexible selectors keep dynamic elements stable across runs.',
    ],
    flow: ['Page objects', 'Stored auth', 'Dynamic locators', 'Stable runs'],
    stack: ['Playwright', 'JavaScript', 'TypeScript', 'POM'],
  },
  {
    title: 'API Test Suites',
    kind: 'Postman + JavaScript',
    color: '#FF8AD8',
    summary:
      'API suites built as Postman collections that cover CRUD operations across multiple service endpoints.',
    points: [
      'Pre-request and test scripts handle tokens and chained requests.',
      'Token-based authorization and session flows validated end to end.',
      'Response, schema and business-logic assertions with status and error checks.',
    ],
    flow: ['Get token', 'Chain requests', 'Assert schema', 'Business rules'],
    stack: ['Postman', 'JavaScript', 'Newman', 'REST'],
  },
  {
    title: 'RTU Sensor Monitor',
    kind: 'Python automation for IoT telemetry',
    color: '#5EEAD4',
    summary:
      'A real-time Python automation system that monitors live IoT sensor data from a web dashboard, reducing manual monitoring effort.',
    points: [
      'Time-based polling with change detection through timestamp comparison.',
      'Listener architecture captures dynamic sensor values into structured JSON.',
      'Configurable test durations and dynamic sensor selection.',
    ],
    flow: ['Poll', 'Diff timestamps', 'Listen', 'Log JSON'],
    stack: ['Python', 'PyTest', 'MQTT', 'CSV'],
    github: 'https://github.com/pandya-dwip/RTU-Monitoring',
  },
  {
    title: 'Clair',
    kind: 'QA workspace · Chrome extension',
    color: '#7CC4FF',
    summary:
      'A cloud-synced MV3 extension that pairs offline SQLite (Wasm) with Supabase, automates Jira QA work and manages test cases in three tiers.',
    points: [
      'Supabase Auth (Google PKCE & email) over a 14-table RLS PostgreSQL sync engine with last-write-wins conflict resolution.',
      'Scheduled Jira Cloud syncs produce consolidated QA tasks, verify/reopen checklists and weekly QA reports.',
      'Kanban, Gantt timelines, release points, a command palette and 3-tier test case management.',
    ],
    flow: ['SQLite (Wasm)', 'Sync engine', 'Supabase', 'Jira sync', 'QA reports'],
    stack: ['JavaScript', 'Chrome MV3', 'Supabase', 'PostgreSQL', 'Jira Cloud API'],
    github: 'https://github.com/pandya-dwip/project-extension',
  },
];

export type SideProject = {
  title: string;
  kind: 'Flutter app' | 'Chrome extension';
  color: string;
  summary: string;
  stack: string[];
  github?: string;
};

// Products built outside QA work: shown as an index list.
export const sideProjects: SideProject[] = [
  { title: 'Nestory', kind: 'Flutter app', color: '#E9E3D3', summary: 'Offline-first memory vault and calendar companion with isolated databases and two-way Google Calendar delta sync.', stack: ['Flutter', 'Drift', 'Calendar API'] },
  { title: 'TaskFlow', kind: 'Flutter app', color: '#C6F24E', summary: 'Local-first task manager with a recurring-tasks engine, exact-alarm reminders and salted SHA-256 local auth.', stack: ['Flutter', 'sqflite', 'Provider'] },
  { title: 'Expense Manager', kind: 'Flutter app', color: '#4ADE80', summary: 'Offline-first personal finance app with multi-account wallets, budgets, analytics and backup/restore.', stack: ['Flutter', 'Drift', 'fl_chart'], github: 'https://github.com/pandya-dwip/expense_manager' },
  { title: 'Nuvio', kind: 'Flutter app', color: '#FFC53D', summary: 'A minimalist, fully offline notes app with a block-based editor, nested folders and scheduled backups.', stack: ['Flutter', 'Riverpod'], github: 'https://github.com/pandya-dwip/nuvio' },
  { title: 'GoNext', kind: 'Flutter app', color: '#FF8AD8', summary: 'Organize favorite restaurants, shops and travel spots with maps, geocoding and privacy-first local storage.', stack: ['Flutter', 'Riverpod', 'Hive', 'Maps'], github: 'https://github.com/pandya-dwip/gonext' },
  { title: 'Bead Tracker', kind: 'Flutter app', color: '#FF5A1F', summary: 'Japa counter on a 108-bead mala with haptics, streak analytics and a heatmap calendar.', stack: ['Flutter', 'Isar', 'Riverpod'], github: 'https://github.com/pandya-dwip/bead_tracker' },
  { title: 'StickyNote', kind: 'Chrome extension', color: '#FFE45E', summary: 'Offline-first notes workspace with a live Markdown editor, command palette and a fake data generator for testers.', stack: ['JavaScript', 'MV3'], github: 'https://github.com/pandya-dwip/Sticky-notes' },
  { title: 'Orbit UI', kind: 'Chrome extension', color: '#7CC4FF', summary: 'A New Tab workspace with lock screen, calendar, task dock, notepad and browser-wide dark mode.', stack: ['JavaScript', 'MV3', 'Unsplash API'] },
  { title: 'LockVault', kind: 'Chrome extension', color: '#5EEAD4', summary: 'Local-first credential vault with login auto-capture, SPA-safe autofill and a Web Crypto password generator.', stack: ['JavaScript', 'MV3', 'Web Crypto'] },
];

export const approach = [
  {
    title: 'Read the requirement like a contract',
    body: 'Before a single test exists I map what the feature must do, for whom, and under which roles. Ambiguity caught here is the cheapest bug there is.',
  },
  {
    title: 'Hunt the edges',
    body: 'Positive and negative paths, boundaries, empty states, expired tokens, permissions. Most defects live exactly where assumptions end.',
  },
  {
    title: 'Validate by hand first',
    body: 'Exploratory, smoke and end-to-end passes show how the product really behaves — and which flows deserve automation.',
  },
  {
    title: 'Automate what earns it',
    body: 'Stable, high-value flows become Playwright and Flutter suites on the Page Object Model, with central locators and resilient waits.',
  },
  {
    title: 'Test beneath the UI',
    body: 'Chained Postman requests, token handling and schema checks validate the API contract directly. Backend experience helps me trace a failure to its source.',
  },
  {
    title: 'Make regression boring',
    body: 'Reused sessions, parallel workers and tracked run history turn regression into a fast, repeatable signal instead of a ritual.',
  },
  {
    title: 'Gate the pipeline',
    body: 'Lint, build and E2E stages run in CI against a pass-rate threshold. Below the bar nothing ships — and a broken main reverts itself.',
  },
];

// Floating profile card (see ProfileCard.tsx). Everything shown on the card comes from here.
export const profileCard = {
  name: profile.name,
  // TODO: add your photo — put the file in /public (e.g. /public/profile.webp) and set photo: '/profile.webp'.
  // While empty, the card shows a "DP" monogram instead.
  photo: '',
  designation: 'Software QA Engineer',
  // Bio (from the resume): first sentence on the front, achievements as highlights on the back.
  intro:
    'QA Automation Engineer proficient in Playwright (JavaScript, TypeScript, Python) and Flutter integration_test, with expertise in POM-based framework design, API validation and E2E regression automation across web and mobile.',
  experienceSince: profile.careerStart, // years in QA are calculated from this date
  projectCount: caseStudies.length + sideProjects.length, // projects listed on this site
  automatedTests: '2600+', // optional: set to '' to hide this stat
  skills: [
    'Playwright',
    'JavaScript',
    'TypeScript',
    'Python',
    'POM',
    'API Testing',
    'E2E Regression',
    'Flutter Testing',
    'CI/CD',
    'SQL',
  ],
  expertise: [
    { group: 'Automation', items: ['Playwright', 'JavaScript', 'TypeScript', 'Python'] },
    { group: 'Testing', items: ['API Validation', 'E2E Regression', 'Functional', 'Manual'] },
    { group: 'Mobile', items: ['Flutter integration_test'] },
    { group: 'CI/CD', items: ['GitHub Actions', 'Vercel', 'Git', 'Jira'] },
    { group: 'Database', items: ['SQL', 'Data Validation'] },
  ],
  highlights: [
    'Self-healing CI/CD pipeline with autonomous quality gates on GitHub Actions and Vercel',
    'AI across the QA lifecycle: test generation, automation scaffolding and documentation',
    'Custom Vite-based reporting platform replacing manual reporting workflows',
  ],
  github: profile.github,
  linkedin: profile.linkedin,
  email: profile.email,
};

// Opening "AI QA agent" run (see QaLoader.tsx). A scripted animation: nothing here calls a real AI service,
// and the mock app, findings and numbers are illustrative.
export const qaRun = {
  domain: 'dwip.in',
  prompt: 'Hi, https://dwip.in — test this software and give me bug findings and enhancements.',
  agents: ['ChatGPT', 'Claude', 'Gemini', 'Copilot'] as const,
  // One step per inspected element of the real hero (target = CSS selector). locators / scenarios add to the totals.
  steps: [
    { status: 'Analyzing DOM structure…', target: '#home', locator: "page.locator('#home')", dom: 24, locators: 0, scenarios: 0 },
    { status: 'Identifying content…', target: `[data-locator="getByText('I break software on purpose')"]`, locator: "getByText('I break software on purpose')", locators: 6, scenarios: 3 },
    { status: 'Detecting interactive elements…', target: `[data-locator="getByRole('link', { name: 'See the work' })"]`, locator: "getByRole('link', { name: 'See the work' })", locators: 6, scenarios: 4, click: true },
    { status: 'Validating element visibility…', target: `[data-locator="getByRole('link', { name: 'Get in touch' })"]`, locator: "getByRole('link', { name: 'Get in touch' })", locators: 6, scenarios: 5 },
  ],
  // step = index of the step during which the finding surfaces. All findings count towards the totals;
  // only those marked toast pop up as a notification.
  findings: [
    { id: 'BUG-002', kind: 'bug', tag: 'High', text: 'Invalid credentials validation missing.', step: 1, target: 'email', toast: true },
    { id: 'BUG-003', kind: 'bug', tag: 'Medium', text: 'Password visibility toggle not working.', step: 1, target: 'eye', toast: true },
    { id: 'ENH-003', kind: 'enh', tag: 'Forms', text: 'Improve form validation feedback.', step: 1 },
    { id: 'BUG-001', kind: 'bug', tag: 'Critical', text: 'Login button not responding.', step: 2, target: 'login', toast: true },
    { id: 'ENH-001', kind: 'enh', tag: 'UX', text: 'Improve login error messaging.', step: 2, toast: true },
    { id: 'ENH-002', kind: 'enh', tag: 'UX', text: 'Add loading indicator during authentication.', step: 2 },
    { id: 'BUG-004', kind: 'bug', tag: 'High', text: 'Dashboard data not loading.', step: 3, target: 'cards', toast: true },
    { id: 'BUG-005', kind: 'bug', tag: 'Low', text: 'Dropdown alignment issue detected.', step: 3, target: 'range' },
    { id: 'ENH-004', kind: 'enh', tag: 'Responsive', text: 'Optimize responsive layout.', step: 3, toast: true },
  ] as { id: string; kind: 'bug' | 'enh'; tag: string; text: string; step: number; target?: string; toast?: boolean }[],
};

// Talks & workshops at Ahmedabad Institute of Technology (photos in /public/talks), newest first.
const photos = (name: string, n: number) => Array.from({ length: n }, (_, i) => `/talks/${name}-${i + 1}.jpg`);
export const talks = [
  {
    kind: 'Workshop',
    date: 'Feb 2025',
    title: 'Web Development + AI',
    summary:
      'Two hands-on sessions: building a landing page with ChatGPT, Gemini and Claude, then template and structure analysis, ending with an AI-assisted IT-company website challenge.',
    highlight: '89.1% rated it 5★ · 100% would attend again',
    photos: photos('webdev-ai-workshop', 3),
  },
  {
    kind: 'Workshop',
    date: 'Sep 2024',
    title: 'AI & Prompt Engineering',
    summary:
      'LLMs, NLP and effective prompting, then practicals with ChatGPT, Gemini, Claude and Gamma: reports, image generation, a no-code website and a 10-slide deck.',
    quote: 'I’ve attended all of sir’s seminars and workshops, and I always come away having learned something new.',
    photos: photos('ai-workshop', 3),
  },
  {
    kind: 'Session',
    date: 'Sep 2024',
    title: 'Doubt-clearing & LinkedIn',
    summary:
      'For first-years across all branches: GTU 100-point strategy, getting started with coding, technical and soft skills, and building a strong LinkedIn profile.',
    photos: photos('doubt-session', 2),
  },
  {
    kind: 'Seminar',
    date: 'Aug 2024',
    title: 'Career & Academic Guidance',
    summary:
      'An engineering roadmap for first-years: GATE and job preparation, resumes, soft skills, IT job roles and the skills service companies hire for.',
    quote: 'The seminar was incredibly insightful! I now have a clear roadmap for my engineering journey and how to prepare for GATE.',
    photos: photos('career-seminar', 3),
  },
];
