# CRM release plan — Booth Marketing
## Scope and status
- [x] Preserve existing enquiries, notes, audit fields, status history, native booking and PostgreSQL connection.
- [x] Separate outbound prospects (not leads) from inbound enquiries; manual single-record intake with duplicate email check; no automatic outreach or marketing consent.
- [x] Add owner, next action, UK due date, contact suppression; display attention queue and follow-up history; expose existing audit and pipeline pages.
- [x] Read-only upcoming booking list, no appointment changes, no automatic lead-stage inference.
- [x] Protect private CSV export and admin mutations, migrate the admin cookie scope; prevent spreadsheet formula injection; remove temporary permanent-delete control.
- [ ] Validate database migration and UI with an isolated staging database, including concurrent submissions, duplicate checks, opt-out handling, booking dates, and sign-in/out.
- [ ] Review and approve before merging; no real prospect import, external communications, or production data writes during preview.
- [x] Website-native transactional notification queue and Resend worker, bounded idempotent retries, private status and manual recovery; no n8n dependency.
- [ ] Verify provider acceptance and isolated database integration before enabling the native worker. See [notification configuration](../automations/README.md).

## Database and operational notes
Schema changes are additive; the existing storage helper will create missing columns when used on a database. Run the SQL schema against an isolated copy first and back up production before release. The prospect insert checks existing email addresses before adding records; this is not a database uniqueness guarantee under concurrency. The native worker uses the existing Resend API configuration; delivery remains disabled unless explicitly enabled. Existing contact consent applies to an inbound service request only; prospects are recorded without consent, and do-not-contact is a manual suppression flag, not a compliance determination or permission to send. No prospect data is included in the branch. Existing lead-activity writes remain best effort.

## QA and rollback
Run TypeScript, production-style preview build, redesign/indexing/WebMCP/maintenance contracts, `node --experimental-strip-types scripts/crm-check.mjs` and `node --experimental-strip-types scripts/notification-check.mjs`. Check sessions and CSV access locally with synthetic credentials and a deliberately unreachable database. Preview continues blocking /admin and /api; visual and database integration QA require an isolated environment. Roll back by reverting this commit on the review branch; additive columns may remain without deleting data. Existing admin users should sign in again after deployment to refresh the session cookie.
