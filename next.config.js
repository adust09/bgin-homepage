/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/events/block14',
        destination: '/events/20260301-block14',
        permanent: true, // 301 redirect (permanent)
      },
      {
        source: '/events/block16',
        destination: '/events/20270226-block16',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
