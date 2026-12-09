# Layout

Vary spacing to group what belongs together and separate what doesn't; one
spacing value everywhere has no rhythm. Use a card when it makes content or
an interaction clearer, and nest cards only when the relationship needs it:
nesting adds depth without hierarchy.

Follow the project's z-index scale; where none exists, define one for the
layer you need instead of reaching for 999. Render dropdowns outside the
clipping container and its stacking context.

## What May Change Size

A screen's regions keep their size while the person works. When something
opens and the region beside it shrinks, then grows back on close, the person
has to find their place twice.

- **The control stays put.** A click doesn't move the control that received
  it or anything the person wasn't acting on. A toggle, a disclosure or a
  sidebar button sits in the same place in both states, so a second click
  undoes the first; a heading that jumps to the top of the viewport when its
  section opens looks like a new page. Hover, focus and selection change
  colour and weight, not position, width or height. Never reorder controls
  by use: to shorten the path to a frequent action, add a copy of it in a
  fixed slot and leave the original where it is.
- **Reserve the space or use none.** A row that sometimes appears (a
  breadcrumb, a status line) keeps its height when empty, or sits over the
  content. A toolbar for the current selection sits over the content: an
  empty row reserved for it costs height the work should have.
- **Meant to resize.** A split the person drags, and a sidebar or panel they
  open, hide or resize, may change their neighbours: the person asked for
  it. Give each a visible control where they would look for it (a labelled
  or familiar icon button in the toolbar, an edge that shows it drags), and
  remember the choice. A sidebar never squeezes a diagram or table into a
  clipped or unreadable strip: where the viewport is too narrow to hold both
  side by side, the sidebar starts closed and opens below the figure or over
  it. The same goes for a detail panel opened by clicking inside the figure.
- **Extra room goes to the content.** Don't add a column or a gutter to hold
  something occasional. If a thing must sit beside the content, it takes one
  of the regions meant to resize.

## How Hidden Content Opens

What a view shows first and what waits a step away is the structure's call
(`/meridian-dev-workflow:information-architecture`). Once it's hidden, how it opens decides
whether the person keeps their place.

- **Over the page for a glance, in place for what they keep.** Transient
  content (a menu, a popover, a preview, a notice they'll dismiss) opens in
  a layer above what is there. Content they'll keep in view while they read
  or work on other things (a section, a row of details they compare with the
  rest, a resolved item they reread) expands in place and may push what is
  below it down. The two failures: a peek that expands above a diagram or a
  table and pushes or squeezes it, and an overlay that covers what the
  person needs while they use the new content.
- **The control sits at what it reveals.** An expander sits at the top of
  the content it opens and stays there, so the person sees where the content
  came from and closes it from the same spot. Something that opens far from
  its control (a sheet from the bottom edge for a button at the top) makes
  them look for it.
- **Hover may preview, never gate.** Hover can show a preview or a shortcut,
  but what it shows also opens by click, tap and keyboard focus, since touch
  and keyboard have no hover. Content that appears on hover or focus can be
  dismissed without moving the pointer (Escape), stays while the pointer
  moves onto it, and stays until the person dismisses it or moves away
  (WCAG 1.4.13). Nothing the person needs to decide is shown only on hover.
- **Folded text stays findable.** On a page people search with find-in-page,
  fold with `<details>` or `hidden="until-found"`, which the browser opens on
  a match; `display: none` and plain `hidden` drop the text from search, so
  the person concludes it isn't there.

## Spend Height on the Work

Vertical space runs out first at every width, on a laptop as much as a
phone. Chrome (top bars, toolbars, section headers, padding around controls)
stays compact, and the height it frees goes to the work. Put a control on the
row of the heading it belongs to before adding a row, and use horizontal room
before vertical. A toggle that opens more of a passage ends that passage's
last line instead of taking a row. Compact means less chrome, not smaller targets: pointer
targets stay at least 24 by 24 CSS pixels.
