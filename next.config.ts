import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Pages removed or merged. Temporary, so they can come back later.
  redirects() {
    return [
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
