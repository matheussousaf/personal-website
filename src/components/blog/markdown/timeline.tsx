import styles from "./timeline.module.css";

/**
 * Renders a ```timeline block. Each `label: step, *step` line is a row of equal length whose
 * starred steps are filled in; a line without a colon explains what filled means.
 */
export function Timeline({ source }: { source: string }) {
  const lines = source.trim().split("\n");
  const legend = lines.find((line) => !line.includes(":"));

  return (
    <figure className={styles.timeline}>
      {lines
        .filter((line) => line !== legend)
        .map((line) => {
          const [label, steps] = line.split(":");
          return (
            <div key={label}>
              <p className={styles.label}>{label}</p>
              <ol className={styles.steps}>
                {steps.split(",").map((step, index) => {
                  const name = step.trim();
                  const marked = name.startsWith("*");
                  return (
                    // biome-ignore lint/suspicious/noArrayIndexKey: Steps repeat and never reorder.
                    <li key={index} data-marked={marked || undefined}>
                      {marked ? name.slice(1) : name}
                      {marked && legend && <span className="sr-only"> ({legend})</span>}
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      {legend && (
        <figcaption className={styles.legend} aria-hidden="true">
          {legend}
        </figcaption>
      )}
    </figure>
  );
}
