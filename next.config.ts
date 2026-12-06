import type { NextConfig } from "next";
import { wpRedirects } from "./wp-redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...wpRedirects,
      {
        source: "/wallets/best-crypto-wallets-2026",
        destination: "/wallets/best-crypto-wallets",
        permanent: true,
      },
      {
        source: "/exchanges/best-crypto-exchanges-2026",
        destination: "/exchanges/best-crypto-exchanges",
        permanent: true,
      },
      {
        source: "/tools/dogpay-review",
        destination: "/crypto-cards/dogpay-review",
        permanent: true,
      },
      {
        source: "/tools/kast-review",
        destination: "/crypto-cards/kast-review",
        permanent: true,
      },
    ];
  },
  images: {
    // Hobby plan image optimization transformations are capped at 5,000 per
    // cycle and were exhausted in December 2026, which paused the account.
    // Serve images as-is from the CDN instead of transforming them.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.coingecko.com",
        pathname: "/coins/images/**",
      },
    ],
  },
};

export default nextConfig;
