# CyberSentinel
### Mutation Testing and Test Suite Effectiveness Using Stryker Mutator

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Testing](https://img.shields.io/badge/Testing-Jest-green)
![Mutation Testing](https://img.shields.io/badge/Mutation%20Testing-Stryker-blue)
![Mutation Score](https://img.shields.io/badge/Mutation%20Score-100%25-brightgreen)
![Code Coverage](https://img.shields.io/badge/Code%20Coverage-100%25-brightgreen)

## 1. Project Overview

CyberSentinel is a sample cybersecurity incident management and risk assessment application developed as part of the **Software Quality Engineering Lab (SE343L)** open-ended lab assignment.

The project demonstrates how mutation testing can be used to evaluate and improve the effectiveness of an automated test suite.

It uses **Jest** for unit testing and **Stryker Mutator** for mutation testing. The project initially exposed weaknesses in the test suite, which were addressed by improving test cases and expanding testing across four modules.

The final testing results achieved:

- 54 passing automated tests.
- 100% statement coverage.
- 100% branch coverage.
- 100% function coverage.
- 100% line coverage.
- 100% mutation score, with all 175 generated mutants killed.

## 2. Project Objectives

- Understand mutation testing and its importance in software quality engineering.
- Configure Stryker Mutator with Jest.
- Generate and execute code mutants.
- Identify killed, survived, and uncovered mutants.
- Analyze weaknesses in the initial test suite.
- Improve test cases to detect introduced code changes.
- Measure mutation score and code coverage.
- Compare traditional code coverage with mutation testing.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript | Application implementation |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Jest | Unit testing framework |
| Stryker Mutator | Mutation testing |
| Git | Version control |
| GitHub | Source-code hosting |
| Visual Studio Code | Development environment |

## 4. Project Modules

CyberSentinel contains four main modules.

### 4.1 Incident Management (`incident.js`)

Responsible for:
- Validating incident information.
- Checking incident title and description.
- Validating severity and source.
- Creating valid incidents with an initial open status.

### 4.2 Risk Engine (`riskEngine.js`)

Calculates a risk score based on incident severity.

| Severity | Score | Risk Level |
|---|---:|---|
| Low | 25 | Low |
| Medium | 50 | Medium |
| High | 75 | High |
| Critical | 100 | Critical |

### 4.3 Response Manager (`responseManager.js`)

Manages incident status transitions.

Supported transitions:

```text
Open
  |
  v
Investigating
  |
  v
Contained
  |
  v
Resolved
```

Invalid actions and unsupported status transitions are rejected.

### 4.4 Access Control (`accessControl.js`)

Implements role-based permission checking for:

- **Admin:** View, create, update, and delete.
- **Analyst:** View, create, and update.
- **Viewer:** View only.

## 5. Project Structure

```text
SQE-Mutation-Lab/
│
├── src/
│   ├── incident.js
│   ├── riskEngine.js
│   ├── responseManager.js
│   └── accessControl.js
│
├── tests/
│   ├── incident.test.js
│   ├── riskEngine.test.js
│   ├── responseManager.test.js
│   └── accessControl.test.js
│
├── reports/
│   └── mutation/
│       └── mutation.html
│
├── coverage/
│   └── lcov-report/
│       └── index.html
│
├── package.json
├── package-lock.json
├── stryker.config.json
├── .gitignore
└── README.md
```

*The coverage and mutation report folders are generated after running the respective testing commands.*

## 6. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- Git (optional, for repository operations)

Verify the installations:

```cmd
node -v
npm -v
```

### Step 1: Clone the Repository

```cmd
git clone https://github.com/muqadasilyas/CyberSentinel.git
```

Navigate to the project directory:

```cmd
cd CyberSentinel
```

### Step 2: Install Dependencies

```cmd
npm install
```

## 7. Running Automated Tests

The project uses Jest to execute automated unit tests.

Run all test suites:

```cmd
npm test
```

Expected final results:

```text
Test Suites: 4 passed, 4 total
Tests:       54 passed, 54 total
Snapshots:   0 total
```

### Run Code Coverage

Execute:

```cmd
npm test -- --coverage
```

The command generates a coverage summary and an HTML report.

Expected final coverage:

| Metric | Coverage |
|---|---:|
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

To open the HTML report on Windows:

```cmd
start coverage\lcov-report\index.html
```

## 8. Running Mutation Testing

The project uses Stryker Mutator to introduce artificial changes into the source code and evaluate whether the Jest test suite detects them.

Run mutation testing:

```cmd
npx stryker run stryker.config.json
```

The Stryker configuration targets:

- `src/incident.js`
- `src/riskEngine.js`
- `src/responseManager.js`
- `src/accessControl.js`

The generated HTML report is saved at:

```text
reports/mutation/mutation.html
```

Open the report on Windows:

```cmd
start reports\mutation\mutation.html
```

## 9. Mutation Testing Results

### Initial Results

The initial mutation testing experiment was performed on the incident management module.

| Metric | Result |
|---|---:|
| Total Mutants | 74 |
| Killed | 43 |
| Survived | 19 |
| No Coverage | 12 |
| Mutation Score | 58.11% |
| Covered Mutation Score | 69.35% |

These results revealed weaknesses in the initial test suite. Additional test cases were introduced to improve its effectiveness.

### Final Results

After improving the test suite and including all four modules, the final mutation testing execution produced:

| Module | Total Mutants | Killed | Survived | Mutation Score |
|---|---:|---:|---:|---:|
| Incident Management | 74 | 74 | 0 | 100% |
| Risk Engine | 40 | 40 | 0 | 100% |
| Response Manager | 30 | 30 | 0 | 100% |
| Access Control | 31 | 31 | 0 | 100% |
| **Total** | **175** | **175** | **0** | **100%** |

Additional final results:

- Timed-out mutants: 0
- Uncovered mutants: 0
- Mutation errors: 0
- Surviving mutants: 0

The final mutation score was 100%.

## 10. Code Coverage vs. Mutation Testing

Code coverage measures how much of the source code is executed during testing.

Mutation testing evaluates whether the test suite can detect artificial changes introduced into the source code.

Both techniques were applied in CyberSentinel.

| Code Coverage | Mutation Testing |
|---|---|
| Measures code execution. | Measures test effectiveness against code changes. |
| Reports statements, branches, functions, and lines. | Reports killed and surviving mutants. |
| Does not guarantee effective assertions. | Evaluates whether tests detect introduced changes. |

Using both techniques provides a broader evaluation of software testing quality.

## 11. Key Software Quality Engineering Practices

The following SQE practices were applied:

1. **Unit Testing:** Each module was tested independently.
2. **Automated Testing:** Jest executed the test suites automatically.
3. **Mutation Testing:** Stryker generated mutants to evaluate test effectiveness.
4. **Positive Testing:** Valid inputs and expected operations were tested.
5. **Negative Testing:** Invalid inputs, actions, roles, and transitions were tested.
6. **Boundary-Value Testing:** Description-length boundaries and other input conditions were tested.
7. **Code Coverage Analysis:** Statement, branch, function, and line coverage were measured.
8. **Test Suite Improvement:** Additional test cases were introduced after analyzing initial mutation results.

## 12. Key Outcomes

The project successfully demonstrated the use of mutation testing for evaluating automated test suites.

Final outcomes:

- Four application modules implemented and tested.
- Four Jest test suites executed successfully.
- 54 automated tests passed.
- 175 generated mutants killed.
- 100% final mutation score.
- 100% coverage across all four coverage metrics.

A 100% score does not guarantee that software is completely free of defects. It indicates that the test suite detected all mutants generated in this particular experiment.

## 13. Future Scope

Possible future improvements include:

- Adding more incident management features.
- Developing integration and API tests.
- Automating testing through a CI/CD pipeline.
- Adding regression testing.
- Testing more complex application scenarios.
- Maintaining mutation score thresholds in future development.

## 14. AI Assistance

AI assistance was used during the learning and development process for understanding mutation testing concepts, configuring testing tools, designing additional test cases, interpreting results, and organizing technical documentation.

The implementation and execution of the project were verified through the student's development environment and testing tools.

## 15. References

1. Stryker Mutator Documentation: https://stryker-mutator.io/
2. Jest Documentation: https://jestjs.io/docs/getting-started
3. Node.js Documentation: https://nodejs.org/docs/latest/api/
4. npm Documentation: https://docs.npmjs.com/

---

**Course:** Software Quality Engineering Lab (SE343L)  
**Institution:** NASTP Institute of Information Technology, Lahore  
**Project:** CyberSentinel – Mutation Testing and Test Suite Effectiveness
