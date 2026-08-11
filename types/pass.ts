/**
 * Pass model types for HH Goa '26 Builder Pass.
 * The PassModel is the serializable representation of a complete pass.
 * Photo binaries are never included — only metadata.
 */

import type {
  Builder,
  BuilderIdentity,
  BuilderDraft,
  CrewDraft,
  QRDestination,
  PreviewFormat,
  CardSide,
  StackId,
  SocialLinks,
} from "./builder";

// Re-export types that other modules may import from @/types/pass
export type {
  Builder,
  BuilderIdentity,
  BuilderDraft,
  CrewDraft,
  QRDestination,
  PreviewFormat,
  CardSide,
  StackId,
  SocialLinks,
} from "./builder";

// ─── Pass Model ───────────────────────────────────────────────────────────────

/** Complete serializable pass representation. */
export interface PassModel {
  version: 1;
  event: "HHGOA26";
  builder: Builder;
  identity: BuilderIdentity;
  team?: {
    id: string;
    name?: string;
    members: Builder[];
  };
  goaPlan: string;
  qr: {
    destination: QRDestination;
    url?: string;
  };
  createdAt?: string; // ISO 8601
}

// ─── Editor State ─────────────────────────────────────────────────────────────

export type EditorMode = "solo" | "team";

export interface EditorState {
  mode: EditorMode;
  activeSide: CardSide;
  builder: BuilderDraft;
  crew: CrewDraft;
  goaPlan: string;
  qrDestination: QRDestination;
  previewFormat: PreviewFormat;
  isGenerated: boolean;
  generatedPass?: PassModel;
}

// ─── Editor Actions ───────────────────────────────────────────────────────────

export type EditorAction =
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_PHOTO"; payload: import("./builder").PhotoSource | undefined }
  | { type: "SET_STACKS"; payload: StackId[] }
  | { type: "SET_SOCIAL"; payload: Partial<SocialLinks> }
  | { type: "SET_TEAM_MODE"; payload: EditorMode }
  | { type: "ADD_MEMBER"; payload: Omit<import("./builder").CrewMember, "id"> }
  | { type: "REMOVE_MEMBER"; payload: number }
  | { type: "UPDATE_MEMBER"; payload: { index: number; member: Partial<Omit<import("./builder").CrewMember, "id">> } }
  | { type: "SET_TEAM_NAME"; payload: string | undefined }
  | { type: "SET_GOA_PLAN"; payload: string }
  | { type: "SET_QR_DESTINATION"; payload: QRDestination }
  | { type: "SET_FORMAT"; payload: PreviewFormat }
  | { type: "SET_ACTIVE_SIDE"; payload: CardSide }
  | { type: "SET_GENERATED"; payload: PassModel }
  | { type: "RESET_GENERATED" }
  | { type: "RESTORE_DRAFT"; payload: Partial<EditorState> };

// ─── Render Context ───────────────────────────────────────────────────────────

export interface RenderContext {
  width: number;
  height: number;
  scale: number;
}

export interface RenderOptions {
  side: CardSide;
  format: PreviewFormat;
  dpr?: number;
}

// ─── Export Formats ───────────────────────────────────────────────────────────

export interface ExportFormat {
  id: PreviewFormat;
  label: string;
  width: number;
  height: number;
  description: string;
}

// EXPORT_FORMATS runtime data lives in lib/render/formats.ts


// ─── Storage Schema ───────────────────────────────────────────────────────────

export const STORAGE_KEY = "hhgoa26-builder-pass:v1";

/** Serializable subset of EditorState — safe to persist in localStorage. */
export interface PersistedDraft {
  version: 1;
  mode: EditorMode;
  builder: {
    name: string;
    socials: SocialLinks;
    stacks: StackId[];
  };
  crew: {
    name?: string;
    members: Array<{
      name: string;
      socials: SocialLinks;
      stacks: StackId[];
      goaPlan?: string;
    }>;
    goaPlan: string;
  };
  goaPlan: string;
  qrDestination: QRDestination;
}
