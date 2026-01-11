/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Next's build-time ESLint step can fail on some Windows setups with circular JSON issues.
    // Keep `npm run lint` available for local checks, but don't block production builds.
    ignoreDuringBuilds: true
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: []
  }
};

export default nextConfig;

