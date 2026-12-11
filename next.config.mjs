import createNextIntlPlugin from "next-intl/plugin"
import { withBotId } from "botid/next/config"

const withNextIntl = createNextIntlPlugin("./i18n/request.ts")

// Local dev server only (`next dev`); the production build on Vercel is unaffected.
const isDev = process.env.NODE_ENV !== "production"

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't keep Turbopack's compiled output on disk between dev-server restarts: the saved
  // cache kept serving stale CSS after globals.css or new Tailwind classes changed.
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/:locale(cs|de|ro)/contact", destination: "/:locale#contact", permanent: true },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/logo.png", destination: "/images/path-of-initiation-og.png" },
        { source: "/apple-touch-icon.png", destination: "/apple-icon.png" },
        { source: "/apple-touch-icon-precomposed.png", destination: "/apple-icon.png" },
        // The static Samhain page picks its language from the URL prefix.
        { source: "/:locale(cs|de|ro)/samhain-weekend.html", destination: "/samhain-weekend.html" },
      ],
    }
  },
  async headers() {
    // In local development nothing may be cached by the browser (pages, CSS, images,
    // redirects), so every reload shows the current code.
    if (isDev) {
      return [{ source: "/:path*", headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }] }]
    }
    return ["/samhain-weekend.html", "/:locale(cs|de|ro)/samhain-weekend.html", "/wa-video.html"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "no-cache, must-revalidate" }],
    }))
  },
}

// withBotId adds the rewrites that Vercel BotID's invisible bot check needs
// (see instrumentation-client.ts for the protected routes).
export default withBotId(withNextIntl(nextConfig))
