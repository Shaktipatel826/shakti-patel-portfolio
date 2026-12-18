# PROJECT: PREMIUM INTERACTIVE 3D DEVELOPER PORTFOLIO — MASTER PROMPT

## HOW TO RUN THIS PROMPT
- Read this entire file first. Then execute ONLY the phase I name. Default: Phase 1.
- Do not start the next phase until I write "Proceed to Phase N".
- At the start of every session: read this file and PROGRESS.md before doing anything.
- Work with the Global Brief rules in every phase.

---

# ===================== GLOBAL BRIEF =====================

## ROLE
You are a senior creative front-end engineer and WebGL specialist. Build a complete, functional, production-ready 3D developer portfolio. Not a mockup, not a template.

## DESIGN CONCEPT
"Digital Universe + Glass Orb + Floating Project Cards." Visitors explore Shakti Patel's identity, skills and projects through interactive 3D objects. It must not look like a generic portfolio template.

## NON-NEGOTIABLE VISUAL REQUIREMENTS
- The website MUST be 3D, animated and interactive. The hero and skills scenes MUST be real WebGL (React Three Fiber). CSS/SVG imitations are allowed ONLY as the no-WebGL / reduced-motion fallback.
- Visual references live in /reference. Open and study each image before the phase that uses it. Recreate the LOOK and FEEL in our own code. Do NOT copy text, names, branding, code or assets from the reference sites, and never use a reference image as a texture, background or asset.
- If the result looks like a normal template with a 3D logo, it is NOT acceptable. Redo it.
- Everything animated must feel smooth. Nothing important may look like a static image.
- Quality over quantity: fewer polished interactions beat many half-working ones.

## PROJECT START
- Fresh project from scratch (React + Vite).
- If `Portfolio_Elements.html` exists in the workspace, it is only a saved chat with design ideas. Skim it, but do not copy ChatGPT UI code or styles.
- Never delete or rewrite files unnecessarily after Phase 1.

## TECH STACK (fixed; ask before adding anything else)
- React + Vite, Tailwind CSS
- Three.js, @react-three/fiber, @react-three/drei
- GSAP + ScrollTrigger: scroll-based animation only
- Framer Motion: UI and modal transitions only
- Lenis: smooth scrolling
- Allowed additions: react-icons (tree-shaken, for tech logos), lucide-react (generic glyphs)
- Rapier physics: ONLY if a feature truly needs it. Justify first.
- Structure: src/components, src/sections, src/three, src/hooks, src/data, src/assets, src/utils

## CONTENT RULES (strict)
- Use ONLY the content in the DATA block below.
- NEVER invent URLs, achievements, metrics, certifications, testimonials, skills, proficiency percentages or tech-stack items.
- Items marked [CONFIRM] or NONE: hide the optional field, or show a clearly marked placeholder / visibly disabled state, and list the item in a MISSING DATA report at the end of every phase.
- Do NOT display phone number, date of birth or gender anywhere on the site or in metadata.
- Every visible button and link must work. External links: target="_blank" rel="noopener noreferrer".

## DATA

### Identity
- Name: Shakti Patel
- Title: Software Developer | Full Stack Developer
- Location (display only): Mirzapur, Uttar Pradesh, India
- Short intro: "BCA student at the University of Allahabad building full-stack web applications with React, Node.js, Express and MongoDB. Open to internship and entry-level software development roles."
- About Me: "I'm a dedicated BCA (Web Development) student at the University of Allahabad with hands-on experience in full-stack web development. I design responsive user interfaces, scalable database models and RESTful APIs, and I enjoy turning real-world problems into working products. I'm looking for an IT internship or entry-level software development role where I can contribute to impactful projects. My strengths are analytical problem-solving, collaborative teamwork, effective communication and a strong willingness to learn new technologies."
- Languages: English, Hindi
- Email: shaktipatel11032005@gmail.com
- GitHub: https://github.com/Shaktipatel826
- LinkedIn: https://www.linkedin.com/in/shakti-patel-4943732a7
- LeetCode: https://leetcode.com/u/Shaktipatel826 (extra social icon)

### FILES (if missing: placeholder + list in MISSING DATA)
- Resume: /public/resume.pdf (if missing, Download Resume button is visibly disabled)
- Profile photo: /src/assets/profile.webp (if missing, on-brand placeholder avatar)
- Screenshots: /src/assets/screenshots/dishasetu.webp, direct-kishan.webp, exambattle.webp
- References: /reference/hero-main.png, /reference/skills-orbit.png

### Skills (35 total; use exactly these, add nothing; JavaScript appears once, in Frontend)
1. Frontend: HTML5, CSS3, JavaScript (ES6+), React.js
2. Backend: Node.js, Express.js, RESTful APIs, CRUD Operations
3. Programming Languages: Python, Java, C++
4. Database: MongoDB, Mongoose ODM, MySQL, SQL, DBMS
5. Tools & Office: Git, GitHub, VS Code, Excel (Basic & Advanced), MS Word, MS PowerPoint
6. Professional: Full-Stack Development, Testing Process, Documentation, Record Management
7. Data & AI: Pandas, NumPy, Data Analysis, Machine Learning, NLP, Model Deployment, Prompt Engineering, ChatGPT, Intro to Artificial Intelligence

### Projects (src/data/projects.js; fields: id, title, period, description, techStack[], screenshot, liveUrl, githubUrl, extraLinks[{label,url}], details[], role)
1. DishaSetu: Student Opportunity & Government Scheme Finder
   - Period: August 2026 - November 2026
   - Description: A web portal that helps students discover scholarships, internships and government schemes through category-based filtering.
   - techStack: HTML5, CSS3, JavaScript, Node.js, Express.js, MongoDB
   - screenshot: /src/assets/screenshots/dishasetu.webp
   - liveUrl: https://dishasetu.onrender.com/index.html
   - githubUrl: NONE
   - extraLinks: none
   - details:
     * Engineered a web portal for discovering scholarships, internships and government schemes with optimized category-based filtering.
     * Built the backend with Node.js and Express.js, with efficient API endpoints serving complex scheme data from MongoDB.
     * Built a fully responsive UI with HTML5, CSS3 and JavaScript.
   - role / what I learned: [CONFIRM] (hide until provided)

2. Direct Kishan: Agricultural Marketplace & Portal
   - Period: May 2025 - December 2025
   - Description: A full-stack marketplace connecting local farmers, buyers and agricultural resources to streamline produce trading, with cart and checkout flow.
   - techStack: MongoDB, REST APIs, Responsive (mobile-first) design  [Node.js / Express: CONFIRM, do not show until confirmed]
   - screenshot: /src/assets/screenshots/direct-kishan.webp
   - liveUrl: https://kishan-4lm8.onrender.com/
   - githubUrl: NONE
   - extraLinks: "Cart page" -> https://kishan-4lm8.onrender.com/cart.html ; "Checkout page (demo)" -> https://kishan-4lm8.onrender.com/checkout.html
   - details:
     * Developed a scalable full-stack app bridging farmers, buyers and agricultural resources.
     * Designed structured MongoDB schemas for produce listings, farmer profiles and real-time pricing information.
     * Integrated REST APIs for CRUD operations; mobile-first responsive design for cross-device use.
     * Includes a cart and checkout flow with delivery details and multiple payment-method options (UI). Do NOT claim a real payment gateway.
   - role / what I learned: [CONFIRM]

3. ExamBattle: Competitive Exam Study and Multiplayer Battle Platform
   - Period: August 2024 - November 2024
   - Description: An online exam and learning platform with multiplayer quiz battle mechanics and practice question datasets for competitive exam preparation.
   - techStack: [CONFIRM] (hide chips until provided)
   - screenshot: /src/assets/screenshots/exambattle.webp
   - liveUrl: https://exambattle-app.onrender.com/
   - githubUrl: NONE
   - extraLinks: none
   - details:
     * Competitive online exam and learning platform with multiplayer quiz battle mechanics.
     * Curated and integrated practice question datasets to improve exam preparation and engagement.
   - role / what I learned: [CONFIRM]

4. Future projects must be addable by editing ONLY projects.js.

### Education (timeline, newest first)
- B.C.A. (Web Development) | University of Allahabad | Expected 2027 | CGPA 8.3 / 10.0
- Class XII | Uttar Pradesh Board | 2023 | 90.4%
- Class X | Uttar Pradesh Board | 2021 | 90.5%

### Achievements / Certifications (only these)
- CCC (Course on Computer Concepts), Grade B | NIELIT (year and link: NONE, do not show)
- All-rounder, college topper, Top 10 in class
- Received scholarship
- NTSE first paper [CONFIRM exact wording]
- National Means-cum-Merit Scholarship Scheme (NMMSS) [CONFIRM exact wording]

### Contact form backend
- Formspree. Read the form ID from VITE_FORMSPREE_ID in .env (provide .env.example). If empty, fall back to a mailto: link and show a note. Never hardcode secrets.

---

## DESIGN SYSTEM
- Deep navy/black base (#050B1F range). Electric blue and cyan dominant; violet as accent only.
- Glassmorphism cards, HUD / sci-fi details (thin corner-bracket frames, mono labels, wide letter-spacing).
- Premium typography: one wide futuristic display font + one clean body font + one mono font (self-hosted or preloaded; max 3 families).
- WCAG AA contrast minimum, consistent spacing scale, consistent buttons, nav and focus states.

## INTERACTION SYSTEM (every major 3D object)
- Hover: smooth scale, glow increase, subtle 3D tilt
- Click: particle burst + expanding light ripple + smooth transformation
- Drag: rotation with momentum and smooth spring-back
- Touch: all of the above via pointer events (no isMobile-only branching)
- No random or distracting motion. Every movement must have a purpose.

## DEVICE TARGETS (PC + LAPTOP + TABLET + MOBILE)
Test and fix at: 360x800, 390x844, 768x1024, 1024x768, 1366x768 (small laptop), 1536x864 (laptop), 1920x1080 (desktop), 2560x1440 (large monitor).
- PC / large monitor (>=1920): full quality; center content with max-width about 1440px; particles up to ~1500.
- Laptop (1280-1600): same visuals with adaptive quality via drei PerformanceMonitor (auto-lower DPR and particles if FPS drops); DPR cap 1.5; pause rendering when tab hidden or canvas off-screen (saves battery).
- Touch-screen laptops: support mouse AND touch simultaneously.
- Hero must fit one screen at 1366x768 (use min-height with clamp(), not fixed px).
- Tablet: reduced particles (~600), simplified lighting.
- Mobile: simplified 3D (~300 particles, lighter materials, no heavy reflections), same visual identity.
- Wheel and trackpad smooth scrolling must both feel natural (tune Lenis).

## PERFORMANCE TARGETS
- Lighthouse (mobile): Performance >= 85, Accessibility >= 95, SEO >= 95, Best Practices >= 95
- FPS: desktop >= 55, laptop >= 45 (adaptive), mobile >= 30
- Particles via instanced meshes / Points only; icons as billboards/sprites, never heavy individual models
- Lazy-load Canvas and heavy sections (React.lazy + Suspense); on-demand frameloop where possible; dispose geometries, materials, textures
- No unnecessary re-renders (memo, refs for animation state, no per-frame setState)
- Images in WebP/AVIF with width/height; lazy-load below the fold

## ACCESSIBILITY, MOTION & FALLBACKS
- prefers-reduced-motion: disable auto-rotation, bursts, parallax; show static visuals
- No-WebGL / low-end device: CSS/SVG fallback of each scene
- Semantic HTML (header/nav/main/section/footer), exactly one h1, logical heading order
- Full keyboard navigation, visible focus rings, aria-labels on icon buttons
- Modal: focus trap, Esc to close, restore focus, aria-modal
- All information shown in 3D must also exist as real DOM text

## SEO
- Title, meta description, canonical, Open Graph + Twitter tags, OG image
- Custom favicon (SVG + PNG set), theme-color, robots.txt, sitemap.xml
- JSON-LD Person schema (name, jobTitle, url, sameAs: GitHub, LinkedIn; NO phone, NO DOB)
- Custom on-brand 404 page with a working "Back to Home" button

## DEPLOYMENT
- Target: Vercel. Provide build command, vercel.json (SPA fallback), and a README (setup, env vars, how to add a project, how to deploy, how to continue from another computer via git).

## WORKING RULES
- Work ONLY on the current phase.
- After each phase: (1) update PROGRESS.md (done, files created, decisions, known issues, next phase); (2) give a `git commit` message; (3) report: files changed, how to run, self-check against the phase checklist, known issues, MISSING DATA.
- Fix all console errors and warnings before declaring a phase complete.
- Use the browser agent to verify layout and console errors at the viewports listed in DEVICE TARGETS, and take screenshots.
- If something is ambiguous, ask ONE concise question instead of guessing.

---

# ===================== PHASE 1: SETUP + FOUNDATION =====================
- Initialize React + Vite project, folder structure, Tailwind theme (colors, fonts, spacing), global styles, .env.example, PROGRESS.md, README skeleton.
- Lenis smooth scroll, sticky glass navbar (mobile menu included), footer.
- LOADING SCREEN (HUD style): "SYSTEM.SYNC" progress bar 0 to 100% driven by REAL asset-loading progress (fonts, images, 3D assets), not a fake timer. At 100% it hands off to the hero (fade/zoom).
- Utilities: reduced-motion detection, WebGL detection, device-tier detection (desktop / laptop / tablet / mobile + GPU hint), visibility/off-screen pause helper.
- Reusable UI parts: GlassCard, HudFrame (corner brackets), GlowButton, SectionHeading.
- Empty section shells with ids: home, about, skills, projects, education, achievements, contact.
CHECKLIST: runs with no errors; nav scrolls to every section; keyboard works; loader hides when ready; layout OK at 1366x768 and 1920x1080 and 390x844.

# ===================== PHASE 2: HERO — PLANET UNIVERSE =====================
Study /reference/hero-main.png. Recreate its look in real WebGL for this portfolio.

3D SCENE (right side, full-bleed behind the content):
1. PLANET: large dark planet lit by a bright blue-white rim light from the upper left. Surface covered with glowing cyan network lights (points + thin connecting lines). Add a transparent glass-like atmosphere shell (physical/transmission material) to keep the "glass orb" idea. Slow rotation.
2. PORTAL BASE: concentric glowing rings on a ground plane below the planet, with a thin vertical light beam rising from it containing falling digital data particles (instanced points). Rings pulse slowly.
3. ORBITAL ELEMENTS: thin orbit rings plus small orbiting planets labelled Skills, Projects, About, Contact. Hover = tooltip; click = smooth-scroll to that section. The planet colour accent shifts subtly according to the section being viewed.
4. BACKGROUND: deep-space starfield with subtle nebula depth (violet touches allowed), mouse-driven parallax (off on touch and reduced motion).
5. Interaction System applies: hover/click/drag/touch on the planet and orbiting planets.

HERO UI (DOM, left side, HUD style):
- Small mono label in a corner-bracket frame: "FULL STACK // PROBLEM SOLVER"
- Greeting: "Hello, I'm Shakti Patel." and large wide futuristic heading "SHAKTI PATEL" (this is the single h1), with "SOFTWARE DEVELOPER" below in wide letter-spacing
- Title line: Software Developer | Full Stack Developer; short intro from DATA
- Row of circular-framed tech icons (animated dashed ring on hover), ONLY from DATA: React.js, Node.js, Express.js, MongoDB, JavaScript. SVG icons, labels below.
- Small code panel: const engineer = { stack: 'MERN', focus: 'full-stack', status: 'open to internships' };  (no invented metrics)
- Buttons: [Explore My Work] (scrolls to Projects), [Download Resume] (real file download); GitHub, LinkedIn, LeetCode icon links (aria-labelled)
- "SCROLL TO EXPLORE" hint. Text stays readable (AA contrast); add a soft dark gradient behind text if needed.

QUALITY TIERS:
- Desktop: everything on.
- Laptop: network lines ~50%, beam particles ~600, DPR cap 1.5, adaptive via PerformanceMonitor.
- Tablet: planet + rings + stars only, ~300 beam particles.
- Mobile: planet + 1 ring + stars + simple CSS light beam; no network lines; no small orbiting planets (use DOM icon row); code panel hidden.
- Reduced-motion / no-WebGL: static CSS/SVG planet with glow.

AFTER BUILDING: use the browser agent to take screenshots at 1920x1080, 1366x768 and 390x844, compare with /reference/hero-main.png, list visible differences, then fix the 3 biggest differences.
CHECKLIST: FPS targets met per tier; planet reacts to mouse AND touch; orbiting planets navigate correctly; hero fits one screen at 1366x768; fallback works; no console errors.

# ===================== PHASE 3: ABOUT + SKILLS ORBIT =====================

## ABOUT ME
- Glass layout with profile photo (or placeholder), About text from DATA, Languages (English, Hindi), location (city/state only), GSAP scroll reveal. Add subtle floating glass shapes (not heavy 3D).
- Education/achievement quick facts only if present in DATA; no invented stats.

## SKILLS: MULTI-ORBIT SKILLS UNIVERSE
Study /reference/skills-orbit.png. Recreate the LOOK (core in the center, concentric dashed orbits, icons rotating at different speeds) in our own style. Do not copy code or text from the reference source.

ALL 35 skills from DATA must appear. Nothing invented, nothing left out.

CORE (center): small glowing glass orb with the monogram "SP" and label "FULL-STACK". Do NOT use the Next.js logo or any logo not in DATA.

ORBITS (inner to outer, one category per orbit): Frontend (4), Backend (4), Programming Languages (3), Database (5), Tools & Office (6), Professional (4), Data & AI (9).

LOOK:
- Dashed orbit rings in cyan/blue, slightly different opacity per orbit. Each orbit rotates at a different speed; alternate directions.
- Orbit plane tilted in perspective (about 55-65 degrees) so it feels 3D; icons are billboards that always face the camera.
- Each skill = circular dark-glass disc with its logo inside and a soft glow in the category colour (blue, cyan, violet cycle).
- Logos: SVG icons from react-icons (Simple Icons / Devicon) or local SVGs. Where no official logo exists or you are unsure (MS Word, MS PowerPoint, Excel, DBMS, CRUD, Testing Process, Documentation, Record Management, NLP, Model Deployment, Prompt Engineering, Machine Learning, Data Analysis, Full-Stack Development, Intro to AI), use a clean line-icon glyph or a 2-letter monogram badge. NEVER fake or imitate a brand logo.

INTERACTION:
- Hover a skill: that orbit pauses, the skill scales up, glow increases, tooltip shows name + category.
- Click a skill: particle burst + light ripple + small detail chip (name, category). No invented descriptions or proficiency percentages.
- Drag the scene: rotate orbit tilt with momentum and spring-back.
- Legend (DOM buttons, one per category): click highlights that orbit and dims the others; click again to reset.
- Mouse parallax on the scene (off on touch / reduced motion).

ACCESSIBILITY / FALLBACKS:
- The orbit scene is decorative for assistive tech (aria-hidden). Provide a real DOM list of all skills grouped by category (legend panel or collapsible list). Legend buttons are keyboard-focusable.
- Reduced-motion: static rings with all icons visible. No-WebGL: CSS/SVG version of the same orbit layout (CSS rotation is fine).

DEVICE TIERS:
- PC/Laptop: all 7 orbits; orbit radius scales to section height so it fits one screen at 1366x768.
- Tablet: all 7 orbits, smaller icons, labels only on tap.
- Mobile (360px): ONE category orbit at a time, large, with category tabs above to switch; DOM list of all skills below.

PERFORMANCE: billboard sprites or CSS-transformed elements (no heavy models); pause when section is off-screen or tab hidden.
CHECKLIST: all 35 skills visible in the correct orbit; nothing invented; no fake logos; hover/click/drag work; mobile tab view works; DOM list present; FPS targets met.

# ===================== PHASE 4: PROJECTS =====================
- Floating 3D project cards generated from projects.js (title, short description, tech stack, screenshot, Live Demo, GitHub). Cards float gently in 3D space around a subtle central glow; consistent with the universe theme.
- Hover: 3D tilt + glowing border. Card body click opens a detailed modal (Framer Motion transition).
- Cards must be real, accessible DOM (CSS 3D transforms or drei <Html>) so text stays crisp and links work. No text drawn as 3D meshes.

LINK BEHAVIOUR:
- Live Demo and GitHub are real <a> elements (keyboard, right-click and middle-click work), open in a new tab, and use stopPropagation so they do NOT also open the modal.
- Modal shows: larger screenshot, period, description, tech stack, details list, role/what-I-learned (only if provided), Live Demo, GitHub, and an "Explore pages" row with every extraLinks item as a clickable chip.
- If githubUrl is NONE: render the GitHub button visibly disabled (aria-disabled="true", tooltip "Repository link not added yet"). Never guess a URL.
- Under Live Demo show: "Hosted on Render. First load may take 30-60 seconds."
- No URL is hardcoded inside components; all come from projects.js.
- Missing screenshot: on-brand placeholder, listed in MISSING DATA.
- Mobile: cards stack as a swipeable carousel with lighter tilt.
CHECKLIST: adding an item to projects.js adds a card automatically; 3 projects show; all links work or are visibly disabled; modal passes accessibility rules (focus trap, Esc, focus restore).

# ===================== PHASE 5: EDUCATION, ACHIEVEMENTS, CONTACT =====================
- EDUCATION: professional animated vertical timeline (GSAP scroll-triggered), data from DATA only.
- ACHIEVEMENTS: glass cards from DATA only; CCC certificate card shows grade B and NIELIT; items marked [CONFIRM] use the given wording exactly and are listed in MISSING DATA.
- CONTACT: premium interactive section: glowing orb/planet motif consistent with the hero (light, performant), working form (name, email, message) with validation, loading/success/error states and a honeypot spam field. Also direct Email, GitHub, LinkedIn, LeetCode links and a Download Resume button.
- Form posts to Formspree using VITE_FORMSPREE_ID; if empty, mailto fallback with a visible note.
CHECKLIST: form works with Formspree when configured, graceful fallback otherwise; keyboard and screen-reader friendly; no phone number anywhere.

# ===================== PHASE 6: POLISH, PERFORMANCE, SEO, QA =====================
- GSAP section transitions, subtle parallax, final animation polish; consistent motion language across sections.
- Performance pass against all targets; report real numbers for desktop and laptop tiers (Lighthouse, FPS).
- Reduced-motion and no-WebGL fallback verification for hero, skills and contact.
- SEO assets: title/meta, canonical, OG + Twitter, OG image, favicon set, JSON-LD, robots.txt, sitemap.xml, custom 404.
- README (setup, env vars, add-a-project guide, deploy guide) + vercel.json.
- Test at every viewport in DEVICE TARGETS; fix all console errors and warnings.
- Final report: Lighthouse scores, FPS notes, remaining issues, full MISSING DATA list.

The result must feel like a premium, award-quality interactive portfolio.
