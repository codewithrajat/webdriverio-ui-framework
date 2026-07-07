# WebDriverIO UI Automation Framework

An end-to-end UI test framework built with **WebDriverIO (v9)** and **TypeScript**,
following the **Page Object Model**. It automates the [Swag Labs](https://www.saucedemo.com)
demo e-commerce app — login, product listing, cart, and a full checkout flow — and runs
headless in CI on **GitHub Actions**.

## Highlights

- **Page Object Model** — every page (`login`, `inventory`, `cart`, `checkout`) is a
  typed class exposing element getters and intent-level methods, keeping specs readable
  and selectors in one place.
- **TypeScript throughout**, with a shared `Page` base class.
- **Built-in assertions** via `expect-webdriverio` (auto-retrying, e.g. `toHaveText`,
  `toBeElementsArrayOfSize`, `toHaveUrl`).
- **Data-driven users** — Swag Labs accounts centralized in `test/data/users.ts`.
- **Coverage** — positive/negative login, inventory rendering, cart badge, price
  sorting, and a chained login→cart→checkout→confirmation lifecycle.
- **Headless + parallel** — Chrome headless with `maxInstances` parallelism; toggle a
  visible browser with `npm run test:headed`.
- **CI-ready** — GitHub Actions workflow provisions Chrome and runs the suite on every
  push/PR.

## Tech stack

| Concern        | Tool                       |
| -------------- | -------------------------- |
| Runner         | WebDriverIO 9              |
| Language       | TypeScript 5               |
| Test framework | Mocha                      |
| Assertions     | expect-webdriverio         |
| Reporter       | @wdio/spec-reporter        |
| CI             | GitHub Actions             |

## Project structure

```
webdriverio-ui-framework/
├── wdio.conf.ts
├── tsconfig.json
├── .github/workflows/ci.yml
└── test/
    ├── data/users.ts
    ├── pageobjects/
    │   ├── page.ts            # base page
    │   ├── login.page.ts
    │   ├── inventory.page.ts
    │   ├── cart.page.ts
    │   └── checkout.page.ts
    └── specs/
        ├── login.spec.ts
        ├── inventory.spec.ts
        └── checkout.spec.ts   # end-to-end purchase flow
```

## Getting started

### Prerequisites

- Node.js 18+
- Google Chrome (WebDriverIO v9 auto-manages the matching driver)

### Install & run

```bash
npm install

# Run the whole suite (headless)
npm test

# Watch it in a real browser
npm run test:headed

# Run a single spec
npm run test:login
```

## Test coverage

| Spec                | Scenarios                                                      |
| ------------------- | ------------------------------------------------------------- |
| `login.spec.ts`     | standard user logs in; locked-out user blocked; invalid creds rejected |
| `inventory.spec.ts` | all 6 products render; cart badge increments; price sort low→high |
| `checkout.spec.ts`  | full flow: login → add items → cart → checkout → order confirmed |

## Notes

Built on modern WebDriverIO v9 (native TypeScript config, automatic driver management,
`expect-webdriverio` assertions) — the current evolution of the WDIO stack.
