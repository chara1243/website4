/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Allow optimized remote images if you ever host gallery photos off-domain
    // (e.g. on Cloudflare R2 / an S3 bucket). Local images in /public need no entry.
    remotePatterns: [],
  },
};

export default nextConfig;
