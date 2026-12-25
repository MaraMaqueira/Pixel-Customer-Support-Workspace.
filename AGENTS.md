# Pixel engineering agent playbook

Apply these repository-local instructions to every engineering cycle. They are original guidance, not installed external skills.

## Delivery workflow
1. Verify repository identity (1501338200), write permission, current tree, open issues and PRs, and CI. Inspect existing work before choosing one small increment. Prefer finishing an existing security PR to duplicating it.
2. State user value, acceptance criteria and threat boundaries. Reproduce defects before fixing them. Add a failing regression test where feasible, implement the smallest fix, then run relevant tests and review the diff.
3. Use npm test for the current foundation; inspect package scripts before assuming other commands exist. If local execution is unavailable, use PR CI and report actual results. Never claim unobserved success.
4. Publish a branch and PR with test evidence, limitations and rollback notes. Do not merge if checks are missing, conflicts exist, protections prohibit it, or merging triggers a public deployment. Never bypass protections.
5. Report commit and PR URLs, user value, risks, next action and an optional educational insight. A plan alone is not a functional increment.

## Security and architecture
- Derive identity and tenant membership from trusted server-side sessions; deny by default. Test cross-tenant reads/writes and role escalation. Use least-privilege database roles and test RLS as the application role, not the owner. Keep PINs short-lived, revocable, hashed and rate-limited; never log credentials.
- Keep React, TypeScript, Node and PostgreSQL modular. Document significant decisions as ADRs. Use synthetic fixtures only. No paid services, public deployments, secrets or real customer data.
- For UI changes, test keyboard navigation, focus, accessible names, contrast, responsive layouts and empty/error states. Target WCAG 2.2 AA without claiming certification. Add browser tests when an executable UI exists.
- Review dependencies, migrations, rollback, privacy and logging. Keep tooling minimal; do not install arbitrary agent scripts or grant broad permissions.

## Reference standards and tooling candidates
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/
- PostgreSQL row security: https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Playwright: https://playwright.dev/docs/best-practices
- React: https://react.dev/learn
- GitHub Actions: https://docs.github.com/en/actions
- Docker: https://docs.docker.com/build/building/best-practices/

These are references, not installed dependencies. Adopt tools only when justified by an actual increment.
