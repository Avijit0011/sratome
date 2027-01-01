import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ['pg', 'firebase-admin'],
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
