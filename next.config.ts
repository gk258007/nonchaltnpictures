import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.0.100",
    "192.168.0.100:3000",
    "192.168.0.*",
    "192.168.1.*",
    "192.168.*",
    "localhost",
    "localhost:3000",
    "127.0.0.1",
  ],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;

