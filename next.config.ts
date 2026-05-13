/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
  },
  // For development only - Vercel will ignore this in production
  allowedDevOrigins: ['10.109.45.200', 'localhost', '127.0.0.1'],
  // Add these for better Vercel deployment
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig