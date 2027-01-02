# Project management and CRM — campus implementation review

Reviewed the live outline on 2 January 2027. The account reports 8/8 and 16/16 complete; this is not independent proof of full video playback. Selected demonstrations reviewed: GitHub Overview, GitHub MCP, GitHub Branches (issue, acceptance criteria, branch, review and staging); Sentry Error Tracking (error tracking, feedback, protected environment configuration, SDK/DSN and debug test); Booking CRM Planning (plan data and admin/user experience before implementation, explicit booking confirmation); Auth Login Roles (branch and issue, profile roles, admin versus user testing). Remaining topics are mapped from their titles and existing code, not represented as fully watched.

## Module 1 — How-to Manage Your Project

| Lesson | Booth application |
|---|---|
| Project Management | Scope, acceptance criteria, issue #30, separate branch, review and rollback. |
| GitHub Overview | Existing repo and issues are the single source of truth. |
| MCP Overview | Existing GitHub and Supabase connectors; do not duplicate secrets or grant extra scope. |
| GitHub MCP | Fetch verified source, plan issue, commit with issue reference, open PR. |
| GitHub Branches | Branch from main; Vercel preview is isolated; production only after review. |
| Sentry Error Tracking | Generic route recovery screens; Vercel runtime logs for existing deployment. Sentry SDK/DSN not configured; third-party telemetry would require a deliberate privacy and cost decision. |
| Linear Dev Chanel | Existing GitHub issue tracker is the equivalent for this single-owner agency; no duplicated external backlog. |
| Slack & Notifications | Existing GitHub checks and Vercel deployment signals; no additional Slack connection or external posting. |

## Module 2 — CRM = Customer Relationship Manager

| Lesson | Booth application |
|---|---|
| Booking CRM Introduction | Existing native booking, private admin and lead models. |
| Booking CRM Planning | Preserve confirmed bookings, leads and audit records; public booking requires no customer account. |
| An Introduction to Supabase & MCP | Server-only Postgres; existing private-table RLS and revoked public grants; isolated database integration. |
| ENV Variables | Existing secret configuration remains server-side; no plaintext secrets in source. |
| Auth Login Roles | Existing single-owner signed session; middleware and page-level booking authorization. Multi-role access not yet implemented. |
| Profiles Part 1 | Existing lead/contact fields serve the owner; no customer authentication or profile table added. |
| Profiles Part 2 | Future customer profile design only if the owner approves a customer portal and its access boundaries. |
| Admin - Planning | Existing CRM release plan, issue and acceptance criteria. |
| Admin - Sessions | Existing admin signed cookie and session checks; no new login provider. |
| Admin - Clients | Existing lead details, owner, next action, suppression and activity history. |
| Admin - Bookins | Added today, future and past booking records; read-only; up to 100 current and 100 past records. |
| Admin - Overview & Tweaks | Database failure no longer displays fabricated zero counts. |
| Admin - Updates & Fixes | Generic public and admin error recovery without rendering error details. |
| Admin - Review | Existing release QA plus synthetic authenticated booking history test. |
| User Dashboard | Deferred: a customer-specific portal would require distinct customer identity, role enforcement, ownership and isolation tests. No public exposure of existing records. |
| Landing Page Bookings | Existing 30-minute UK slots, weekdays 15:30–20:00, weekends 09:00–20:00, concurrency-safe unique slot; unchanged. |

## Release and rollback

- No change to public booking submission, availability, production schema, customer data, outbound prospects or email configuration. Email remains disabled.
- Verify website release checks, responsive preview and isolated backend integration. The latter adds synthetic past and current-day bookings only in the guarded CI database, and verifies the unauthorized redirect.
- No real provider key or mail send. No paid subscriptions or additional integrations.
- Revert the PR for rollback; no migration added.
- Pending: full lesson playback, optional customer portal scope, and Sentry/Linear/Slack setup if independently requested.

## Follow-up: lesson demonstration excerpts and issue #32

On-screen examples and visible captions were inspected across the modules, including project management, MCP, Linear, Slack, Supabase, environment variables, profile policies, admin planning/sessions/clients/bookings/overview/updates/review, user dashboard and landing-page bookings. This was visual sampling, not full audio or continuous playback. Project Management explicitly demonstrates tool separation; the CRM examples show view-first records, searchable/filterable lists and private role boundaries. Adaptation: search the loaded private booking ledger, filter by period, expand booking reference and submitted notes, and independently display upcoming calendar count. No new public data, booking mutations, customer login, telemetry, email or third-party services. Limits: up to 100 current and 100 past records, with the UI disclosing search scope. The existing direct calendar and hours remain unchanged. Retain separate CRM stage metrics. Verify synthetic data and release gates before main.
