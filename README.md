# Vamsi Krishna Chandaluri

**Senior Full-Stack Engineer · React · TypeScript · Node.js · NestJS · PostgreSQL**

[Portfolio](https://buildora.work/) · [LinkedIn](https://www.linkedin.com/in/vamsikrishnachandaluri/) · [LeetCode](https://leetcode.com/u/cvamsik99/) · [Email](mailto:cvamsik99@gmail.com)

5+ years shipping enterprise web platforms and tenant-safe, failure-aware SaaS systems across React, TypeScript, Node.js, NestJS, and PostgreSQL, with a focus on executable CI verification, Row-Level Security, and recoverable background jobs.

## How many requests does one AI call send?

If an SDK and its wrapper each allow three attempts, one rate-limited call can make nine requests. [RetryProbe](https://github.com/CVamsi27/retryprobe) measures sends at a mock transport. The [two offline tests](https://github.com/CVamsi27/CVamsi27/blob/main/examples/retry-budget.test.mjs) reproduce that failure and check that a single retry owner still recovers from a 503.

From a clone of this repository, use Node 22 or newer. The tests need no provider credentials.

```sh
npm install --no-save --no-package-lock --ignore-scripts @veillelabs/retryprobe@0.1.0-alpha.1
node --test examples/retry-budget.test.mjs
```

## Open Source & Engineering Proof

| Project | Focus | Stack |
| :--- | :--- | :--- |
| [SunsetScan](https://github.com/CVamsi27/sunsetscan) | AST scanner & SARIF 2.1.0 CI baseline for JS/TS third-party API sunsets and retired LLM model IDs | TypeScript, TSC Compiler API, Node 24/26 |
| [ClaimGuard](https://github.com/CVamsi27/claimguard) | Zero-dependency CLI/library and audit console catching unauthorized refund/action promises & policy breaches in AI support transcripts | TypeScript, Node 24, Hono, SQLite, React |
| [RLS Rehearsal](https://github.com/CVamsi27/rls-rehearsal) | Executable NestJS/PostgreSQL Row-Level Security harness, CLI & GitHub Action failing CI on cross-tenant leaks | NestJS, PostgreSQL, Prisma, GitHub Actions |
| [Retryglass (archived)](https://github.com/CVamsi27/retryglass) | BullMQ crash-point sweep turning duplicate vs. lost same-job side effects into reproducible Vitest cases | TypeScript, BullMQ, Redis, Vitest |
| [Deployproof](https://github.com/CVamsi27/deployproof) | Zero-Docker Node/pnpm deployment verifier using Node File Trace to catch missing runtime assets & symlink escapes | Node.js, pnpm, Node File Trace |
| [Docita](https://github.com/CVamsi27/docita) | Independently built multi-tenant healthcare SaaS across scheduling, records, prescriptions, billing & inventory | React, TypeScript, NestJS, PostgreSQL RLS, Outbox/DLQ, Razorpay |

## Find a tool for a specific problem

| When this happens | Start here |
| --- | --- |
| A release tarball differs from the npm download | [ReleaseParity](https://github.com/CVamsi27/releaseparity) separates compression changes from file and permission changes. |
| A README example works only in the author’s checkout | [FirstRun](https://github.com/CVamsi27/firstrun) verifies a reviewed command from an empty directory. |
| A typed package upgrade breaks consumers | [Typebreak](https://github.com/CVamsi27/typebreak) compares declaration entrypoints across versions. |
| A test passes alone and fails in a suite | [Polluter](https://github.com/CVamsi27/polluter) finds and replays Vitest order dependencies. |
| A Next.js change crosses a server or client boundary | [RSC Guard](https://github.com/CVamsi27/rsc-guard) reports the source location in CI. |
| A webhook delivery fails and needs replay | [HookLedger](https://github.com/CVamsi27/hookledger) records attempts and queues retries. |

For smaller projects I share [Hono middleware](https://github.com/CVamsi27/hono-kit), [SQLite migrations](https://github.com/CVamsi27/sqlite-kit) and [PDF generation utilities](https://github.com/CVamsi27/pdf-kit). My [software development guide](https://github.com/CVamsi27/software-developer-bible) covers the engineering concepts behind this work.

## Core Stack

- **Frontend:** TypeScript, JavaScript, React, Next.js (working depth), Vite, TanStack Query, React Hook Form, Zod, Tailwind CSS
- **Backend & Data:** Node.js, NestJS, Express, Hono, REST/OpenAPI, PostgreSQL, SQLite, Redis, Prisma
- **Reliability & Security:** Multi-tenant ABAC, PostgreSQL Row-Level Security, transactional outbox, idempotency, retries/DLQ, BullMQ, HMAC webhooks
- **Testing & Delivery:** Jest, Vitest, Playwright, Node test runner, GitHub Actions CI/CD, Docker, Turborepo, pnpm

## Availability

Based in Hyderabad, India — seeking full-stack roles (remote/hybrid, or Germany/EU opportunities subject to a confirmed employment and visa/work-authorization route).
