/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/tier1-ssg',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig;
