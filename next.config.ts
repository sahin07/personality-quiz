import type { NextConfig } from "next";

// Safe browser protections for every page. A strict Content-Security-Policy is left out because Next.js adds inline scripts.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const TYPE_CODES = ["intj", "intp", "entj", "entp", "infj", "infp", "enfj", "enfp", "istj", "isfj", "estj", "esfj", "istp", "isfp", "estp", "esfp"];

// Every page has one address, with a slash at the end: /7-deadly-sins-test/
const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return TYPE_CODES.map((code) => ({
      source: `/guides/what-does-${code}-mean`,
      destination: `/guides/${code}-personality-test/`,
      permanent: true,
    }));
  },
};

export default config;
