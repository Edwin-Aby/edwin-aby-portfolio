import type { NextConfig } from "next";
import path from "node:path";

const dev = process.env.NODE_ENV === "development";

// Everything the site uses is hosted by the site itself, so anything from elsewhere is blocked.
// 'unsafe-inline' for scripts is needed because Next.js puts inline scripts in prerendered pages;
// replacing it with nonces would make every page render on demand. Dev also needs eval and websockets.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "frame-src https://edwin-aby.github.io", // the T-Rex game, played inside the engineering page
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// HTTPS-only (HSTS) is already sent by Vercel.
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keep each resized photo for 31 days. The default (60 seconds) would redo them constantly and use up the free Vercel allowance.
  // Because of this, a replaced photo needs a new file name to show up straight away.
  // Fewer sizes means fewer resized copies of each photo, for the same reason.
  images: { minimumCacheTTL: 2678400, deviceSizes: [640, 828, 1200, 1920, 2400], imageSizes: [256, 384] },
  outputFileTracingRoot: path.resolve(process.cwd()),
  // Before December 2026 the photographs and films lived at the top of the site.
  async redirects() {
    return [
      ...["work", "services", "about", "contact", "cv", "experience"].map((page) => ({ source: `/${page}/:rest*`, destination: `/media/${page}/:rest*`, permanent: true })),
      { source: "/films", destination: "/media/work", permanent: true },
      { source: "/media/work/car-showroom", destination: "/media/work/showroom-office", permanent: true }, // a shorter edit of the same place
    ];
  },
  async headers() {
    // The media stylesheet and script are linked with ?v=<hash of the file>, and the fonts are fixed, so browsers may keep them.
    const keep = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/media/:file(media\\.css|media\\.js)", has: [{ type: "query", key: "v" }], headers: keep },
      { source: "/media/fonts/:file", headers: keep },
    ];
  },
};
export default nextConfig;
