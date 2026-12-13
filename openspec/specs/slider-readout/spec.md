# slider-readout Specification

## Purpose

Keeps each stress-tester lever's displayed value aligned with the slider position and with the runway figure that lever changes.

## Requirements

### Requirement: Current value beside each lever
Each stress-tester slider SHALL show its current value beside its label for revenue shock, supplier inflation, days sales outstanding, days payable outstanding, and headcount change.

#### Scenario: Base case labels
- **WHEN** Stress tester opens on the base case
- **THEN** the readouts show revenue shock 0%, supplier inflation 4%, days sales outstanding 45 days, days payable outstanding 38 days, and headcount 0 people

### Requirement: Readout tracks the slider
Moving a slider SHALL update that lever's readout to the new value in the same update as the runway figure.

#### Scenario: Supplier inflation from 4 to 9
- **WHEN** the user sets supplier inflation from 4 to 9 on the base case
- **THEN** the supplier inflation readout shows 9% and runway shows 13.8 months

#### Scenario: Remaining levers
- **WHEN** the user sets revenue shock to 10, days sales outstanding to 55, days payable outstanding to 48, and headcount change to 5
- **THEN** those readouts show 10%, 55 days, 48 days, and +5 people

#### Scenario: Negative headcount
- **WHEN** the user sets headcount change to -2
- **THEN** the headcount readout shows -2 people
