/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.hashnode.com",
      },
      {
        protocol: "https",
        hostname: "hashnode.com",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/blog',
        destination: 'https://test-blog-app-beta.vercel.app/blog',
      },
      {
        source: '/blog/:path*',
        destination: 'https://test-blog-app-beta.vercel.app/blog/:path*',
      },
    ]
  },
}

export default nextConfig
