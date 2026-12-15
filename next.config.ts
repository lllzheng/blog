import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '/blog',
  env: { NEXT_PUBLIC_BASE_PATH: '/blog' },
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  /* config options here */
  webpack: (config) => {
    config.module.rules.push({
      test: /\.bib$/,
      type: 'asset/source',
    });
    return config;
  },
};

export default nextConfig;
