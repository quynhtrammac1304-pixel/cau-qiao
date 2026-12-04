/** Phần giao diện là trang tĩnh trong /public; Next.js chỉ lo các API ở /api. */
const nextConfig = {
  async rewrites() {
    return [{ source: '/', destination: '/index.html' }];
  },
  async headers() {
    return [{ source: '/:path*.js', headers: [{ key: 'Cache-Control', value: 'public, max-age=3600' }] }];
  },
};
export default nextConfig;
