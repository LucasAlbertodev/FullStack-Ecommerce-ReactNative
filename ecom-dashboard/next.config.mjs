import { withGluestackUI } from '@gluestack/ui-next-adapter';
/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: [],
  images:{
    domains: ['notjustdev-dummy.s3.us-east-2.amazonaws.com'],
  }
};

export default withGluestackUI(nextConfig);
