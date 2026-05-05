/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/blog',
        destination: 'https://test-blog-app-6one.vercel.app/blog',
      },
      {
        source: '/blog/:path*',
        destination: 'https://test-blog-app-6one.vercel.app/blog/:path*',
      },
    ]
  },
}

export default nextConfig
