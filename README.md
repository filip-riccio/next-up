# Next Up

A small team's project and task tracker. Projects have tasks, milestones and
comments; tasks have checklist items and comments. Built with Next.js 16
(App Router, JavaScript) on top of the Next Up API (Laravel and MongoDB).

- **Live site:** https://nextup-app.filip.website
- **API:** `https://next-up.filip.website/api/v1`

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script            | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Dev server                                                      |
| `npm run build`   | Production build (CI runs this)                                 |
| `npm run lint`    | ESLint                                                          |
| `npm run preview` | Builds for Cloudflare and runs it locally in Wrangler           |
| `npm run deploy`  | Builds for Cloudflare and deploys (normally done by git, below) |

The API address is in `.env` as `NEXT_PUBLIC_API_URL`. It's public (the
browser calls it), so it's committed, and dev, CI and Cloudflare all read
the same file.

## CSS: Tailwind and CSS Modules

Both, with a clear split:

- **Tailwind** only for what changes between phone and desktop (`md:` and
  `max-md:`), e.g. the sidebar turning into a menu, or one panel at a time
  on phones. Reading the layout's classes tells you how it responds.
- **CSS Modules** for everything else: each component's look sits in a
  `Thing.module.css` next to it, with plain class names and no clashes.
  Colours and spacing are variables in `app/globals.css`.
- Hover styles go inside `@media (hover: hover)` so they don't stick on
  touch screens.

Why not just one: Tailwind on its own made the components hard to read
(long class strings), and CSS Modules on their own scattered the
breakpoints across many files.

## Folders

| Folder        | What's in it                                                                                       |
| ------------- | -------------------------------------------------------------------------------------------------- |
| `app/`        | Routes. `(app)/` holds every page behind the login, with the sidebar                               |
| `components/` | One folder per resource, plus `panels/`, `ui/`, `navigation/`, `auth/`. See `components/README.md` |
| `lib/`        | The API client, the cache, sessions and small hooks                                                |
| `public/`     | The logo                                                                                           |

`components/README.md` explains how the components fit together, and
`components/panels/README.md` the sliding panels.

## Routes

The app is a row of panels: each level of the URL is another panel to the
right (on phones, only the deepest one shows, with breadcrumbs back).
Nested layouts keep the panels to the left mounted, so their scroll and
tab stay put.

| Route                         | Shows                                          |
| ----------------------------- | ---------------------------------------------- |
| `/login`                      | Log in                                         |
| `/dashboard`                  | Task counts, my tasks, milestone progress      |
| `/projects`, `/projects/new`  | All projects, new project                      |
| `/projects/[id]`, `…/edit`    | A project with its tasks, milestones, comments |
| `/projects/[id]/milestones/…` | New and edit milestone                         |
| `/projects/[id]/comments/…`   | New and edit comment                           |
| `/tasks`, `/tasks/new`        | All tasks (with Load more), new task           |
| `/team`, `/team/[userId]`     | The team, and one member's tasks               |

A task opens under whichever list you found it in, so its breadcrumbs
lead back there:

- `/projects/[id]/tasks/[taskId]`
- `/tasks/[taskId]` (All Tasks and the dashboard)
- `/team/[userId]/tasks/[taskId]`

Each has `…/edit`, `…/checklist-items/new`, `…/checklist-items/[id]/edit`,
`…/comments/new` and `…/comments/[id]/edit` under it (`lib/taskHref.js`
works out which one you're in).

There's also `not-found.js`, `error.js`, `global-error.js` and a
`loading.js` for the app pages.

## Using the API

- **Client:** `lib/api/` has one object per resource (`projects.get(id)`,
  `tasks.list({ include: [...] })`), all built on `ApiClient`, which adds
  the base URL, the token and the `X-Integration-Name` header, and turns
  errors into messages the forms can show.
- **Login:** `POST /auth/login` gives a token, kept in `sessionStorage`.
  `RequireLogin` sends you to `/login` without one, and a 401 logs you out.
  Because the token only exists in the browser, the data loads client
  side.
- **Includes:** a details panel gets everything in one request, e.g.
  `/projects/1?include=tasks,milestones,comments`.
- **Saves:** the API queues writes and answers `202`. The app shows the
  change straight away with a spinner (`lib/pending.js`), then reloads once
  it's done.
- **Cache:** `useApiData` keeps every response in memory (`lib/apiCache.js`)
  and shows it straight away next time while it refetches in the
  background. Right after login, `lib/preload.js` fetches all projects,
  tasks and the team in four requests, so every page opens without a
  spinner. The cache is cleared on login and logout.

## Deployment

Hosted on **Cloudflare Workers** with the
[OpenNext adapter](https://opennext.js.org/cloudflare). Cloudflare's git
integration builds and deploys every push to `main`. The GitHub Action
(`.github/workflows/ci.yml`) runs lint and build on every push and pull
request, so a broken build shows up on GitHub too.

### Hosting options compared

| Host                                                                                                         | Next.js support                                                                               | Free tier                                    | Notes                                                                                                     |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [Vercel](https://vercel.com/docs/frameworks/nextjs)                                                          | Everything, first (made by the Next.js team)                                                  | Hobby plan, non-commercial only              | Easiest option. Free plan can't be used for commercial work                                               |
| [Netlify](https://docs.netlify.com/frameworks/next-js/overview/)                                             | App Router, server rendering, middleware, through its own adapter                             | Yes, with monthly build and bandwidth limits | Close to Vercel; new Next features can lag a little                                                       |
| [Cloudflare Workers (OpenNext)](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) | App Router and server rendering through [OpenNext](https://opennext.js.org/cloudflare)        | 100,000 requests a day                       | Runs at the edge near users. Needs an extra adapter and config (`open-next.config.ts`, `wrangler.jsonc`)  |
| [AWS Amplify Hosting](https://docs.aws.amazon.com/amplify/latest/userguide/ssr-amplify-support.html)         | Server rendering supported                                                                    | 12-month free tier, then pay as you go       | More setup, and an AWS account to manage. Suits apps already on AWS                                       |
| [GitHub Pages](https://docs.github.com/en/pages)                                                             | Static files only, through [static export](https://nextjs.org/docs/app/guides/static-exports) | Free for public repos                        | No server. Every `[id]` page has to be built ahead of time, so a project made after the build has no page |

**Why Cloudflare:** a generous free tier that allows any use, git deploys
like Vercel's, and it's a host I wanted to learn. GitHub Pages was ruled
out because records are made at runtime, so their `[id]` routes can't be
built ahead of time.
