# HH Goa '26 Builder Pass

A web app for Hacker House Goa 2026 Task #1 (Frame / ID Card Generator). Instead of a photo frame, it generates a two-sided "Builder Pass": the front shows who the builder is, the back shows what they plan to build in Goa. Builder class, builder ID and card metadata are derived deterministically from the builder's inputs, and photo processing is meant to run entirely in the browser.

**Status: work in progress.** The foundation is in place (landing page, editor route shell, and the core domain logic). The interactive editor, card renderer and export are not built yet.

## What exists today

- Landing page and `/create` editor shell
- Deterministic builder class assignment from selected stacks (tag scoring with hash-based tiebreaking)
- Deterministic builder ID, gate, seat and signal metadata
- Social handle normalization for X, GitHub and Devfolio
- Zod validation schemas for builder and crew input
- Photo file validation (type and 10 MB size limit)
- Export format definitions: ID card (1050x1470), X post (1600x900), story (1080x1920)

## Planned

- Pass editor with live preview
- Front and back card rendering, crew mode
- QR code, one-click download and Share to X

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4, Framer Motion, lucide-react
- Zod, qrcode
- pnpm

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
```

No live deployment yet.
