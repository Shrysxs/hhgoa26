/**
 * Social URL normalization utilities.
 *
 * Accepts various input formats and normalizes to a clean username.
 * All outputs are lowercase usernames with no @ prefix, no trailing slash.
 */

// ─── X (Twitter) ──────────────────────────────────────────────────────────────

const X_HOSTNAMES = ["x.com", "twitter.com", "www.x.com", "www.twitter.com"];

/**
 * Normalize an X/Twitter input to a clean username.
 * Returns null if the input cannot be normalized.
 *
 * Accepts:
 * - "shreyas"
 * - "@shreyas"
 * - "https://x.com/shreyas"
 * - "https://twitter.com/shreyas/"
 */
export function normalizeX(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Try to parse as URL
  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    if (X_HOSTNAMES.includes(url.hostname)) {
      const username = url.pathname.replace(/^\//, "").replace(/\/$/, "").split("/")[0];
      return cleanUsername(username);
    }
  } catch {
    // Not a URL — treat as username
  }

  // Plain username or @username
  return cleanUsername(trimmed.replace(/^@/, ""));
}

/**
 * Build a canonical X profile URL from a username.
 */
export function buildXUrl(username: string): string {
  return `https://x.com/${username}`;
}

// ─── GitHub ───────────────────────────────────────────────────────────────────

const GITHUB_HOSTNAMES = ["github.com", "www.github.com"];

/**
 * Normalize a GitHub input to a clean username.
 * Returns null if the input cannot be normalized.
 *
 * Accepts:
 * - "shreyas"
 * - "@shreyas"
 * - "https://github.com/shreyas"
 */
export function normalizeGithub(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    if (GITHUB_HOSTNAMES.includes(url.hostname)) {
      const username = url.pathname.replace(/^\//, "").replace(/\/$/, "").split("/")[0];
      return cleanUsername(username);
    }
  } catch {
    // Not a URL
  }

  return cleanUsername(trimmed.replace(/^@/, ""));
}

/**
 * Build a canonical GitHub profile URL from a username.
 */
export function buildGithubUrl(username: string): string {
  return `https://github.com/${username}`;
}

// ─── Devfolio ─────────────────────────────────────────────────────────────────

const DEVFOLIO_HOSTNAMES = ["devfolio.co", "www.devfolio.co"];

/**
 * Normalize a Devfolio input to a clean username.
 * Returns null if the input cannot be normalized.
 *
 * Accepts:
 * - "shreyas"
 * - "@shreyas"
 * - "https://devfolio.co/@shreyas"
 */
export function normalizeDevfolio(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    if (DEVFOLIO_HOSTNAMES.includes(url.hostname)) {
      // Devfolio uses /@username path format
      const username = url.pathname.replace(/^\/@?/, "").replace(/\/$/, "").split("/")[0];
      return cleanUsername(username);
    }
  } catch {
    // Not a URL
  }

  return cleanUsername(trimmed.replace(/^@/, ""));
}

/**
 * Build a canonical Devfolio profile URL from a username.
 */
export function buildDevfolioUrl(username: string): string {
  return `https://devfolio.co/@${username}`;
}

// ─── QR URL resolution ────────────────────────────────────────────────────────

import type { SocialLinks, QRDestination } from "@/types/builder";

/**
 * Resolve the primary QR destination URL.
 * Priority: devfolio > x > github > none
 */
export function resolveQrUrl(
  socials: SocialLinks,
  destination: QRDestination
): string | null {
  if (destination === "devfolio" && socials.devfolio) {
    return buildDevfolioUrl(socials.devfolio);
  }
  if (destination === "x" && socials.x) {
    return buildXUrl(socials.x);
  }
  if (destination === "github" && socials.github) {
    return buildGithubUrl(socials.github);
  }
  // Auto-resolve
  if (socials.devfolio) return buildDevfolioUrl(socials.devfolio);
  if (socials.x) return buildXUrl(socials.x);
  if (socials.github) return buildGithubUrl(socials.github);
  return null;
}

/**
 * Determine the best automatic QR destination given available socials.
 */
export function resolveDefaultQrDestination(socials: SocialLinks): QRDestination {
  if (socials.devfolio) return "devfolio";
  if (socials.x) return "x";
  if (socials.github) return "github";
  return "none";
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Clean a username: lowercase, remove whitespace, reject empty strings.
 */
function cleanUsername(input: string): string | null {
  const cleaned = input.trim().toLowerCase().replace(/\s+/g, "");
  if (!cleaned) return null;
  // Basic sanity — usernames shouldn't contain slashes or @
  if (cleaned.includes("/") || cleaned.includes("@")) return null;
  return cleaned;
}

/**
 * Build the X share intent URL.
 */
export function buildXShareUrl(text: string): string {
  return `https://x.com/intent/post?text=${encodeURIComponent(text)}`;
}
