# Dwip Pandya — Software QA Engineer Portfolio

Portfolio of **Dwip Pandya**, Software QA Engineer, QA Automation Engineer and SDET. Built with **React 19**, **TypeScript**, **Tailwind CSS**, **GSAP** and **Vite**. Hosted live at **[https://dwip.in](https://dwip.in)**.

---

## 🌟 Design & Features

The site is art-directed as a **test report**: an editorial, Swiss-grid layout in ink and paper with a single signal-orange accent, and a page that reads like a test run.

- **Hero:** The name renders "broken" while a Playwright-style assertion types out, then snaps into place with a passing check. On desktop, a Playwright-style element picker shows a locator for whatever you hover.
- **About:** A scroll-scrubbed word reveal, counting stats, focus areas and education.
- **Experience:** Laid out as a "release history": an accessible accordion with a scroll-drawn progress rail.
- **Skills:** A "test matrix" with a sticky inspector panel showing the checks behind each skill.
- **Work:** Case studies in a pinned horizontal scroll. Each has its own colour identity and an animated pipeline diagram. Other products appear as an index with a cursor-following preview.
- **Approach:** A spec file where each `it()` block flips from pending to passing as you scroll.
- **Contact:** The FormSubmit contact form, copy-to-clipboard channels, and a full-bleed footer wordmark.
- **Motion system:** Lenis smooth scroll on GSAP's ticker, plus `data-reveal` attributes for line, word and fade reveals, section clip transitions, counters and magnetic buttons.
- **Accessibility:** Skip link, keyboard-reachable everything, focus-visible styles, and a menu dialog with Escape and focus return. Under `prefers-reduced-motion`, there is no smooth scroll, no pinning and no loader animation.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 & TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS 3 |
| **Animation** | GSAP (ScrollTrigger, SplitText) |
| **Smooth Scroll** | Lenis |
| **Icons** | Lucide React & custom SVG brand icons |
| **Fonts** | Bricolage Grotesque, Instrument Serif, JetBrains Mono (Google Fonts, OFL) |
| **Deployment** | Apache Web Server (Hostinger FTP / FileZilla) |

---

## 📂 Project Structure

```
src/
├── data/content.ts        # All portfolio content (single source of truth)
├── lib/motion.ts          # GSAP plugin registration, Lenis handle, scroll helpers
├── hooks/
│   ├── useLenis.ts        # Smooth scroll synced with ScrollTrigger
│   ├── useReveals.ts      # data-reveal / data-clip / data-count scroll animations
│   ├── useGsap.ts         # Scoped GSAP context with automatic cleanup
│   └── useMagnetic.ts     # Magnetic hover for buttons
├── components/            # Loader, Cursor, Navbar, Hero, About, Experience,
│                          # Skills, Projects, Approach, Contact, Footer, ...
├── utils/experience.ts    # Dynamic years-of-experience text
├── App.tsx
└── index.css              # Tokens, components and animation styles
```

To update content, edit `src/data/content.ts`. Components read everything from there.

---

## 💻 Local Development Setup

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/pandya-dwip/Dwip-Pandya.git
cd Dwip-Pandya
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
This compiles TypeScript, bundles React assets, and outputs optimized production files into the `dist/` directory (including `.htaccess`).


## 🚀 Phase 2 Plan: Standalone Sub-Directory Projects

In **Phase 2**, standalone display projects (e.g. non-tech portfolios, showcase sites, and custom sub-projects) will be hosted alongside the main portfolio under dedicated sub-paths (e.g., `dwip.in/<project-name>`).

### Server Architecture for Standalone Projects

Each standalone project will reside in its own subfolder inside `/public_html`:

```
public_html/
├── .htaccess            # Main Portfolio Apache SPA Router
├── index.html           # Main Portfolio Entry (dwip.in)
├── assets/              # Main Portfolio Assets
└── <project-name>/      # Standalone Display Project (dwip.in/<project-name>)
    ├── index.html       # Standalone project entry point
    └── assets/          # Standalone project assets
```

### How to Deploy a Standalone Sub-Directory Project:

1. Connect to the server via **FileZilla** / FTP.
2. Navigate to `/public_html`.
3. Create a new directory named after the project (e.g., `/public_html/<project-name>`).
4. Upload all build output files of that standalone project directly into `/public_html/<project-name>/`.
5. Access your new standalone project live at `https://dwip.in/<project-name>`.

*Note: The root `.htaccess` file is pre-configured with `RewriteCond %{REQUEST_FILENAME} !-d` so Apache automatically detects and serves sub-directory projects without route conflicts.*
