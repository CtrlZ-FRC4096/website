// What each kind of content looks like. The fields between the --- lines at
// the top of every Markdown file must match these, or `npm run build` says
// which file is wrong and why.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Images and files live in public/, so their paths start with /images/ or /files/.
const publicPath = z.string().startsWith('/', 'Paths to pictures start with /images/');

// Ordinary pages. The file's place in src/content/pages/ is its web address:
// pages/about/join.md becomes team4096.org/about/join/.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    // true shows an "archived" notice at the top: the page is kept as a record but no longer kept up to date.
    archived: z.boolean().default(false),
  }),
});

// One file per FRC game. The file name is its address under /first/frc/.
const seasons = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/seasons' }),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    logo: publicPath.optional(),
    // Just the ID from the YouTube link: youtube.com/watch?v=THIS_PART
    video: z.string().optional(),
  }),
});

// One file per robot. The file name is its address under /robots/.
const robots = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/robots' }),
  schema: z.object({
    name: z.string(),
    year: z.number().int().optional(),
    tagline: z.string().optional(),
    image: publicPath.optional(),
    // The season file's name, without .md: for example "power-up-2018".
    // A robot that played more than one season can list them:
    //   season:
    //     - "infinite-recharge-2020"
    //     - "infinite-recharge-at-home-2021"
    season: z
      .union([reference('seasons'), z.array(reference('seasons'))])
      .optional()
      .transform((s) => (s === undefined ? [] : Array.isArray(s) ? s : [s])),
  }),
});

const sponsors = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/sponsors' }),
  schema: z.object({
    name: z.string(),
    // Where the sponsor appears in lists: 1 is first. Sponsors without one go last.
    order: z.number().int().optional(),
    url: z.string().url().optional(),
    logo: publicPath.optional(),
    level: z.enum(['Platinum', 'Gold', 'Silver', 'Bronze', 'Partner']).optional(),
    // Robot file names, without .md
    funded: z.array(reference('robots')).default([]),
  }),
});

export const collections = { pages, seasons, robots, sponsors };
