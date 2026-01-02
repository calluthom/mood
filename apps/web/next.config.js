import createNextIntlPlugin from 'next-intl/plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@repo/database'],
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
