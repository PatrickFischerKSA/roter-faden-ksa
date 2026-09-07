import type { NextConfig } from 'next';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const pagesBase = process.env.GITHUB_ACTIONS === 'true' ? `/${repository}` : '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: pagesBase,
  assetPrefix: pagesBase,
};

export default nextConfig;
