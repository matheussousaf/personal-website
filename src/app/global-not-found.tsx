import type { Metadata } from "next";
import { Notebook } from "@/components/site/notebook";
import { viewport } from "@/components/site/routes";
import { dictionaries, htmlLang } from "@/i18n";
import "./globals.css";

// Unmatched URLs in either language land here, outside both root layouts, so it uses the default language.
export { viewport };
export const metadata: Metadata = {
  title: `${dictionaries.en.notFound.heading} — Matheus Sousa`,
};

export default function GlobalNotFound() {
  return (
    <html lang={htmlLang.en}>
      <head>
        <link rel="preload" href="/fonts/geist-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <Notebook locale="en" notFound />
      </body>
    </html>
  );
}
