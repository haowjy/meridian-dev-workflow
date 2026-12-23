# Low-Friction Design

Reduce friction for both users and agents by letting valid work move forward
and making recovery cheap, rather than blocking upfront.

- **Protect downstream where Undo is cheap:** Where an action can be undone
  cheaply, prefer visibility, attribution, and Undo over approval gates,
  refusals, or pre-commit safety friction; keep confirmation for irreversible
  actions and keep mechanical integrity fences (auth, schema validity,
  truthful provenance). Where two people's edits can clash, settle them with a
  fixed rule instead of telling either one to re-read and retry.
- **Show state, not standing explanations:** Teach once, then show state.
  Delete any label or hint whose removal loses nothing.
- **Show failures only to someone who can act, only while they can:** Keep
  user-facing errors to a short category line that shifts no layout and
  leaves once the user moves on; put causes in diagnostics.
- **Shape agent interfaces for the model:** Keep tools flat and familiar,
  defer rare tools out of the active schema, and return only failures the
  model can act on.
- **One simplest rule while behavior is unknown:** Ship the simplest rule and
  measure real usage before building tiers or edge-case machinery.
