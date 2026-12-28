# Updating the website

You don't need to know any web programming. Almost everything is a
Markdown file: plain text where `## Heading` makes a heading, `**bold**`
makes bold, and `[words](https://link)` makes a link.
[Here's a one-page guide to Markdown](https://www.markdownguide.org/cheat-sheet/).

## The steps, every time

1. Make a branch (or use *Edit this page on GitHub*, which does it for you).
2. Make your change.
3. If you're working on your computer, run `npm run check` and fix anything it reports.
4. Open a pull request. A check runs automatically. If it fails, click
   *Details* to see which file needs fixing.
5. A mentor reviews and merges it, and the site updates about a minute later.

## Add this year's robot

1. Put a photo or render in `public/images/`, named like `2027-robot.jpg`.
   Keep it under about 500 KB (resize it if it's huge).
2. Copy `src/content/robots/atla-z.md` to a new file named after the robot,
   in lowercase with dashes: `src/content/robots/my-robot.md`. The file
   name becomes the address: team4096.org/robots/my-robot/.
3. Change the fields at the top:

   ```yaml
   ---
   name: "My Robot"
   year: 2027
   tagline: "One short line about what makes it great"
   image: "/images/2027-robot.jpg"
   season: "game-name-2027"   # the season file's name, without .md
   ---
   ```

4. Below the second `---`, write about the robot: drivetrain, mechanisms,
   how the season went, and a link to its code.

The robot shows up on the Robots page, the home page, and its season's page
on its own.

## Add a new season (FRC game)

Copy `src/content/seasons/power-up-2018.md` to
`src/content/seasons/<game>-<year>.md` and change it:

```yaml
---
title: "Game Name"
year: 2027
logo: "/images/game-name-logo.png"
video: "abc123XYZ"   # from the reveal video's link: youtube.com/watch?v=abc123XYZ
---
```

Then describe the game underneath.

## Add or update a sponsor

Copy any file in `src/content/sponsors/`. Put the logo in `public/images/`
(a PNG with a transparent or white background works best). Without a logo,
the sponsor's name is shown instead.

```yaml
---
name: "Company Name"
order: 5               # where it appears in the list: 1 is first
url: "https://company.example"
logo: "/images/company-logo.png"
level: "Gold"          # Platinum, Gold, Silver, Bronze or Partner (or leave this line out)
funded:                # robots they helped pay for (file names, without .md)
  - "my-robot"
---
```

## Post news on the home page

Edit `src/content/home.md`. Put the newest news at the top as a
`## Heading` with a paragraph or two under it. Take down old news (like
camp dates that have passed) when you add new news.

The slideshow, the season results and the "Join Ctrl-Z" box are the fields
between the `---` lines at the top of the same file. Update `season` once a
year, when the new season's results are in.

## Add a picture to any page

Put the file in `public/images/`, then in the Markdown:

```markdown
![What the picture shows, for people who can't see it](/images/my-picture.jpg)
```

## Add a page

Make a new file in `src/content/pages/`. Its folder and name set its
address: `src/content/pages/about/awards.md` becomes
team4096.org/about/awards/. Every page needs a title at the top:

```yaml
---
title: "Awards"
---
```

To put it in the main menu, ask a mentor to add it in `src/layouts/Base.astro`.

## Archive a page

When a page is out of date but worth keeping as a record (like SYRA or the
old Resources pages), add `archived: true` under its title:

```yaml
---
title: "Old Page"
archived: true
---
```

The page shows a note saying it is archived. Take it out of the menu too.

## Embedding videos and calendars

Markdown files can include a YouTube or Google Calendar `<iframe>` pasted
straight from that site's *Share → Embed* option. See
`src/content/pages/resources/calendar.md`.
