import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: __dirname },
  async redirects() {
    return [{ source: '/old-blog/:slug', destination: '/blog/:slug', permanent: true }]
  },
  async rewrites() {
    return [{ source: '/hello', destination: '/api/hello' }]
  },
}

export default nextConfig
