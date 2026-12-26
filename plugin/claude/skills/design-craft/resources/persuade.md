# Persuade Surfaces: Landing and Marketing Pages

Expression is welcome; templates, vague slogans, and decorative filler make the
page read as generated and lose attention before the pitch starts.

## Above the Fold (First 3–10 Seconds)

The first screen carries the most weight.

- **Answer four questions in plain customer nouns:** what it is (a known
  category or concrete workflow, not an invented buzzword), who it's for, what
  concrete alternative or manual pain it beats, and real product proof.
- **Avoid vague aspirational taglines.** They force decoding where bounce risk
  is highest. Run the **cover-the-logo test**: if covering the brand name lets
  the hero describe three competitors, rewrite with concrete workflow nouns.
- **Keep screen 1 to ≤4 visual groups.** One primary action, clear visual
  hierarchy, no competing announcements.
- **Kill false floors.** Never let a full-viewport hero, full-width divider
  rule, or oversized vertical gap make the page look finished — let the top of
  the next section show above the bottom edge of the viewport so visitors see
  the page goes on.
- **Keep the first screen light.** Render words and a still of the finished
  result first; lazy-load videos, 3D scenes, and interactive sandboxes after so
  nothing blocks initial paint.

## Design for Scanning, Not Reading

Visitors scan until a heading matches what they care about.

- **Write scannable headings.** Headings read alone should carry the argument;
  put the most telling word early.
- **Avoid repeated lead words.** Starting sibling bullets or feature cards with
  the same verb or product name causes scanners to skip the list.
- **Make comparisons effortless to scan.** Use two-sided real-output comparisons
  (same real request on both sides, fair to the alternative the visitor already
  uses, linking to full results) or self-explanatory comparison tables (grouped
  Yes/No rows, shared cells merged, headers pinned on long tables, no
  placeholder dashes or jargon).
- **Don't style real content like an ad.** Top promo strips, floating colored
  boxes, right-sidebar callouts, and animated banners trigger banner blindness,
  so visitors avoid the surrounding area.

## Proof, Skepticism, and Objections

- **Put primary proof in the first two to three screenfuls.** Lower sections
  serve motivated evaluators (pricing, security, integrations, edge cases), not
  cold skimmers.
- **Replace generic proof with verifiable artifacts.** Use only proof the owner
  gave you or you measured. With no customers yet, the product's real output is
  the proof; leave out testimonials rather than drafting them. Skip monochrome
  logo walls, unattributed quotes, and round vanity claims (`10x faster`). Place
  named attribution, real input→output artifacts, reproducible benchmarks, and
  measured figures directly beside the claim they prove. Favor real product
  surfaces and real people over stock photos or abstract illustrations.
- **Use two-sided honesty.** Stating an authentic non-fit or tradeoff builds
  credibility. Whenever you raise a *solvable* buyer objection, refute it
  immediately with concrete evidence rather than leaving it open.

## Media, Demos, and Motion

- **Use a still unless the change itself needs motion to be understood;**
  `/meridian-dev-workflow:product-demo` picks the format. Put short callouts directly on or beside the
  UI region they explain so visitors never bounce between motion and distant
  paragraphs.
- **No auto-forwarding carousels.** Rotating slides hide content, frustrate
  readers mid-sentence, and read as ads.
- **Product demos and clips:** load `/meridian-dev-workflow:product-demo` whenever the page includes
  feature clips, a launch video, or an interactive sandbox.
- **Scroll films:** a page with a story or transformation to show can play as a
  film as the visitor scrolls (`resources/motion/cinematic-scroll.md`). That
  choice sets the page's pace and costs real build time, so when someone else
  owns the page's direction, offer it with what it gains and costs and build one
  only when they choose it. Keep text readable immediately on arrival and never
  trap page scroll.

## Persuade Defaults to Question

Beyond the core `design-craft` reflexes, question these landing-page tells and
keep one only when the content genuinely calls for it:

- A hero metric paired with a grid of identical cards, or uniform grids of
  uneven tiles where every tile has its own shrunk window.
- Tiny uppercase letter-spaced labels above headlines, numbered section markers,
  or rounded badges stacked above the hero headline without real news or version
  info.
- Centered heroes mixing Inter or another sans-serif with a single italic serif
  accent word, emoji-icon navigation, barely passing grey body copy on dark
  backgrounds (low contrast lowers perceived ease of use), and borrowed category
  slogans ("the X for Y") or giant fake-chatbox heroes disconnected from a
  concrete job.

## Titles and Captions

- A title says what the visitor can do or get, and makes sense without what's
  under it. Start an action with a plain verb ("Import your contacts").
- A caption on a picture or video step adds only what the frame can't show,
  such as the situation, whose data it is, or where a result came from. Keep
  it to a few words, and leave a step the frame makes clear uncaptioned.
  Narrating what's on screen ("Now you can send the invoice") talks down to
  people, and a run of commands ("Create a project", "Keep editing") reads as
  a tutorial.
- When the page shows the product finding or knowing something, show the
  source, or people assume it was made up.

## Cold Glance Check

You already know what the page or picture sequence means, so you can't see
what's missing. Before calling a landing page or picture sequence done, have a
fresh reviewer who hasn't seen your plan or design brief (spawn one where
available, else ask the human) look at the first-viewport screenshot or frames
with their captions alone and report: what the product is, who it's for, what
happened, and what felt vague or hard to believe. For product videos and clips,
use `/meridian-dev-workflow:product-demo` `resources/blind-review.md` instead.
