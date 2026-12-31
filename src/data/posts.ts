import type { MarkdownInstance } from 'astro';

export interface PostFrontmatter {
  title: string;
  /** Shorter title for search results (about 60 characters). */
  seoTitle?: string;
  slug: string;
  description: string;
  date: string;
  tags?: string[];
  readingTime?: string;
  image?: string;
  carousel?: string;
  carouselCaption?: string;
}

export type Post = MarkdownInstance<PostFrontmatter>;

const modules = import.meta.glob<Post>('./blog/*.md', { eager: true });

export const POSTS: Post[] = Object.values(modules).sort(
  (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
);

export const fmtDate = (d: string, month: 'long' | 'short' = 'long') =>
  new Date(d).toLocaleDateString('es-ES', { year: 'numeric', month, day: 'numeric' });
