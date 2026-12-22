import type { Dictionary } from "@/i18n";

/** Biography copy and tool labels are translated in `src/i18n`; values here are the same in every language. */
export const tools: readonly { key: keyof Dictionary["profile"]["tools"]; value: string }[] = [
  { key: "languages", value: "JavaScript, TypeScript, Python" },
  { key: "interface", value: "React, Next.js" },
  { key: "runtime", value: "Node.js" },
  { key: "data", value: "PostgreSQL, MongoDB" },
  { key: "infra", value: "AWS, Docker" },
];

export const contacts = [
  { label: "email", handle: "matheussousaf.js@gmail.com", href: "mailto:matheussousaf.js@gmail.com" },
  { label: "github", handle: "matheussousaf", href: "https://github.com/matheussousaf" },
  { label: "x / twitter", handle: "matheussousaf4", href: "https://twitter.com/matheussousaf4" },
  { label: "linkedin", handle: "matheussousaf", href: "https://linkedin.com/in/matheussousaf" },
];
