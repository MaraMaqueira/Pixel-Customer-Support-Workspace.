# ADR 0001 — Modular monolith and authorization-first foundation
Status: accepted as initial direction, subject to implementation evidence.

A multi-tenant knowledge product must enforce organization boundaries before exposing an editor or search API. Start with a framework-independent domain and explicit ports, then add a Node API and PostgreSQL adapter, followed by React. A modular monolith reduces deployment and operational complexity compared with microservices; PostgreSQL is preferred over browser storage for shared data, transactional revisions and auditing. Search initially uses PostgreSQL full-text search; embeddings are deferred until measured need.

The first increment uses Node's native TypeScript stripping and test runner to avoid dependencies. Native stripping does not type-check; a pinned TypeScript compiler and lockfile are required before the first API release. Docker is planned for the full stack, not claimed as implemented.

Server-derived identity and tenant-scoped queries are mandatory. SQL constraints and database row policies, transaction isolation, sessions and migration tests are required before exposing a public API. Domain tests are necessary but insufficient proof of tenant isolation.
