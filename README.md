# UI Test Automation Portfolio

End-to-end UI tests for core user interactions, written with Playwright and TypeScript. [Bondar Academy Playground](https://playground.bondaracademy.com/pages/iot-dashboard)

## Current coverage

| Sidebar page | What the tests verify |
| --- | --- |
| Form Layouts | Entered field values across three forms, the checked checkbox, and selected, unselected, and disabled radio states. |
| Datepicker | The input displays the selected date or date range in the expected format. |

## Test design

- The Datepicker page object (Page Object Model) shares calendar actions across both scenarios.
- Form locators are scoped to the relevant form card.
- The `@step` decorator adds named steps to the Playwright report.

## Run locally

Use Node.js LTS with npm and an internet connection to reach the hosted app. Install dependencies and Chromium from the repository root.

```bash
npm ci
npx playwright install chromium
```

Run the Playground tests and open the HTML report.

```bash
npx playwright test form-layouts datepicker
npx playwright show-report
```

## Project structure

- [Test specs](tests/)
- [Page objects](page-objects/)

## GitHub Actions

GitHub Actions runs the full suite on pushes and pull requests to `main` or `master`. The workflow uploads the HTML report as the `playwright-report` artifact with 30-day retention. [Workflow file](.github/workflows/playwright.yml)
