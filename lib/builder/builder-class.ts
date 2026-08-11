/**
 * Builder class determination system.
 *
 * All assignments are deterministic — same input always yields same class.
 * Uses a tag-matching scoring system with hash-based tiebreaking.
 */

import type { BuilderClassId, StackId } from "@/types/builder";
import { hashString } from "@/lib/utils/hash";

// ─── Builder Class Definitions ────────────────────────────────────────────────

export interface BuilderClassDef {
  id: BuilderClassId;
  label: string;
  /** Tags that score positively for this class. */
  tags: string[];
  /** Specificity bonus — higher means preferred over general matches. */
  specificity: number;
}

export const BUILDER_CLASSES: BuilderClassDef[] = [
  {
    id: "interface-architect",
    label: "INTERFACE ARCHITECT",
    tags: ["frontend", "design", "react", "nextjs", "typescript", "mobile", "ios", "android"],
    specificity: 5,
  },
  {
    id: "systems-cartographer",
    label: "SYSTEMS CARTOGRAPHER",
    tags: ["backend", "infra", "distributed", "devops", "golang", "rust"],
    specificity: 8,
  },
  {
    id: "protocol-forger",
    label: "PROTOCOL FORGER",
    tags: ["solana", "ethereum", "web3", "smart-contracts", "rust"],
    specificity: 10,
  },
  {
    id: "cipher-builder",
    label: "CIPHER BUILDER",
    tags: ["zk", "security", "cryptography", "privacy"],
    specificity: 12,
  },
  {
    id: "model-whisperer",
    label: "MODEL WHISPERER",
    tags: ["ai", "ml", "llm", "machine-learning", "python"],
    specificity: 10,
  },
  {
    id: "circuit-bender",
    label: "CIRCUIT BENDER",
    tags: ["hardware", "embedded", "iot", "electronics"],
    specificity: 12,
  },
  {
    id: "full-stack-generalist",
    label: "FULL-STACK GENERALIST",
    tags: ["fullstack", "full-stack", "frontend", "backend"],
    specificity: 2,
  },
  {
    id: "wild-card",
    label: "WILD CARD",
    tags: [],
    specificity: 0,
  },
];

// ─── Scoring ──────────────────────────────────────────────────────────────────

interface ScoredClass {
  def: BuilderClassDef;
  score: number;
}

/**
 * Determine the builder class from selected stacks.
 * Deterministic — same input always produces same result.
 *
 * Scoring:
 * - Each matching tag: +10 points
 * - Specificity bonus: added once if any tags match
 * - Tiebreak: deterministic hash of input
 */
export function determineBuilderClass(
  stacks: StackId[],
  nameSeed?: string
): BuilderClassId {
  if (!stacks.length) return "wild-card";

  const stackSet = new Set(stacks.map((s) => s.toLowerCase()));

  const scored: ScoredClass[] = BUILDER_CLASSES.map((def) => {
    const matchCount = def.tags.filter((tag) => stackSet.has(tag)).length;
    const score =
      matchCount > 0
        ? matchCount * 10 + def.specificity
        : 0;
    return { def, score };
  });

  // Sort by score descending, then by specificity (more specific first), then by deterministic hash tiebreak
  const seed = [...stacks].sort().join(",") + (nameSeed ?? "");

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.def.specificity !== a.def.specificity) return b.def.specificity - a.def.specificity;
    // Deterministic tiebreak — compare hashes of class ID + seed
    return hashString(a.def.id + seed) - hashString(b.def.id + seed);
  });

  const best = scored[0];

  // If no class scored above zero, use wild card
  if (best.score === 0) return "wild-card";

  return best.def.id;
}

/**
 * Get the display label for a builder class ID.
 */
export function getBuilderClassLabel(id: BuilderClassId): string {
  return BUILDER_CLASSES.find((c) => c.id === id)?.label ?? "WILD CARD";
}

/**
 * Get full builder class definition.
 */
export function getBuilderClassDef(id: BuilderClassId): BuilderClassDef {
  return BUILDER_CLASSES.find((c) => c.id === id) ?? BUILDER_CLASSES[BUILDER_CLASSES.length - 1];
}
