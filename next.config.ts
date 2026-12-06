import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // A stray package-lock.json in the home directory makes Next infer the wrong
  // workspace root, which mangles Turbopack chunk URLs (the project path contains
  // a space + apostrophe) and breaks client hydration in dev. Pin the root here.
  turbopack: {
    root: projectRoot,
  },
  // Case studies moved from /projects to /work. Links already shared in
  // applications must not break. (/fun is a page again: the experiments
  // index, which links on to the /playground lab.)
  async redirects() {
    return [
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
