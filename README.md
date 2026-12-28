# Gaurav Kumar Gupta - Interactive Portfolio
 
**🔗 Live Demo:** [gaurav-portfolio-psi-sand.vercel.app](https://gaurav-portfolio-psi-sand.vercel.app/)
 
## 1. Project Overview
 
**CURRENT:**
A highly interactive, visually immersive personal portfolio web application built for Gaurav Kumar Gupta, an AI & Data Science undergraduate student.
 
*   **Current Status:** React frontend with a working Django REST backend
*   **Architecture:** Single Page Application (SPA)
*   **Backend:** Django REST Framework with SQLite development database, Django Admin, and project media serving
*   **Major Features:** 3D interactive physics Lanyard, clickable card scale/rotation, cursor-following project border glow, WebGL Galaxy shader, smooth scrolling, project API data, responsive sections, and automatic browser theme detection.
*   **Design Philosophy:** Monochromatic structural foundations with vibrant, interactive 3D and WebGL elements serving as the primary visual flair. Glassmorphism UI overlaying deep/animated backgrounds.
 
### Latest Updates
 
*   Project cards now load from `backend/api/projects/` and support Django media images with frontend fallbacks for missing files.
*   The project grid includes a GSAP cursor-following spotlight and border glow effect.
*   The lanyard ID card scales and rotates 180 degrees when clicked. Its back shows `CGC University Mohali` and `B.tech in Artificial Intelligence & Data Science`.
*   The initial theme follows the browser's `prefers-color-scheme` setting and responds to system theme changes; the header toggle remains available.
 
## 2. Technology Stack
 
### Core
*   React
*   TypeScript
*   Vite
 
### Styling
*   Tailwind CSS
*   clsx & tailwind-merge
 
### Animation
*   Framer Motion (`motion`)
*   GSAP (`@gsap/react`, `gsap`)
 
### 3D / WebGL
*   Three.js
*   React Three Fiber (`@react-three/fiber`)
*   React Three Rapier (`@react-three/rapier`)
*   React Three Drei (`@react-three/drei`)
*   OGL (Custom lightweight WebGL shaders)
*   MeshLine (`meshline`)
 
### Utilities
*   Lenis (Smooth scrolling)
*   Lucide React (Icons)
*   Recharts (Radar chart)
*   React CountUp
 
### Development Tools
*   npm
*   TypeScript compiler (tsc)
*   Vite (dev server, bundler)
 
## 3. Complete Dependency Documentation
 
**CURRENT:**
 
| Dependency | Version | Purpose | Where Used | Importance |
| ---------- | ------- | ------- | ---------- | ---------- |
| `react` & `react-dom` | ^19.0.1 | Core UI library | Everywhere | Critical |
| `vite` | ^6.2.3 | Build tool & dev server | Build | Critical |
| `typescript` | ~5.8.2 | Static typing | Build | Critical |
| `tailwindcss` | ^4.1.14 | Styling | UI Components | Critical |
| `three` | ^0.164.0 | 3D rendering engine | `Lanyard.tsx` | High |
| `@react-three/fiber` | ^9.7.0 | React 3D reconciler | `Lanyard.tsx` | High |
| `@react-three/rapier` | ^2.2.0 | 3D Physics engine | `Lanyard.tsx` | High |
| `ogl` | ^1.0.11 | Minimal WebGL wrapper | `Galaxy.jsx` | High (Dark Mode bg) |
| `motion` | ^12.23.24 | Animation & Drag physics | Throughout UI | High |
| `lenis` | ^1.3.26 | Smooth scrolling | `App.tsx` | High |
| `recharts` | ^3.10.1 | Radar Chart | `EducationSection.tsx` | Medium |
| `lucide-react` | ^0.546.0 | Iconography | Throughout UI | Medium |
| `gsap` | ^3.15.0 | Cursor spotlight and glow animation | `ProjectsSection.tsx` | Medium |
 
## 4. Complete Project Structure
 
**CURRENT:**
 
```text
project-root/
├── README.md                         (Project documentation)
├── backend/                          (Django REST API and database)
│   ├── manage.py                      (Django command entry point)
│   ├── db.sqlite3                     (Local development database)
│   ├── projects/                      (Uploaded project images)
│   ├── core/                          (Portfolio Django application)
│   │   ├── __init__.py
│   │   ├── admin.py                   (Django Admin registrations)
│   │   ├── apps.py                    (App configuration)
│   │   ├── models.py                  (Profile, Project, Skill, etc.)
│   │   ├── serializers.py             (REST API serializers)
│   │   ├── urls.py                    (API route registration)
│   │   ├── views.py                   (API viewsets and contact endpoint)
│   │   └── migrations/                (Database schema migrations)
│   ├── portfolio_backend/             (Django project configuration)
│   │   ├── __init__.py
│   │   ├── asgi.py                    (ASGI deployment entry point)
│   │   ├── settings.py                (Django, database, CORS, and media settings)
│   │   ├── urls.py                    (Admin, API, and media URL routing)
│   │   └── wsgi.py                    (WSGI deployment entry point)
│   └── venv/                          (Local Python virtual environment)
└── frontend/                          (React/Vite single-page application)
    ├── package.json                   (NPM dependencies and scripts)
    ├── tsconfig.json                  (TypeScript configuration)
    ├── vite.config.ts                 (Vite, Tailwind, alias, and HMR configuration)
    ├── index.html                     (Browser document shell and theme bootstrap)
    ├── public/                        (Public 3D, image, and static assets)
    ├── src/
    │   ├── App.tsx                    (Page composition and Lenis loop)
    │   ├── main.tsx                   (React bootstrap)
    │   ├── index.css                  (Tailwind entry and shared styles)
    │   ├── global.d.ts                (Global TypeScript declarations)
    │   ├── lib/
    │   │   ├── data.ts                (Remaining static portfolio content)
    │   │   └── utils.ts               (Shared class utilities)
    │   ├── services/
    │   │   └── api.ts                 (Django API client and media URL handling)
    │   └── components/
    │       ├── AboutSection/
    │       ├── CareerSection/
    │       ├── ContactSection/
    │       ├── EducationSection/
    │       ├── Footer/
    │       ├── Header/
    │       ├── HeroSection/
    │       ├── Lanyard/
    │       │   └── CardImage.ts       (Generated ID card front/back SVGs)
    │       ├── ProjectsSection/
    │       │   └── ProjectsSection.css (Cursor border glow styles)
    │       ├── ServicesSection/
    │       ├── TechStackSection/
    │       ├── CustomCursor.tsx
    │       ├── DotField/
    │       ├── FloatingDock.tsx
    │       ├── Galaxy.css / Galaxy.jsx (Dark WebGL background)
    │       ├── LiveBackground.tsx
    │       ├── MagicRings.css / MagicRings.tsx
    │       ├── NeumorphicBackground.tsx
    │       ├── PendulumBadge.tsx
    │       ├── ScrollProgress.tsx
    │       ├── TextType.css / TextType.tsx
    │       └── ThemeTransitionOverlay.tsx
    └── *.cjs                          (One-off maintenance and patch scripts)
```
 
## 5. File-by-File Documentation
 
### `src/main.tsx`
*   **Purpose:** Application entry point.
*   **Responsibility:** Mounts React to the DOM. Intercepts specific `console.warn` calls from WebAssembly dependencies (Rapier/Three.js) to keep the console clean.
*   **Modification Risk:** High. Do not remove the console interceptor or the console will flood with WASM parameter warnings.
 
### `src/App.tsx`
*   **Purpose:** Master layout controller.
*   **Responsibility:** Initializes the `Lenis` smooth scroll loop. Assembles UI sections.
*   **State:** None locally.
*   **Dependencies:** `lenis`.
*   **Modification Risk:** High. Breaking `requestAnimationFrame` here breaks smooth scrolling globally.
 
### `frontend/src/lib/data.ts`
*   **Purpose:** Central static database.
*   **Responsibility:** Holds static content still used by sections such as the hero, career, and education views.
*   **Note:** Projects are loaded from the Django API; this file is not the source of project images.
 
### `frontend/src/components/Header/Header.tsx`
*   **Purpose:** Global navigation and controls.
*   **State:** `isDark` (boolean), `isPlaying` (boolean).
*   **Main Functions:** `toggleTheme()` (triggers custom DOM events and Tailwind class changes), browser `prefers-color-scheme` synchronization, and `toggleAudio()` (controls HTML5 audio).
*   **Characteristics:** Fixed positioning, responsive hiding of links.
 
### `frontend/src/components/Lanyard/Lanyard.tsx`
*   **Purpose:** 3D Interactive Hero Element.
*   **Main Components:** `<RigidBody>`, `<BallCollider>`, `<CuboidCollider>`.
*   **Dependencies:** `@react-three/fiber`, `@react-three/rapier`.
*   **Interaction:** Dragging applies physics movement; clicking the ID card triggers a spring-like scale pulse and 180-degree rotation.
*   **Modification Risk:** Critical. Changing joint lengths (`useRopeJoint`) or masses without understanding Rapier physics will cause the scene to explode or glitch out.
 
### `src/components/Galaxy.jsx`
*   **Purpose:** Dark mode WebGL background.
*   **Dependencies:** `ogl`.
*   **Characteristics:** Highly performance-sensitive raw WebGL fragment and vertex shaders.
 
## 6. React Component Architecture
 
**CURRENT:**
 
```text
App (Provides Lenis scroll loop)
├── ThemeTransitionOverlay (z-[999])
├── LiveBackground (z-[-50])
│   ├── Galaxy (Dark Mode)
│   └── NeumorphicBackground (Light Mode)
├── CustomCursor
├── ScrollProgress
├── Header (z-[100])
├── Main
│   ├── HeroSection
│   │   └── Lanyard (R3F Canvas)
│   ├── AboutSection
│   ├── ServicesSection
│   ├── ProjectsSection (Consumes data.ts)
│   ├── CareerSection (Consumes data.ts)
│   ├── EducationSection (Consumes data.ts)
│   │   ├── RadarChart
│   │   └── HoverGlowCard
│   └── ContactSection
├── Footer
└── FloatingDock
```
 
## 7. Application Data Flow
 
**CURRENT:** Mixed API and static-content flow
 
```text
React frontend
   ├── Django REST API (/api/projects/, /api/profile/, etc.) → project/profile data
   └── src/lib/data.ts → remaining static portfolio content
                    ↓
                Rendered UI sections
```
*   No global state management exists.
*   API calls are handled in `frontend/src/services/api.ts` with `VITE_API_URL` support.
*   Project images are served by Django at `/media/projects/...` and normalized for the frontend.
 
## 8. Routing
 
**CURRENT:** Routing: NOT IMPLEMENTED.
The application uses hash-based anchor links (`#projects`, `#about`) intercepted by the `Lenis` library for smooth scrolling down a single page.
 
## 9. Dark Mode / Light Mode
 
**CURRENT:** 
*   **Implementation:** Custom DOM-based toggle.
*   **State:** Local state `isDark` in `Header.tsx`.
*   **Toggle Mechanism:** 
    1. Click fires `theme-transition-start` CustomEvent.
    2. `ThemeTransitionOverlay` catches event and covers screen.
    3. `Header` adds/removes `dark` class from `<html>` tag.
    4. Tailwind CSS repaints.
    5. `LiveBackground` observes `<html>` class mutation and fades background components.
*   **Initial preference:** Browser `prefers-color-scheme` is applied before React renders to prevent a theme flash.
*   **Live updates:** The app responds to browser/system theme changes.
*   **Persistence:** No localStorage override is stored; the browser preference remains the default source.
 
## 10. Responsive Design
 
**CURRENT:**
*   Uses Tailwind breakpoints (`sm:`, `md:`, `lg:`).
*   **Mobile:** 3D Lanyard clearcoat materials are disabled for performance. Navigation collapses into FloatingDock or is hidden.
*   **Desktop:** Multi-column grids (Projects go from 1 to 2 columns).
*   **Custom Cursor:** Hidden via CSS media queries on touch devices.
 
## 11. Animation / 3D / WebGL Architecture
 
**CURRENT:**
*   **Framer Motion:** Handles 2D UI reveals (`whileInView`) and 2D physics (`PendulumBadge.tsx` uses `useSpring` and `drag`).
*   **Three.js / Rapier:** Renders the physical lanyard. Uses `useRopeJoint` to chain rigid bodies.
*   **OGL:** Renders the dark mode `Galaxy.jsx` shader. 
*   **RISK:** Dual WebGL contexts (Three.js and OGL) run simultaneously in Dark Mode.
 
## 12. Design System
 
**CURRENT:**
*   **Colors:** Monochromatic base (zinc-50 to zinc-950), accent colors used selectively in pills (amber, purple, emerald, teal, fuchsia).
*   **Glassmorphism:** `glass-panel` utility class applies backdrop-blur and semi-transparent backgrounds.
*   **Border Radius:** Highly rounded (e.g., `rounded-3xl`, `rounded-[2rem]`).
*   **Values:** Directly hardcoded in Tailwind utility classes. Design tokens are NOT abstracted to CSS variables.
 
## 13. Assets
 
**CURRENT:**
*   **Images:** External URLs (Unsplash) hardcoded in `data.ts` and component files.
*   **Audio:** External URL (`SoundHelix`) hardcoded in `Header.tsx`.
*   **Icons:** Inline SVG generation via `lucide-react`.
 
## 14. Installation Requirements (Windows + VS Code)
 
### Step 1 — Install Node.js
Download and install Node.js (v18 or higher is required) from nodejs.org.
 
### Step 2 — Verify Node
Open your command prompt or powershell and run:
```bash
node -v
npm -v
```
 
### Step 3 — Open Project
Extract the downloaded ZIP file. Right click the extracted folder and select "Open with Code", or open VS Code and go to File > Open Folder.
 
### Step 4 — Open Terminal
In VS Code, press `` Ctrl + ` `` or go to Terminal > New Terminal.
 
### Step 5 — Install Dependencies
Run the following command to download all required packages:
```bash
npm install
```
 
### Step 6 — Start Server
Run the development server script:
```bash
npm run dev
```
 
### Step 7 — View App
Vite will typically start the server on port 3000. Open your browser and navigate to:
```text
http://localhost:3000
```
 
## 15. Running the Portfolio in VS Code
 
Once you have completed the installation above, your daily workflow in VS Code looks like this:
 
1. **Start Development:** Open the project in VS Code, open the terminal, and run `npm run dev`.
2. **Edit Source:** Open any `.tsx` file in the `src/` directory (for example, `src/lib/data.ts` to change text).
3. **Hot Reload:** When you save a file (`Ctrl + S`), Vite will automatically inject the changes into your browser without needing a full page refresh.
4. **Testing Changes:** Keep your browser window open side-by-side with VS Code to see your design changes instantly.
5. **Build Project:** When you are ready to deploy your site, stop the development server (`Ctrl + C`), and run `npm run build`. This compiles optimized static files into a new `/dist` folder.
6. **Preview Production Build:** Before deploying, run `npm run preview` to start a local static server serving the `/dist` folder. This confirms exactly what your deployed site will look like.
 
## 16. NPM Scripts
 
| Command | What It Does | When To Use |
| ------- | ------------ | ----------- |
| `npm run dev` | Starts Vite dev server (Port 3000, 0.0.0.0 host) | Active development |
| `npm run build` | Compiles TS and bundles with Vite | Pre-deployment |
| `npm run preview` | Serves the `/dist` output folder | Testing production build |
| `npm run clean` | Deletes build artifacts | Resetting workspace |
| `npm run lint` | Type-checks code with `tsc` | Debugging TypeScript errors |
 
## 17. Environment Variables
 
**CURRENT:** No environment variables are currently required. (Note: `DISABLE_HMR` is an internal flag used by AI Studio, but is not needed for local development).
 
## 18. Build Process
 
*   **Command:** `npm run build`
*   **Output:** `/dist`
*   **Configuration:** `vite.config.ts` explicitly raises `chunkSizeWarningLimit: 5000` to suppress warnings regarding the large filesize of the `three.js` dependency.
 
## 19. Deployment
 
**CURRENT:**
The `/dist` folder can be uploaded to any static hosting provider (Vercel, Netlify, GitHub Pages, Firebase Hosting). Because there is no client-side router, complex SPA fallback rules are not strictly required, though they are recommended.
 
## 20. Common Modification Guide
 
| What I Want To Change | File/Location | What To Modify |
| --------------------- | ------------- | -------------- |
| Name / Bio | `frontend/src/lib/data.ts` | Edit `RESUME_DATA` object |
| Projects / project images | `backend/core` and `backend/projects/` | Update Django Admin records and media files |
| 3D Lanyard Ribbon Length | `frontend/src/components/Lanyard/Lanyard.tsx` | Modify joint lengths in `useRopeJoint` |
| Theme Flash Color | `frontend/src/components/ThemeTransitionOverlay.tsx` | Edit Tailwind background classes |
| Desktop Nav Links | `frontend/src/components/Header/Header.tsx` | Edit `<nav>` anchor tags |
 
## 21. Troubleshooting
 
*   **Blank Screen / Canvas Error:** Check browser console. If `Galaxy.jsx` or `Lanyard.tsx` fails to compile shaders, the canvas crashes.
*   **"chunkSizeWarningLimit" during build:** Expected behavior. Three.js is large.
*   **Lanyard card falls off screen:** Rapier physics broke due to a mass or constraint imbalance. Revert `Lanyard.tsx`.
*   **npm install errors:** Ensure Node v18+ is installed. Clear npm cache `npm cache clean --force` and retry.
 
## 22. Architectural Risks
 
| Issue | Severity | Impact | Recommended Fix | Priority |
| ----- | -------- | ------ | --------------- | -------- |
| Mixed Data Sources | Medium | Some content still requires frontend changes while projects use Django. | Move remaining content to API models if needed. | Medium |
| Theme Override Persistence | Low | Manual theme choice is not stored across reloads. | Add an explicit localStorage preference if required. | Low |
| Dual WebGL | Medium | GPU drain on mobile devices in dark mode. | Unmount inactive WebGL canvases. | Medium |
 
## 23. Technical Debt
 
*   **CURRENT:** A manual theme override is not persistent; the browser preference is applied on load and system changes are observed.
*   **CURRENT:** Console warning interceptor in `main.tsx` masks underlying WebAssembly issues in third-party libraries.
*   **RECOMMENDED FUTURE IMPROVEMENT:** Implement a unified Global State Context for theme and audio to prevent prop drilling and event listener spaghetti.
 
## 24. Backend Architecture
 
**CURRENT**
 
The Django backend is implemented in `backend/` and uses SQLite for local development.
 
```text
React Frontend → fetch services → Django REST Framework → SQLite
                                      ├── JSON API data
                                      └── /media/ project images
```
 
Available API resources include profile, skills, education, projects, and experience. Contact submissions are accepted at `POST /api/contact/`. Project records are managed through Django Admin and use `ImageField` media stored under `backend/projects/`.
 
## 25. Remaining Backend Roadmap
 
**PROPOSED / FUTURE**
 
*   Move remaining static content from `frontend/src/lib/data.ts` into backend models where useful.
*   Replace SQLite with PostgreSQL for production deployment.
*   Add authentication if the portfolio needs protected admin or content workflows.
*   Add production deployment configuration for the frontend, API, and media storage.
 
## 26. API Endpoints
 
*   `GET /api/profile/` and `GET /api/profile/me/`
*   `GET /api/skills/`
*   `GET /api/education/`
*   `GET /api/projects/` and `GET /api/projects/?featured=true`
*   `GET /api/experience/`
*   `POST /api/contact/`
 
## 28. Critical Invariants
 
## Critical Invariants — DO NOT BREAK
 
1.  **Lenis Scroll Loop:** `requestAnimationFrame` in `App.tsx` must not be blocked.
2.  **3D Constraints:** Rapier `<useRopeJoint>` arrays must maintain mathematical alignment.
3.  **Z-Indexing System:** Overlays (`z-[999]`), Headers (`z-[100]`), and Backgrounds (`z-[-50]`) must retain their relative stacking contexts to maintain visual illusions.
4.  **Dark Mode Classes:** ALL new UI elements MUST contain both light and `dark:` Tailwind utility classes.
 
## 29. Safe Modification Rules
 
1. Inspect before modifying.
2. Understand imports and dependencies.
3. Identify affected components.
4. Make the smallest necessary change.
5. Do not rewrite unrelated files.
6. Do not remove dependencies without checking usage.
7. Preserve existing visual design.
8. Preserve dark/light mode.
9. Preserve responsive behavior.
10. Preserve animations (Framer Motion props).
11. Test the changed feature.
12. Run lint/type checks (`npm run lint`).
13. Run production build (`npm run build`).
14. Check browser console.
15. Report exactly what changed.
 
## 30. CURRENT vs FUTURE Architecture
 
| Area           | CURRENT | FUTURE                |
| -------------- | ------- | --------------------- |
| Frontend       | React (Vite) | React (Vite)          |
| Backend        | Django REST Framework | Production hardening |
| API            | Django REST endpoints | Versioned production API |
| Database       | SQLite development DB | PostgreSQL |
| Content        | Mixed API and static data | Consolidated Django Admin / DB |
| Authentication | None    | Django Auth           |
| Deployment     | Local frontend + backend | Static CDN + Backend |
 
## 31. AI DEVELOPMENT CONTEXT
 
# AI DEVELOPMENT CONTEXT
 
### Current Architecture
React 19 SPA running on Vite, backed by a Django REST API.
 
### Current Stack
React, TypeScript, Tailwind, Framer Motion, Three.js, React Three Fiber, Rapier, OGL.
 
### Important Files
`frontend/src/services/api.ts` (API client), `frontend/src/components/Header/Header.tsx` (theme/audio controls), `frontend/src/components/Lanyard/Lanyard.tsx` (3D card), and `backend/core/` (API models and views).
 
### Data Sources
Projects, profile, skills, education, and experience are fetched from Django; some remaining presentation content is still in `frontend/src/lib/data.ts`.
 
### Theme System
The browser `prefers-color-scheme` setting initializes the `dark` class before React renders. `Header.tsx` observes system changes, supports manual toggling, and triggers the transition overlay.
 
### Routing
NOT IMPLEMENTED. Single scrolling page.
 
### Important Dependencies
`@react-three/fiber`, `@react-three/rapier`, `ogl`, `motion`.
 
### Known Constraints
Dual WebGL contexts in dark mode require performance considerations. Manual theme overrides are not persisted across refreshes.
 
### Backend Direction
The Django API is already implemented. Remaining work is production deployment, PostgreSQL migration, and optionally moving the remaining static content into backend models.
 
## 32. AI CHANGE REQUEST PROTOCOL
 
## AI Change Request Protocol
 
1. Read README.md completely.
2. Inspect the relevant source files.
3. Identify the smallest set of files required.
4. Understand existing dependencies.
5. Understand component relationships.
6. Explain the proposed implementation.
7. Make the smallest necessary modification.
8. Do not rewrite unrelated code.
9. Preserve existing functionality.
10. Preserve design language.
11. Preserve dark/light mode.
12. Preserve responsive behavior.
13. Test the implementation.
14. Run lint/type-check if available.
15. Run production build.
16. Report modified files.
17. Report any remaining issues.
 
## 33. Future Improvement Roadmap
 
### Immediate
*   Store theme preference in `localStorage` to persist across reloads.
*   Add `<meta>` tags for SEO and OpenGraph sharing.
 
### Short Term
*   Optimize dual WebGL contexts (pause rendering when out of viewport).
 
### Medium Term
*   Connect contact submissions to an external email service or production mail provider.
 
### Backend Hardening
*   Deploy the existing Django API and media storage, then migrate the development SQLite database to PostgreSQL if needed.
 
### Long Term
*   Expand CMS capabilities through Django Admin to update all portfolio content without touching code.
 
## 34. Full Repository Reference
 
This repository contains two cooperating applications. The frontend is a Vite development server on port `3000`; the backend is a Django development server on port `8000`. They must both be running for API-backed content and project images to work.
 
### Runtime Requirements
 
| Requirement | Version / value | Purpose |
| --- | --- | --- |
| Node.js | 18+ recommended | Runs the Vite/React frontend |
| npm | Bundled with Node.js | Installs frontend dependencies and runs scripts |
| Python | 3.10+ recommended | Runs Django and its virtual environment |
| Django | 6.1.1 in the current environment | Backend framework and admin |
| Django REST Framework | 3.18.1 | JSON API endpoints |
| django-cors-headers | 4.9.0 | Allows the frontend origins to call the backend |
| Pillow | 12.3.0 | ImageField and image media support |
| SQLite | `backend/db.sqlite3` | Local development database |
 
The backend currently has no checked-in `requirements.txt`; its installed environment currently contains Django, Django REST Framework, django-cors-headers, Pillow, asgiref, sqlparse, and tzdata. A production setup should pin these packages in a requirements file.
 
### Local Setup
 
Run the backend in one terminal:
 
```powershell
cd backend
venv\Scripts\activate
python manage.py migrate
python manage.py runserver 8000
```
 
Run the frontend in a second terminal:
 
```powershell
cd frontend
npm install
npm run dev
```
 
Open `http://localhost:3000`. The frontend defaults to `http://localhost:8000/api`; set `VITE_API_URL` when the backend is hosted elsewhere. Django allows the local frontend origins `localhost:3000`, `localhost:5173`, and `127.0.0.1:3000` through CORS.
 
### Backend File Responsibilities
 
| File or directory | Purpose | Importance |
| --- | --- | --- |
| `backend/manage.py` | Django command-line entry point for migrations, checks, the shell, and the development server. | Critical backend entry point |
| `backend/db.sqlite3` | Current local database containing portfolio records and contact submissions. | Critical local data; back it up before replacing it |
| `backend/portfolio_backend/settings.py` | Defines installed apps, middleware, SQLite, CORS, static settings, debug mode, and media configuration. `MEDIA_ROOT` intentionally points to `backend/` because existing project files are in `backend/projects/`. | Critical runtime configuration |
| `backend/portfolio_backend/urls.py` | Mounts `/admin/`, `/api/`, and development `/media/` serving. | Critical routing boundary |
| `backend/portfolio_backend/asgi.py` | ASGI entry point for asynchronous deployment. | Deployment entry point |
| `backend/portfolio_backend/wsgi.py` | WSGI entry point for traditional Python deployment. | Deployment entry point |
| `backend/core/apps.py` | Django app metadata and registration. | Required Django app configuration |
| `backend/core/models.py` | Defines `Profile`, `Skill`, `Education`, `Project`, `Experience`, and `Contact` database models. | Source of backend data schema |
| `backend/core/serializers.py` | Converts model instances to API JSON and exposes `Project.tech_list` by splitting the comma-separated tech stack. | Defines API response shapes |
| `backend/core/views.py` | Read-only viewsets for portfolio resources and the writable contact submission endpoint. Supports `projects/?featured=true`. | Implements API behavior |
| `backend/core/urls.py` | Registers DRF routes for profile, skills, education, projects, experience, and contact. | Defines application API routes |
| `backend/core/admin.py` | Registers models for Django Admin content management. | Main content editing surface |
| `backend/core/migrations/` | Versioned database schema changes generated by Django. | Required when models change |
| `backend/projects/` | Existing project image files such as `images.jpg`, `course_register_form.jpg`, and the project PNGs. | Source for `/media/projects/...` |
 
### Backend Data Models
 
*   `Profile`: name, title, biography, avatar, email, and social links.
*   `Skill`: category, proficiency, icon URL, and display order.
*   `Education`: degree, institution, field of study, dates, GPA, description, and order.
*   `Project`: title, descriptions, image, comma-separated technologies, repository/live URLs, featured flag, and order.
*   `Experience`: company, position, description, dates, current flag, and order.
*   `Contact`: visitor name, email, message, created timestamp, and read flag.
 
### Backend API Contract
 
| Endpoint | Method | Function |
| --- | --- | --- |
| `/api/profile/` | GET | List profiles |
| `/api/profile/me/` | GET | Return the first profile or a 404 response |
| `/api/skills/` | GET | Return skills ordered by category and order |
| `/api/education/` | GET | Return education records |
| `/api/projects/` | GET | Return project records and normalized `tech_list` data |
| `/api/projects/?featured=true` | GET | Return featured projects only |
| `/api/experience/` | GET | Return experience records |
| `/api/contact/` | POST | Validate and save a contact submission |
| `/media/projects/<filename>` | GET | Serve project images during development |
 
### Frontend File Responsibilities
 
| File or directory | Purpose | Importance |
| --- | --- | --- |
| `frontend/package.json` | Defines React/Vite dependencies and `dev`, `build`, `preview`, `clean`, and `lint` scripts. | Frontend installation and task entry point |
| `frontend/vite.config.ts` | Configures React, Tailwind, the `@` alias to `src`, media development middleware, chunk warning size, and HMR behavior. | Build and development configuration |
| `frontend/tsconfig.json` | TypeScript compiler settings and source inclusion. | Type checking |
| `frontend/index.html` | Browser document shell, metadata, fonts, and pre-React browser theme initialization. | Prevents theme flash and mounts the app |
| `frontend/src/main.tsx` | Creates the React root and installs the application entry point. | Frontend bootstrap |
| `frontend/src/App.tsx` | Owns the page composition and Lenis animation-frame loop. | Global layout and smooth scrolling |
| `frontend/src/index.css` | Tailwind entry point and shared utilities such as `glass-panel` and theme glow variables. | Global visual foundation |
| `frontend/src/services/api.ts` | Fetches backend resources, reads `VITE_API_URL`, normalizes relative media URLs, and exposes typed API methods. | Frontend/backend integration boundary |
| `frontend/src/lib/data.ts` | Holds remaining static profile, career, education, service, and presentation data. | Static content source for sections not yet API-backed |
| `frontend/src/lib/utils.ts` | Shared class-name utility functions. | Small shared frontend utility |
| `frontend/public/` | Runtime assets such as the card model, lanyard texture, fonts, and public images. | Static asset delivery |
 
### Frontend Component Responsibilities
 
| Component | Responsibility | Importance |
| --- | --- | --- |
| `Header/` | Fixed navigation, audio control, manual theme toggle, and system theme synchronization. | Global controls |
| `HeroSection/` | First-viewport introduction and lanyard presentation. | Primary landing experience |
| `Lanyard/` | React Three Fiber and Rapier rope physics, card model, textures, drag interaction, scale spring, and click rotation. `CardImage.ts` generates the front/back SVG card images. | Core 3D interaction |
| `ProjectsSection/` | Fetches project records, renders loading/error/empty states, displays project images, and applies the GSAP cursor spotlight border glow. `ProjectsSection.css` contains the glow pseudo-element styles. | API-backed portfolio content |
| `AboutSection/` | About/profile presentation. | Main portfolio section |
| `ServicesSection/` | Services or capabilities cards. | Main portfolio section |
| `CareerSection/` | Career timeline and experience presentation. | Main portfolio section |
| `EducationSection/` | Education details and chart/card presentation. | Main portfolio section |
| `TechStackSection/` | Technology and skill visualization. | Skills presentation |
| `ContactSection/` | Contact form and backend submission workflow. | Visitor conversion workflow |
| `LiveBackground.tsx` | Switches between the light background and dark Galaxy background by observing the root `dark` class. | Global atmosphere |
| `Galaxy.jsx` | OGL shader-based dark background. | Performance-sensitive WebGL layer |
| `NeumorphicBackground.tsx` | Light-mode animated background. | Light theme atmosphere |
| `MagicRings.tsx` / `MagicRings.css` | Decorative animated ring effect. | Visual enhancement |
| `ThemeTransitionOverlay.tsx` | Covers the viewport during manual theme transitions. | Theme transition coordination |
| `CustomCursor.tsx` | Custom pointer presentation on supported devices. | Interaction polish |
| `FloatingDock.tsx` | Compact navigation/control dock, especially useful on smaller screens. | Responsive navigation |
| `ScrollProgress.tsx` | Displays scroll progress through the single-page portfolio. | Navigation feedback |
| `PendulumBadge.tsx` | Interactive draggable badge using Motion physics. | Hero interaction |
| `TextType.tsx` / `TextType.css` | Typing/reveal text effect used by section headings. | Motion typography |
| `Footer/` | Footer content and links. | Page closure |
| `DotField/` and `lightswind/` | Supporting visual components and effects. | Specialized visual effects |
 
### Frontend Dependency Roles
 
*   `react`, `react-dom`: component rendering and browser mounting.
*   `vite`, `@vitejs/plugin-react`, `typescript`: development server, bundling, JSX transformation, and type checking.
*   `tailwindcss`, `@tailwindcss/vite`, `clsx`, `tailwind-merge`: styling and class composition.
*   `motion`: component entrance animations, layout motion, and drag/spring interactions.
*   `gsap`: high-frequency cursor spotlight movement and opacity animation in `ProjectsSection`.
*   `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `meshline`: 3D rendering, helpers, physics, and the lanyard ribbon.
*   `ogl`: low-level Galaxy shader rendering.
*   `lenis`: smooth scrolling.
*   `lucide-react`: interface icons.
*   `recharts`, `react-countup`: charting and numeric presentation.
*   `@google/genai`, `dotenv`, `express`, `hls.js`, and `react-is`: available integrations/utilities; verify usage before removing them.
 
### Maintenance Script Directory
 
The root of `frontend/` contains many `patch_*.cjs`, `update_*.cjs`, `fix_*.cjs`, and `clean_*.cjs` files. These are one-off migration and repair scripts from the project’s iteration history, not runtime application modules. Run them only after inspecting their target and expected working directory; the live application is defined by `src/`, `public/`, the Vite config, and the package manifest.
 
### Operational Notes
 
*   Run both servers during development. A working frontend without Django will show API errors or fallback/static states; a working backend without Vite will only expose the API and media files.
*   When changing a Django model, create and apply migrations with `python manage.py makemigrations` and `python manage.py migrate`.
*   Add or replace project images through Django Admin or by placing matching files under `backend/projects/`; the database `Project.image` value must match the stored path.
*   Do not set `DEBUG = True`, keep the development secret key, or serve local media directly in production. Configure `ALLOWED_HOSTS`, secrets, static/media storage, and mail delivery before deployment.
*   Preserve the Rapier joint configuration, root theme class behavior, Lenis frame loop, and z-index layering when modifying the interactive experience.
 
## 35. GitHub Publication Safety
 
The repository is suitable for GitHub after checking the following items:
 
*   Public API routes such as `/api/projects/` are application endpoints, not API keys. They can be visible in source code, but production access, rate limits, and write permissions should still be configured deliberately.
*   `backend/portfolio_backend/settings.py` reads `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, and `DJANGO_ALLOWED_HOSTS` from environment variables. Copy `backend/.env.example` to a local env configuration and never commit the real values.
*   The root `.gitignore` excludes `backend/venv/`, `backend/db.sqlite3`, `.env` files, frontend dependencies, and build output. The existing SQLite database may contain contact or admin data, so do not force-add it.
*   `frontend/.env.example` contains placeholder values only. Never put a real Gemini key or other private token in frontend source; browser-exposed Vite variables are public by design and must not contain secrets.
*   Project images in `backend/projects/` and public portfolio content are safe to publish only if you own them or have permission to distribute them.
*   Before the first push, run `git status --ignored` and inspect the staged file list. Search staged content for `SECRET_KEY`, `API_KEY`, `TOKEN`, `PASSWORD`, and private key markers.
*   If a secret was ever committed, changing the file is not enough: revoke or rotate the secret and remove it from Git history before making the repository public.
 
