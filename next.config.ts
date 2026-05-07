import type { NextConfig } from 'next'

const ContentSecurityPolicy = [
  "default-src 'self'",
  // React dev mode needs 'unsafe-eval' for call-stack reconstruction; production does not
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`,
  // Framer Motion and Tailwind both inject inline styles
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  // Next.js Image component serves optimised images from /_next/image
  "img-src 'self' data: https://images.unsplash.com https://plus.unsplash.com",
  // Hero video from Pexels
  "media-src 'self' https://videos.pexels.com",
  // No external API calls from the client
  "connect-src 'self'",
  // Never allow this page to be embedded in a frame
  "frame-src 'none'",
  "frame-ancestors 'none'",
  // Block plugins (Flash, etc.)
  "object-src 'none'",
  // Lock down base tag hijacking
  "base-uri 'self'",
  // Form submissions stay on-site (email form is client-only; this is a safety net)
  "form-action 'self'",
  // Upgrade any accidental http:// sub-resource requests to https://
  "upgrade-insecure-requests",
].join('; ')

const securityHeaders = [
  // Enforce HTTPS for 2 years; include subdomains; submit to browser preload list
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  // Block clickjacking — this page must never load inside an iframe
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // Prevent MIME-type sniffing
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // Only send origin (not full URL) in cross-origin Referer headers
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // Deny access to sensitive browser APIs not needed by a marketing page
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy,
  },
]

const nextConfig: NextConfig = {
  // Restrict which external image hosts Next.js will optimise and proxy
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
    ],
  },

  async headers() {
    return [
      {
        // Apply security headers to every route
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
