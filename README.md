# Playwright BDD Test Automation Project

This project sets up test automation using Behavior-Driven Development (BDD) with Cucumber and Playwright.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests: `npm test`
- Run tests in headed mode: `npm run test:headed`
- Debug tests: `npm run test:debug`

## Project Structure

- `features/`: Contains Gherkin feature files
- `features/step_definitions/`: Contains step definition files
- `features/support/`: Contains world and hook files
- `cucumber.js`: Cucumber configuration

## Writing Tests

1. Create feature files in `features/` directory using Gherkin syntax
2. Implement step definitions in `features/step_definitions/`
3. Use the CustomWorld class in `features/support/world.js` to manage browser and page instances

# Run tests and generate reports
npm test

# Run tests and automatically open HTML report
npm run test:report

# View reports manually
start reports/cucumber-report.html  # Windows
open reports/cucumber-report.html   # macOS
xdg-open reports/cucumber-report.html  # Linux