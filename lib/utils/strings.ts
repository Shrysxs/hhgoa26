/**
 * String normalization and sanitization utilities.
 * Platform-safe, Unicode-aware where practical.
 */

/**
 * Trim and collapse internal whitespace.
 */
export function normalizeWhitespace(input: string): string {
  return input.trim().replace(/\s+/g, " ");
}

/**
 * Normalize a display name for consistent comparison / hashing.
 * Does NOT modify the display string — use this only for ID generation.
 */
export function normalizeNameForId(name: string): string {
  return normalizeWhitespace(name).toLowerCase();
}

/**
 * Sanitize a string for use as a filename component.
 * - Lowercase
 * - Replace spaces and special chars with hyphens
 * - Collapse multiple hyphens
 * - Trim leading/trailing hyphens
 */
export function sanitizeFilename(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Generate a filename for a builder pass export.
 * e.g. hhgoa26-shreyas-builder-pass.png
 */
export function buildPassFilename(
  name: string,
  format: "id" | "x" | "story" | "pfp" | "team",
  teamName?: string
): string {
  const baseName = teamName
    ? sanitizeFilename(teamName)
    : sanitizeFilename(name);

  const suffix =
    format === "id"
      ? "builder-pass"
      : format === "x"
        ? "x"
        : format === "story"
          ? "story"
          : format === "pfp"
            ? "pfp"
            : "crew";

  return `hhgoa26-${baseName}-${suffix}.png`;
}

/**
 * Slugify a string — suitable for URL slugs.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Truncate a string with ellipsis if it exceeds maxLength.
 */
export function truncate(input: string, maxLength: number): string {
  if (input.length <= maxLength) return input;
  return input.slice(0, maxLength - 1) + "…";
}

/**
 * Pad a number with leading zeros to a given width.
 * e.g. padNumber(7, 2) → "07"
 */
export function padNumber(n: number, width: number): string {
  return String(n).padStart(width, "0");
}

/**
 * Format a gate number with leading zero: "07".
 */
export function formatGate(gate: number): string {
  return `GATE ${padNumber(gate, 2)}`;
}

/**
 * Format a seat number with leading zero: "42".
 */
export function formatSeat(seat: number): string {
  return `SEAT ${padNumber(seat, 2)}`;
}

/**
 * Format a signal number: "247".
 */
export function formatSignal(signal: number): string {
  return `FREQ ${padNumber(signal, 3)}`;
}

/**
 * Escape HTML entities for safe DOM rendering.
 * Note: prefer React text nodes over dangerouslySetInnerHTML.
 * This is for edge cases where raw text needs escaping.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Check if a string is empty or only whitespace.
 */
export function isBlank(input: string | null | undefined): boolean {
  return !input || !input.trim();
}

/**
 * Validate that a URL uses HTTPS and matches an expected hostname.
 */
export function isValidSocialUrl(url: string, expectedHostnames: string[]): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      expectedHostnames.some((h) => parsed.hostname === h || parsed.hostname.endsWith(`.${h}`))
    );
  } catch {
    return false;
  }
}
