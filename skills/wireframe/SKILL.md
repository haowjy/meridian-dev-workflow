---
name: wireframe
description: "Load when drawing gray-box wireframes of screens before styling, to show the human a structure as layout: picks the fidelity (Mermaid graph, HTML kit, SVG kit) and checks each page by script and screenshot. Brings /information-architecture."
model-invocable: false
skills:
  available: [information-architecture, uxdev]
metadata:
  type: reference
---

# Wireframe

Load `/information-architecture` first and work out the structure there
(unless a written structure is already settled): the wireframes draw that
structure, so the screens worth drawing and what each opens with come from
it. A wireframe drawn before the structure copies the average layout for its
kind. When drawing exposes a grouping or label that doesn't fit, update the
written structure to match.

Gray-box wireframes show layout and the words on screen, with no color,
type or decoration to judge, so the human reacts to the structure. Draw the
screens that decide something: the first view, the screen people spend most
time in, each place the frame changes, and the states that change the
layout (empty, many items, something that needs the person). Each page
links the written structure (`information-architecture.md`, as the kit's
template does).

## Choose the Fidelity

Each step up costs more tokens to make and to change, and gives more control
over how the screen feels:

1. **Markdown with the Mermaid graph**, the written structure itself: the
   things and how they nest, with no layout. Enough when the open question
   is what the things are.
2. **HTML gray-box wireframes**, the default (`resources/wireframes.md`):
   a fixed set of CSS classes, laid out by the browser and checked by a
   script. Cheap to write and to change, but spacing and density are the
   kit's.
3. **SVG gray-box wireframes** (`resources/svg-wireframes.md`): every box
   placed by hand, so spacing, density, overlap, a drag in progress or a
   canvas look exactly as drawn, and the human can judge how the screen
   feels. Several times the tokens, and each change moves coordinates.
4. **A styled HTML mockup with believable data** (`/uxdev`): color, type
   and real content. It starts from the structure the human accepted.

Draw at the lowest step that shows what the human has to decide, and move
up when they ask or when the question is one the lower step can't show.
The human reacts to the wireframes before anything is styled.
