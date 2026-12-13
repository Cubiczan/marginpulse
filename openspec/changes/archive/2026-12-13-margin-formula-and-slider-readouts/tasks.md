# Tasks

## 1. Shared liquidity model

- [x] 1.1 Move the existing runway and net cash math into `src/liquidity.js` and verify `node --test src/liquidity.test.js` reports 14.9 months at supplier inflation 4 and 13.8 months at supplier inflation 9
- [x] 1.2 Build the formula sentences from those same coefficients and verify the unit test matches the gross-margin sentence (gross profit divided by revenue, 33.2%, 35% target, sliders do not change it) and the runway and net cash equations

## 2. Formula note and slider readouts

- [x] 2.1 Show the formula note under the Overview KPI row and in the stress-tester liquidity panel, and verify the Playwright checks see both equations in each place without an extra click
- [x] 2.2 Replace every slider `<output>` with a state-bound readout and verify the Playwright checks: base labels (0%, 4%, 45 days, 38 days, 0 people), supplier inflation 4 to 9 shows 9% and 13.8 months of runway, the other levers show 10%, 55 days, 48 days, and +5 people, and headcount -2 shows -2 people
- [x] 2.3 Keep formula text at least 12px and wrapping, and verify the 390px-wide Playwright check

## 3. Integration

- [x] 3.1 Run `npm test` and `npm run build`, and verify both succeed, `index.html` still loads `https://app.merryshipmas.com/u.js`, and `PROMPT_WIZARD.md`, `SHELLED_ORIGINAL_README.md`, and `shelled-proof.png` are still in the repo

## Workflow follow-up

- Archive the change so the delta specs merge into `openspec/specs/` once implementation and verification are done.
