/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@last-stay/shared', '@last-stay/api-schema'],
  images: {
    domains: ['images.unsplash.com'], // For demo images
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig