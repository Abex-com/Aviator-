/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: false,
    formats: ["image/webp", "image/avif"],
    qualities: [75, 90],
  },
  turbopack: {},
};

export default nextConfig;
