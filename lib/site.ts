/**
 * Central site configuration — single source of truth for SEO metadata,
 * structured data, sitemap, and robots.
 * Set NEXT_PUBLIC_SITE_URL in your environment for the production domain.
 */
export const siteConfig = {
  name: "Umbrelabs",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://umbrelabs.com").replace(/\/$/, ""),
  title: "Umbrelabs — Software and websites, built with craft",
  tagline: "Software and websites, built with craft.",
  description:
    "Umbrelabs is a technology studio in Ghana. We design and build web platforms, company websites and products of our own, including UmbyHomes, Hostella and Procobiz.",
  locale: "en_US",
  email: "contact@umbrelabs.com",
  phone: "+233 55 431 7351",
  country: "GH",
  logo: "/logos/umbrelabs-high-resolution-logo-transparent.png",
  keywords: [
    "Umbrelabs",
    "technology studio",
    "software development",
    "cloud infrastructure",
    "data analytics",
    "machine learning",
    "UX design",
    "digital consulting",
    "system architecture",
    "DevOps",
    "Ghana technology company",
  ],
} as const

export const absoluteUrl = (path = "/") =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`
