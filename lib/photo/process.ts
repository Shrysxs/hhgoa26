/**
 * Photo pipeline stub — Phase 4 implementation.
 *
 * Pipeline:
 * File → createImageBitmap() → validate dimensions → focal-point estimation
 * → cover crop → resize → duotone transform → optional halftone
 * → subtle grain → paper/composite treatment → card renderer
 *
 * All photo processing stays client-side.
 * Never uploads images to a server.
 */

export type { PhotoSource } from "@/types/builder";

// Maximum input file size (bytes)
export const MAX_PHOTO_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

// Accepted MIME types
export const ACCEPTED_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  // HEIC is handled gracefully — not blocked but may not be supported in all browsers
  "image/heic",
  "image/heif",
] as const;

export type AcceptedPhotoMime = (typeof ACCEPTED_PHOTO_TYPES)[number];

/**
 * Validate a file before processing.
 * Checks MIME type and file size.
 * Does NOT validate image content — use decodePhoto for that.
 */
export function validatePhotoFile(file: File): { ok: true } | { ok: false; error: string } {
  if (file.size > MAX_PHOTO_SIZE_BYTES) {
    return {
      ok: false,
      error: `Photo is too large. Maximum size is ${MAX_PHOTO_SIZE_BYTES / 1024 / 1024} MB.`,
    };
  }

  // Check MIME type — but don't trust file extension alone
  const mime = file.type.toLowerCase();
  const isAccepted = ACCEPTED_PHOTO_TYPES.some((t) => t === mime);
  if (!isAccepted && mime !== "") {
    return {
      ok: false,
      error: "Couldn't read that image. Try another JPG, PNG, or WebP.",
    };
  }

  return { ok: true };
}

// Phase 4 will implement:
// - decodePhoto()
// - estimateFocalPoint()
// - coverCrop()
// - applyDuotone()
// - applyHalftone()
// - applyGrain()
// - processPhoto()
