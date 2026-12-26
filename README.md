# Fig & Fir — A Very Merry Christmas Quiz

A complete, client-only Christmas trivia game built with **Nuxt 4**. Eight festive questions, a
year-answer mask, instant feedback and a personalised scorecard — wrapped in a cosy illustrated
interface.

No backend, no accounts and no sign-up. The entire game runs in the browser and exports as static
files.

## What’s included

- **Nuxt 4** with TypeScript (`strict` mode) and the `app/` directory structure
- **SCSS** design system with self-hosted Fraunces and DM Sans variable fonts
- **`@nuxt/eslint`** flat config with the Nuxt preset and `eslint-config-prettier` applied last
- **Prettier** with single quotes, no semicolons, trailing commas and a 100-character print width
- **`nuxt-maska`** powering the four-digit year answer mask in the quiz’s single form
- **`useState` only** for game state — no Pinia, no Vuex and no mutable module-level state
- **Static export** configured for GitHub Pages via Nitro’s `github-pages` preset
- Accessible, responsive screens with reduced-motion support and a friendly error page

## Getting started

Requirements: Node.js `^20.19.0` or `>=22.12.0` and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Nuxt (normally `http://localhost:3000`).

> If PowerShell blocks `npm.ps1` on Windows, use `npm.cmd install` and `npm.cmd run dev`.

### Scripts

| Script                 | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the local development server             |
| `npm run generate`     | Export the static site to `.output/public`     |
| `npm run preview`      | Preview the generated site locally             |
| `npm run lint`         | Lint with ESLint                               |
| `npm run format`       | Format with Prettier                           |
| `npm run format:check` | Check formatting without changing files        |
| `npm run typecheck`    | Run Nuxt’s TypeScript checks                   |
| `npm run build`        | Build using the configured GitHub Pages preset |

## How the game works

1. **Home** (`/`) introduces the quiz and its four rounds.
2. **Play** (`/play`) shows one question at a time. Choose an option or type the answer into the
   masked year field, then lock it in to see feedback and a short explanation.
3. **Results** (`/results`) shows the final score, best streak, a full answer sheet and buttons to
   play again, copy the score or return home.

Game state lives in memory for the current tab. A refresh clears it and sends a direct visit to
`/results` back home. That is intentional — there is no backend, local storage or database.

## Project structure

```text
christmas-game/
├─ app/
│  ├─ app.vue
│  ├─ assets/
│  │  ├─ fonts/                 # self-hosted woff2 files
│  │  └─ scss/
│  │     ├─ _tokens.scss        # breakpoints and responsive mixin
│  │     └─ main.scss           # fonts, colour tokens, reset and shared UI
│  ├─ components/               # brand, icon, header, footer and hero artwork
│  ├─ composables/
│  │  └─ useChristmasGame.ts    # single game-state composable
│  ├─ data/
│  │  ├─ quiz.ts                # rounds, questions and answers
│  │  └─ results.ts             # score tiers and messages
│  ├─ layouts/
│  │  ├─ default.vue            # landing page shell
│  │  └─ game.vue               # play and results shell
│  ├─ pages/
│  │  ├─ index.vue              # home
│  │  ├─ play.vue               # game screen and the single <form>
│  │  └─ results.vue            # scorecard and answer review
│  └─ utils/
│     └─ quiz.ts                # pure answer-checking helpers
├─ public/
│  ├─ .nojekyll
│  ├─ favicon.ico
│  ├─ favicon.svg
│  ├─ fonts/licenses/           # OFL licence texts for the fonts
│  └─ robots.txt
├─ eslint.config.mjs
├─ nuxt.config.ts
├─ prettier.config.js
└─ package.json
```

## State management

[`app/composables/useChristmasGame.ts`](app/composables/useChristmasGame.ts) is the source of truth
for the game. Every mutable value is a separate `useState` with a unique namespaced key:

| State            | `useState` key                          | Type                                |
| ---------------- | --------------------------------------- | ----------------------------------- |
| Player name      | `christmas-game:player-name`            | `string`                            |
| Game status      | `christmas-game:status`                 | `'idle' \| 'playing' \| 'finished'` |
| Current question | `christmas-game:current-question-index` | `number`                            |
| Answers          | `christmas-game:answers`                | `Record<string, string>`            |
| Locked questions | `christmas-game:locked-question-ids`    | `string[]`                          |
| Score            | `christmas-game:score`                  | `number`                            |
| Current streak   | `christmas-game:streak`                 | `number`                            |
| Best streak      | `christmas-game:best-streak`            | `number`                            |

All values are plain strings, numbers, arrays or records, so they are JSON-serializable. The current
question, progress dots, percentage complete, result tier and formatted score are `computed`
values derived from that state rather than duplicated copies. Functions and static quiz content
are kept outside state, and no class instances are stored.

## The single form and input mask

`app/pages/play.vue` contains the project’s only `<form>`; the home and results screens use buttons
and links instead. The form wraps the quiz controls, so the optional player name, answer options,
masked year input and primary action all belong to one form.

The “A Christmas Carol” publication-year question uses `nuxt-maska` through the module’s
`v-maska` directive with a `####` mask. It is **not** a server-validated field: locking in an
answer simply compares the entered year with the accepted answer in `app/data/quiz.ts`. Answers
are checked in the browser only. The primary button is visually and semantically inactive until
an answer is provided; there is no backend request or pre-submission service check.

## Code quality

- [`eslint.config.mjs`](eslint.config.mjs) uses the generated Nuxt flat config and appends
  `eslint-config-prettier/flat` last.
- [`prettier.config.js`](prettier.config.js) sets `singleQuote: true`, `semi: false`,
  `trailingComma: 'all'` and `printWidth: 100`.
- Nuxt’s built-in type generation runs on `postinstall`, and `npm run typecheck` checks the app.

```bash
npm run lint
npm run format:check
npm run typecheck
```

## Static deployment to GitHub Pages

The site is exported with `ssr: false` and Nitro’s `github-pages` preset. `npm run generate`
writes a ready-to-host folder to `.output/public`, including `.nojekyll` and a `404.html` fallback.
No GitHub Actions workflow is included and this project has **not** been turned into a Git
repository.

### Base path

A project site is normally served from `https://<user>.github.io/christmas-game/`, so set the base
path while generating:

```powershell
# PowerShell
$env:NUXT_APP_BASE_URL = '/christmas-game/'
npm run generate
```

```bash
# Bash
NUXT_APP_BASE_URL=/christmas-game/ npm run generate
```

Omit `NUXT_APP_BASE_URL` (or set it to `/`) when using a custom domain or a
`<user>.github.io` repository. The setting is baked into the exported HTML, assets and client
router at build time, so build again after changing it.

### Publishing manually

Once you are ready to put the code on GitHub, create a repository and upload
`.output/public` with any static-host workflow you prefer (for example, publish that folder from a
`gh-pages` branch through the repository’s Pages settings). Do not commit the generated output to
your source branch. A workflow can be added later when you want automated deployments.

## Content accuracy notes

The eight answers are intentionally well-established Christmas facts: mistletoe, “Jingle Bells,”
Bedford Falls, 1843, the silver coin in Christmas pudding, eight maids a-milking, Max the dog and
Jacob Marley. Each question includes its explanation in `app/data/quiz.ts`.

## Fonts

Fraunces and DM Sans are self-hosted from local files, so the game makes no third-party requests at
runtime. Both are licensed under the SIL Open Font License 1.1; the licence texts are in
`public/fonts/licenses/`.
# christmas-game
