# Pixel — Customer Support Workspace

A browser-based, multi-tenant knowledge workspace for customer service and technical support teams.

**Status:** engineering foundation (pre-alpha). Not a deployable SaaS yet.

## Product vision
- Find approved procedures by topic, keyword and eventually semantic search.
- Author and publish knowledge through a visual editor with version history.
- Train operators using contextual guides and decision trees.
- Keep organizations isolated, with individual identities, revocable invitation PINs and auditable actions.

## Current increment
A framework-independent TypeScript authorization and scoped procedure-query service, with a repository contract and synthetic tests. No browser interface, identity provider, database adapter or production deployment is included yet. The sample repository in tests is not a production store.

## Run the tests
Install Node.js 22.18+ (or a supported later Node version with TypeScript stripping).

```sh
npm test
```

No external runtime dependencies are required for this increment. GitHub Actions is intended to run the same tests; check the PR for actual CI status.

## Architecture direction
React + TypeScript client, Node.js API, PostgreSQL persistence and Docker-based local development. See [ADR 0001](docs/adr/0001-foundation.md), [security model](docs/security.md), and [roadmap](docs/roadmap.md).

## Portfolio and privacy
Development is AI-assisted; verification and limitations are reported in pull requests. Examples are fictional. Never commit employer procedures, customer records, credentials or production data.
