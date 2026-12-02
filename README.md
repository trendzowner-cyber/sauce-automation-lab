# 🧪 Sauce Automation Lab

A production-grade UI **and** API test automation framework built with [Playwright](https://playwright.dev) + TypeScript — page object model, custom fixtures, cross-browser matrix, CI pipeline, and failure artifacts (trace / screenshot / video).

[![Playwright Tests](https://github.com/trendzowner-cyber/sauce-automation-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/trendzowner-cyber/sauce-automation-lab/actions/workflows/ci.yml)
[![Playwright](https://img.shields.io/badge/Playwright-45ba4b?logo=playwright&logoColor=white)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![MIT License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## What it covers

| Suite | Target | Scope |
|---|---|---|
| `tests/e2e/login.spec.ts` | [saucedemo.com](https://www.saucedemo.com) | Valid / locked / invalid / empty login, logout |
| `tests/e2e/cart.spec.ts` | saucedemo.com | Add to cart, cart badge, remove item, all-products sweep |
| `tests/e2e/checkout.spec.ts` | saucedemo.com | Full purchase happy path + parameterized form validation |
| `tests/e2e/sorting.spec.ts` | saucedemo.com | Sorting by price and name, verified programmatically |
| `tests/api/users.spec.ts` | [reqres.in](https://reqres.in) | GET/POST/PUT/DELETE, 404 handling, pagination, schema checks |
| `tests/api/auth.spec.ts` | reqres.in | Login token, 400 validation, registration |

## Architecture

```
┌──────────────────────────────────────────────────────────┐
│  tests/*.spec.ts     ← thin, readable scenario specs      │
│        │ uses fixtures from fixtures/base.ts              │
│        ▼                                                 │
│  pages/*.ts          ← Page Object Model (locators +      │
│                        single-responsibility page APIs)   │
│        │                                                 │
│  utils/              ← env config & shared test data      │
└──────────────────────────────────────────────────────────┘
   playwright.config.ts ← cross-browser projects, retries,
                          traces/screenshots/video on failure
   .github/workflows/ci.yml ← runs on push, PR & nightly
```

### Design decisions

- **Page Object Model** — selectors live in one place per page; specs read like plain English (`inventoryPage.addProductToCart(...)`).
- **Custom fixtures** (`fixtures/base.ts`) — tests never construct page objects manually. The `app` fixture performs login through the UI once, so specs start from an authenticated state. The `api` fixture hands over a disposed, pre-configured `APIRequestContext`.
- **Tag-based execution** — `@smoke` for critical paths, `@regression` for the rest: `npm run test:smoke`.
- **CI-tuned config** — retries + single worker in CI, `forbidOnly` guard against accidental `.only`, artifacts uploaded on every run.
- **Failure forensics** — trace, screenshot and video captured automatically on failure; `npx playwright show-trace` replays the exact DOM at each step.

## Quick start

```bash
npm ci
npx playwright install
npm test                # full suite, all browsers
npm run test:chromium   # fastest local loop
npm run test:ui         # interactive UI mode (great for debugging)
npm run report          # open the HTML report
```

### Handy commands

| Command | What it does |
|---|---|
| `npm run test:smoke` | Critical-path tests only |
| `npm run test:api` | API suite only |
| `npm run test:e2e` | Browser suite only |
| `npm run test:headed` | Watch the browser |
| `npm run typecheck` | Strict TypeScript check |

## CI

GitHub Actions runs the suite on every push and pull request to `main`, plus a nightly smoke run. Reports and failure traces are uploaded as artifacts. See [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Test targets

- **UI:** [saucedemo.com](https://www.saucedemo.com) — a public e-commerce demo site with intentionally built-in test users (`standard_user`, `locked_out_user`, `problem_user`, password `secret_sauce`).
- **API:** [reqres.in](https://reqres.in) — a hosted REST API purpose-built for automation practice.

## Configuration

Copy `.env.example` to `.env` to override targets or demo accounts. Everything defaults sanely — no config needed to run.

## License

MIT — use it, fork it, learn from it.
