# playwright-framework

End-to-end test automation framework built with Playwright and TypeScript, with CI on GitHub Actions.

## Features

- [x] Playwright + TypeScript project setup
- [x] CI on every push and pull request (GitHub Actions)
- [x] Fixtures and page objects
- [x] Linting and type checking
- [x] API testing and network mocking
- [x] Authentication with reusable storage state
- [ ] Sharded runs with a merged report
- [ ] Visual and accessibility checks
- [ ] AI-assisted test generation and maintenance

## Tech stack

- Playwright Test (`@playwright/test`)
- TypeScript
- Node.js (version pinned in `.nvmrc`)
- GitHub Actions

## Prerequisites

- Git
- Node.js, installed with [nvm](https://github.com/nvm-sh/nvm)

## Setup

```bash
nvm install
nvm use
npm ci
npx playwright install
```

## Configuration

Settings are read from a `.env` file. Create it from the example:

```bash
cp .env.example .env
```

`BASE_URL` is optional. It defaults to `https://www.saucedemo.com`.

Set `STANDARD_USER_PASSWORD` and `VISUAL_USER_PASSWORD` in `.env`. In CI they come from repository secrets.

## Run tests

```bash
npx playwright test                    # all tests, all browsers
npx playwright test --ui               # interactive UI mode
npx playwright test --project=chromium # one browser only
npx playwright test --project=api      # API tests only, no browser
npm run test:internal                  # tests that do not use third-party sites
npm run test:external                  # tests that use third-party test pages
npm run test:smoke                     # critical checks only
npm run test:regression                # full regression suite
npx playwright show-report             # open the last HTML report
```

The tests log in once per user before the run and reuse the saved login.

Pull requests run the internal tests. The external tests run daily in a separate workflow and can also be started manually.

Test reports are written to playwright-report/ (HTML) and reports/junit.xml (JUnit).

### Code quality

```bash
npm run lint                           # Check code style and common mistakes (for example, a missing await)
npm run typecheck                      # Check TypeScript types without building
```

A pre-commit hook runs ESLint on staged files and the type check before each commit.

## Project structure

- `tests/` test specs
- `playwright.config.ts` Playwright configuration
- `.github/workflows/playwright.yml` CI workflow

## License

MIT