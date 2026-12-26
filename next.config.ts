import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // No other site may show Flystead inside its own page. Scripts are not restricted
          // here, because the Travelpayouts search loads from several addresses.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Partners still see which site a visitor came from, which tracking needs.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), payment=(), usb=()" },
        ],
      },
    ];
  },
  redirects() {
    return [
      // The old address. Google's verification file must keep opening there.
      {
        source: "/:path((?!googlee6a807ed78b6f5d2\\.html|_vercel|_next).*)",
        has: [{ type: "host", value: "flystead.vercel.app" }],
        destination: "https://www.flysteadtravel.com/:path",
        permanent: true,
      },
      // Pages removed or merged. Temporary, so they can come back later.
      { source: "/concierge", destination: "/", permanent: false },
      { source: "/club", destination: "/", permanent: false },
      { source: "/support/flight-search", destination: "/", permanent: false },
      { source: "/support/baggage", destination: "/guides/baggage", permanent: false },
      { source: "/destinations/:path*", destination: "/hotels", permanent: false },
      { source: "/airlines/:path*", destination: "/", permanent: false },
      { source: "/deals/:path*", destination: "/", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
