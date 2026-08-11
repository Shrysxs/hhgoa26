/**
 * Stack catalog — all available stacks with display metadata.
 * Used for the stack selector UI and builder class scoring.
 */

import type { Stack, StackId, StackCategory } from "@/types/builder";

export const STACKS: Stack[] = [
  // Frontend
  { id: "frontend", label: "Frontend", category: "frontend" },
  { id: "react", label: "React", category: "frontend" },
  { id: "nextjs", label: "Next.js", category: "frontend" },
  { id: "typescript", label: "TypeScript", category: "frontend" },
  { id: "design", label: "Design", category: "frontend" },

  // Backend
  { id: "backend", label: "Backend", category: "backend" },
  { id: "golang", label: "Go", category: "backend" },
  { id: "python", label: "Python", category: "backend" },
  { id: "rust", label: "Rust", category: "backend" },

  // Full Stack
  { id: "fullstack", label: "Full Stack", category: "general" },

  // Infra / DevOps
  { id: "devops", label: "DevOps", category: "backend" },
  { id: "infra", label: "Infra", category: "backend" },
  { id: "distributed", label: "Distributed Systems", category: "backend" },

  // Web3
  { id: "web3", label: "Web3", category: "web3" },
  { id: "solana", label: "Solana", category: "web3" },
  { id: "ethereum", label: "Ethereum", category: "web3" },
  { id: "smart-contracts", label: "Smart Contracts", category: "web3" },

  // AI / ML
  { id: "ai", label: "AI", category: "ai" },
  { id: "ml", label: "ML", category: "ai" },
  { id: "llm", label: "LLMs", category: "ai" },
  { id: "machine-learning", label: "Machine Learning", category: "ai" },

  // Security
  { id: "security", label: "Security", category: "security" },
  { id: "zk", label: "ZK / Zero Knowledge", category: "security" },
  { id: "cryptography", label: "Cryptography", category: "security" },
  { id: "privacy", label: "Privacy Tech", category: "security" },

  // Hardware
  { id: "hardware", label: "Hardware", category: "hardware" },
  { id: "embedded", label: "Embedded", category: "hardware" },
  { id: "iot", label: "IoT", category: "hardware" },
  { id: "electronics", label: "Electronics", category: "hardware" },

  // Mobile
  { id: "mobile", label: "Mobile", category: "mobile" },
  { id: "ios", label: "iOS", category: "mobile" },
  { id: "android", label: "Android", category: "mobile" },
];

/** Look up a stack by ID. */
export function getStack(id: StackId): Stack | undefined {
  return STACKS.find((s) => s.id === id);
}

/** Get stacks by category. */
export function getStacksByCategory(category: StackCategory): Stack[] {
  return STACKS.filter((s) => s.category === category);
}

/** Stack category display order. */
export const STACK_CATEGORY_ORDER: StackCategory[] = [
  "frontend",
  "backend",
  "general",
  "ai",
  "web3",
  "security",
  "hardware",
  "mobile",
];

export const STACK_CATEGORY_LABELS: Record<StackCategory, string> = {
  frontend: "FRONTEND",
  backend: "BACKEND & INFRA",
  general: "GENERAL",
  ai: "AI / ML",
  web3: "WEB3",
  security: "SECURITY",
  hardware: "HARDWARE",
  mobile: "MOBILE",
};
