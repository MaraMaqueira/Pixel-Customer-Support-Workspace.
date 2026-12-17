# Initial security model
## Assets and trust boundaries
Organization content, memberships, invitations, audit records, sessions. Browser input is untrusted; authenticated identity and role are resolved by the API from server-controlled state. Database queries must be scoped by workspace and validated at service boundary.

## Threats and controls
| Threat | Current control | Required next control |
|---|---|---|
| Cross-tenant read / IDOR | Membership check, scoped store port, result validation | PostgreSQL constraints and RLS; integration tests |
| Privilege escalation | Deny by default, explicit role/action matrix | Server session and endpoint checks |
| Draft disclosure | Published-only reads for operators | Search index must enforce same rules |
| Invitation guessing | Not implemented | Expiration, revocation, rate limits, secure digest and atomic redemption |
| Script injection | No HTML renderer yet | Sanitization; sandboxed isolated origin without credentials |
| Audit tampering | Not implemented | Append-only writer role, retention, transactional events |
| Session theft | Not implemented | Secure cookies, CSRF defense, rotation, expiry |

Do not expose this increment as a public endpoint. The synthetic test adapter is not a trusted production membership store. Authentication, encryption configuration, backups and recovery tests remain release blockers. Report security issues privately; do not disclose customer information in public issues.
