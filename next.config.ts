import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Links to the CV that were already shared keep working.
  redirects: async () => [
    { source: "/Matan-Amar-CV.pdf", destination: "/Matan_Amar_CV_EN.pdf", permanent: false },
  ],
};

export default nextConfig;
