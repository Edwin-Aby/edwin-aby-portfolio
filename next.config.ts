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
  "frame-src 'none'",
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
  // The teaser got a new address when the number plate in it was blurred.
  async redirects() {
    return [{ source: "/work/ymi-we-are-coming", destination: "/work/ymi-2026-27-we-are-coming", permanent: true }];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};
export default nextConfig;
