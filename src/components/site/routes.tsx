import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { toIsoDate } from "@/components/blog/posts/post-date";
import { dictionaries, htmlLang, type Locale, localizePath, locales, viewPath } from "@/i18n";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { getDescription } from "@/utils/getDescription";
import { Notebook } from "./notebook";

/** Shared by the English and Portuguese route trees, which differ only in their locale. */

const siteUrl = "https://www.matheussousaf.dev";

export const viewport: Viewport = {
  themeColor: "#101010",
};

export function rootMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale].meta;
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t.title,
      template: "%s — Matheus Sousa",
    },
    description: t.description,
  };
}

function alternates(locale: Locale, path: string, available: readonly Locale[] = locales): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const code of available) languages[htmlLang[code]] = localizePath(code, path);
  if (available.includes("en")) languages["x-default"] = localizePath("en", path);
  return { canonical: localizePath(locale, path), languages };
}

type PageView = "index" | "about" | "writing";

export function viewMetadata(locale: Locale, view: PageView): Metadata {
  const page = view === "index" ? {} : dictionaries[locale].meta[view];
  return { ...page, alternates: alternates(locale, viewPath(view)) };
}

export function ViewPage({ locale, view }: { locale: Locale; view: PageView }) {
  return <Notebook locale={locale} initialView={view} />;
}

export type PostProps = { params: Promise<{ slug: string }> };

export function postStaticParams(locale: Locale) {
  return getAllPosts(locale).map((post) => ({ slug: post.slug }));
}

// Guard at the route boundary so an unknown slug never reaches the fs read.
function findPost(locale: Locale, slug: string) {
  if (!getAllPosts(locale).some((post) => post.slug === slug)) notFound();
  return getPostBySlug(slug, locale);
}

export async function postMetadata(locale: Locale, { params }: PostProps): Promise<Metadata> {
  const post = findPost(locale, (await params).slug);
  const description = getDescription(post.content, 160);
  const translated = locales.filter(
    (code) => code === locale || getAllPosts(code).some((entry) => entry.slug === post.slug),
  );

  return {
    title: post.title,
    description,
    alternates: alternates(locale, viewPath(`post-${post.slug}`), translated),
    openGraph: {
      type: "article",
      title: post.title,
      description,
      publishedTime: toIsoDate(post.date),
      tags: post.tags,
    },
  };
}

export async function PostPage({ locale, params }: PostProps & { locale: Locale }) {
  const post = findPost(locale, (await params).slug);
  return <Notebook locale={locale} initialView={`post-${post.slug}`} />;
}
