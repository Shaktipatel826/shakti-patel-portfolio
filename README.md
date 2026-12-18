# Shakti Patel — Interactive 3D Developer Portfolio

Interactive 3D developer portfolio built with React, Vite, Tailwind CSS, Three.js, React Three Fiber, GSAP + ScrollTrigger, Framer Motion, and Lenis.

---

## Local Setup

```bash
git clone <your-repo-url>
cd portfolio
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` in your browser.

For a production build and local preview:

```bash
npm run build
npm run preview
```

---

## Environment Variables

Copy `.env.example` to `.env`:

- `VITE_FORMSPREE_ID`: Formspree form ID (for example `mgaylzlb`). When set, the Contact section submits `name`, `email`, and `message` via `POST` `FormData` to `https://formspree.io/f/<VITE_FORMSPREE_ID>`. When left blank, the form displays a notice and falls back to a pre-filled `mailto:` draft.

---

## How to Add a New Project

All projects are driven by [src/data/projects.js](src/data/projects.js). You do not need to edit any component files:

1. Place a `.webp` screenshot (recommended 16:9, e.g. `1280x720`) in `src/assets/screenshots/`.
2. Import it at the top of `src/data/projects.js`.
3. Append a new object to the `PROJECTS` array:

```js
{
  id: 'my-new-project',
  title: 'Project Title',
  period: 'Month YYYY - Month YYYY',
  description: 'Concise 1-2 sentence summary.',
  techStack: ['React.js', 'Node.js', 'MongoDB'],
  screenshot: myNewScreenshot,
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/username/repo', // or null if not yet published
  extraLinks: [{ label: 'Docs', url: 'https://example.com/docs' }],
  details: [
    'Key engineering highlight 1.',
    'Key engineering highlight 2.',
  ],
  role: 'Solo Full-Stack Developer', // Optional string describing your role
  whatILearned: 'Concise summary of practical engineering lessons learned.', // Optional string
}
```

---

## Deployment (Vercel)

The repository includes [vercel.json](vercel.json) with SPA fallback rewrites so custom routes and the on-brand 404 page behave cleanly.

1. Push your branch to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Verify build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add `VITE_FORMSPREE_ID` under **Project Settings → Environment Variables**.
5. Deploy.

---

## Continue Working from Another Computer via Git

```bash
git clone <your-repo-url>
cd portfolio
npm install
cp .env.example .env
# Add your VITE_FORMSPREE_ID to .env
npm run dev
```

*(Note on Windows Smart App Control: `package.json` maps `rollup` to `@rollup/wasm-node` via `overrides` so `vite build` works without unsigned native `.node` binary restrictions.)*
