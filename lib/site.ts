/**
 * Facts the legal pages depend on. Kept here so there is exactly one place to
 * change them, and so anything still unfilled is greppable before launch.
 *
 * SUPPORT_EMAIL is a placeholder on purpose: a privacy page has to give people
 * a way to reach you, and inventing an address that may not exist is worse
 * than an obvious blank.
 */
export const SUPPORT_EMAIL = "[ADD SUPPORT EMAIL]";

/** Bump when the legal pages actually change. */
export const LEGAL_UPDATED = "16 July 2026";

/**
 * Absolute origin, used for canonicals, OG tags, sitemap, and JSON-LD. These
 * must be absolute — crawlers and link unfurlers ignore relative URLs.
 *
 * Set NEXT_PUBLIC_SITE_URL in the deploy environment. The localhost fallback
 * only applies in dev; shipping without setting it would emit localhost
 * canonicals, so Day 7 must set it in Vercel.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3005";

export const SITE_NAME = "TuneForge";

export const SITE_DESCRIPTION =
  "Describe the song you want and TuneForge writes it, sings it, and mixes it. Real vocals, any genre, your language. Start with 50 free credits.";
