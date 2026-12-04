import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      {
        // Send the default Vercel domain to the canonical custom domain.
        source: "/:path*",
        has: [{ type: "host", value: "vellon-webpage.vercel.app" }],
        destination: "https://vellon.ca/:path*",
        permanent: true,
      },
      {
        // The privacy policy and terms moved to the Vellon Dispatch site
        // (vellon-dispatch-web) after the app review, 2026-12-04. Old links,
        // store listings and installed app builds keep working.
        source: "/:doc(privacy|terms)",
        destination: "https://dispatch.vellon.ca/:doc",
        permanent: true,
      },
      {
        source: "/fr/:doc(privacy|terms)",
        destination: "https://dispatch.vellon.ca/fr/:doc",
        permanent: true,
      },
      {
        // The product page moved to its own site (vellon-dispatch-web).
        source: "/dispatch/:path*",
        destination: "https://dispatch.vellon.ca/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
