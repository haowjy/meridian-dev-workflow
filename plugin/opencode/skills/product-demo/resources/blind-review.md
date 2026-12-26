# Blind-Viewer Demo Review

You've seen too many takes to judge a demo cold. Run an isolated review before
treating a demo as finished.

## How to Run It

Give a fresh general-purpose agent (`subagent`, not `reviewer`) **only**:

- The frames (contact sheet, beat strips, and first/last frames) under neutral
  filenames (`clip-a-01.png`, not `undo-restores-paragraph.mp4`) placed in a
  directory outside the project. Start the agent in that outside directory so no
  project `AGENTS.md` loads.
- Where the demo will appear and its display width (for example, *"960 px silent
  looping clip on a landing page"* or *"mobile card at 375 px"*).

Tell it to open nothing else and edit nothing. **Withhold everything else:** the
builder's plan, premise statement, script, feature list, sibling captions,
rehearsal notes, code, and any hint about what the viewer is supposed to notice.
To check for duplicate capabilities across several clips, compare their separate
plain reads yourself: two clips that read as the same capability are duplicates.

If you cannot spawn a fresh agent, return the frames and say the blind review
has not run so your caller or the human can run it.

## Reviewer Brief

Use this prompt for the blind reviewer:

> You are looking at a product demo cold, as a skeptical first-time visitor who
> has not seen the builder's plan or script. Judge only from the frames in front
> of you; open nothing else and edit nothing.
>
> 1. **Plain read:** In your own words, what product is this, what did the user
>    try to do, what happened step by step, and what changed by the end?
> 2. **Plausibility and trust:** Would a real user actually do this, in this
>    app, for this reason? Flag anything that feels staged, cherry-picked,
>    suspiciously instant, or — for an AI product — doable just as easily in a
>    generic chat box.
> 3. **Pacing and legibility:** Where did it look stuck or frozen? Where did it
>    move before you could read the new text? What text or UI was too small or
>    clipped at the stated display width? Do the first frame and final/poster
>    frame make sense while paused?
>
> Return ranked findings — premise and comprehension first, then pacing, then
> framing and visual bugs. Anchor every finding to an exact timestamp or frame
> file, with a one-line fix. State explicitly what you could not check (for
> example, real-time playback speed or hover smoothness from stills alone). Do
> not soften findings because the cut is close.
