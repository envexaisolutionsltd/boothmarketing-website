# Booth Marketing automations

## Website-native notifications (current)

The imported n8n notification workflow is retired. Leave it unpublished. Its old claim/settle endpoint is removed; no Booth API token, webhook secret, or n8n Resend credential is needed.

The site queues transactional notices in the same database transaction as a new enquiry or booking. After the successful response, the server processes up to three due jobs directly through Resend. The outbox preserves jobs across request failures with leased claims, delayed retries, a five-attempt cap and a conservative 23-hour expiry for the provider's idempotency window. No historical backfill or prospect outreach takes place.

### Release configuration
- Reuse server-only `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (or override sender with `BOOTH_NOTIFICATION_FROM`). Verify sender and sending permission before enabling.
- Use the existing `BOOKING_NOTIFICATION_EMAIL` or override it with `BOOTH_NOTIFICATION_EMAIL` for internal alerts. If not configured or invalid, internal messages are not queued; CRM entries and eligible customer confirmations still work.
- `BOOTH_NOTIFICATIONS_ENABLED=true` enables the native queue. Leave disabled until release verification; legacy booking emails remain unchanged when disabled.
- Admin Settings shows queue counts and a **Process pending emails** control. It processes only due jobs in bounded batches; jobs requiring review cannot be automatically reset.
- Immediate processing is best-effort, so pending jobs can be recovered either during new website submissions or manually from Settings. A retry is eligible two minutes later. If the site is quiet, the manual process is necessary unless a scheduler is configured.
- Optional independently scheduled recovery: configure a server-only random 32+ character `CRON_SECRET` and a hosting schedule that invokes GET `/api/cron/notifications` using the Bearer secret. For timely recovery, choose a plan-supported interval well below 23 hours (e.g. every five minutes if supported). This branch does not add a schedule or provision a secret.
- Sent/accepted is provider acceptance, not proof of inbox delivery. Review provider history before arranging any replacement message. No retry after the idempotency window.
- Design preview and alpha must remain isolated from real submissions and delivery. Test in a separate DB with a controlled recipient before enabling production.
- The provider response classifier and request construction are tested with mock requests; no actual email was sent.

Reserve n8n for future prospect research and qualification workflows, not CRM transaction processing.

## Archived n8n workflow
`booth-marketing-crm-notifications.json` is retained only as a record of the previous implementation. Do not enable it. Credentials created for it can be removed from n8n if they are not reused elsewhere.
