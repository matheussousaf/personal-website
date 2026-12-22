import Link from "next/link";
import { LazyTweet } from "../lazy-tweet";
import styles from "../post-content.module.css";

export interface MarkdownLinkProps {
  node: {
    properties: {
      href: string;
      title?: string;
    };
  };
  children: React.ReactNode;
  /** Status text while an embedded post loads, in the page's language. */
  loadingEmbed: string;
}

const tweetUrlPattern = /^https?:\/\/(?:www\.)?x\.com\/[^/]+\/status\/(\d+)/i;

export function MarkdownLink({ node, children, loadingEmbed }: MarkdownLinkProps) {
  const href = node.properties.href;

  const match = typeof href === "string" && tweetUrlPattern.exec(href);

  if (children === "TWEET" && match) {
    return <LazyTweet id={match[1]} loading={loadingEmbed} />;
  }

  // `[text](#ultracode)` is a text effect, not a link.
  if (href === "#ultracode") {
    return <span className={styles.ultracode}>{children}</span>;
  }

  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href}>{children}</Link>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
