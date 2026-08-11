import Link from "next/link";

/**
 * HH Goa '26 Builder Pass — Landing Page
 *
 * Design intent:
 * - Editorial, quiet, and direct.
 * - Let the copy do the work.
 * - Deep green + cream palette.
 * - The card/pass is the hero; the landing just needs to launch the user.
 */
export default function Home() {
  return (
    <main className="flex flex-col min-h-[100dvh]">
      {/* ── Navigation strip ── */}
      <nav
        aria-label="Site navigation"
        style={{
          borderBottom: "1px solid var(--border-subtle)",
          padding: "var(--space-4) 0",
        }}
      >
        <div className="hhg-container flex items-center justify-between">
          <div className="text-label" style={{ color: "var(--fg-muted)" }}>
            HH GOA &lsquo;26
          </div>
          <div
            className="text-label"
            style={{
              color: "var(--fg-muted)",
              letterSpacing: "var(--tracking-widest)",
            }}
          >
            #FRAMEINGOA
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section
        className="flex flex-col flex-1 items-center justify-center hhg-container"
        style={{ paddingTop: "var(--space-20)", paddingBottom: "var(--space-20)" }}
        aria-label="Hero section"
      >
        {/* Event badge */}
        <div
          aria-hidden="true"
          style={{
            display: "inline-block",
            border: "1px solid var(--border-base)",
            padding: "var(--space-1) var(--space-4)",
            marginBottom: "var(--space-8)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <span
            className="text-label"
            style={{ color: "var(--fg-muted)", fontSize: "var(--text-xs)" }}
          >
            28–31 OCT 2026 · GOA
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="text-hero"
          style={{
            textAlign: "center",
            color: "var(--fg-base)",
            marginBottom: "var(--space-4)",
            maxWidth: "12ch",
          }}
        >
          BUILDER
          <br />
          <span style={{ color: "var(--color-green)" }}>PASS</span>
        </h1>

        {/* Subhead */}
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-md)",
            color: "var(--fg-muted)",
            textAlign: "center",
            maxWidth: "38ch",
            lineHeight: "var(--leading-relaxed)",
            marginBottom: "var(--space-3)",
          }}
        >
          Not just a frame.
        </p>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-md)",
            color: "var(--fg-base)",
            textAlign: "center",
            maxWidth: "38ch",
            lineHeight: "var(--leading-relaxed)",
            marginBottom: "var(--space-12)",
          }}
        >
          Your builder identity.
        </p>

        {/* Primary CTA */}
        <Link
          href="/create"
          id="cta-build-pass"
          className="btn btn-stamp"
          aria-label="Start building your HH Goa 2026 Builder Pass"
        >
          BUILD MY PASS
        </Link>

        {/* Supporting copy */}
        <p
          style={{
            marginTop: "var(--space-8)",
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            color: "var(--fg-muted)",
            textAlign: "center",
            maxWidth: "46ch",
            lineHeight: "var(--leading-relaxed)",
            letterSpacing: "var(--tracking-wide)",
          }}
        >
          Create your HH Goa builder pass in seconds.
          <br />
          Add your identity, your crew, and your plan.
        </p>
      </section>

      {/* ── Three-column feature row ── */}
      <section
        aria-label="Features"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          paddingTop: "var(--space-12)",
          paddingBottom: "var(--space-16)",
        }}
      >
        <div className="hhg-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "var(--space-8)",
            }}
          >
            <Feature
              number="01"
              title="IDENTITY"
              description="Name, stack, builder class. Auto-generated deterministic ID."
            />
            <Feature
              number="02"
              title="CREW"
              description="Solo or with teammates. Up to 3 builders, one combined frame."
            />
            <Feature
              number="03"
              title="GOA PLAN"
              description="What will you do if selected? Your answer, in your words."
            />
            <Feature
              number="04"
              title="EXPORT"
              description="ID card, X share, Story, PFP. Download in seconds."
            />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          borderTop: "1px solid var(--border-subtle)",
          padding: "var(--space-6) 0",
        }}
        aria-label="Site footer"
      >
        <div
          className="hhg-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-4)",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            className="text-meta"
            style={{ fontSize: "var(--text-xs)" }}
          >
            COMMUNITY BUILDER PASS · HHGOA26
          </span>
          <span
            className="text-meta"
            style={{ fontSize: "var(--text-xs)" }}
          >
            ALL PHOTO PROCESSING HAPPENS LOCALLY.
          </span>
        </div>
      </footer>
    </main>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────

function Feature({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <article
      style={{
        borderTop: "2px solid var(--color-green)",
        paddingTop: "var(--space-5)",
      }}
    >
      <div
        className="text-label"
        style={{
          color: "var(--color-green)",
          marginBottom: "var(--space-2)",
          fontSize: "var(--text-xs)",
        }}
      >
        {number}
      </div>
      <h2
        className="text-label"
        style={{
          color: "var(--fg-base)",
          marginBottom: "var(--space-3)",
          fontSize: "var(--text-sm)",
          letterSpacing: "var(--tracking-widest)",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-sm)",
          color: "var(--fg-muted)",
          lineHeight: "var(--leading-relaxed)",
        }}
      >
        {description}
      </p>
    </article>
  );
}
