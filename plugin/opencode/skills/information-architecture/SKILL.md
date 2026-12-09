---
name: information-architecture
description: 'Load before organising information for a reader (a product or redesign before its first mockup, a dashboard, a status or catch-up page, a docs set) or reviewing what opens first vs. behind a click: names the things, groups, labels and places them, and writes the structure down.'
metadata:
  type: reference
---

# Information Architecture

Information architecture is the structure behind what people see: how the
content is organised, labelled and connected, so a reader finds what they
came for without getting lost. It applies to anything that organises
information for a reader: a product's screens, a dashboard, a status or
catch-up page, a set of docs.

Settle it first, before anything about how it looks. A screen drawn while
the structure is open fills the gaps with the average layout for its kind,
and the reader's reaction goes to colour and type instead of the structure.
A page that is "too busy" one round and "too bare" the next usually has a
structure nobody decided.

Every choice below answers to three things at once: the readers (the jobs
they come to do, their words, how they expect things to be grouped), the
content (what there is, how it relates, how much more is coming) and the
context (what the owner needs from it, technical limits, where people
arrive from). A structure built from only one of them fails the others: one
that mirrors the database or the team's org chart serves the builders, not
the readers.

## Show What They Need Now

Progressive disclosure runs through every step below: a view shows what the
reader needs now, and what they need only sometimes waits one step away,
where they can see that it exists and what it holds. Information shown to
someone not ready for it is noise that hides what they came for.

- **Split by how often the task comes up, not by who the reader is.** An
  expert is a regular reader doing a rare task. What most visits need is on
  the first view, so most jobs finish there; what a rare task needs opens on
  request.
- **Two disclosure levels per view.** What the view shows, and one step
  behind it: no fold inside a fold, no menu inside a popover. When what's
  hidden doesn't fit in one step, simplify it or group it so the reader
  checks one place; a third level loses people moving between levels. This
  limits disclosure inside a view, not navigation: a workspace that holds
  projects that hold runs is three places, each a view of its own.
- **Never hide what changed or what a decision depends on**, however rarely
  it comes up: a warning, a changed default, a cost, a deadline, a question
  waiting on the reader.
- **Say what's behind the step.** The control that reveals hidden content is
  a label (step 3): name what it holds with a noun and a count ("12 events
  since Tuesday", "Advanced colour settings"), or show a one-line preview of
  it. "More…", "Details" and "Show more" give the reader nothing to judge
  whether to open it.
- **Hidden is easy to miss.** People overlook what's collapsed and conclude
  it isn't there. When the reader needs most of a section, show it and let
  them scroll rather than folding it. On a page people search with
  find-in-page, collapsed text must still be found.
- **One step, not a tour.** Progressive disclosure keeps detail one step
  away; it doesn't turn a page into stages the reader clicks through. Keep a
  staged flow (a wizard, a setup) for work that has an order.
- **Nothing the reader needs to decide lives only behind hover.**

How the hidden part opens (in place or over the page, where its control
sits, what may move) is design: `/meridian-dev-workflow:design-craft` `resources/layout.md`.

## Work From the Things

1. **Name the things** people work with, in their own words (a study, a
   sample, a run, an open question), each with what it holds, what people
   do with it, and the states it moves through (open, answered,
   superseded), since a thing's state often decides where it shows. Take
   them from the jobs people come to do, the content as it is, and the
   project's vocabulary. Cut a thing no job needs.
2. **Nest them.** For each thing, what owns it, what it holds, and what it
   only refers to. For a multi-screen product or large docs set, draw this as
   a Mermaid graph, solid arrows for ownership and dotted for references.
   Navigation mostly follows ownership. Choose how each collection is
   organised: a hierarchy people browse down, a sequence they step through
   (a setup, a checkout, a tutorial), or a set they filter by tags or
   attributes. Where people look for the same thing in more than one way
   (by project, by status, by date), give each way a route, all leading to
   the same place.
3. **Label them.** Each category, link and menu entry uses the word the
   reader would use, so they can predict what's behind it before they
   click. When a label alone doesn't say what a group holds, show two or
   three of its items beside it. A label that needs a tooltip to explain it
   is the wrong label.
4. **Give each thing a place**: a screen, a tab, a panel, a row inside its
   owner, a section, or a detail that opens in place. A thing that holds
   others and that people come back to gets a place of its own; one people
   only glance at lives inside its owner.
5. **Choose the frame and the paths.** The frame is the parts every view
   shares (a rail, a sidebar, a top bar, a table of contents); give each
   part the one question it answers ("which study?", "where am I?") and cut
   a part whose question you can't state. Assume people arrive anywhere,
   from a link, a notification or a search, not at the top: every place
   says where it sits and how to get to its owner. When there is more than
   people can browse, decide what search covers, what it filters by, and
   what an empty or too-broad result shows.
6. **Decide what each view opens with.** The first view holds what most
   visits need, and nothing that only some visits need. One thing stands
   out, the thing the person came for or the next choice they make; the
   rest stays quiet. That can be a lot: a dense table on a screen people
   work in all day, or every open question on a catch-up page. The test is what
   most visits use, not how much is on screen. For each thing it leaves out
   (history, evidence, a comparison they don't make every visit), name the
   one step that reveals it and what that control says, by the rules in Show
   What They Need Now.
7. **Test it against the jobs and against growth.** Walk each job through
   the structure: where the person starts, every click, where they end.
   A job that comes up on most visits but sits a step away, or a step the
   reader can't predict from its label, means the split is wrong. Then add ten
   times the content and one new kind of thing: the structure holds if they
   fit without a new top-level place, a renamed category or a third
   disclosure level on a view.

## Write It Down

When settling a product, redesign or multi-page structure (or feeding
`/meridian-dev-workflow:wireframe`), write the structure into a markdown file where the work keeps
its artifacts (`information-architecture.md`, which `/meridian-dev-workflow:wireframe`'s pages link
to): the things with what each holds and its states, the graph, the labels,
the frame and paths, what each view opens with and what waits one step
away, each choice with the reason the jobs give, and the questions still
open. Once the human accepts a
structure, it moves to where the project keeps its design decisions, with
their answers beside the choices they settle and what is still open. For a
single page (such as a catch-up or status page) or a review, apply the steps
directly rather than writing a separate IA file unless the structure itself
is what's being decided.

To draw the structure as screens, for the human to react to before anything
is styled, load `/meridian-dev-workflow:wireframe`.
