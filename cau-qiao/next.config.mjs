/** Phần giao diện là trang tĩnh trong /public; Next.js chỉ lo các API ở /api. */
const nextConfig = {
  outputFileTracingIncludes: { '/api/prepare': ['./public/data.js', './public/hsk3.js'] },
  async rewrites() {
    return [{ source: '/', destination: '/index.html' }, { source: '/preview', destination: '/preview/index.html' }, { source: '/preview/', destination: '/preview/index.html' }];
  },
  async headers() {
    return [{ source: '/:path*.js', headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] }];
  },
};
export default nextConfig;
