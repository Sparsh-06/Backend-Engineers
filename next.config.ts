import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["next-mdx-remote"],
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "backendengineer.in" }],
        destination: "https://www.backendengineer.in/:path*",
        permanent: true,
      },
      // Not ready to show yet. The pages still open in `next dev`; delete a
      // line here (and add the link back in nav-items.ts and sitemap.ts) to launch.
      ...(process.env.NODE_ENV === "production"
        ? [
            { source: "/canvas", destination: "/topics", permanent: false },
            { source: "/interview-prep/:path*", destination: "/topics", permanent: false },
          ]
        : []),
    ];
  },
};

export default nextConfig;
