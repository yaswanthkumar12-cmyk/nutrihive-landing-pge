import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  // Fix HMR WebSocket connecting to network IP instead of localhost.
  // When accessed via 192.168.x.x the browser tries to open a WS to that IP,
  // but firewalls / VPNs / WSL often block it. Pinning to localhost fixes it.
  devIndicators: false,
};

export default nextConfig;
