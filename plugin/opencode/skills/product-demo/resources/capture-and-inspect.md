# Capturing and Inspecting Product Demos

Load before recording a live app, scripting browser capture, or inspecting demo
footage. Keep the pipeline deterministic so a UI change means re-running a
script, not manually re-recording from scratch.

## Fixture and Cleanliness Audit

Seed a dedicated demo database or workspace with realistic content before
capturing.

- **Isolate state and side effects.** Never inherit production credentials,
  production databases, or a personal browser profile. Verify before recording
  that no private sidebar items, personal chats, test email addresses, debug
  badges, or wrong-timezone timestamps appear in frame.
- **Clean up distracting UI.** Disable spellcheck squiggles on invented or
  domain names, dismiss cookie or onboarding banners, and clear unrelated tabs
  or notifications. Keep real platform chrome (window controls, native inputs)
  true to the OS when shown.
- **Reconcile UI against docs.** When product docs or the demo script (shot
  list and captions) disagree with the running app, the real UI wins — note the
  mismatch and adjust the script rather than faking unshipped behavior.
- **Check final encodes separately.** Inspect the actual compressed
  `.mp4`/`.webm` (color accuracy, crispness of UI text at display width, startup
  frame), not only raw PNG captures. Keep a clean master alongside any captioned
  export so copy edits don't force a re-shoot.

## Capture Rules

Check your capture tool's `--help` for exact flags on the installed version (use
`/meridian-dev-workflow:agent-browser` for quick real-app captures, giving your browser session a
unique name and closing only your own).

- **Set viewport size and frame rate explicitly**, then confirm both on the
  encoded output file rather than relying on tool defaults.
- **Start recording only after real content renders** so frame 0 is never a
  blank white flash.
- **Don't freeze capture frames while the app is animating.** Keep static pauses
  separate from animated stretches so streaming text and CSS transitions keep
  advancing.
- **Keep camera moves in post-processing where possible** so cropping, panning,
  or reframing needs no re-shoot. Capture dense and adjust playback speed in
  post rather than baking timelapses at capture time.
- **Turn off or dial down cursor smoothing where hover states show.** Post-hoc
  cursor smoothing lags behind the OS's real hover highlights on menus and
  buttons; either turn it off for hover-heavy segments or drive the cursor
  deterministically before the frame renders.

## Extracting Contact Sheets and Beat Strips

Settled screenshots hide 1-frame flashes, badges or tabs hopping between frames,
hover desync, and jarring loop seams. After rendering, use `ffmpeg` (or your
capture tool's contact-sheet flag) to generate:

1. **Whole-clip contact sheet:** evenly spaced frames across the full clip
   (about 12–20 frames) plus standalone exports of **frame 0**, the **poster /
   result frame**, and the **final frame**.
2. **Dense beat strips (40–60 ms spacing):** narrow windows around every click,
   panel open, streaming start, camera zoom, and loop reset seam.
3. **Display-width check:** inspect the rendered clip at display width (for
   example, 960 px desktop and ~360–390 px mobile) so small text and clipped
   controls show up immediately.
