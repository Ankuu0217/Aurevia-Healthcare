// {
// type: file_content_update
// fileName: code thik/next.config.ts
// }

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true, // <--- YE HAI ASLI JADU (RAM-BAN ILAJ)
  turbopack: {
    root: '.',
  },
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;