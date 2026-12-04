# AGENTS.md --- HH Goa 2026 Builder Identity / ID Card Generator

## 0. Mission

You are the implementation agent for a production-quality submission to
**Hacker House Goa 2026 --- Task #1: HH Goa Frame / ID Card Generator**.

Build a polished, original, fast, mobile-first web application that lets
a builder create a personalized HH Goa 2026 identity artifact.

The project must not feel like a generic "upload photo + put border
around it" generator.

The core product idea is:

> **Not just a frame. Your builder identity.**

The generated artifact is a **two-sided Builder Pass**:

-   **Front:** who the builder is.
-   **Back:** why they are coming to Goa / what they plan to do if
    selected.
-   Optional social identities: **X, GitHub, Devfolio**.
-   Optional team / crew mode.
-   Personalized builder class.
-   Deterministic builder ID and metadata.
-   Real QR destination.
-   Automatic image processing with no manual cropping.
-   One-click export and Share to X.
-   All photo processing should happen locally in the browser.
-   The experience should be exceptionally polished, intentional, fast,
    and memorable.

This is a hackathon selection task. Optimize for: 1. Creativity. 2.
Visual quality. 3. Product thinking. 4. Technical execution. 5.
Reliability. 6. Speed from input to shareable output. 7. A result that
HH Goa organizers can immediately recognize and remember.

Do NOT over-engineer infrastructure that does not improve the
submission.

------------------------------------------------------------------------

# 1. Official Task Context

HH Goa 2026's official site describes Task #1 as:

**HH Goa Frame / ID Card Generator**

The official requirements include:

-   Instantly recognizable HH Goa 2026 identity.
-   1-click download.
-   1-click Share to X.
-   Works on any photo without manual cropping.
-   Personalization including name, stack, and generated builder class.
-   Seconds from upload to shareable output.
-   Bring teammates into one combined frame.
-   Use `#FrameInGoa` for Radar visibility.

The official site currently lists HH Goa 2026 as taking place in Goa
from **28--31 October 2026**.

Treat the official HH Goa website as the source of truth for task
wording and brand references.

Important: - Do not claim our generated Builder ID is an official HH Goa
or Devfolio credential. - Do not fabricate private Devfolio application
data. - Do not pretend we have an official Devfolio API unless an
official documented API is actually available. - Our Builder ID is a
**community-generated visual identity ID** for this task.

------------------------------------------------------------------------

# 2. Product Concept

## Product name

Working product name:

**BUILDER PASS**

Optional small descriptor:

**HH GOA '26 / BUILDER IDENTITY**

Hero copy:

> **Not just a frame. Your builder identity.**

Alternative:

> **Build your pass. Bring your story.**

The product should feel like:

-   Apple-grade interaction design.
-   Editorial / Swiss information hierarchy.
-   1970s/retro Goan travel ephemera.
-   Boarding pass / passport / hotel key-card / field-pass inspiration.
-   HH Goa's tropical illustrated identity.
-   Deep green + hot pink + yellow/golden + cream.
-   High-contrast serif display typography paired with a restrained
    mono/sans UI font.

Do NOT make it look like: - generic SaaS dashboard, - cyberpunk, -
glassmorphism, - neon Web3 landing page, - overly rounded startup
template, - generic Canva-style photo frame editor.

The visual language should be deliberately different from the
implementation while still clearly belonging to HH Goa.

------------------------------------------------------------------------

# 3. Design DNA

Use HH Goa's visual system as inspiration, not as a license to blindly
copy every graphic.

Primary conceptual palette:

``` ts
export const colors = {
  green: "#086B3E",       // deep tropical green; tune against official brand kit
  greenDark: "#075331",
  greenLight: "#0D7A49",
  pink: "#F50072",
  pinkDark: "#D90063",
  yellow: "#F4D000",
  yellowWarm: "#F6C900",
  cream: "#FFF8E8",
  paper: "#F8F0D8",
  black: "#111111",
  white: "#FFFFFF",
}
```

Important: - Verify final brand values against the official HH Goa brand
kit if accessible. - Keep color tokens centralized. - Never scatter hex
values throughout components.

Typography: - Display: high-contrast serif / condensed editorial
serif. - UI: mono or clean grotesk. - Metadata: mono. - Body: highly
legible sans/mono. - Avoid loading 8+ fonts. - Use 2--3 font families
maximum. - Prefer self-hosted fonts if licensing permits. - Prevent
layout shift with `font-display: swap` and good fallback stacks.

Illustration language: - palms, - waves, - sun, - stamps, - arrows, -
tickets, - botanical motifs, - hand-drawn lines, - subtle grain, - paper
textures.

Do not create a visually noisy UI. The generated card can be expressive;
the editor itself should be disciplined.

------------------------------------------------------------------------

# 4. Core User Journey

The entire application should feel like one continuous sequence.

## Step 1 --- LAND

Landing page:

``` text
HH GOA '26

BUILDER PASS

Not just a frame.
Your builder identity.

[ BUILD MY PASS ]

28—31 OCT 2026 · GOA
```

Minimal supporting copy:

> Create your HH Goa builder pass in seconds. Add your identity, your
> crew, and the thing you plan to do in Goa.

Do not make the landing page unnecessarily long.

------------------------------------------------------------------------

## Step 2 --- IDENTITY

Fields:

### Required

-   Display name.
-   At least one builder stack/category.

### Optional

-   Photo.
-   X username / URL.
-   GitHub username / URL.
-   Devfolio username / URL.

The user should never be forced to connect an account.

Do not require OAuth.

Do not require login.

Do not require email.

------------------------------------------------------------------------

# 5. Social Inputs

Support exactly these three optional identities:

## X

Input:

``` text
X username
```

Accept: - `shreyas` - `@shreyas` - `https://x.com/shreyas` -
`https://twitter.com/shreyas`

Normalize to username.

Output URL:

``` text
https://x.com/<username>
```

Use canonical `x.com`.

Do not call X APIs.

------------------------------------------------------------------------

## GitHub

Input:

``` text
GitHub username
```

Accept: - `shreyas` - `@shreyas` - `https://github.com/shreyas`

Normalize to username.

Output:

``` text
https://github.com/<username>
```

Do not call GitHub APIs for basic functionality.

Optional future enhancement: profile validation can be implemented if
useful, but the generator must work without it.

------------------------------------------------------------------------

## Devfolio

Input:

``` text
Devfolio username
```

Accept: - `shreyas` - `@shreyas` - `https://devfolio.co/@shreyas`

Normalize to username.

Output:

``` text
https://devfolio.co/@<username>
```

Devfolio's official documentation confirms that public Devfolio profiles
use:

``` text
https://devfolio.co/@username
```

Do not attempt to retrieve: - private application data, - team
application data, - hackathon applicant IDs, - internal selection
state, - private profile data, - organizer-only information.

Do not imply that the generated Builder ID is Devfolio-issued.

If the user enters a Devfolio username, show a small optional label:

``` text
PUBLIC PROFILE
```

If profile privacy means the URL is not publicly visible, the QR simply
opens the user's Devfolio URL; we do not attempt to bypass privacy.

------------------------------------------------------------------------

# 6. Social UI

Use a compact "identity links" section:

``` text
YOUR SIGNALS

[ X                         ]
[ GitHub                    ]
[ Devfolio                  ]

All optional.
```

When empty: - Do not show disabled placeholders on the generated card. -
Do not show "N/A". - Hide the corresponding icon entirely.

When multiple are present: - The generated card may show all three small
identity marks. - Generate one primary QR, defaulting to Devfolio if
present. - Otherwise default to X. - Otherwise GitHub. - If none are
present, use the generated builder identity seal.

Allow the user to change primary QR destination:

``` text
PRIMARY QR

● Devfolio
○ X
○ GitHub
```

Only show available destinations.

------------------------------------------------------------------------

# 7. Photo System

Photo upload is optional.

Requirements: - Accept JPEG. - Accept PNG. - Accept WebP. - Gracefully
handle HEIC if browser support exists; do not block the app if
unsupported. - Maximum input file size should be configurable. -
Recommend \~10 MB maximum. - Validate MIME type and actual decoded
image. - Never trust only file extension. - Avoid uploading the image to
a server. - Process client-side.

The task explicitly expects the generator to work on any photo without
manual cropping.

Therefore:

## No manual crop editor required

Instead: 1. Decode image. 2. Determine aspect ratio. 3. Detect
approximate focal point. 4. Prefer face-safe crop if practical. 5. Fall
back to center crop. 6. Render to target canvas. 7. Apply visual
treatment.

Do not force users into a crop UI.

------------------------------------------------------------------------

# 8. Client-Side Photo Processing Pipeline

Implement a reusable photo pipeline.

``` text
File
 ↓
createImageBitmap()
 ↓
validate dimensions
 ↓
focal-point estimation
 ↓
cover crop
 ↓
resize
 ↓
duotone transform
 ↓
optional halftone
 ↓
subtle grain
 ↓
paper/composite treatment
 ↓
card renderer
```

Suggested modules:

``` text
lib/photo/decode.ts
lib/photo/crop.ts
lib/photo/focal-point.ts
lib/photo/duotone.ts
lib/photo/halftone.ts
lib/photo/grain.ts
lib/photo/process.ts
```

Keep all processing deterministic.

Do not mutate the original file.

------------------------------------------------------------------------

# 9. Duotone Treatment

The visual treatment should make user photos feel native to HH Goa's
identity.

Concept: - shadows → deep green - highlights → cream/yellow - optional
midtones → pink influence

Implement as pixel transformation.

Pseudo:

``` ts
function applyDuotone(
  imageData: ImageData,
  shadow: RGB,
  highlight: RGB,
): ImageData {
  for each pixel:
    luminance = calculateLuminance(r, g, b)
    t = smoothstep(0, 255, luminance)

    output = lerp(shadow, highlight, t)
}
```

Do not destroy facial detail.

Add subtle contrast.

Avoid overprocessing.

------------------------------------------------------------------------

# 10. Halftone

Halftone should be subtle.

Use: - deterministic dot spacing, - luminance-based radius, - low
opacity, - clipped to the image region.

Do NOT create a heavy newspaper effect.

It should be visible when zoomed in, not overpower the face.

Allow a configuration:

``` ts
HALFTONE_ENABLED = true
HALFTONE_OPACITY = 0.08
HALFTONE_CELL_SIZE = 5
```

These should be centralized tokens.

------------------------------------------------------------------------

# 11. No-Photo Fallback

Never show a boring empty avatar circle.

Generate a procedural identity seal.

Inputs: - normalized name - optional Devfolio username - optional team
name

Hash them.

Use hash to deterministically select: - sun glyph, - palm silhouette
variant, - wave pattern, - border pattern, - monogram, - small geometric
motif.

Example:

``` text
        *
     ╱─────╲
    ~ HH26 ~
     ╲─────╱
      (palm)
```

Do not rely on emoji for the actual generated artifact. Use SVG paths /
vector shapes.

The seal must look intentional and printable.

Same input should always produce the same seal.

------------------------------------------------------------------------

# 12. Builder Class

The official task specifically asks for: - name, - stack, - generated
builder class.

Builder class must be deterministic.

Inputs: - selected stacks, - optional role, - optional bio/keywords.

Do not use random builder classes.

Example mappings:

``` ts
const BUILDER_CLASSES = [
  {
    id: "interface-architect",
    label: "INTERFACE ARCHITECT",
    tags: ["frontend", "design", "react", "nextjs", "typescript"]
  },
  {
    id: "systems-cartographer",
    label: "SYSTEMS CARTOGRAPHER",
    tags: ["backend", "infra", "distributed", "devops"]
  },
  {
    id: "protocol-forger",
    label: "PROTOCOL FORGER",
    tags: ["solana", "ethereum", "rust", "web3", "smart-contracts"]
  },
  {
    id: "cipher-builder",
    label: "CIPHER BUILDER",
    tags: ["zk", "security", "cryptography", "privacy"]
  },
  {
    id: "model-whisperer",
    label: "MODEL WHISPERER",
    tags: ["ai", "ml", "llm", "machine-learning"]
  },
  {
    id: "circuit-bender",
    label: "CIRCUIT BENDER",
    tags: ["hardware", "embedded", "iot", "electronics"]
  },
  {
    id: "full-stack-generalist",
    label: "FULL-STACK GENERALIST",
    tags: ["fullstack", "full-stack", "frontend", "backend"]
  },
  {
    id: "wild-card",
    label: "WILD CARD",
    tags: []
  }
]
```

Implement a scoring system.

Example:

``` ts
score = matchingTagCount * 10 + specificityBonus
```

Tie-break deterministically using the normalized input hash.

Builder class must never depend on random runtime state.

------------------------------------------------------------------------

# 13. Builder ID

Generate a deterministic, clearly unofficial identity ID.

Format:

``` text
HH26-XXXX-XXXX
```

or:

``` text
HH26-7F4A-91C2
```

Input:

``` text
HHGOA26
+
normalized display name
+
normalized Devfolio username
+
normalized team name
```

Use a stable non-cryptographic hash for visual identity generation.

Do not claim this is: - official HH Goa ID, - official Devfolio ID, -
application ID, - selection ID.

On the card, use wording such as:

``` text
BUILDER ID
HH26-7F4A-91C2
```

Small legal/trust footer if needed:

``` text
COMMUNITY BUILDER PASS
```

Do not make the disclaimer visually dominant.

------------------------------------------------------------------------

# 14. Additional Deterministic Metadata

Generate:

## Gate

Example:

``` text
GATE 07
```

Derive from hash.

Range: 1--12.

## Seat

Example:

``` text
SEAT 42
```

Range: 1--99.

## Signal

Optional:

``` text
SIGNAL 04
```

or:

``` text
FREQ 247
```

Keep these as playful metadata.

Do not make them look like actual venue access credentials.

Potential micro-label:

``` text
VISUAL METADATA
```

or simply omit if confusing.

------------------------------------------------------------------------

# 15. Team / Crew System

HH Goa allows teams of 1--3.

Support: - Solo. - Team of 2. - Team of 3.

Do not cap the underlying data model unnecessarily, but the UI should
guide the user toward the event's intended 1--3-person format.

Team fields:

``` ts
type Builder = {
  id: string
  name: string
  photo?: ProcessedPhoto
  x?: string
  github?: string
  devfolio?: string
  stacks: Stack[]
}

type Crew = {
  id: string
  name?: string
  builders: Builder[]
  goaPlan: string
}
```

Team name is optional.

------------------------------------------------------------------------

# 16. Crew ID

Generate:

``` text
CREW ID
NOX-26-A91F
```

Hash:

``` text
HHGOA26 + teamName + sorted(builder identities)
```

Important: - Sort by stable builder ID when generating the crew ID. - Do
not make crew ID depend on display order. - Display order can still be
user-controlled.

------------------------------------------------------------------------

# 17. Team UX

Flow:

``` text
WHO ARE YOU?

● Solo
○ With a crew
```

If team:

``` text
YOUR CREW

Crew name
[ NOX ]

MEMBERS

[ You ]
[ + Add teammate ]

Maximum recommended: 3
```

Each teammate has: - name, - photo, - X, - GitHub, - Devfolio, - stacks.

The user should not need to repeat common information.

------------------------------------------------------------------------

# 18. Crew Manifest

The team output should have a manifest section.

Example:

``` text
CREW MANIFEST

01  SHREYAS
    SYSTEMS ARCHITECT

02  PRATHAMESH
    PROTOCOL FORGER

03  ROHAN
    INTERFACE ARCHITECT

3 BUILDERS
1 MISSION
```

This can appear on the back or a secondary fold/stub.

Do not simply stack avatars.

Make it feel like: - boarding manifest, - crew manifest, - field roster.

------------------------------------------------------------------------

# 19. The Goa Plan --- THE CREATIVE HOOK

The back of the card must ask:

> **If you get selected, what are you going to do in Goa?**

This is the human layer of the product.

Field:

``` text
goaPlan: string
```

Suggested max: - 240 characters for solo. - 600 characters for team
aggregate if necessary.

Recommended UI: - textarea. - live character count. - no rich text. -
plain text only. - preserve line breaks.

Example placeholder:

``` text
Build until 4am, find people smarter than me,
ship something ridiculous, and watch the sunrise.
```

Do not label this:

> Why should we select you?

That is generic and changes the tone.

The exact emotional framing should remain:

> **If you get selected, what are you going to do in Goa?**

------------------------------------------------------------------------

# 20. Back Card Design

The back should feel editorial and personal.

Suggested structure:

``` text
┌─────────────────────────────────────┐
│                                     │
│           YOUR GOA PLAN             │
│                                     │
│ If you get selected,                │
│ what are you going to do in Goa?    │
│                                     │
│ ──────────────────────────────────  │
│                                     │
│ "Build something stupidly           │
│  ambitious. Meet people who         │
│  make me rethink everything.        │
│  Ship before sunrise."              │
│                                     │
│                                     │
│ ──────────────────────────────────  │
│                                     │
│ COME BACK WITH A STORY.             │
│                                     │
│ HH GOA '26                          │
│ 28—31 OCT 2026 · GOA               │
└─────────────────────────────────────┘
```

The quote should NOT use quotation marks unless they improve the design.

Use the builder's exact text.

No AI rewriting.

No grammar correction.

No censorship beyond safe UI handling.

------------------------------------------------------------------------

# 21. Team Back

For teams:

``` text
THE CREW PLAN

SHREYAS
"Build..."

PRATHAMESH
"Find..."

ROHAN
"Ship..."

────────────────────

ONE CREW.
ONE ROOM.
ONE STORY.

COME BACK WITH A STORY.
```

If the team chooses one shared answer, show:

``` text
OUR GOA PLAN
```

If each person has an answer, optionally show individual answers.

Prefer one shared answer for visual clarity.

------------------------------------------------------------------------

# 22. QR Code

Use a real QR implementation.

Recommended library: - `qrcode`

The QR must encode the actual URL.

Priority: 1. Devfolio. 2. X. 3. GitHub. 4. No social URL → builder
identity landing/share URL if implemented. 5. If no URL system exists,
use a deterministic text payload rather than fake QR graphics.

Do NOT generate decorative fake QR patterns.

Test QR outputs using automated decode tests if practical.

QR requirements: - sufficient quiet zone, - sufficient contrast, - no
excessive distortion, - minimum physical size for export, - maintain
readability at 1x PNG scale.

------------------------------------------------------------------------

# 23. Card Rendering Architecture

Do NOT use a screenshot of DOM as the primary export method.

The DOM preview and exported artifact should be driven by the same
design model.

Use a dedicated renderer.

Preferred:

``` text
CardModel
   ↓
Renderer
   ↓
Canvas
   ↓
PNG Blob
```

Suggested API:

``` ts
renderBuilderPass({
  builder,
  crew,
  theme,
  side: "front",
  format: "id"
}): Promise<Blob>
```

Additional:

``` ts
renderBuilderPass({
  ...,
  side: "back"
})

renderCrewPass(...)
renderSocialShare(...)
renderStory(...)
renderPfp(...)
```

------------------------------------------------------------------------

# 24. Card Model

Use a serializable model.

``` ts
type SocialLinks = {
  x?: string
  github?: string
  devfolio?: string
}

type Builder = {
  id: string
  name: string
  photo?: PhotoSource
  socials: SocialLinks
  stacks: StackId[]
  builderClass: string
}

type BuilderIdentity = {
  builderId: string
  gate: number
  seat: number
  signal: number
  builderClass: string
}

type PassModel = {
  version: 1
  event: "HHGOA26"
  builder: Builder
  identity: BuilderIdentity
  team?: {
    id: string
    name?: string
    members: Builder[]
  }
  goaPlan: string
  qr: {
    destination: "devfolio" | "x" | "github" | "none"
    url?: string
  }
  createdAt?: string
}
```

Do not store large binary image data inside the persisted model.

Use local object URLs or in-memory state.

------------------------------------------------------------------------

# 25. Export Formats

At minimum:

## 1. ID card

Portrait.

High-resolution PNG.

## 2. X share image

Landscape.

Optimized for social sharing.

Recommended target: - 1600 × 900 or 1200 × 675.

## 3. Story

9:16.

Recommended: - 1080 × 1920.

## 4. PFP

Square.

Recommended: - 1080 × 1080.

## 5. Team frame

Landscape or wide editorial composition containing all members.

Export front + back where appropriate.

------------------------------------------------------------------------

# 26. One-Click Download

Primary CTA:

``` text
DOWNLOAD PASS
```

Do not open a complicated modal.

If there are multiple formats, show a small menu/sheet:

``` text
DOWNLOAD

ID CARD
X
STORY
PFP
TEAM FRAME
```

Each option should trigger download immediately.

Filename examples:

``` text
hhgoa26-shreyas-builder-pass.png
hhgoa26-shreyas-x.png
hhgoa26-shreyas-story.png
hhgoa26-nox-crew.png
```

Sanitize filenames.

------------------------------------------------------------------------

# 27. Share to X

Implement using an intent URL.

Do not use the X API.

Compose:

``` text
My HH Goa '26 Builder Pass is ready.

#FrameInGoa
```

Optional: - include builder class. - include team name.

Keep generated post text short.

Use:

``` text
https://x.com/intent/post?text=<encoded>
```

The image must be downloaded by the user because browser-based share to
X cannot reliably upload an arbitrary local PNG to X without
authenticated API access.

Therefore UX:

``` text
1. Download image
2. Open X with prefilled post
```

Label the action honestly:

``` text
DOWNLOAD + SHARE TO X
```

If Web Share API is available and the browser supports file sharing: -
generate Blob/File. - call `navigator.share({ files: [...] })`. -
otherwise use download + X intent.

Never falsely claim that X has received the image automatically.

------------------------------------------------------------------------

# 28. Web Share API

Implement progressive enhancement.

``` ts
if (navigator.share && navigator.canShare?.({ files })) {
  await navigator.share({
    files: [file],
    title: "HH Goa '26 Builder Pass",
    text: "#FrameInGoa",
  })
}
```

Fallback: - download, - open X intent.

Handle: - user cancellation, - unsupported browsers, - permission
failures.

Do not show scary errors for user cancellation.

------------------------------------------------------------------------

# 29. Editor UX

Desktop: - split screen. - left: controls. - right: live preview.

Mobile: - controls above preview OR preview sticky at top. - use bottom
action bar. - avoid tiny side-by-side inputs.

Suggested desktop:

``` text
┌───────────────────────┬───────────────────────────┐
│ BUILD YOUR PASS       │                           │
│                       │       [ FRONT ]           │
│ Identity              │                           │
│ ...                   │       CARD PREVIEW        │
│                       │                           │
│ Crew                  │                           │
│ ...                   │                           │
│ Goa Plan              │                           │
│ ...                   │                           │
│                       │                           │
│ [ GENERATE PASS ]     │                           │
└───────────────────────┴───────────────────────────┘
```

Preview must update live.

No page refresh.

------------------------------------------------------------------------

# 30. Progressive Disclosure

Do not overwhelm the user with 30 fields.

Initial screen:

``` text
NAME
PHOTO
STACK
```

Then:

``` text
ADD YOUR SIGNALS
X · GITHUB · DEVFOLIO
```

Then:

``` text
ADD YOUR CREW
```

Then:

``` text
YOUR GOA PLAN
```

Advanced options can be collapsed.

------------------------------------------------------------------------

# 31. Micro-interactions

The app should have a few excellent interactions, not hundreds.

## Generate

On generate: 1. button compresses slightly. 2. card scales down 0.98. 3.
stamp appears. 4. card rotates by \~1--2 degrees. 5. card settles. 6.
metadata reveals. 7. success state.

Use spring motion.

Do not use long cinematic animation.

Target: - 450--700 ms.

------------------------------------------------------------------------

# 32. Stamp Sound

Optional Web Audio API click/stamp.

Requirements: - disabled by default until user interaction makes audio
legal/appropriate. - never autoplay. - provide mute state. - if audio
fails, generation must still work.

Use synthesized short sound rather than shipping a large audio file.

Pseudo:

``` ts
function playStamp() {
  const ctx = new AudioContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  // short transient
  // exponential gain decay
  // close context after sound
}
```

Keep it subtle.

Do not make the app annoying.

------------------------------------------------------------------------

# 33. Accessibility

Must support: - keyboard navigation. - focus states. - screen reader
labels. - semantic buttons. - `aria-label` for icon-only buttons. -
sufficient color contrast for UI text. - reduced motion.

Respect:

``` css
@media (prefers-reduced-motion: reduce) {
  /* remove transform/transition-heavy effects */
}
```

If user has reduced motion: - skip card rotation. - skip stamp
animation. - keep functional state changes.

------------------------------------------------------------------------

# 34. Responsive Requirements

Breakpoints: - mobile-first. - tablet. - desktop.

Must work at: - 320 px. - 375 px. - 390 px. - 430 px. - 768 px. - 1024
px. - 1440 px.

Never: - horizontally scroll the entire page. - crop the editor
controls. - place critical CTA below unreachable content. - create fixed
elements covering form inputs.

------------------------------------------------------------------------

# 35. Performance

Target: - first useful paint quickly. - editor should feel instant. -
preview update \<100 ms for normal form changes. - image processing
should not block UI unnecessarily.

Use: - `createImageBitmap`. - OffscreenCanvas if supported. - Web Worker
for expensive image transforms if necessary. - debounce only expensive
operations. - memoize deterministic builder metadata. - lazy-load large
rendering code if beneficial.

Do not optimize prematurely.

Measure before introducing complexity.

------------------------------------------------------------------------

# 36. State Management

Do not install Redux unless there is a real need.

Prefer: - React state. - `useReducer`. - Context only where appropriate.

Suggested:

``` ts
type EditorState = {
  mode: "solo" | "team"
  activeSide: "front" | "back"
  builder: BuilderDraft
  crew: CrewDraft
  goaPlan: string
  qrDestination: QRDestination
  previewFormat: PreviewFormat
}
```

Use reducer actions:

``` ts
SET_NAME
SET_PHOTO
SET_STACKS
SET_SOCIAL
SET_TEAM_MODE
ADD_MEMBER
REMOVE_MEMBER
UPDATE_MEMBER
SET_TEAM_NAME
SET_GOA_PLAN
SET_QR_DESTINATION
SET_FORMAT
```

Keep state serializable where possible.

------------------------------------------------------------------------

# 37. Persistence

Use localStorage only for non-sensitive draft data if useful.

DO NOT persist: - raw photo binary. - private credentials. - tokens. -
OAuth data.

Safe local persistence: - name. - usernames. - stack selections. - team
name. - Goa plan.

Before persisting: - version the schema.

Example:

``` ts
const STORAGE_KEY = "hhgoa26-builder-pass:v1"
```

Allow users to clear draft.

------------------------------------------------------------------------

# 38. Privacy

Core principle:

> Your photo stays on your device.

Do not upload images.

Do not create an image storage backend.

Do not create tracking that requires personal identity.

If analytics are added: - keep them anonymous. - do not collect photo
content. - do not collect social account passwords/tokens. - do not
collect private Devfolio information.

Do not send user-entered Goa Plan to third-party AI APIs.

------------------------------------------------------------------------

# 39. Security

Validate all user input.

Potentially unsafe content: - names, - team names, - Goa plan, -
usernames.

For DOM rendering: - React text nodes only. - never use
`dangerouslySetInnerHTML` for user content.

For Canvas: - text is drawn directly.

For URLs: - validate protocol. - only allow expected `https://`
destinations. - normalize known social URLs.

Do not allow arbitrary `javascript:` URLs.

------------------------------------------------------------------------

# 40. URL Normalization

Implement:

``` ts
normalizeX()
normalizeGithub()
normalizeDevfolio()
```

Expected output: - no leading `@`. - no trailing `/`. - canonical
hostname. - reject unexpected hostname when parsing full URLs.

Examples:

``` text
@foo
foo
https://x.com/foo/
```

→

``` text
foo
```

For Devfolio:

``` text
https://devfolio.co/@foo
```

→

``` text
foo
```

------------------------------------------------------------------------

# 41. Validation

Use Zod.

Suggested schemas:

``` ts
BuilderDraftSchema
CrewDraftSchema
SocialLinksSchema
GoaPlanSchema
PassModelSchema
```

Constraints: - name: 1--60 chars. - team name: 1--40 chars. - username:
reasonable platform-safe length. - Goa plan: 1--240 chars. - max team
members: 3 in primary UI. - stacks: 1--6.

Trim whitespace.

Collapse repeated whitespace for generated IDs but preserve original
text for display.

------------------------------------------------------------------------

# 42. Rendering Text

Canvas text layout must handle: - long names. - long builder classes. -
long team names. - long Goa Plan. - Unicode. - line wrapping. - text
overflow.

Implement reusable text utilities:

``` ts
measureText()
fitText()
wrapText()
drawWrappedText()
drawClampedText()
```

Never hardcode text width assumptions.

For names: - dynamically reduce font size within safe bounds. - if still
too long, clamp gracefully.

For Goa Plan: - use a max number of lines. - if needed, reduce font
size. - never overflow outside card.

------------------------------------------------------------------------

# 43. Canvas Rendering

Use high DPI.

``` ts
const dpr = Math.min(window.devicePixelRatio || 1, 3)
canvas.width = logicalWidth * dpr
canvas.height = logicalHeight * dpr
ctx.scale(dpr, dpr)
```

For exports: - explicitly render at export resolution. - do not rely on
screen resolution.

Maintain a coordinate system in logical units.

Example:

``` ts
type RenderContext = {
  width: number
  height: number
  scale: number
}
```

------------------------------------------------------------------------

# 44. Rendering Layers

Render in predictable layers:

## Background

1.  base green/cream.
2.  paper texture.
3.  subtle grain.

## Decorative

4.  palms/waves.
5.  borders.
6.  stamps.
7.  lines.

## Identity

8.  photo/seal.
9.  name.
10. builder class.
11. metadata.

## Functional

12. QR.
13. social icons.

## Footer

14. HH Goa date.
15. community pass disclaimer if used.

Layer order must be explicit.

------------------------------------------------------------------------

# 45. Social Icons

Use vector icons.

Do not draw low-quality emoji versions of: - X, - GitHub, - Devfolio.

Use: - Lucide where suitable. - simple custom SVG marks where brand
marks require it.

Do not misuse third-party logos.

Keep icons small.

------------------------------------------------------------------------

# 46. Visual Details That Make It Special

Use subtle: - perforated edges, - ticket numbering, - crop marks, - tiny
registration marks, - botanical corner motifs, - microtype, -
fake-but-clearly-cosmetic routing information, - stamp marks, - paper
fibers, - slight print misregistration.

Do NOT create misleading official credentials.

Any decorative "gate" / "seat" should be clearly visual metadata if
necessary.

Potential footer:

``` text
COMMUNITY EDITION · HHGOA26
```

------------------------------------------------------------------------

# 47. Front Card Information Hierarchy

Highest priority: 1. Name. 2. Photo/seal. 3. Builder Class.

Secondary: 4. Stack. 5. Builder ID.

Tertiary: 6. Social links. 7. Gate. 8. Seat. 9. Crew.

Footer: 10. Event name/date.

Do not cram everything equally.

------------------------------------------------------------------------

# 48. Back Card Information Hierarchy

Highest priority: 1. "YOUR GOA PLAN" 2. User's answer.

Secondary: 3. Crew plan / individual plans.

Footer: 4. HH Goa event identity. 5. "COME BACK WITH A STORY."

The answer should feel like the emotional center.

------------------------------------------------------------------------

# 49. Preview Controls

Preview top bar:

``` text
FRONT   BACK
```

Format:

``` text
ID
X
STORY
PFP
```

Do not overload with 12 buttons.

Use a compact segmented control.

------------------------------------------------------------------------

# 50. Editor Completion State

When all important fields are valid:

Primary button:

``` text
STAMP MY PASS
```

Alternative:

``` text
BUILD MY PASS
```

Prefer:

**STAMP MY PASS**

because it reinforces the visual concept.

After generation:

``` text
YOUR PASS IS READY.
```

Then: - Download. - Share. - Edit. - Copy link if implemented.

------------------------------------------------------------------------

# 51. Shareable Link --- Optional Enhancement

If time permits, implement a stateless share URL.

Do not store photos.

Encode only metadata:

``` text
name
team
stack
builderClass
goaPlan
social usernames
builder ID
```

Do NOT encode large photos into the URL.

Could use compressed base64url payload.

Example:

``` text
/p/<compressed-payload>
```

If no photo is available, the procedural seal regenerates
deterministically.

If a photo exists: - the share link can display a placeholder or require
local re-upload. - do not pretend the photo is available remotely.

This feature is optional and should not delay core functionality.

------------------------------------------------------------------------

# 52. Testing Strategy

## Unit tests

Test: - normalization. - hashes. - builder ID. - crew ID. - builder
class. - seat/gate. - URL construction. - validation. - text wrapping. -
format dimensions.

Examples:

``` text
same input → same builder ID
same input → same builder class
same input → same seal
same team members sorted differently → same crew ID
```

------------------------------------------------------------------------

# 53. Property Tests / Edge Cases

Test: - empty name. - 1-character name. - 60-character name. - Unicode
names. - emoji in Goa Plan. - very long team name. - duplicate
teammates. - no photo. - huge photo. - extremely wide photo. - extremely
tall photo. - transparent PNG. - broken image. - no social accounts. -
only X. - only GitHub. - only Devfolio. - all three. - team with 2. -
team with 3.

------------------------------------------------------------------------

# 54. E2E Tests

Use Playwright if already available or add it if appropriate.

Core flow:

``` text
open app
→ enter name
→ select stack
→ upload photo
→ add Devfolio
→ write Goa Plan
→ generate
→ switch front/back
→ download
```

Team flow:

``` text
select team
→ add teammate
→ enter second member
→ generate
→ verify crew manifest
```

Share flow: - click Share to X. - verify intent URL is correctly
constructed. - do not actually post.

------------------------------------------------------------------------

# 55. Visual Regression

Generated card is a major deliverable.

Use screenshot tests where practical.

Test: - front. - back. - solo. - team. - no-photo. - long text. - social
combinations.

Avoid snapshotting every animation frame.

Snapshot stable post-generation state.

------------------------------------------------------------------------

# 56. Error Handling

Never show raw stack traces.

User-friendly errors:

Photo: \> Couldn't read that image. Try another JPG, PNG, or WebP.

Export: \> We couldn't render that pass. Try again.

Share: \> Your pass is downloaded. X is ready with the post text.

Social URL: \> That doesn't look like a valid username.

Do not clear the user's data after errors.

------------------------------------------------------------------------

# 57. Loading States

No generic spinner everywhere.

For image processing:

``` text
PROCESSING PHOTO
```

For export:

``` text
PRINTING PASS
```

For generation:

``` text
STAMPING IDENTITY
```

Use the product metaphor.

Keep loading short.

------------------------------------------------------------------------

# 58. Empty States

If no photo:

``` text
NO PHOTO?
YOUR SEAL WILL REPRESENT YOU.
```

If no team:

``` text
SOLO BUILDER
```

If no social:

Do not show anything on card.

------------------------------------------------------------------------

# 59. Mobile UX Details

On mobile: - camera upload should work. -
`<input type="file" accept="image/*" capture="user">` can be used
carefully. - buttons minimum \~44px touch target. - sticky bottom CTA. -
avoid browser viewport issues with 100vh; use `dvh` where supported. -
safe-area padding for iOS.

The generated card preview can be horizontally scrollable inside its own
bounded viewport if necessary, but the overall page must not
horizontally scroll.

------------------------------------------------------------------------

# 60. Browser Support

Primary: - Chrome. - Safari. - Firefox. - Edge.

Important: - Safari Web Share differences. - Safari canvas/image
decoding. - iOS file picker. - Clipboard permissions.

The generator must work without: - Web Share API. - Web Audio. -
OffscreenCanvas.

These are progressive enhancements.

------------------------------------------------------------------------

# 61. Dependencies

Prefer a lean dependency set.

Suggested:

``` json
{
  "dependencies": {
    "next": "latest-stable-compatible",
    "react": "latest-stable-compatible",
    "react-dom": "latest-stable-compatible",
    "framer-motion": "latest-stable-compatible",
    "lucide-react": "latest-stable-compatible",
    "qrcode": "latest-stable-compatible",
    "zod": "latest-stable-compatible"
  }
}
```

Do not blindly install "latest" if the repository already has a pinned
version.

Inspect the existing package.json first.

Use existing project conventions.

------------------------------------------------------------------------

# 62. Project Initialization Rule

Before writing code:

1.  Inspect repository.
2.  Inspect package.json.
3.  Inspect tsconfig.
4.  Inspect Next config.
5.  Inspect Tailwind config.
6.  Inspect existing app structure.
7.  Inspect existing components.
8.  Inspect existing fonts.
9.  Inspect lint config.
10. Inspect deployment config.

Do not destroy existing work.

If the repo is empty, initialize cleanly.

------------------------------------------------------------------------

# 63. File Structure

Preferred structure:

``` text
src/
  app/
    page.tsx
    create/
      page.tsx
    globals.css

  components/
    builder/
      builder-form.tsx
      builder-preview.tsx
      builder-class.tsx
      social-links.tsx
      photo-input.tsx
    crew/
      crew-editor.tsx
      crew-member-card.tsx
      crew-manifest.tsx
    pass/
      pass-preview.tsx
      pass-front.tsx
      pass-back.tsx
      pass-toolbar.tsx
      export-sheet.tsx
    ui/
      ...

  lib/
    builder/
      builder-class.ts
      builder-id.ts
      metadata.ts
      seal.ts
    photo/
      crop.ts
      decode.ts
      duotone.ts
      halftone.ts
      process.ts
    render/
      canvas.ts
      front.ts
      back.ts
      team.ts
      formats.ts
      text.ts
      qr.ts
    social/
      normalize.ts
      urls.ts
      share.ts
    validation/
      schemas.ts
    utils/
      hash.ts
      strings.ts

  types/
    builder.ts
    pass.ts
```

Adjust to the repository's existing structure.

------------------------------------------------------------------------

# 64. Avoid Unnecessary Backend

Core app should be client-side.

No database required.

No API route required for: - image processing, - QR generation, -
builder IDs, - builder class, - export.

Backend only if a genuinely valuable feature requires it.

Do not introduce: - Supabase. - Firebase. - Prisma. - PostgreSQL. -
authentication.

unless an actual feature requirement emerges.

------------------------------------------------------------------------

# 65. SEO / Metadata

Set:

Title:

``` text
HH Goa '26 — Builder Pass
```

Description:

``` text
Build your HH Goa 2026 Builder Pass. Create your identity, crew frame, and #FrameInGoa post.
```

Open Graph: - use a static branded image. - do not claim official
affiliation beyond being a task submission.

Favicon: - HH-inspired simple palm/pass mark if allowed.

------------------------------------------------------------------------

# 66. Brand / Legal Integrity

This project is a task submission.

Do not write:

> Official HH Goa ID Generator

Prefer:

> HH Goa '26 Builder Pass

or:

> Community Builder Pass for HH Goa '26

Do not use language suggesting: - selection confirmation, - official
admission, - venue access, - Devfolio verification.

The generated ID is creative metadata.

------------------------------------------------------------------------

# 67. Analytics

Analytics are optional.

If implemented: - anonymous event names only.

Examples:

``` text
pass_started
pass_generated
pass_downloaded
share_clicked
team_created
```

Do not send: - photo, - Goa Plan, - private profile information, -
social tokens.

If analytics create complexity, omit them.

------------------------------------------------------------------------

# 68. Accessibility of Generated Image

The generated PNG itself cannot be fully accessible.

Therefore: - preview must have accessible text representation. - provide
an `aria-label` describing the pass. - do not rely solely on color. -
buttons around the image must remain accessible.

Example:

``` text
HH Goa Builder Pass for Shreyas.
Builder class: Systems Cartographer.
Team: NOX.
```

------------------------------------------------------------------------

# 69. UX Copy

Keep copy short and confident.

Good:

``` text
BUILD YOUR PASS
ADD YOUR SIGNALS
BRING YOUR CREW
YOUR GOA PLAN
STAMP MY PASS
PRINT PASS
SHARE TO X
```

Avoid:

``` text
Please fill out all the required information below in order to generate...
```

------------------------------------------------------------------------

# 70. Design Rule: No Generic UI

Avoid: - excessive cards inside cards. - giant rounded containers. -
gradient backgrounds. - purple AI aesthetic. - dashboard sidebar. -
floating blobs. - excessive shadows. - glass effects.

Use: - whitespace. - typography. - grid. - paper. - borders. - color
blocks. - intentional alignment.

------------------------------------------------------------------------

# 71. Design Rule: Generated Card Is the Hero

The editor should be quiet.

The generated artifact should be loud.

The card should make the user immediately want to: 1. save it, 2. post
it, 3. show friends, 4. compare it with teammates.

------------------------------------------------------------------------

# 72. Design Rule: Every Element Must Earn Its Place

Before adding a visual: - Does it improve identity? - Does it improve
usability? - Does it reinforce HH Goa? - Does it improve shareability?

If not, remove it.

------------------------------------------------------------------------

# 73. Creative Details to Implement

High-value details:

### 1. Deterministic Builder ID

Feels like a real system.

### 2. Builder Class

Directly satisfies task.

### 3. Real QR

Functional, not decorative.

### 4. Duotone photo

Makes every output feel branded.

### 5. Procedural seal

Makes no-photo output beautiful.

### 6. Crew manifest

Makes team mode meaningful.

### 7. Goa Plan

Makes the back personal.

### 8. Multiple export formats

Makes the product actually useful.

### 9. Tiny metadata

Creates collectible feeling.

### 10. Stamp interaction

Creates a memorable moment.

Do not implement gimmicks just to increase feature count.

------------------------------------------------------------------------

# 74. Recommended Implementation Order

Do not build everything simultaneously.

## Phase 1 --- Foundation

-   inspect repo.
-   establish theme tokens.
-   establish typography.
-   establish types.
-   establish state model.
-   build landing/editor shell.

## Phase 2 --- Core Builder

-   name.
-   stack.
-   photo.
-   builder class.
-   deterministic ID.
-   deterministic metadata.

## Phase 3 --- Social

-   X.  
-   GitHub.
-   Devfolio.
-   URL normalization.
-   QR.

## Phase 4 --- Card Renderer

-   front card.
-   back card.
-   no-photo seal.
-   photo processing.
-   text wrapping.

## Phase 5 --- Crew

-   team mode.
-   members.
-   crew ID.
-   manifest.
-   team rendering.

## Phase 6 --- Export

-   ID.
-   X.  
-   Story.
-   PFP.
-   team frame.
-   download.

## Phase 7 --- Share

-   Web Share API.
-   X intent fallback.

## Phase 8 --- Polish

-   stamp animation.
-   sound.
-   reduced motion.
-   mobile.
-   accessibility.
-   loading.
-   error states.

## Phase 9 --- Testing

-   unit.
-   E2E.
-   rendering.
-   edge cases.

## Phase 10 --- Final QA

-   production build.
-   lint.
-   typecheck.
-   test.
-   inspect exports.
-   test on mobile.
-   test on Safari/Chrome if possible.

------------------------------------------------------------------------

# 75. Definition of Done

The implementation is NOT done until all are true:

## Core

-   [ ] User can enter name.
-   [ ] User can select stack.
-   [ ] User can upload photo.
-   [ ] Photo auto-crops.
-   [ ] Photo receives branded treatment.
-   [ ] User gets builder class.
-   [ ] User gets deterministic Builder ID.
-   [ ] User gets deterministic metadata.
-   [ ] User can generate pass.

## Social

-   [ ] X optional.
-   [ ] GitHub optional.
-   [ ] Devfolio optional.
-   [ ] URLs normalize correctly.
-   [ ] QR works.
-   [ ] No social data is required.

## Team

-   [ ] Solo works.
-   [ ] Team works.
-   [ ] Teammates can be added.
-   [ ] Team ID generated.
-   [ ] Crew manifest generated.
-   [ ] Combined frame works.

## Back

-   [ ] Goa Plan question exists.
-   [ ] Answer renders correctly.
-   [ ] Long answers do not overflow.
-   [ ] Back is visually distinct but consistent.

## Export

-   [ ] ID PNG.
-   [ ] X image.
-   [ ] Story.
-   [ ] PFP.
-   [ ] Team frame.
-   [ ] Download filenames are sane.

## Share

-   [ ] X intent works.
-   [ ] Web Share enhancement works where supported.
-   [ ] Fallback works.

## UX

-   [ ] Mobile works.
-   [ ] Desktop works.
-   [ ] Keyboard works.
-   [ ] Reduced motion works.
-   [ ] No major accessibility violations.
-   [ ] No broken loading states.

## Privacy

-   [ ] Photo never uploads.
-   [ ] No OAuth required.
-   [ ] No private Devfolio data accessed.
-   [ ] No tokens stored.

## Production

-   [ ] TypeScript passes.
-   [ ] ESLint passes.
-   [ ] Production build passes.
-   [ ] No console errors.
-   [ ] No hydration warnings.
-   [ ] No broken images.
-   [ ] Export works in production.

------------------------------------------------------------------------

# 76. Important Agent Behavior

When implementing:

### DO

-   inspect before changing.
-   reuse existing components.
-   keep code typed.
-   create reusable rendering utilities.
-   test deterministic functions.
-   make mobile a first-class target.
-   preserve user input during errors.
-   keep photo processing client-side.
-   use semantic HTML.
-   keep animations restrained.
-   make exports high resolution.
-   make the artifact visually excellent.

### DO NOT

-   fabricate official Devfolio IDs.
-   fabricate HH Goa selection status.
-   scrape private Devfolio data.
-   require authentication.
-   upload photos unnecessarily.
-   build a fake QR.
-   create fake official credentials.
-   overcomplicate backend infrastructure.
-   use AI to rewrite the user's Goa Plan.
-   add unnecessary dependencies.
-   make the app look like a generic SaaS dashboard.
-   sacrifice export quality for UI convenience.
-   use `dangerouslySetInnerHTML` for user input.
-   silently lose user-entered data.

------------------------------------------------------------------------

# 77. Final Product Personality

The experience should communicate:

> You are not filling a form.
>
> You are checking into HH Goa.

The front says:

> **THIS IS ME.**

The back says:

> **THIS IS WHY I'M COMING.**

The generated pass should feel like something a builder would genuinely
want to post.

The entire app should make the organizer think:

> "They didn't just satisfy the task. They understood what the task
> could become."

------------------------------------------------------------------------

# 78. Final QA Checklist Before Submission

Run:

``` bash
npm run lint
npm run typecheck
npm run build
npm test
```

If scripts differ, inspect `package.json` and use the repository's
equivalents.

Manually verify:

### Solo

-   no photo.
-   photo.
-   all social links.
-   no social links.
-   short name.
-   long name.
-   long Goa Plan.

### Team

-   2 members.
-   3 members.
-   long names.
-   missing photos.
-   mixed social links.

### Export

-   ID.
-   X.  
-   Story.
-   PFP.
-   team frame.
-   front.
-   back.

### Browser

-   Chrome desktop.
-   Chrome mobile.
-   Safari if available.

### UX

-   reload.
-   refresh after draft.
-   cancel file picker.
-   cancel share.
-   unsupported share.
-   failed image.
-   huge image.
-   slow device.

------------------------------------------------------------------------

# 79. Final Principle

Do not chase feature count.

Chase the feeling:

**"Holy shit, this is my HH Goa identity."**

A simple, technically excellent, beautifully rendered identity system is
better than a bloated app with twenty mediocre features.

Build the smallest system that produces the most memorable artifact.