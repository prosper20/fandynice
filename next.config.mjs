/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['res.cloudinary.com'],
        remotePatterns: [
          {
            protocol: 'https',
            hostname: '**', // Allow all hostnames (dangerous!)
          },
        ],
      },
};

export default nextConfig;
