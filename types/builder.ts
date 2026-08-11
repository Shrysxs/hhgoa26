/**
 * Core builder types for HH Goa '26 Builder Pass.
 * All types are serializable where possible.
 * Photo binary is never stored here — use object URLs / in-memory state.
 */

// ─── Stacks ───────────────────────────────────────────────────────────────────

export type StackId =
  | "frontend"
  | "backend"
  | "fullstack"
  | "design"
  | "devops"
  | "infra"
  | "distributed"
  | "ai"
  | "ml"
  | "llm"
  | "machine-learning"
  | "solana"
  | "ethereum"
  | "web3"
  | "smart-contracts"
  | "rust"
  | "zk"
  | "security"
  | "cryptography"
  | "privacy"
  | "hardware"
  | "embedded"
  | "iot"
  | "electronics"
  | "react"
  | "nextjs"
  | "typescript"
  | "python"
  | "golang"
  | "mobile"
  | "ios"
  | "android";

export interface Stack {
  id: StackId;
  label: string;
  category: StackCategory;
}

export type StackCategory =
  | "frontend"
  | "backend"
  | "web3"
  | "ai"
  | "security"
  | "hardware"
  | "mobile"
  | "general";

// ─── Social Links ──────────────────────────────────────────────────────────────

/**
 * All social link values are normalized usernames (no @ prefix, no trailing slash).
 */
export interface SocialLinks {
  x?: string;
  github?: string;
  devfolio?: string;
}

// ─── Photo ────────────────────────────────────────────────────────────────────

/**
 * Photo source representation.
 * objectUrl is an in-memory browser object URL — never persisted.
 */
export interface PhotoSource {
  objectUrl: string;
  originalName: string;
  mimeType: string;
  width: number;
  height: number;
}

// ─── Builder Class ─────────────────────────────────────────────────────────────

export type BuilderClassId =
  | "interface-architect"
  | "systems-cartographer"
  | "protocol-forger"
  | "cipher-builder"
  | "model-whisperer"
  | "circuit-bender"
  | "full-stack-generalist"
  | "wild-card";

export interface BuilderClass {
  id: BuilderClassId;
  label: string;
  tags: string[];
}

// ─── Builder Identity (deterministic metadata) ────────────────────────────────

/**
 * All fields are deterministically derived from builder input.
 * Never depend on random runtime state.
 */
export interface BuilderIdentity {
  builderId: string;   // e.g. "HH26-7F4A-91C2"
  gate: number;        // 1–12
  seat: number;        // 1–99
  signal: number;      // 1–999
  builderClass: string; // e.g. "INTERFACE ARCHITECT"
  builderClassId: BuilderClassId;
}

// ─── Builder ──────────────────────────────────────────────────────────────────

/** Complete builder with all resolved identity data. */
export interface Builder {
  id: string;
  name: string;
  photo?: PhotoSource;
  socials: SocialLinks;
  stacks: StackId[];
  builderClass: string;
  builderClassId: BuilderClassId;
}

/** Mutable draft state for the editor — before identity generation. */
export interface BuilderDraft {
  name: string;
  photo?: PhotoSource;
  socials: SocialLinks;
  stacks: StackId[];
}

// ─── Crew ─────────────────────────────────────────────────────────────────────

export interface CrewMember {
  id: string;
  name: string;
  photo?: PhotoSource;
  socials: SocialLinks;
  stacks: StackId[];
  goaPlan?: string;
}

export interface Crew {
  id: string;        // e.g. "NOX-26-A91F"
  name?: string;
  builders: CrewMember[];
  goaPlan: string;   // shared Goa Plan for the crew
}

export interface CrewDraft {
  name?: string;
  members: Omit<CrewMember, "id">[];
  goaPlan: string;
}

// ─── QR Destination ───────────────────────────────────────────────────────────

export type QRDestination = "devfolio" | "x" | "github" | "none";

// ─── Preview Format ───────────────────────────────────────────────────────────

export type PreviewFormat = "id" | "x" | "story" | "pfp" | "team";
export type CardSide = "front" | "back";
