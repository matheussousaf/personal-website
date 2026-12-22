import type { ReactNode } from "react";
import { PostContent } from "@/components/blog/post-content";
import { PostDate } from "@/components/blog/posts/post-date";
import { dictionaries, type Locale, localizePath, locales, viewPath } from "@/i18n";
import { getAllPosts } from "@/lib/posts";
import { NotebookShell } from "./notebook-shell";
import { AgentChatProvider, ContactAgent } from "./contact-agent";
import { ContactLink } from "./contact-link";
import { contacts } from "./profile";
import styles from "./notebook-content.module.css";

/** View key for the not-found page; only present on 404s, so `#not-found` is never a fragment elsewhere. */
const notFoundView = "not-found";

export function Notebook({
  locale,
  initialView = "index",
  notFound = false,
}: {
  locale: Locale;
  initialView?: string;
  notFound?: boolean;
}) {
  const t = dictionaries[locale];
  const posts = getAllPosts(locale);
  const writing = (
    <ol className={styles.index}>
      {posts.map((post) => (
        <li key={post.slug} className={styles.entry}>
          <PostDate value={post.date} locale={locale} className={styles.date} />
          <div className={styles.entryBody}>
            <a href={`#post-${post.slug}`} className={styles.title}>{post.title}</a>
            {post.tags?.length ? <span className={styles.tags}>{post.tags.join(" · ")}</span> : null}
          </div>
        </li>
      ))}
    </ol>
  );
  const contactLinks = (
    <ul className={styles.contacts}>
      {contacts.map((contact) => (
        <li key={contact.href}>
          <ContactLink contact={contact} />
        </li>
      ))}
    </ul>
  );

  const views: Record<string, ReactNode> = {
    index: (
      <div>
        <h1 className={styles.lede}>{t.profile.introduction}</h1>
        <p className={styles.note}>
          {t.index.note} <a href="#about" className={styles.inline}>{t.index.more}</a>
        </p>
        <section className={styles.section} aria-labelledby="index-writing">
          <h2 id="index-writing" className={styles.label}>{t.index.writing}</h2>
          {writing}
          <a href="#writing" className={styles.more}>{t.index.allWriting}</a>
        </section>
        <section className={styles.section} aria-labelledby="index-tools">
          <h2 id="index-tools" className={styles.label}>{t.index.tools}</h2>
          <p className={styles.stack}>typescript / react / next.js / node.js / postgresql / aws / docker</p>
        </section>
        <section className={styles.section} aria-labelledby="index-contact">
          <h2 id="index-contact" className={styles.label}>{t.index.contact}</h2>
          {contactLinks}
        </section>
      </div>
    ),
    about: (
      <div>
        <h1 className={styles.heading}>{t.about.heading}</h1>
        <div className={styles.biography}>
          <p>{t.profile.introduction}</p>
          {t.profile.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className={styles.section}><a href="#contact" className={styles.inline}>{t.about.getInTouch}</a></p>
      </div>
    ),
    writing: (
      <div>
        <h1 className={styles.heading}>{t.writing.heading}</h1>
        <p className={styles.note}>{t.writing.note}</p>
        <div className={styles.section}>{writing}</div>
      </div>
    ),
    contact: (
      <ContactAgent latestPost={posts[0] ? { title: posts[0].title, slug: posts[0].slug } : undefined}>
        <dl className={styles.definitions}>
          {contacts.map((contact) => (
            <div key={contact.href}>
              <dt>{contact.label}</dt>
              <dd><ContactLink contact={contact} showHandle /></dd>
            </div>
          ))}
        </dl>
      </ContactAgent>
    ),
  };

  for (const post of posts) {
    views[`post-${post.slug}`] = (
      <article aria-labelledby={`title-${post.slug}`}>
        <header className={styles.articleHeader}>
          <a href="#writing" className={styles.inline}>{t.post.back}</a>
          <h1 id={`title-${post.slug}`} className={styles.heading}>{post.title}</h1>
          <p className={styles.date}><PostDate value={post.date} locale={locale} /> · {t.post.readingTime(post.readingTime)}</p>
          {post.tags?.length ? <p className={styles.tags}>{post.tags.join(" · ")}</p> : null}
        </header>
        <PostContent content={post.content} locale={locale} />
        <footer className={styles.articleFooter}><a href="#writing" className={styles.inline}>{t.post.backToWriting}</a></footer>
      </article>
    );
  }

  if (notFound) {
    views[notFoundView] = (
      <div>
        <h1 className={styles.heading}>{t.notFound.heading}</h1>
        <p className={styles.note}>{t.notFound.note}</p>
        <p className={styles.section}><a href={localizePath(locale, "/")} className={styles.inline}>{t.notFound.home}</a></p>
      </div>
    );
  }

  // The same view in each language; a 404 offers the other language's index.
  const path = viewPath(notFound ? "index" : initialView);
  const languages = Object.fromEntries(locales.map((code) => [code, localizePath(code, path)])) as Record<Locale, string>;

  return (
    <AgentChatProvider locale={locale}>
      <NotebookShell views={views} initialView={notFound ? notFoundView : initialView} locale={locale} languages={languages} />
    </AgentChatProvider>
  );
}
