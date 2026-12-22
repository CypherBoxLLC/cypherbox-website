import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Articles, tutorials and announcements: src/content/posts/<lang>/<slug>/index.md
// The id is "<lang>/<slug>", and the page is served at /<slug>/ (English) or /ar/<slug>/.
const posts = defineCollection({
  loader: glob({
    pattern: '*/*/index.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Shown in search results and link previews: one or two sentences, under 160 characters.
      description: z.string().max(170),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      kind: z.enum(['announcement', 'tutorial', 'article']),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      // Videos shown at the top of the post in place of the cover, one per language, served from public/media.
      // The first one shows first; buttons above the player switch between them, and a link to the post ending in
      // #video-<lang> opens that language's video.
      videos: z
        .array(
          z.object({
            src: z.string(),
            poster: image(),
            lang: z.enum(['en', 'ar']),
            label: z.string(),
            title: z.string(),
            note: z.string().optional(),
          }),
        )
        .default([]),
      // Drafts show only on the local preview, never on the live site.
      draft: z.boolean().default(false),
    }),
});

// One question per file: src/content/faq/<lang>/<order>-<name>.md
// `group` puts the question under a heading on the FAQ page (the titles are in src/data/faq.ts), and
// `home: true` also shows it in the short list on the Home page.
const faq = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './src/content/faq',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    question: z.string(),
    order: z.number(),
    group: z.enum(['basics', 'fees', 'lightning', 'bark', 'vaults', 'privacy']),
    home: z.boolean().default(false),
  }),
});

// Plain pages such as the Terms: src/content/pages/<lang>/<slug>.md
const pages = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './src/content/pages',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.string().optional(),
  }),
});

export const collections = { posts, faq, pages };
