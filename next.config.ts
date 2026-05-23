import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats first — Next picks AVIF, then WebP, then PNG/JPG fallback.
    formats: ["image/avif", "image/webp"],
    // Tighter breakpoint list so fewer variants get generated for our portfolio sizes.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Long browser cache; we ship hashed paths anyway.
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  // `lucide-react` is optimized by Next 16 by default; add anything else here as needed.
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
};

export default nextConfig;
