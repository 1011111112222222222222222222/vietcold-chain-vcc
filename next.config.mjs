/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Allows webp placeholders to load reliably without remote image config
  },
};

export default nextConfig;
