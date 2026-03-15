---
name: screenshot-to-frontend
description: Recreate a frontend UI from a screenshot with high visual fidelity. Use when given a screenshot of a web or mobile UI and asked to turn it into working frontend code. Focus on pixel-accurate structure, spacing, typography, color extraction, and component reconstruction.
---

# Screenshot to Frontend

Turn a screenshot into working frontend code with strong visual fidelity.

## Workflow
1. Inspect the screenshot carefully.
2. Identify layout regions, component hierarchy, spacing rhythm, and responsive behavior.
3. Extract visible design tokens:
   - colors
   - typography scale
   - spacing
   - border radius
   - shadows
   - gradients
4. Rebuild the UI in code using the target stack.
5. Match the screenshot first; improve implementation quality second.
6. If interactions are implied, implement reasonable defaults for hover/pressed/responsive behavior.

## Prompt pattern
Use a prompt in this style:
- Act as a world-class frontend/mobile UI engineer.
- Recreate the design with pixel-perfect accuracy.
- Extract exact HEX colors from the image.
- Match typography, spacing, padding, margins, border radius.
- Rebuild exact layout structure.
- Copy shadows, gradients, and background colors.
- Match icon sizes and placement.
- Recreate navigation bars and repeated components consistently.
- Add interaction logic where obvious (pressed states, scrolling, responsive layout).

## Required output qualities
- production-ready UI code
- strong visual fidelity
- reusable components where repeated patterns exist
- responsive enough to hold the same design language on smaller screens
- no unnecessary architecture bloat

## References
- Read `references/checklist.md`
- Read `references/prompt-template.md`

## Deterministic helper
- use `scripts/extract_ui_spec.py` to stamp a UI reconstruction checklist before coding.