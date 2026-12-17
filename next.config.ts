import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const config: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  reactCompiler: true,
  agentRules: false,
  images: {
    // Every image in public/ is already a resized WebP, so serve the files
    // as static assets and spend none of the team's Image Optimization quota
    // (transformations, cache reads and writes) on this site.
    unoptimized: true,
  },
  experimental: {
    turbopackRustReactCompiler: true,
    turbopackLazyDynamicImports: true,
    agentUpgrade: false, // 16.5+ writes an AGENTS.md block when enabled; security alerts come from the SessionStart hook
  },
};

export default config;
