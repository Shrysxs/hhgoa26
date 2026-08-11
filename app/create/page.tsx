import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Build Your Pass — HH Goa '26 Builder Pass",
  description:
    "Create your HH Goa 2026 Builder Pass. Enter your name, stack, crew, and Goa plan.",
};

/**
 * Create page — the editor shell.
 * Actual editor implementation comes in Phase 2+.
 * This establishes the route and the basic split-screen shell layout.
 */
export default function CreatePage() {
  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--bg-page)",
      }}
    >
      {/* ── Top bar ── */}
      <header
        style={{
          borderBottom: "1px solid var(--border-subtle)",
          padding: "var(--space-4) 0",
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "var(--bg-page)",
        }}
        aria-label="Editor navigation"
      >
        <div
          className="hhg-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-4)",
          }}
        >
          {/* Back link */}
          <Link
            href="/"
            id="nav-back-home"
            className="text-label"
            style={{
              color: "var(--fg-muted)",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "var(--space-2)",
            }}
            aria-label="Back to home"
          >
            <span aria-hidden="true">←</span>
            <span>HH GOA &lsquo;26</span>
          </Link>

          <span
            className="text-label"
            style={{ color: "var(--fg-base)", letterSpacing: "var(--tracking-widest)" }}
          >
            BUILD YOUR PASS
          </span>

          {/* Placeholder for generate button — Phase 2 */}
          <div style={{ minWidth: "80px" }} />
        </div>
      </header>

      {/* ── Editor shell — Phase 2 will populate this ── */}
      <main
        id="editor-main"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "var(--space-16) var(--space-4)",
          textAlign: "center",
        }}
        aria-label="Pass editor"
      >
        <div
          style={{
            border: "2px dashed var(--border-base)",
            borderRadius: "var(--radius-md)",
            padding: "var(--space-16) var(--space-12)",
            maxWidth: "480px",
            width: "100%",
          }}
        >
          <p
            className="text-label"
            style={{
              color: "var(--fg-muted)",
              marginBottom: "var(--space-3)",
              fontSize: "var(--text-xs)",
            }}
          >
            PHASE 1 — FOUNDATION COMPLETE
          </p>
          <p
            className="text-heading"
            style={{
              color: "var(--fg-muted)",
              fontSize: "var(--text-sm)",
              marginBottom: "var(--space-6)",
            }}
          >
            EDITOR COMING IN PHASE 2
          </p>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-sm)",
              color: "var(--fg-muted)",
              lineHeight: "var(--leading-relaxed)",
            }}
          >
            Design system, TypeScript models, validation, and utility
            foundation are established. The full editor builds on this.
          </p>
        </div>
      </main>
    </div>
  );
}
