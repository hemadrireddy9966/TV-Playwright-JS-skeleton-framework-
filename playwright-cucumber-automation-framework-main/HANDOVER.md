# Translate.Video Automation Framework - Handoff Guide

This guide is written for the new team member taking over the project.

## 1. Project Overview

- Playwright + Cucumber BDD framework
- Feature files living in `features/`
- Step definitions in `step_definitions/`
- Page Objects in `pages/`
- Object handler in `objectCache/objectHandler.js`
- Hooks in `hooks/hooks.js`
- Browser `page` object created in `utils/world.js`
- Configs in `config/testConfig.json` and `config/categories.json`
- Reports: `allure-results/` + `cucumber-report/`

## 2. Confirm folder contents

- `features/signin.feature` (completed end-to-end sign-in and signout)
- `pages/LoginPage.js` (email ➜ OTP ➜ dashboard ➜ logout)
- `step_definitions/signinSteps.js` (scenario implementation)
- `objectCache/objectHandler.js` (`auth.signup_in` shortcut for login pages)
- `hooks/hooks.js` (lifecycle hooks + logging)
- `utils/world.js` (browser-context-page initialization)

## 3. Dependencies and setup

1. `npm install`
2. `npx playwright install`
3. verify `package.json` scripts and `config/testConfig.json`

## 4. How to run the tests

### Run full Cucumber suite
`npm run test:cucumber`

### Run Playwright suite
`npm run test:playwright`

### Run only sign-in feature
`npx cucumber-js features/signin.feature`

### Run sign-in tag
`npx cucumber-js --tags @signin`

### Run smoke tests
`npx cucumber-js --tags @smoke`

### Specific scenario by line number
`npx cucumber-js features/signin.feature:<lineNumber>`

### Dry run (no execution)
`npx cucumber-js --dry-run`

### HTML report generation
`npx cucumber-js --format html:reports/cucumber.html`

### JSON report generation
`npx cucumber-js --format json:cucumber-report/cucumber_report.json`

## 5. Allure reporting

1. `npm install -g allure-commandline`
2. generate: `allure generate allure-results --clean --output allure-report`
3. open: `allure open allure-report`
4. one-shot: `allure serve allure-results`

## 6. What is covered in `signin.feature`

- `Given I navigate to Translate.Video sign-in page`
- `When I enter my email address`
- `And I receive an OTP on my email`
- `And I enter the OTP code`
- `Then I should be logged in and see the dashboard and then signout from the application`

## 7. Required reviewer actions on takeover

- Confirm URL and credentials in `config/testConfig.json`
- Confirm OTP flow selectors in `pages/LoginPage.js`
- Add a production-level OTP fetch method (e.g., mailbox API or DB) in place of static config OTP
- Add more feature files under `features/` with tags like `@signin`, `@smoke`, `@regression`
- Ensure `cucumber.js` profile definitions match your CI job

## 8. CI / Docker (recommended)
- Use `Dockerfile` sample from README
- Add a CI pipeline to run `npm install`, `npx playwright install`, and `npm run test:cucumber`
- Publish Allure artifacts from `allure-report`
