import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Pages are static, so inline scripts cannot carry a per-request nonce and need 'unsafe-inline'.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.giphy.com https://*.twimg.com",
  "media-src 'self' https://*.twimg.com",
  // react-tweet loads embedded posts from its own API.
  `connect-src 'self' https://react-tweet.vercel.app${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // English and Portuguese have separate root layouts, so unmatched URLs need an app-wide 404.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
