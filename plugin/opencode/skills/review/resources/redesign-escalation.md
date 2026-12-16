# Redesign Escalation

When to say frame-rot instead of filing another round of findings, and how
to write the escalation so whoever routes the work can act on it. The escalation
shape below is the **Redesign Brief** — the same format whether a reviewer
escalates frame-rot or an implementation lead escalates a concern that won't
converge.

## Signals That Patching Won't Converge

One of these is a smell; several pointing at the same concern is frame-rot.

- **Fixes accumulate special cases.** Each fix adds a branch, flag, or
  exception at the same boundary instead of simplifying it.
- **Findings regenerate.** New findings appear at the same rate fixes close
  them, and they cluster around one concern.
- **Shotgun fixes.** A conceptually small fix keeps touching many files —
  the responsibility lives in the wrong place.
- **The guarantee can't be stated.** Nobody can say in one sentence what the
  component guarantees; the code enforces fragments of several guesses.
- **Tests fight the structure.** Every test of the area needs heavy mocking
  of the same dependency, or asserts implementation details because the
  behavior has no clean surface.
- **The design doc no longer describes the code.** The plan keeps changing
  in one area, each change bending it a little further.

## Routing

Classify the problem first, then route it:

- **design-problem** (the design itself is wrong): route to `design-lead` —
  spawn it when its result comes back to you, or hand off to it (`/meridian-dev-workflow:handoff`)
  when the user will steer the redesign. If `design-lead` isn't available,
  send the brief to your caller or the user.
- **scope-problem** (the requirements shifted or the scope is wrong): send
  the brief to your caller or the user.

## The Redesign Brief

The receiver needs enough to route a redesign, not a full design. Open with
the classification (`design-problem` or `scope-problem`), then four brief
parts:

1. **The structural problem.** What is wrong with the frame — not the
   symptoms, the shape. Use `/meridian-dev-workflow:architecture` vocabulary: the misplaced
   boundary, the wrong ownership split, the missing seam.
2. **Evidence.** The findings that share this root, cited. This is what
   separates a frame-rot verdict from a hunch.
3. **Recommended direction.** Where the boundary should be instead, or which
   alternative the design already rejected that now looks right. A direction,
   not a spec.
4. **What survives.** The parts of the current implementation a redesign can
   keep. Redesign is not restart; say what's salvageable.
