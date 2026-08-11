/**
 * Deterministic, non-cryptographic hash utilities.
 *
 * All functions are deterministic — same input always produces same output.
 * Used for: Builder ID, Crew ID, Builder Class, seal variants, gate/seat/signal.
 *
 * Algorithm: djb2 (fast, stable, good distribution for UI identity use).
 */

/**
 * djb2 hash — deterministic 32-bit integer from a string.
 * Collision-resistant enough for visual identity generation.
 * NOT suitable for security or cryptography.
 */
export function hashString(input: string): number {
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    // hash * 33 ^ char
    hash = ((hash << 5) + hash) ^ char;
    hash = hash | 0; // Convert to 32-bit integer
  }
  // Return unsigned 32-bit integer
  return hash >>> 0;
}

/**
 * Hash multiple strings together, order-independent.
 * Useful for crew IDs where member order should not matter.
 */
export function hashStringsUnordered(inputs: string[]): number {
  // Sort to make order-independent, then hash the concatenation
  const sorted = [...inputs].sort();
  return hashString(sorted.join("|"));
}

/**
 * Derive a number in range [min, max] from a hash deterministically.
 */
export function hashToRange(hash: number, min: number, max: number): number {
  const range = max - min + 1;
  return min + (hash % range);
}

/**
 * Convert a hash to a hex segment string of given length (uppercase).
 * e.g. hashToHexSegment(12345678, 4) → "BC61"
 */
export function hashToHexSegment(hash: number, length: number): string {
  const hex = hash.toString(16).toUpperCase().padStart(8, "0");
  // Take the last `length` chars to get a stable segment
  return hex.slice(-length);
}

/**
 * Generate a deterministic Builder ID.
 * Format: HH26-XXXX-XXXX
 *
 * Input is stable — same builder data always yields same ID.
 */
export function generateBuilderId(params: {
  name: string;
  devfolioUsername?: string;
  teamName?: string;
}): string {
  const seed = [
    "HHGOA26",
    normalizeForHash(params.name),
    normalizeForHash(params.devfolioUsername ?? ""),
    normalizeForHash(params.teamName ?? ""),
  ].join("+");

  const hash = hashString(seed);
  // Use two halves of the hash for two segments
  const seg1 = hashToHexSegment(hash, 4);
  const seg2 = hashToHexSegment(hashString(seed + "B"), 4);

  return `HH26-${seg1}-${seg2}`;
}

/**
 * Generate a deterministic Crew ID.
 * Format: NOX-26-XXXX
 *
 * Builder identities are sorted before hashing — order-independent.
 */
export function generateCrewId(params: {
  teamName?: string;
  builderIds: string[];
}): string {
  const seed = [
    "HHGOA26",
    normalizeForHash(params.teamName ?? ""),
    ...params.builderIds.map(normalizeForHash).sort(),
  ].join("+");

  const hash = hashString(seed);
  const seg = hashToHexSegment(hash, 4);

  return `NOX-26-${seg}`;
}

/**
 * Derive gate number (1–12) from hash seed.
 */
export function deriveGate(seed: string): number {
  return hashToRange(hashString(seed + "GATE"), 1, 12);
}

/**
 * Derive seat number (1–99) from hash seed.
 */
export function deriveSeat(seed: string): number {
  return hashToRange(hashString(seed + "SEAT"), 1, 99);
}

/**
 * Derive signal number (1–999) from hash seed.
 */
export function deriveSignal(seed: string): number {
  return hashToRange(hashString(seed + "SIGNAL"), 1, 999);
}

/**
 * Normalize a string for hashing — lowercase, trim, collapse whitespace.
 * Preserves the original display string but creates a stable hash key.
 */
function normalizeForHash(input: string): string {
  return input.toLowerCase().trim().replace(/\s+/g, " ");
}
