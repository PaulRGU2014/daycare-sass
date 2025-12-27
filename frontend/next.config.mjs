/** @type {import('next').NextConfig} */
const nextConfig = {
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
    return [
      {
        // Apply to all routes — change the source pattern if you want to limit this
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; " +
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com; " +
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
              "img-src 'self' data: https:; " +
              "font-src 'self' https://fonts.gstatic.com data:; " +
              "connect-src 'self' https://*.sanity.io https://*.vercel.app https://www.google-analytics.com; " +
              // Allow embedding common video providers (and self) for localhost previews
              "frame-src 'self' https://player.vimeo.com https://www.youtube.com https://www.youtube-nocookie.com; " +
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