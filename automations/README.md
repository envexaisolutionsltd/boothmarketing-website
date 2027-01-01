# Booth Marketing CRM notifications — n8n
## Import and configure
1. Import `booth-marketing-crm-notifications.json` into n8n. It is inactive and the manual trigger is always a no-send demonstration. No keys or live data are embedded.
2. Review and deploy the matching website code (after explicit approval and staging database testing). The worker defaults disabled.
3. Configure the website's **server-side** environment variables (production only, not shared preview):
   - `BOOTH_NOTIFICATIONS_ENABLED=false` initially; set true when ready.
   - `BOOTH_N8N_TOKEN`: generate a random 32+ character secret; never put it into client-side or NEXT_PUBLIC variables.
   - `BOOTH_NOTIFICATION_FROM`: verified Resend sender, e.g. `Booth Marketing <bookings@boothmarketing.co.uk>` if verified.
   - `BOOTH_NOTIFICATION_EMAIL`: your actual internal notification inbox.
   - Optional instant wake: `BOOTH_N8N_WAKE_URL` = production HTTPS webhook URL from the n8n Website wake webhook node; `BOOTH_N8N_WAKE_SECRET` = distinct random secret matching its Header Auth credential.
4. Create three Header Auth credentials in n8n:
   - **Booth API**: name `Authorization`, value `Bearer <BOOTH_N8N_TOKEN>`. Select on Claim and Record nodes.
   - **Resend**: name `Authorization`, value `Bearer <Resend sending-only API key>`. Select on Send node.
   - **Wake**: name `X-Booth-Wake`, value `<BOOTH_N8N_WAKE_SECRET>`. Select on Website wake webhook (required by node even if website wake is not used).
5. Run Manual safe test. This checks the sample path only. Separately test the full workflow against an **isolated test website/database** and authorised test email recipients. Change BASE_URL in Configuration for the isolated test. Current design preview blocks API and admin calls intentionally, so it cannot serve as the integration test environment.
6. Set LIVE = true in Configuration only after production release, credentials and isolated tests are verified. Publish/activate workflow, enable website worker and redeploy the environment change. The scheduler runs once per minute; optional webhook wakes it sooner. New submissions are queued after the feature is enabled; past records are not backfilled. No customer outreach, cold email, or AI node is used.
## Flow
The database writes the lead or booking and its notification jobs in one transaction. n8n claims one job using an expiring lease, sends via Resend with the job ID as its idempotency key, then acknowledges success or schedules retry. Each event can create a customer message (requested contact only for enquiries) and an internal notification. Existing booking confirmation delivery is replaced ONLY when the worker is enabled, so both systems do not send duplicate confirmations. Prospects never enter this queue. Customer confirmations are service messages, not marketing sequences.
## Failure and operational notes
- At most 5 attempts and a 23-hour automatic retry window. Retriable failures wait at least two minutes; an abandoned lease expires after five minutes. Permanent/ambiguous expired failures move to review rather than being resent.
- Provider acceptance is not proof of inbox delivery. Resend idempotency is limited to 24 hours; do not manually reset jobs without checking provider history. No unbounded automatic retries. One job per scheduled run; instant wake also claims at most one, so sustained bursts may queue.
- n8n saved execution data is disabled for this workflow; review your instance retention and provider settings before handling actual contact information. Email provider gets only the queued message. No API exposes the full CRM; don't place credentials in the JSON.
- Review queue state from the private admin settings screen. Disable website feature and n8n workflow if needed; pending jobs stay queued until re-enabled and within the retry window. For existing bookings, disabling returns to the legacy delivery path for newly created bookings.
- Tested structure and code contracts locally, not imported or executed on your n8n server. The full DB/Resend flow needs live isolated testing and verified credentials.
