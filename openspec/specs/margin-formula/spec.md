# margin-formula Specification

## Purpose

Explains how MarginPulse turns revenue, cost, and the stress-test levers into the gross margin, runway, and net cash figures a user sees.

## Requirements

### Requirement: Overview formula note
The overview SHALL show a formula note next to the gross margin and runway metrics as soon as the workspace loads, without another view and without a click to reveal it.

#### Scenario: Gross margin explanation on first load
- **WHEN** the workspace opens on Overview
- **THEN** a formula note is visible that states gross margin equals gross profit divided by revenue, names the trailing 12-month result as 33.2% against a 35% target, and states that this margin does not change when the stress-test sliders move

#### Scenario: Runway and net cash equations on first load
- **WHEN** the workspace opens on Overview
- **THEN** the formula note states runway in months as max(4.2, 15.8 - 0.055 × revenue shock - 0.22 × supplier inflation - 0.045 × DSO days above 45 + 0.035 × DPO days above 38 - 0.1 × headcount) and net cash in millions as 1.84 - 0.018 × revenue shock - 0.024 × supplier inflation - 0.075 × headcount

### Requirement: Formula note beside live runway
The stress tester SHALL show that same runway formula and net cash formula in the liquidity panel, next to the runway result, without an extra click.

#### Scenario: Stress tester open
- **WHEN** the user opens Stress tester
- **THEN** the runway formula and the net cash formula are visible in the same panel as the runway months figure

### Requirement: Readable formula text
Formula note text SHALL be at least 12px and SHALL wrap inside its panel on a narrow viewport.

#### Scenario: Narrow overview
- **WHEN** Overview is shown at a 390px-wide viewport
- **THEN** the formula note is visible, its text is at least 12px, and the note does not extend past the width of the page
