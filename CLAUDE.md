# Instructions for Claude

This is the public website for Team 4096 (Ctrl-Z), team4096.org. Most people
working in it are high school students. Explain what you change in plain
language and keep changes small enough for a mentor to review.

## Where changes go

- Content is Markdown in `src/content/`: `pages/`, `robots/`, `seasons/`,
  `sponsors/` and `home.md`. Most tasks only touch these, plus pictures in
  `public/images/` and files in `public/files/`.
- The fields each kind of file needs are in `src/content.config.ts`. Follow
  CONTRIBUTING.md and copy an existing file of the same kind.
- **Don't change these unless the person says a mentor asked:**
  `src/layouts/`, `src/pages/`, `src/components/`, `src/lib/`,
  `src/styles/`, `src/content.config.ts`, `astro.config.mjs`, `.github/`,
  `package.json`, `CLAUDE.md`. If a task needs one, stop and explain why.
- **Don't add npm packages.** Say which one and why, and let a mentor decide.
- Don't rename or move a page without adding its old address to
  `src/redirects.json`, so links people saved keep working.

## Every change

- Run `npm run check` and fix everything it reports before saying you're done.
- Pictures go in `public/images/`, resized to under about 500 KB, with alt
  text that says what the picture shows.
- Pages must work on a phone. Don't add anything wider than the screen.
- Use the colours in `src/styles/global.css` (CSS variables). Don't add new ones.
- Don't make up facts about the team: robot names, awards, results, dates,
  sponsors. Ask the person, or leave a clearly marked TODO.

## Never

- Put anyone's phone number, home address or other personal details on the
  site. Students appear by first name and last initial only, and only with
  permission.
- Put passwords, API keys or tokens in the code. This repo is public.
- Commit or push without the person reviewing the changes first.
