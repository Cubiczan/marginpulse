# Design

## Context

See proposal.md for why. The stress tester in `src/App.jsx` already computes runway and net cash from the slider state, and those results update when a lever moves. Each lever's number is rendered in an `<output>` element. Gross margin on Overview is a fixed trailing-twelve-month figure (33.2%, target 35%), not a function of the sliders. The app is a single React page with no login, and `index.html` loads the Merry Shipmas `/u.js` tag.

## Goals / Non-Goals

**Goals:**

- Put one readable formula note on Overview, next to the KPI row, and the same runway and net cash equations in the stress-tester liquidity panel.
- Make every slider readout follow React state, including the supplier-inflation case of 4 to 9 with runway moving from 14.9 to 13.8 months.
- Keep the numeric model identical to the current expressions.

**Non-Goals:**

- Recomputing the 33.2% gross margin from the monthly chart, or making that card respond to sliders.
- Changing invoice audit, board brief, scenario save, or visual theme beyond the note and the readout element.
- Removing `https://app.merryshipmas.com/u.js`, `PROMPT_WIZARD.md`, `SHELLED_ORIGINAL_README.md`, or `shelled-proof.png`, or adding a login wall.

## Decisions

### Share one coefficient set between the math and the note

Move the runway and net cash expressions into a small module and render the formula text from those same numbers. A hand-copied sentence would drift the next time a coefficient changes.

Alternative: leave the math inline and hard-code the sentence in JSX. Rejected because the note's job is to be trustworthy.

### Replace `<output>` with a plain text node

Chrome keeps an `<output>` element's initial value and does not show later React text updates. That matches the review: runway (plain text) moved from 14.9 to 13.8 while the supplier inflation `<output>` stayed at 4. All five levers use the same element, so all five get a `<span>` bound to state. The span stays inside the `<label>`, and the range input keeps its accessible name.

Alternative: remount `<output>` with a `key`. That hides the bug instead of removing the element that has it.

### Show the note expanded

The note is always visible. A collapsed disclosure would miss the request to see the formula without hunting. Overview places it directly under the KPI row. Stress tester places it in the liquidity panel under the runway metrics. Body copy stays at least 12px and wraps.

### Verify in a real browser

A DOM emulator does not implement the `<output>` value bug, so a unit test there can pass on the broken markup. Unit-test the numeric model in Node, and drive the sliders in Chromium for the readout and the formula note.

## Risks / Trade-offs

- [Note adds height on Overview and Stress tester] → Keep it to three short lines under the figures, not a second page section.
- [Word units change from `45days` to `45 days`] → The number and unit stay in the same readout; the space only makes the unit readable. Percent stays glued (`4%`).
- [Playwright is a new dev dependency] → It is the check that would have caught the stuck readout. Production bundle does not include it.
