# Proposal

## Why

Merry Shipmas peer reviews showed two trust gaps in the live workspace. `@duc-34` could not tell how margins are calculated, and `@rewas` moved Supplier inflation from 4 to 9, watched runway fall from 14.9 to 13.8 months, and still saw 4 beside the slider label.

## What Changes

- Show a concise, readable formula note beside the margin and runway figures explaining gross margin, runway, and net cash from the current model.
- Make every stress-tester slider readout show the value the control is actually on, updating in the same turn as runway and net cash.
- Leave the existing liquidity math, the `/u.js` analytics tag, the Shelled provenance files, and the no-login entry unchanged.

## Capabilities

### New Capabilities

- `margin-formula`: A visible explanation of how gross margin, runway, and net cash are derived, placed next to those metrics.
- `slider-readout`: Stress-tester slider labels that display the current lever value and stay in sync with the model.

### Modified Capabilities

- None. The project has no existing specs.

## Impact

- Stress-tester and overview UI in `src/App.jsx` and `src/App.css`.
- The liquidity formulas stay numerically identical; only their presentation and the slider value display change.
- Browser-level coverage for the supplier-inflation case `@rewas` reported, plus the other sliders.
