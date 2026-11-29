import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Let other devices on the home network (e.g. a phone at 192.168.1.10:3000)
  // load the dev server's JavaScript. Dev only, no effect on the deployed site.
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;
