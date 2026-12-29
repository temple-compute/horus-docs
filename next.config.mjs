import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Old URLs Google still crawls. The Docusaurus site had an `es` locale
  // (same pages under /es/) that the Fumadocs migration dropped.
  async redirects() {
    return [
      { source: '/es', destination: '/', statusCode: 301 },
      { source: '/es/:path+', destination: '/:path+', statusCode: 301 },
      { source: '/docs/sdk/i18n', destination: '/sdk/i18n', statusCode: 301 },
    ];
  },
};

export default withMDX(config);
