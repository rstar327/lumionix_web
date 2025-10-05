/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // output: 'standalone', // Removed due to Windows symlink permission issues
  experimental: {
    // optimizeCss: true, // Disabled due to critters dependency issue
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lumionixweb.onrender.com",
      },
      {
        protocol: "https",
        hostname: "dulist.hr",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/komet/ios-app",
        destination:
          "https://apps.apple.com/us/app/komet-camera-trigger/id6737058311",
        permanent: true,
      },
    ];
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": "./src",
    };
    return config;
  },
  transpilePackages: ['html2pdf.js'],
};

export default nextConfig;
