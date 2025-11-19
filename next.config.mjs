/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/.well-known/farcaster.json",
        destination: process.env.FARCASTER_MANIFEST_URL || "/.well-known/farcaster.json",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
