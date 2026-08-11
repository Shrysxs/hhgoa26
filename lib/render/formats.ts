/**
 * Render format dimensions.
 * Single source of truth for export canvas sizes.
 *
 * All values in logical pixels (DPI scaling handled by the renderer).
 */

import type { PreviewFormat, ExportFormat } from "@/types/pass";

export const EXPORT_FORMATS: Record<PreviewFormat, ExportFormat> = {
  id: {
    id: "id",
    label: "ID CARD",
    width: 1050,
    height: 1470,
    description: "Portrait ID card",
  },
  x: {
    id: "x",
    label: "X",
    width: 1600,
    height: 900,
    description: "Landscape for X/Twitter sharing",
  },
  story: {
    id: "story",
    label: "STORY",
    width: 1080,
    height: 1920,
    description: "9:16 Story format",
  },
  pfp: {
    id: "pfp",
    label: "PFP",
    width: 1080,
    height: 1080,
    description: "Square profile picture",
  },
  team: {
    id: "team",
    label: "TEAM FRAME",
    width: 2400,
    height: 900,
    description: "Wide team composition frame",
  },
};

export function getFormatDimensions(
  format: PreviewFormat
): { width: number; height: number } {
  const f = EXPORT_FORMATS[format];
  return { width: f.width, height: f.height };
}

/**
 * Determine aspect ratio string for display.
 */
export function formatAspectRatio(format: PreviewFormat): string {
  const { width, height } = getFormatDimensions(format);
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(width, height);
  return `${width / g}:${height / g}`;
}
