import type { NextConfig } from "next";

// Safe browser protections for every page. A strict Content-Security-Policy is left out because Next.js adds inline scripts.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

// Every page has one address, with a slash at the end: /7-deadly-sins-test/
const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default config;
