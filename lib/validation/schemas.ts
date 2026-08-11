/**
 * Zod validation schemas for HH Goa '26 Builder Pass.
 *
 * Constraints from AGENTS.md:
 * - name: 1–60 chars
 * - team name: 1–40 chars
 * - username: reasonable platform-safe length
 * - Goa plan: 1–240 chars
 * - max team members: 3 in primary UI
 * - stacks: 1–6
 */

import { z } from "zod";

// ─── Stack ────────────────────────────────────────────────────────────────────

export const StackIdSchema = z.enum([
  "frontend",
  "backend",
  "fullstack",
  "design",
  "devops",
  "infra",
  "distributed",
  "ai",
  "ml",
  "llm",
  "machine-learning",
  "solana",
  "ethereum",
  "web3",
  "smart-contracts",
  "rust",
  "zk",
  "security",
  "cryptography",
  "privacy",
  "hardware",
  "embedded",
  "iot",
  "electronics",
  "react",
  "nextjs",
  "typescript",
  "python",
  "golang",
  "mobile",
  "ios",
  "android",
]);

// ─── Social Links ─────────────────────────────────────────────────────────────

/**
 * Username validation — no URL, no @, reasonable length, no spaces.
 */
const usernameSchema = z
  .string()
  .trim()
  .min(1)
  .max(50)
  .regex(/^[a-zA-Z0-9_.-]+$/, "Invalid username format")
  .optional();

export const SocialLinksSchema = z.object({
  x: usernameSchema,
  github: usernameSchema,
  devfolio: usernameSchema,
});

// ─── Goa Plan ─────────────────────────────────────────────────────────────────

export const GoaPlanSchema = z
  .string()
  .trim()
  .max(240, "Goa plan must be 240 characters or less")
  .default("");

// ─── Builder Draft ────────────────────────────────────────────────────────────

export const BuilderDraftSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(60, "Name must be 60 characters or less"),
  stacks: z
    .array(StackIdSchema)
    .min(1, "Select at least one stack")
    .max(6, "Maximum 6 stacks"),
  socials: SocialLinksSchema,
  // photo is not validated by Zod — handled by photo pipeline
});

// ─── Crew Draft ───────────────────────────────────────────────────────────────

export const CrewMemberDraftSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Teammate name is required")
    .max(60, "Name must be 60 characters or less"),
  stacks: z.array(StackIdSchema).min(1).max(6),
  socials: SocialLinksSchema,
  goaPlan: GoaPlanSchema.optional(),
});

export const CrewDraftSchema = z.object({
  name: z
    .string()
    .trim()
    .max(40, "Team name must be 40 characters or less")
    .optional(),
  members: z
    .array(CrewMemberDraftSchema)
    .max(2, "Maximum 2 additional teammates (3 total including you)"),
  goaPlan: GoaPlanSchema,
});

// ─── Pass Model ───────────────────────────────────────────────────────────────

export const PassModelSchema = z.object({
  version: z.literal(1),
  event: z.literal("HHGOA26"),
  builder: z.object({
    id: z.string(),
    name: z.string(),
    socials: SocialLinksSchema,
    stacks: z.array(StackIdSchema),
    builderClass: z.string(),
    builderClassId: z.string(),
  }),
  identity: z.object({
    builderId: z.string(),
    gate: z.number().int().min(1).max(12),
    seat: z.number().int().min(1).max(99),
    signal: z.number().int().min(1).max(999),
    builderClass: z.string(),
    builderClassId: z.string(),
  }),
  team: z
    .object({
      id: z.string(),
      name: z.string().optional(),
      members: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          socials: SocialLinksSchema,
          stacks: z.array(StackIdSchema),
          builderClass: z.string(),
          builderClassId: z.string(),
        })
      ),
    })
    .optional(),
  goaPlan: GoaPlanSchema,
  qr: z.object({
    destination: z.enum(["devfolio", "x", "github", "none"]),
    url: z.string().url().optional(),
  }),
  createdAt: z.string().optional(),
});

// ─── Persisted Draft ──────────────────────────────────────────────────────────

export const PersistedDraftSchema = z.object({
  version: z.literal(1),
  mode: z.enum(["solo", "team"]),
  builder: z.object({
    name: z.string(),
    socials: SocialLinksSchema,
    stacks: z.array(StackIdSchema),
  }),
  crew: z.object({
    name: z.string().optional(),
    members: z.array(
      z.object({
        name: z.string(),
        socials: SocialLinksSchema,
        stacks: z.array(StackIdSchema),
        goaPlan: z.string().optional(),
      })
    ),
    goaPlan: z.string(),
  }),
  goaPlan: z.string(),
  qrDestination: z.enum(["devfolio", "x", "github", "none"]),
});

// ─── Inferred Types ───────────────────────────────────────────────────────────

export type BuilderDraftInput = z.infer<typeof BuilderDraftSchema>;
export type SocialLinksInput = z.infer<typeof SocialLinksSchema>;
export type CrewDraftInput = z.infer<typeof CrewDraftSchema>;
export type GoaPlanInput = z.infer<typeof GoaPlanSchema>;
export type PassModelInput = z.infer<typeof PassModelSchema>;
export type PersistedDraftInput = z.infer<typeof PersistedDraftSchema>;
