---
name: product-demo
description: "Load when planning, recording, building, or reviewing a product demo (silent clip, launch video, interactive sandbox, or walkthrough): premise plausibility, format choice, pacing and framing, capture, and blind-viewer checks. Not for change-evidence videos (`/agent-browser`)."
model-invocable: false
skills:
  available: [design-craft]
metadata:
  type: reference
---

# Product Demo

A demo earns attention only when a skeptical stranger immediately sees a real
task, a real change, and a reason to care.

## 1. Settle the Premise Before Building

Write one sentence for every demo before scripting or recording: **who does
this, why right now, and what visibly changes on screen?**

- **Pass the plausibility test.** Ask *"would someone actually do this, in this
  app, for this reason?"* Reject chronological tours (login → settings →
  eventually the point), toy inputs ("write a poem about a duck", dummy TODO
  rows), and workflows that make no sense when the user already has a simpler
  way right beside them.
- **Open close to the result.** Show the real task and its outcome quickly; skip
  logo intros, splash screens, and setup clicks. On a short landing-page clip,
  the viewer should see the product acting within ~5 seconds.
- **For AI products, prove what the product adds.** Show concrete work a plain
  chat box cannot do — editing in place, using surrounding context, structured
  diffs, multi-step state, or human steering — on realistic, slightly messy
  domain material. Show the product's real timing and output: don't add
  streaming it doesn't have, and don't cut a wait without saying so ("2×
  speed"). A fixture may replay output the product really produced. Label the
  clip when the output or behavior isn't the product's own, and never call a
  recording live. Never add stock AI chrome (sparkles, wands, purple glows,
  invented metrics).
- **One capability per clip.** On a page with several demos, cut any second clip
  that proves the same thing under different copy.

## 2. Pick the Format and Capture Path

Choose the format from what the visitor needs:

- **Annotated still or before/after pair:** side-by-side comparison, scanning,
  slow networks, mobile fallbacks, and inside modals (avoid video inside
  modals).
- **Silent looping clip (10–15 s):** dense or stateful UI workflows where a
  visitor needs cause and effect in motion without effort.
- **Launch or walkthrough video (60–90 s):** multi-step narrative with audio,
  scrubber, pause control, and cuts at goal boundaries. When characters or a
  story carry the piece rather than product UI, also open `/design-craft`
  `resources/motion/directing.md`.
- **Seeded interactive sandbox:** only when the core loop is immediate,
  zero-setup, and self-explanatory on pre-populated state. Never open on an
  empty box, a sign-up gate, a flaky live API, or a forced >5-step tooltip tour.

Choose the capture path explicitly, then open `resources/capture-and-inspect.md`
before recording or seeding fixtures:

- **Live real-app capture:** best for credibility and real interaction, driven
  against a seeded deterministic fixture or mock backend so it re-records
  cleanly when the UI changes.
- **Frame-stepped capture with a post-processing compositor:** best when exact
  frame rate matters or you want to crop, pan, and zoom rendered frames in post
  without re-shooting.
- **DOM snapshot or staged UI:** best for abstract hero moments or tight feature
  cards; pull real design tokens and real copy so it cannot drift from the app.

## 3. Framing, Pacing, and Legibility

- **Crop to the focal work.** Don't shrink an entire desktop window into a tiny
  centered box with even margins. Crop or let non-focal edges run past the frame
  while keeping every relevant word and control whole. Recompose separately for
  narrow or mobile widths (keep UI text ≥10 px) instead of scaling 16:9 down.
- **Start moving early.** Something visibly happens in the first second, and
  never leave the entire frame static for more than ~3 s except on the final
  settled hold.
- **One focal change per beat, with the camera still.** Keep the camera still by
  default. If it must move, finish the move before the change starts, then hold
  the frame completely still (`0 px` drift) while typing, streaming, counters,
  or diffs animate. Keep unrelated ambient UI quiet so peripheral motion does
  not steal gaze.
- **Separate timing by job:**
  - *Input feedback* starts immediately (<0.1 s onset) so cause reads as linked
    to effect.
  - *Cursor travel* uses an eased velocity curve (never linear), aims inside the
    target but off its label text, and switches cursor shape as it enters. Never
    fake a missing cursor with a bouncing focus ring, and never pan the camera
    to chase the pointer.
  - *Post-action pauses* scale to reading load: short (~0.3–0.5 s) after a click
    or camera settle, longer (~1–2 s) after new text or state a viewer must
    read, and ~2 s on the finished result.
  - *Zoom* only when the result text would be illegible at display width (the
    width the clip will render on the page) — at most once per short clip, eased
    smoothly, with the cursor still during the move.
- **Poster frame and loop reset.** Set the poster/thumbnail to the settled
  result frame, never a blank frame 0 or a mid-transition state. A silent clip
  must make sense from its first and last frames alone. Reset loops with a
  visible cause (Undo, Clear), a quick reverse stagger, or a clean cut — never
  play navigation backwards.
- **Titles and captions.** Follow `/design-craft` `resources/persuade.md` §
  Titles and Captions.

## 4. Putting Demos on a Landing Page

- **Respect viewer control.** Start clips when scrolled into view, pause them
  off screen, serve the settled result still under `prefers-reduced-motion`, and
  provide a pause control for anything running longer than 5 s.
- **Never trap page scroll.** Until the visitor clicks into an embedded sandbox,
  wheel and touch scroll move the page. Once clicked in, scroll stays inside the
  sandbox; moving off or clicking outside restores page scroll.
- **Keep the primary CTA usable without the demo.** The primary action stays
  visible and works without playing or touching the demo, so the page lands for
  someone who skips it.

## 5. Verify Before Polishing

- **Pilot the riskiest clip first.** On a multi-clip showcase or long launch
  video, produce and review one 8–15 s segment at display width before recording
  the rest.
- **Inspect beats, not only the settled frame.** Open
  `resources/capture-and-inspect.md` to export a contact sheet (evenly spaced
  frames across the clip) and 40–60 ms beat strips around clicks, transitions,
  streaming starts, and the loop reset seam. Check them for 1-frame flashes,
  white startup frames, hover desync (hover highlight lagging behind the
  cursor), text shimmer, clipped controls, or leaked debug and private UI. Check
  pacing from timestamped frames of the encoded file at display width, measure
  alignment and dimensions directly rather than trusting a vision summary alone,
  and ask the human to watch it once at normal speed.
- **Run a blind-viewer check.** Open `resources/blind-review.md` before treating
  the demo as finished.
