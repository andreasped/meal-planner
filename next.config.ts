import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ['img.spoonacular.com'], // allow images from Spoonacular
  },
};

export default nextConfig;
