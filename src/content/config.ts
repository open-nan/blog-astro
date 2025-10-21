import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('博主'),
    category: z.union([z.string(), z.array(z.string())]).optional().transform(val => {
      if (!val) return '未分类';
      return Array.isArray(val) ? val[0] : val;
    }),
    tag: z.union([z.string(), z.array(z.string())]).optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    order: z.number().optional(),
    sticky: z.boolean().default(false),
    star: z.boolean().default(false),
    icon: z.string().optional(),
  }).transform((data) => ({
    ...data,
    pubDate: data.pubDate || data.date || new Date(),
    description: data.description || `${data.title} - 技术文章分享`,
    tags: data.tags.length > 0 ? data.tags : (Array.isArray(data.tag) ? data.tag : data.tag ? [data.tag] : []),
  })),
});

export const collections = {
  'blog': blogCollection,
};