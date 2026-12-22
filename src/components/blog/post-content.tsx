import ReactMarkdown from "react-markdown";
import sanitize, { defaultSchema } from "rehype-sanitize";
import gfm from "remark-gfm";
import { dictionaries, type Locale } from "@/i18n";
import { remarkNote } from "@/utils/remarkNote";
import { remarkUnwrapTweet } from "@/utils/remarkUnwrapTweet";
import { MarkdownImage } from "./markdown/image";
import { MarkdownLink } from "./markdown/link";
import { Reach } from "./markdown/reach";
import { Timeline } from "./markdown/timeline";
import styles from "./post-content.module.css";

const schema = {
  ...defaultSchema,
  attributes: { ...defaultSchema.attributes, details: ["dataKind"] },
};

export function PostContent({ content, locale }: { content: string; locale: Locale }) {
  const copy = dictionaries[locale].post;
  return (
    <div className={styles.prose}>
      <ReactMarkdown
        components={{
          p({ node, children }) {
            const [only] = node?.children ?? [];
            const isImageOnly =
              node?.children.length === 1 &&
              only.type === "element" &&
              only.tagName === "img";
            return isImageOnly ? (
              <figure className={styles.figure}>{children}</figure>
            ) : (
              <p>{children}</p>
            );
          },
          a: ({ href, title, children }) =>
            href ? (
              <MarkdownLink node={{ properties: { href, title } }} loadingEmbed={copy.loadingEmbed}>
                {children}
              </MarkdownLink>
            ) : (
              <>{children}</>
            ),
          img: ({ node }) => (node ? <MarkdownImage node={node} /> : null),
          pre({ node, children }) {
            const code = node?.children[0];
            if (code?.type === "element" && Array.isArray(code.properties.className)) {
              const { className } = code.properties;
              const [text] = code.children;
              const source = text?.type === "text" ? text.value : "";
              if (className.includes("language-timeline")) return <Timeline source={source} />;
              if (className.includes("language-reach")) return <Reach source={source} labels={copy.reach} />;
            }
            return <pre>{children}</pre>;
          },
          summary: ({ children }) => (
            <summary>
              {/* Hydrogen atom; the electron moves when the note opens. */}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="6" />
                <circle cx="8" cy="8" r="1.25" />
                <circle cx="8" cy="2" r="1.5" />
              </svg>
              <span>{children}</span>
            </summary>
          ),
        }}
        remarkPlugins={[gfm, remarkUnwrapTweet, remarkNote]}
        rehypePlugins={[[sanitize, schema]]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
