# joaopaulo.me — Project Context

Personal website and resume of João Paulo Schiavon (Data Science Engineer at Mercado Livre, M.Sc. researcher at UFSC). Live at https://joaopaulo.me.

**Where we are:** read [docs/handoff.md](docs/handoff.md) first (local only: it is gitignored because the repo is public). It holds the current task (refreshing the resume, the site and the LinkedIn profile), the verified facts, the drafted texts and the open questions for the owner.

## Stack and layout

- Astro 4 + Tailwind CSS, built as **static output with no adapter**, deployed on **Netlify** through Netlify's GitHub app; `netlify.toml` holds the build settings (see `docs/adr/0001-netlify-static-output.md`). There is no Vercel deploy. Ask before changing deploy config.
- `src/pages/index.astro`: landing page built from `src/components/` (`intro`, `about`, `skills`, `footer`; `projects` is commented out).
- `src/pages/resume.md`: the resume, rendered with `src/layouts/Minimalist.astro`. `npm run build` also renders it to `public/resume.pdf` with Playwright (`scripts/generate-pdf.js`).
- Content is hardcoded in the components (hobbies in `about.astro`, skill icons in `skills.astro`), not in a data file.

## Commands

npm, not bun, in this repo (`package-lock.json`). If `npm run build` fails at the PDF step with "Executable doesn't exist", run `npx playwright install chromium`.

- `npm run dev`: dev server at http://localhost:4321 (the resume is at `/resume`)
- `npm run build`: runs `astro check` and `tsc`, generates the PDF, then builds
- `npm run format`: Prettier for `.astro` and Tailwind

## How we work: schiva-skills

This repo follows João's workflow from the `schiva-skills` plugin (source: `~/Projetos/schiva-skills`, his fork of mattpocock/skills). The `lifecycle` skill is the map: load it before starting any change, and when unsure which step comes next.

| Step | Skill | In this repo |
| --- | --- | --- |
| 1. Align | `/grill-with-docs` (or `/grill-me` for content questions) | Settle open questions and wording before editing. Decisions go in `docs/adr/`, terms in `GLOSSARY.md`. |
| 2. Spec | `/to-spec` | Only for larger work, such as a site redesign or a new section |
| 3. Slice | `/to-tickets` | Same: larger work only |
| 4. Build | `/implement` (`tdd` where there is logic to test) | On a branch, never on `main` |
| 5. Review | `code-review` (Standards and Spec axes, fresh subagents; Standards uses `coding-standards`) | The agent that wrote the change never reviews it |
| 6. Ship | `pr` | Every PR gets a Netlify deploy preview (`deploy-preview-<n>--schiavonjp.netlify.app`); merging to `main` deploys production |
| 7. Learn | `/retro` | The owner picks which suggestions to apply |

- **Small change** (for example, a copy edit in `resume.md`): steps 1, 4, 5 and 6 are enough.
- **Text work that isn't code** (resume, LinkedIn, About): use `/grill-me` to go through the open questions in the handoff one at a time. Write down each decision the owner makes before drafting.
- **User-invoked skills** are the ones starting with `/`. The agent can't run them: tell the owner which command to type next.
- **Other useful skills:**
  - `/handoff` writes the state into `docs/handoff.md` at the end of a session.
  - `/wait-what` re-explains in plain terms.
  - `prototype` explores a layout before building it.
  - `research` checks facts against primary sources.
  - `writing-for-agents` is used when editing this file.
  - `/ask-matt` routes unusual situations.
- **Setup:** done (2026-12-16). See `## Agent skills` below and `docs/agents/`.

## Rules for content

- **Use only verified facts.** Every claim, number, date and title must come from the owner, his papers or his LinkedIn. Never invent metrics. If something is missing, ask or mark it `[TO CONFIRM]`. The verified facts are listed in the handoff.
- **No buzzwords:** avoid "passionate", "results-driven", "visionary", "spearheaded", "pioneered", "rockstar". Use plain verbs, context and concrete results.
- **Language:** the site and resume are in English. The owner may also want a pt-BR version; ask first.
- **Keep the resume, the site and LinkedIn consistent:** same titles, dates and numbers in all three.
- **Privacy:** the public contact is `hey@joaopaulo.me`. Don't add other personal data (phone, personal email, address).
- **Commits:** only when the owner asks. No Claude attribution in commit messages. Every PR gets a preview and `main` deploys production, so never push without asking.

## Agent skills

### Issue tracker

Issues and specs are GitHub issues on `SchiavonJP/joaopaulo.me` (public repo), via `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
