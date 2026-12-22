import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/config";

/**
 * English posts sit directly in content/posts; translations use the same slug under content/posts/<locale>.
 * Literal paths keep the build's file tracing scoped to these folders.
 */
function directory(locale: Locale) {
  return locale === "pt" ? path.join(process.cwd(), "content/posts/pt") : path.join(process.cwd(), "content/posts");
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  tags?: string[];
  next?: Partial<Post>;
  previous?: Partial<Post>;
  content: string;
}

function readPost(locale: Locale, slug: string) {
  const fileContents = fs.readFileSync(path.join(directory(locale), `${slug}.md`), "utf8");
  return matter(fileContents);
}

export function getAllPosts(locale: Locale): Post[] {
  // Only markdown files: the translation folders are not posts.
  const slugs = fs
    .readdirSync(directory(locale), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name.replace(/\.md$/, ""));
  const posts = slugs.map((slug) => {
    const { data, content } = readPost(locale, slug);

    return {
      slug,
      title: data.title,
      date: data.date,
      tags: data.tags || [],
      readingTime: data.readingTime,
      content,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getNextPost(posts: Post[], currentSlug: string) {
  const currentPostIndex = posts.findIndex((post) => post.slug === currentSlug);
  return posts[currentPostIndex + 1];
}

export function getPreviousPost(posts: Post[], currentSlug: string) {
  const currentPostIndex = posts.findIndex((post) => post.slug === currentSlug);
  return posts[currentPostIndex - 1];
}

export function getPostBySlug(slug: string, locale: Locale): Post {
  const { data, content } = readPost(locale, slug);
  const posts = getAllPosts(locale);

  return {
    slug,
    title: data.title,
    date: data.date,
    readingTime: data.readingTime,
    tags: data.tags || [],
    next: getNextPost(posts, slug),
    previous: getPreviousPost(posts, slug),
    content,
  };
}
