# Playwright LambdaTest Certification

[![Open in Gitpod](https://gitpod.io/button/open-in-gitpod.svg)](https://gitpod.io/#https://github.com/BaluBandi/playwright-lambdatest-certification)

This repository contains Playwright tests for the LambdaTest certification assignment, implementing three test scenarios with parallel execution on multiple browser/OS combinations using TypeScript and Page Object Model pattern.

## LambdaTest Test IDs

**Test ID 1 (Chrome): DA-WIN-2883749-1763020676932230685WFK**
- Playwright certification tests executing 3 scenarios on Chrome Windows 10
- Parallel execution with network logs, video recording, screenshots, and console logs enabled

**Test ID 2 (Edge): DA-WIN-2883749-1763020738077780035LSC**
- Playwright certification tests executing 3 scenarios on Microsoft Edge Windows 10
- Parallel execution with network logs, video recording, screenshots, and console logs enabled

## Test Scenarios

### Scenario 1: Simple Form Demo
- Navigate to LambdaTest Selenium Playground
- Test simple form input and validation
- **Locators Used**: ID selectors (`#user-message`, `#showInput`), text locators (`text=Simple Form Demo`)

### Scenario 2: Drag & Drop Sliders  
- Test slider interaction and value validation
- **Locators Used**: Attribute selectors (`input[type="range"]`), ID selectors (`#rangeSuccess`), href selectors

### Scenario 3: Input Form Submit
- Test form validation and submission
- **Locators Used**: ID selectors, name attributes (`select[name="country"]`), class selectors (`.success-msg`), complex CSS selectors (`button.selenium_btn[type="submit"]`)

## Setup Instructions

### Gitpod Development (Recommended)

1. **Open in Gitpod**
   - Click the Gitpod button or visit: `https://gitpod.io/#https://github.com/BaluBandi/playwright-lambdatest-certification`
   - Dependencies will be automatically installed

2. **Set LambdaTest credentials**
   ```bash
   export LT_USERNAME=your_lambdatest_username
   export LT_ACCESS_KEY=your_lambdatest_access_key
   ```

3. **Run tests on LambdaTest Cloud**
   ```bash
   set LT_USERNAME=your_lambdatest_username
   set LT_ACCESS_KEY=your_lambdatest_access_key
   npm test
   ```

4. **Run tests locally (optional)**
   ```bash
   npm run test:local
   ```

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/BaluBandi/playwright-lambdatest-certification.git
   cd playwright-lambdatest-certification
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set LambdaTest credentials**
   ```bash
   # Windows
   set LT_USERNAME=your_lambdatest_username
   set LT_ACCESS_KEY=your_lambdatest_access_key
   
   # Linux/Mac
   export LT_USERNAME=your_lambdatest_username
   export LT_ACCESS_KEY=your_lambdatest_access_key
   ```

4. **Run tests**
   ```bash
   set LT_USERNAME=your_lambdatest_username
   set LT_ACCESS_KEY=your_lambdatest_access_key
   npm test                # LambdaTest Cloud
   npm run test:local      # Local browsers
   ```

## Configuration

- **Parallel Execution**: Tests run on Chrome (Windows 10) and Edge (Windows 10)
- **Capabilities**: Network logs, video recording, screenshots, and console logs enabled
- **Locators Used**: 6+ different locator strategies (ID, text, CSS, attribute, class, complex selectors)
- **Architecture**: Page Object Model with Fixtures pattern

## Project Structure

```
├── fixtures/
│   └── index.ts                        # Test fixtures for dependency injection
├── pages/
│   ├── HomePage.ts                     # Home page object
│   ├── SimpleFormPage.ts               # Simple form page object
│   ├── DragDropSlidersPage.ts          # Drag & drop sliders page object
│   └── InputFormPage.ts                # Input form page object
├── tests/
│   ├── scenario1-simple-form.spec.ts   # Scenario 1 test
│   ├── scenario2-drag-drop-sliders.spec.ts # Scenario 2 test
│   └── scenario3-input-form.spec.ts    # Scenario 3 test
├── data/
│   └── locators.json                   # Centralized locator definitions
├── playwright.config.ts                # LambdaTest cloud configuration
├── playwright.local.config.ts          # Local browser configuration
├── package.json                        # Dependencies and scripts
├── .gitpod.yml                         # Gitpod configuration
├── .env                                # Environment variables
└── README.md                           # This file
```

## LambdaTest Integration

The tests are configured to run on LambdaTest cloud platform with:
- **Browser 1**: Chrome latest on Windows 10
- **Browser 2**: Microsoft Edge latest on Windows 10
- **Features**: Network logs, video recording, screenshots, console logs
- **Parallel execution**: 2 workers for faster test completion
- **Capabilities**: All logging and recording features enabled via LT:Options

## Test Execution & Results

After running tests on LambdaTest Cloud:
1. Check the console output for Test IDs
2. Visit [LambdaTest Dashboard](https://automation.lambdatest.com/) to view:
   - Test execution videos
   - Screenshots of each step
   - Network logs and console logs
   - Detailed test reports

## Locator Strategies Used

1. **Text Locators**: `text=Simple Form Demo`
2. **ID Selectors**: `#user-message`, `#showInput`, `#name`
3. **CSS Attribute Selectors**: `input[type="range"]`, `select[name="country"]`
4. **Class Selectors**: `.success-msg`
5. **Complex CSS Selectors**: `button.selenium_btn[type="submit"]`
6. **Href Attribute Selectors**: `a[href="..."]`

## Features

- ✅ TypeScript implementation
- ✅ Page Object Model pattern
- ✅ Fixtures for dependency injection
- ✅ Parallel execution on multiple browsers
- ✅ Network logs, video, screenshots, console logs enabled
- ✅ Multiple locator strategies (6+ types)
- ✅ Gitpod ready configuration
- ✅ Both cloud and local execution support

## Notes

- Tests use 6+ different locator strategies as required
- All capabilities are configured for comprehensive logging and recording
