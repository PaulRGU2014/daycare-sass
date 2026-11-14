import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: repositoryRoot },
  outputFileTracingRoot: repositoryRoot,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: "/images/**",
        search: "",
      },
    ],
  },
  reactStrictMode: false,
  sassOptions: {
    silenceDeprecations: ["legacy-js-api"], // Disable deprecation warnings, come back when we update the system
  },
  // eslint config in next.config is not supported in Next 16

  // Add security headers (Content-Security-Policy)
  async headers() {
    const isDev = process.env.NODE_ENV !== "production";
    const devExtra = isDev
      ? " http://localhost:3000 https://localhost:3000 ws://localhost:3000"
      : "";

    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; " +
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://va.vercel-scripts.com https://cdn.vercel-insights.com https://core.sanity-cdn.com; " +
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
              "img-src 'self' data: https:; " +
              "font-src 'self' https://fonts.gstatic.com data:; " +
              "connect-src 'self' https://*.sanity.io https://*.api.sanity.io https://*.sanity.dev https://*.sanity.build https://core.sanity-cdn.com wss://*.sanity.io wss://*.api.sanity.io wss://*.sanity.dev wss://*.sanity.build https://*.vercel.app https://va.vercel-scripts.com https://www.google-analytics.com https://raw.githubusercontent.com" + devExtra + "; " +
              "frame-src 'self' http://localhost:3000 https://localhost:3000 https://player.vimeo.com https://www.youtube.com https://www.youtube-nocookie.com; " +
              "object-src 'none'; " +
              "base-uri 'self'; " +
              "form-action 'self'; " +
              "upgrade-insecure-requests;"
          }
        ]
      }
    ];
  },

};

export default nextConfig;