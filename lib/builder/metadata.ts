/**
 * Deterministic metadata generation for the Builder Pass.
 *
 * All outputs are stable: same input → same output, every time.
 * No random state. No side effects.
 */

import type { BuilderDraft, BuilderIdentity } from "@/types/builder";
import { generateBuilderIdentity } from "./builder-id";
import { normalizeNameForId, formatGate, formatSeat, formatSignal } from "@/lib/utils/strings";
import { generateCrewId } from "@/lib/utils/hash";
import type { CrewDraft } from "@/types/builder";

/**
 * Generate a full BuilderIdentity from a draft.
 * Convenience re-export to keep imports clean.
 */
export { generateBuilderIdentity };

/**
 * Formatted gate display string for the pass.
 * e.g. "GATE 07"
 */
export function displayGate(identity: BuilderIdentity): string {
  return formatGate(identity.gate);
}

/**
 * Formatted seat display string for the pass.
 * e.g. "SEAT 42"
 */
export function displaySeat(identity: BuilderIdentity): string {
  return formatSeat(identity.seat);
}

/**
 * Formatted signal display string for the pass.
 * e.g. "FREQ 247"
 */
export function displaySignal(identity: BuilderIdentity): string {
  return formatSignal(identity.signal);
}

/**
 * Generate a crew ID from crew draft data.
 * Order-independent — builder IDs are sorted before hashing.
 */
export function generateCrewIdentityId(
  crewDraft: CrewDraft,
  primaryBuilderName: string
): string {
  // Create stable builder IDs for all members including primary
  const normalizedPrimary = normalizeNameForId(primaryBuilderName);
  const memberIds = [
    normalizedPrimary,
    ...crewDraft.members.map((m) => normalizeNameForId(m.name)),
  ];

  return generateCrewId({
    teamName: crewDraft.name,
    builderIds: memberIds,
  });
}

/**
 * Resolve the correct QR destination and URL from a builder draft.
 */
export function resolveQrForBuilder(draft: BuilderDraft) {
  const { socials } = draft;
  if (socials.devfolio) {
    return { destination: "devfolio" as const, url: `https://devfolio.co/@${socials.devfolio}` };
  }
  if (socials.x) {
    return { destination: "x" as const, url: `https://x.com/${socials.x}` };
  }
  if (socials.github) {
    return { destination: "github" as const, url: `https://github.com/${socials.github}` };
  }
  return { destination: "none" as const, url: undefined };
}
