import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // EC2 image runs .next/standalone/server.js. Netlify's Next.js runtime forces standalone anyway.
  output: "standalone",
  // Stop advertising the framework to drive-by scanners.
  poweredByHeader: false,
  async headers() {
    // Static security headers (no CSP middleware — nonce CSP broke /register on Netlify).
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        // The PWA service worker (public/sw.js): never cached by the browser
        // or a CDN, so a fix to it reaches every installed copy on next load.
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
      {
        // Public parcel-tracking pages: the token in the URL is a secret that
        // reveals the delivery code, so never cache or index them, and never
        // send the URL as Referer (e.g. on a store-button click). Must stay
        // after "/:path*" — for a repeated key the last match wins.
        source: "/track/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        // Public handover pages (/h/<token>): same secret-token rules — the
        // URL reveals the pickup code.
        source: "/h/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        // The tracking API response (via the /api/v1 proxy) carries the
        // delivery code itself.
        source: "/api/v1/track/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async rewrites() {
    // fallback (not a bare array): a bare array is checked before our own
    // dynamic Route Handlers, so this blanket proxy was swallowing
    // /api/avatar/[userId], /api/chat-file/[chatId]/[fileId], and
    // /api/parcel-photo/[matchId]/[fileId] before they ever ran — those
    // need to resolve a Kosh redirect server-side first, not get proxied
    // straight to a same-named-but-wrong path on the real API. fallback
    // only applies once no filesystem route or dynamic route matched.
    const fromEnv = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/$/, "");
    const apiBaseUrl =
      fromEnv ||
      (process.env.NODE_ENV === "production"
        ? (() => {
            throw new Error("NEXT_PUBLIC_API_BASE_URL is required in production (set it in the GitHub environment).");
          })()
        : "http://localhost:7003/trickle");
    return {
      fallback: [{
        source: "/api/:path*",
        destination: `${apiBaseUrl}/:path*`,
      }],
    };
  },
};

export default nextConfig;
