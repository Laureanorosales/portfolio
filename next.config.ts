import type { NextConfig } from "next";
import { cvFileName, cvUrl } from "./app/cv";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: cvUrl,
      headers: [{ key: "Content-Disposition", value: `attachment; filename="${cvFileName}"` }],
    }];
  },
};

export default nextConfig;
