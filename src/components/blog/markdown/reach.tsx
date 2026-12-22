import type { Dictionary } from "@/i18n";
import styles from "./reach.module.css";

/**
 * Renders a ```reach block: the first line lists businesses as columns, `horizontal:` items become
 * bars across all of them, and `vertical:` items stack up under the first one only.
 */
export function Reach({ source, labels }: { source: string; labels: Dictionary["post"]["reach"] }) {
  const [businesses, horizontal, vertical] = source
    .trim()
    .split("\n")
    .map((line) =>
      line
        .replace(/^\w+:/, "")
        .split(",")
        .map((item) => item.trim()),
    );

  return (
    <figure className={styles.reach}>
      <ul className={styles.columns} aria-label={labels.businesses}>
        {businesses.map((business) => (
          <li key={business}>{business}</li>
        ))}
      </ul>
      <p className={styles.label}>{labels.horizontal}</p>
      <ul className={styles.bars} aria-label={labels.forAll(businesses.join(", "))}>
        {horizontal.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className={styles.label}>{labels.vertical}</p>
      <ul className={styles.stack} aria-label={labels.onlyFor(businesses[0])}>
        {vertical.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </figure>
  );
}
