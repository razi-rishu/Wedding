/**
 * Central site configuration for EverAfter.
 *
 * Single source of truth for app-level metadata and constants so values are not
 * duplicated across the codebase. Consumed by the root layout's metadata and,
 * later, by marketing pages and Open Graph image generation.
 */
export const siteConfig = {
  name: "EverAfter",
  title: "EverAfter — Premium Digital Wedding Invitations",
  description:
    "Create, share, and manage beautiful digital wedding invitations. Elegant templates, effortless RSVP, all in one place.",
  /**
   * Base URL used to resolve absolute links and Open Graph images.
   * Driven by an environment variable in production; falls back to localhost in dev.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export type SiteConfig = typeof siteConfig;
