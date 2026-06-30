<<<<<<< HEAD
# Mai Asaad — Portfolio (v2)

A React + Vite + Tailwind rebuild of [maii-assad/Portofolio](https://github.com/maii-assad/Portofolio), styled as a developer/editor-inspired interface — sections read like file tabs, tech stacks render as "imports," and project cards carry test-status badges, tying the visual design to a real front-end + QA background.

## Stack

- **React 19 + Vite** — app shell and dev/build tooling
- **Tailwind CSS** — utility-first styling, with custom design tokens in `tailwind.config.js`
- **Framer Motion** — scroll reveals, hero load sequence, mobile menu transitions
- **lucide-react** — UI icons (menu, theme toggle, arrows, etc.)
- **react-icons** (`si` + `fa` sets) — real brand/tech logos (React, TypeScript, Selenium, GitHub, LinkedIn...)

No router is used — the site is a single scrollable page with anchor-based navigation, which keeps it simple to host anywhere (Vercel, Netlify, GitHub Pages).

## Getting started

```bash
npm install
npm run dev       # starts a local dev server, usually http://localhost:5173
npm run build     # production build, output in dist/
npm run preview   # serve the production build locally
```

## Project structure

```
src/
├─ components/
│  ├─ layout/        Navbar, Footer
│  ├─ ui/             Button, Tag, ThemeToggle, SectionHeading, RevealOnScroll, StatusBadge
│  └─ sections/        Hero, About, Skills, Experience, Projects, ProjectCard, Certificates, Education, Contact
├─ data/                All editable content — see below
├─ context/ThemeContext.jsx   Dark/light mode, persisted to localStorage
├─ hooks/useScrollSpy.js       Drives the active nav-tab highlight
├─ lib/iconMap.js               Central icon lookup used by Skills/Footer/Contact
├─ App.jsx · main.jsx · index.css
```

## Editing your content

Everything personal lives in `src/data/` as plain JS objects — no need to touch components to update content:

| File | Contains |
|---|---|
| `profile.js` | Name, role, bio, location, contact info, social links |
| `skills.js` | Skill groups + icon keys (see `lib/iconMap.js` for available icons) |
| `projects.js` | All 6 projects — title, description, tech, links, screenshot path |
| `experience.js` | Work/activity timeline |
| `certificates.js` | Certifications & training |
| `education.js` | Degree info |

## Things to double check before you publish (marked `TODO(Mai)` in code)

1. **`profile.js`** — your phone number is included; remove it if you'd rather keep it CV-only.
2. **`profile.js`** — the Discord link was carried over from your old portfolio footer; confirm it's still active or remove it.
3. **`projects.js`** → `nabd` — add the live Vercel URL once you have one (your CV mentions it's deployed).
4. **`projects.js`** → `funny-draw` — this project wasn't on your CV, so its description and tech tags are inferred from the live demo. Confirm or rewrite.
5. **Screenshots** — `nabd`, `depi-qa`, and the `portfolio` (v1) project currently show a placeholder card (no `image` set). Drop real screenshots into `public/images/` and point `image:` at them in `projects.js`.
6. **`index.html`** — `og:url` is set to a placeholder domain (`https://mai-asaad.dev`); update it once you have a real domain, and add a matching `/og-image.png` (1200×630) for link previews.
7. **Contact form** — it's UI-only right now (validates and shows a success state, but doesn't send anything). Wire it up to something like [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com/) — there's a commented example in `src/components/sections/Contact.jsx`.

## Deploying

**Vercel** (recommended, matches your CV stack):
```bash
npm i -g vercel
vercel
```

**GitHub Pages**: add `base: '/your-repo-name/'` to `vite.config.js`, run `npm run build`, and deploy the `dist/` folder (e.g. with the `gh-pages` package).

## Accessibility & performance notes

- Honors `prefers-reduced-motion` (disables animation globally when set).
- Skip-to-content link, visible focus rings, and `aria-label`s on icon-only buttons.
- Project images use `loading="lazy"`.
- Dark/light theme is applied before paint (inline script in `index.html`) to avoid a flash of the wrong theme.
