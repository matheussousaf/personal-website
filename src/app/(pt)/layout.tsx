import type React from "react";
import { rootMetadata } from "@/components/site/routes";
import { htmlLang } from "@/i18n";
import "../globals.css";

export { viewport } from "@/components/site/routes";
export const metadata = rootMetadata("pt");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={htmlLang.pt}>
      <head>
        <link rel="preload" href="/fonts/geist-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
