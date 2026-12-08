# Holiday Entitlement Project

# Introduction

This is the automated test framework for the https://www.gov.uk/calculate-your-holiday-entitlement project for my assesment. The framework is designed to validate the critical user journey.

This Framwwork is built using Typescript, Playwright and cucumber with page object model and data driven approach. My aim was to keep the framework simple, resuable and scalable.

# Technolnogy Used

* Typescript
* Playwright
* Cucumber
* Node.JS

# Framework Structure 
src/
├── test/
│   ├── data
│   ├── features/
│   │   ├── irregularHolidayEntitlement.feature
│   │   └── login.feature
│   │   └── regularHolidayEntitlement.feature
│   ├── pages/
│   │   ├── base.ts
│   │   ├── homePage.ts
│   │   └── loginPage.ts
│   │   ├── irregularHoldayEntitlementPage.ts
│   │   └── regularHolidayEntitlemetPage.ts
│   ├── step-defenitions/
│   │   ├── irregularHolidayEntitlement.steps.ts
│   │   ├── login.steps.ts
│   │   └── regularHolidayEntitlement.steps.ts
│   
│
└── hooks.ts       
├── .env
├── CustomWorlds.ts
├── .gitignore
├── cucumber.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md


* `features/` contains Gherkin-based test scenarios
* `pages/` contains Page Object Model classes
* `steps/` contains step definitions for feature files
* `utils/` includes support utilities like hooks
* `reports/` holds generated test reports

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repo-url>
```

### 2. Install Dependencies

```bash
# To install dependencies
npm install

# To clean and install dependencies
npm ci
```

#To Run the test - Below command will run all the tests with the tag added in cucumber.json file

npx cucumber-js or npm run test
```

### Run Tests by Tag


npx cucumber-js --tags "@Regression"  
```

## Test Reports

Playwright and Cucumber can generate detailed HTML reports.

To generate reports:

```bash
npx cucumber-js --format html:reports/cucumber-report.html

npm run generate-report

Reports will be available in the `reports/` directory.

# Logs,Screenshots and videos of failed tests are captured and added to test reports






