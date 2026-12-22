import type { Locale } from "@/i18n/config";

// Front-matter dates like `2024-05-13` parse as UTC midnight (gray-matter may
// hand us a Date). Formatting in UTC keeps the calendar day stable across
// server and visitor time zones, avoiding off-by-one days and hydration drift.
type Format = "short" | "long";

function formatter(tag: string, month: Intl.DateTimeFormatOptions["month"]) {
  const format = new Intl.DateTimeFormat(tag, { month, day: "numeric", year: "numeric", timeZone: "UTC" });
  return (date: Date) => format.format(date);
}

/** pt-BR's "13 de mai. de 2024" is too long for the archive's date column; keep "13 mai 2024". */
function compactFormatter(tag: string) {
  const format = new Intl.DateTimeFormat(tag, { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  return (date: Date) =>
    format
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => part.value.replace(/\.$/, ""))
      .join(" ");
}

const formats: Record<Locale, Record<Format, (date: Date) => string>> = {
  en: { short: formatter("en-US", "short"), long: formatter("en-US", "long") },
  pt: { short: compactFormatter("pt-BR"), long: formatter("pt-BR", "long") },
};

export function toIsoDate(value: string | Date): string | undefined {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? undefined
    : date.toISOString().slice(0, 10);
}

export function PostDate({
  value,
  locale,
  format = "short",
  className,
}: {
  value: string | Date;
  locale: Locale;
  format?: Format;
  className?: string;
}) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return <span className={className}>{String(value)}</span>;
  }

  return (
    <time dateTime={toIsoDate(date)} className={className}>
      {formats[locale][format](date)}
    </time>
  );
}
