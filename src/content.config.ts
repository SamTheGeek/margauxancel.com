import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A file's path is its URL: src/content/essays/projects/foo.md -> /projects/foo/
const keepPath = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays', generateId: keepPath }),
  schema: z.object({ title: z.string(), description: z.string() }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts', generateId: keepPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string(),
  }),
});

export const collections = { essays, posts };
