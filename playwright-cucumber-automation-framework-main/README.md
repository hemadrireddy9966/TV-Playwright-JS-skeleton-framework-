# Translate.Video Sign-In Automation Framework

This project is a Playwright + Cucumber automation framework focused on the `translate.video` email OTP sign-in flow.

The current working scenario covers:

- Navigate to the Translate.Video sign-in page
- Enter email
- Handle the OTP step
- Reach the dashboard
- Sign out from the application

## Current Stack

- Playwright for browser automation
- Cucumber.js for BDD execution
- Page Object Model for UI actions
- Allure and Cucumber HTML reporting

## Actual Project Structure

```text
config/
  testConfig.json          # URL, browser, email, OTP and other runtime data
  categories.json          # Allure categories/config support
features/
  signin.feature           # Main sign-in scenario
hooks/
  hooks.js                 # Before/After hooks, screenshots, traces, reporting setup
objectCache/
  objectHandler.js         # Page object holder used by step definitions
pages/
  LoginPage.js             # Email, OTP, dashboard, and logout actions
step_definitions/
  signinSteps.js           # Cucumber step implementations
utils/
  world.js                 # Browser/context/page initialization
  logger.js                # Scenario logging helper
cucumber.js                # Cucumber configuration
generateReport.js          # Builds HTML report from Cucumber JSON
package.json               # Scripts and dependencies
HANDOVER.md                # Quick project handoff notes
```

## What Is Working Now

The main automated scenario is:

- [features/signin.feature](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/features/signin.feature)

The main implementation files are:

- [step_definitions/signinSteps.js](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/step_definitions/signinSteps.js)
- [pages/LoginPage.js](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/pages/LoginPage.js)
- [hooks/hooks.js](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/hooks/hooks.js)
- [utils/world.js](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/utils/world.js)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npx playwright install
```

## Configuration

Update [config/testConfig.json](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/config/testConfig.json) before running tests.

Current important fields:

- `browserType`
- `headless`
- `url`
- `email`
- `otp`

Notes:

- `password` exists in config, but the current login scenario is OTP-based.
- `mailinatorUrl` and `paths.videoSample` are placeholder values for possible future extensions.
- If the UI changes, update selectors in [pages/LoginPage.js](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/pages/LoginPage.js).

## Running Tests

Run the main suite:

```bash
npm run test:cucumber
```

Run the sign-in feature directly:

```bash
cmd /c npx cucumber-js features/signin.feature
```

Run by tag:

```bash
cmd /c npx cucumber-js --tags @signin
```

Dry run to validate step bindings:

```bash
cmd /c npx cucumber-js --dry-run
```

PowerShell note:

- If `npx` is blocked by execution policy in PowerShell, use `cmd /c npx ...` as shown above.

## Reporting

### Cucumber Report

- JSON: `cucumber-report/cucumber_report.json`
- HTML: `cucumber-report/cucumber_report.html`

The HTML report is generated through:

- [generateReport.js](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/generateReport.js)

### Allure Report

Test execution writes output to:

- `allure-results/`

Generate the report:

```bash
allure generate allure-results --clean --output allure-report
```

Open the report:

```bash
allure open allure-report
```

Or serve directly:

```bash
allure serve allure-results
```

## Important Notes

- This repository is no longer a generic starter template; it is currently tailored to the Translate.Video sign-in use case.
- The primary execution path is Cucumber-based. `playwright.config.js` is present in the repo, but the working login flow runs through Cucumber hooks and step definitions.
- OTP handling is still static/manual in the current implementation. A real mailbox/API-based OTP fetch can be added later.

## License

This project is licensed under the MIT License. See [LICENSE](/c:/Users/ThokalaHemadri/Test_Automation_learnings/Translate-video-test-automation/playwright-cucumber-automation-framework-main/LICENSE).
