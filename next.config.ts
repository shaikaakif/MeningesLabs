import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { cpus: 1 },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/services", destination: "/ai-voice-agents", permanent: true },
      { source: "/digital-engineering", destination: "/ai-voice-agents", permanent: true },
      { source: "/search-intelligence", destination: "/ai-voice-agents", permanent: true },
      { source: "/performance-marketing", destination: "/ai-voice-agents", permanent: true },
      { source: "/ai-automation", destination: "/ai-voice-agents", permanent: true },
      { source: "/growth-intelligence", destination: "/how-it-works", permanent: true },
      { source: "/solutions", destination: "/voice-receptionists", permanent: true },
      { source: "/founder", destination: "/about", permanent: true },
      { source: "/work", destination: "/ai-voice-agents", permanent: true },
      { source: "/insights", destination: "/how-it-works", permanent: true },
      { source: "/pricing", destination: "/book-a-demo", permanent: true },
      { source: "/demo", destination: "/book-a-demo", permanent: true },
      { source: "/brand-assets", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
