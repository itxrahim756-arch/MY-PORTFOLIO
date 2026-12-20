# AGENTS.md

> Repository instructions for AI coding agents working on **Muhammad Rahim's** personal portfolio website. Follow these standards strictly for all changes.

---

## 1. Project Overview

A modern, fast, responsive, and accessible personal portfolio website for **Muhammad Rahim**—a Web Developer & AI Enthusiast pursuing Computer Science—featuring an integrated **AI Chatbot Assistant** powered by OpenRouter.

### Owner Profile (Single Source of Truth — `Profile.pdf`)
- **Name:** Muhammad Rahim
- **Title:** Web Developer & AI Enthusiast | Pursuing Computer Science
- **Location:** Peshawar, Khyber Pakhtunkhwa, Pakistan
- **Email:** `itxrahim756@gmail.com`
- **LinkedIn:** `https://www.linkedin.com/in/muhammad-rahim-929a20417`
- **Education:** St. Mary's High School — Matriculation, Computer Science
- **Verified Skills:** Python (Programming Language), Web Development (HTML, CSS, JavaScript, modern responsive UI), AI & Chatbot Integration

> **Data Integrity Rule:** Never fabricate employers, degrees, certifications, metrics, or awards. Keep starter/sample project entries clearly labeled as editable placeholders.

---

## 2. Recommended Architecture & Structure

Keep content decoupled from presentation and isolate API secrets on the server.

```text
/
├── api/
│   └── chat.js            # Serverless/backend proxy for OpenRouter (reads OPENROUTER_API_KEY)
├── public/
│   └── assets/            # Optimized images, favicon, Open Graph preview image
├── src/
│   ├── data/
│   │   └── profile.js     # Centralized config: bio, skills, education, projects, socials
│   ├── components/        # Reusable UI sections (Hero, About, Skills, Projects, Chatbot, Contact, Footer)
│   ├── styles/            # Design tokens, theme variables (light/dark), responsive layout
│   └── main.js            # App entry point, routing/scroll-spy, theme toggle
├── .env                   # Local secrets (NEVER commit)
├── .env.example           # Template with placeholder variable names only
├── .gitignore             # Must ignore .env, node_modules, dist, logs
├── index.html             # Semantic HTML5 shell with SEO & Open Graph meta tags
└── AGENTS.md              # This file
```

*If using a static-only setup during prototyping, keep `/api/chat` cleanly stubbed behind a documented interface so swapping in a Node/Express, Vercel, or Netlify function requires zero UI changes.*

---

## 3. Environment & Secrets Policy

- Required environment variable (defined in `.env`):
  - `OPENROUTER_API_KEY` — OpenRouter API key for `https://openrouter.ai/api/v1/chat/completions`.
- **Mandatory Rules:**
  - **NEVER** expose, hardcode, log, or bundle `OPENROUTER_API_KEY` into client-side code or HTML.
  - **NEVER** commit `.env` to version control; ensure `.env` is in `.gitignore`.
  - Maintain a `.env.example` containing `OPENROUTER_API_KEY=your_openrouter_api_key_here`.
  - All calls to OpenRouter must go through the server-side `/api/chat` endpoint.

---

## 4. Portfolio Feature Specifications

### Core Sections
1. **Navigation (Sticky)**
   - Brand mark/name, section links, active-section indicator (scroll-spy), mobile menu drawer, and Dark/Light theme toggle.
2. **Hero**
   - Clear value proposition headline, brief intro, and primary CTAs (**View Projects**, **Ask My AI**, **Contact Me**).
3. **About & Education**
   - Concise bio highlighting Computer Science studies, Web Development, AI interest, and location (Peshawar, Pakistan).
   - Dedicated Education card for **St. Mary's High School — Matriculation, Computer Science**.
4. **Skills & Tech Stack**
   - Grouped cards: **Web Development**, **Programming (Python)**, **AI & Chatbots**, and **Tools & Workflow**.
5. **Projects Showcase**
   - Filterable grid (e.g., *All*, *Web*, *Python*, *AI*) with title, description, tech tags, and Demo/GitHub links driven from `src/data/profile.js`.
6. **AI Chatbot Assistant**
   - Accessible floating chat widget (bottom-right) and/or dedicated **Ask My AI** section.
   - Quick-prompt chips (e.g., *"Who is Muhammad?"*, *"What are his skills?"*, *"How can I contact him?"*).
   - Clear loading/typing indicator, empty-input guard, retry/error states, and graceful fallback message when the API is unavailable.
7. **Contact & Footer**
   - Direct links for **Email** (`itxrahim756@gmail.com`) and **LinkedIn**, plus a validated contact form UI.
   - Minimal footer with navigation, social links, and dynamic copyright year.

---

## 5. AI Chatbot Backend Contract (`/api/chat`)

- **Method:** `POST`
- **Request Body:** `{ "messages": [{ "role": "user" | "assistant", "content": "string" }] }`
- **Validation:** Reject empty/missing messages, enforce max message length, sanitize inputs, and return proper HTTP status codes (`400`, `405`, `429`, `500`, `502`).
- **System Prompt Policy:**
  - Respond as Muhammad Rahim's friendly, concise portfolio assistant.
  - Answer strictly from the owner profile above and `src/data/profile.js`.
  - For unrelated or unknown questions, politely redirect visitors to `itxrahim756@gmail.com` or LinkedIn.

---

## 6. Design, Accessibility & Performance Standards

- **Design System:** Use CSS custom properties (tokens) for colors, spacing, typography, radii, and shadows across both light and dark themes.
- **Responsiveness:** Mobile-first layout verified at `360px` (mobile), `768px` (tablet), and `1280px+` (desktop).
- **Accessibility (WCAG AA):**
  - Semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
  - Sufficient color contrast in both themes.
  - Full keyboard navigation, visible focus states, and `aria-label` / `aria-expanded` / `aria-live` attributes (especially on the theme toggle, mobile menu, and chatbot widget).
  - Respect `prefers-reduced-motion` and `prefers-color-scheme`.
- **SEO & Performance:**
  - Proper `<title>`, meta description, canonical/Open Graph tags, and semantic heading hierarchy (single `<h1>`).
  - Optimize images, defer non-critical scripts, and avoid unnecessary dependencies.

---

## 7. Coding Conventions & Agent Workflow

- **Simplicity & Modularity:** Keep functions small, readable, and single-purpose. Avoid over-engineering.
- **Single Source of Truth:** Store all profile text, skills, and project items in `src/data/profile.js`.
- **Safe Changes:** Make minimal, focused edits. Do not modify unrelated files or commit secrets.
- **When Unsure:** Ask before introducing heavy frameworks, paid services, or breaking changes.

---

## 8. Definition of Done (Verification Checklist)

Before declaring any task complete, verify:
- [ ] All sections render cleanly on mobile, tablet, and desktop viewports.
- [ ] Dark and light themes both meet contrast standards and persist user choice.
- [ ] Chatbot handles empty input, loading state, API errors, and keyboard submission (`Enter`) gracefully.
- [ ] No API keys or secrets appear in client-side code, HTML, or git-tracked files.
- [ ] Console has zero errors and all links/buttons have valid targets or labels.
- [ ] `.env` is ignored in `.gitignore` and `.env.example` is up to date.

## 9. Persistent Project Context

- Keep this `AGENTS.md` as the project-specific source of working rules.
- Keep `CONTEXT.md` as a concise, dated record of durable decisions, current project state, completed work, and known pitfalls. Update it after meaningful work; do not copy secrets or full chat transcripts into it.
- Before acting, read the relevant project instructions and context. Check the actual state of files and tools before claiming a change is installed or active.
- Record corrections when an earlier answer or action was inaccurate. State what was verified, what remains uncertain, and any restart or user-interface step needed.
- For another project, use that project's own root `AGENTS.md` and `CONTEXT.md`; do not assume these portfolio instructions apply there. Create or update those files when working in that project and when its workspace permissions allow it.
