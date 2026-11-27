# team4096.org

The website for Ctrl-Z, *FIRST* Robotics Competition Team 4096.

Every page is a Markdown file (plain text with a little formatting) in
`src/content/`. Change a file, open a pull request, and once it's merged the
site updates by itself in about a minute.

**The quickest way to fix something:** every page has an *Edit this page on
GitHub* link at the bottom. Click it, make your change, and choose
*Propose changes*. GitHub makes the pull request for you.

## Where things are

| To change… | Edit |
|:--|:--|
| Home page news and intro | `src/content/home.md` |
| A robot | `src/content/robots/<robot>.md` |
| An FRC game / season | `src/content/seasons/<game>.md` |
| A sponsor | `src/content/sponsors/<sponsor>.md` |
| Any other page | `src/content/pages/…` (the folder matches the web address) |
| Pictures | `public/images/` |
| PDFs and other files | `public/files/` |
| The menu, header or footer | `src/layouts/Base.astro` (ask a mentor) |
| Colours and fonts | `src/styles/global.css` (ask a mentor) |

[CONTRIBUTING.md](CONTRIBUTING.md) walks through adding a new robot, season,
sponsor or news post.

## Run it on your computer

You need [Node.js 22](https://nodejs.org/) and [Git](https://git-scm.com/).

```
git clone https://github.com/CtrlZ-FRC4096/website.git
cd website
npm install
npm run dev
```

Open http://localhost:4321. The page reloads by itself when you save a file.

## Commands

| Command | What it does |
|:--|:--|
| `npm run dev` | Runs the site on your computer |
| `npm run check` | Builds the whole site and checks every link and picture. Run it before a pull request. |
| `npm run preview` | Shows the built site, exactly as it will be published |

## How it works

The site is built with [Astro](https://astro.build). `npm run build` turns
the Markdown files into plain web pages in `dist/`. There is no server or
database to look after. GitHub Actions (`.github/workflows/site.yml`) checks
every pull request and publishes `main` to GitHub Pages.

The fields at the top of each Markdown file (between the `---` lines) are
described in `src/content.config.ts`. If one is missing or misspelled, the
build stops and says which file.

This site replaced the old ProcessWire site on the team's AWS server in
November 2026. All of its pages were carried over, and old addresses that
changed forward to the new ones (`src/redirects.json`).
