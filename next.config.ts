import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Old slug Google still shows (the post was renamed during the
        // Wix→Next.js migration) — send visitors to the current slug.
        source: "/post/how-to-get-your-damage-deposit-back-in-bc",
        destination: "/post/getting-security-deposit-back-bc",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
