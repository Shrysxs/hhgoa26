/**
 * Builder identity generation.
 *
 * Generates deterministic metadata from builder input:
 * - Builder ID
 * - Gate, Seat, Signal
 * - Builder Class
 *
 * All values are stable — same input → same output.
 */

import type { BuilderIdentity, BuilderDraft } from "@/types/builder";
import {
  generateBuilderId,
  deriveGate,
  deriveSeat,
  deriveSignal,
} from "@/lib/utils/hash";
import { determineBuilderClass, getBuilderClassLabel } from "./builder-class";
import { normalizeNameForId } from "@/lib/utils/strings";

/**
 * Generate all deterministic identity data from a builder draft.
 */
export function generateBuilderIdentity(draft: BuilderDraft): BuilderIdentity {
  const normalizedName = normalizeNameForId(draft.name);
  const devfolioUsername = draft.socials.devfolio ?? "";

  const builderId = generateBuilderId({
    name: normalizedName,
    devfolioUsername,
  });

  // Use the builder ID as a stable seed for other metadata
  const metaSeed = builderId + normalizedName;

  const gate = deriveGate(metaSeed);
  const seat = deriveSeat(metaSeed);
  const signal = deriveSignal(metaSeed);

  const builderClassId = determineBuilderClass(draft.stacks, normalizedName);
  const builderClass = getBuilderClassLabel(builderClassId);

  return {
    builderId,
    gate,
    seat,
    signal,
    builderClass,
    builderClassId,
  };
}

/**
 * Build a stable hash seed from builder draft fields.
 * Used for procedural seal generation and other visual identity elements.
 */
export function builderHashSeed(draft: Pick<BuilderDraft, "name" | "socials">): string {
  return [
    "HHGOA26",
    normalizeNameForId(draft.name),
    draft.socials.devfolio ?? "",
    draft.socials.x ?? "",
    draft.socials.github ?? "",
  ].join("+");
}
