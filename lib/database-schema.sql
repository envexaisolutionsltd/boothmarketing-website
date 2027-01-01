CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  industry TEXT,
  team_size TEXT,
  challenge TEXT,
  status TEXT NOT NULL DEFAULT 'NEW',
  notes TEXT,
  website_url TEXT,
  opportunity_score TEXT,
  first_impression TEXT,
  trust_issues TEXT,
  conversion_issues TEXT,
  ux_issues TEXT,
  technical_issues TEXT,
  ai_search_issues TEXT,
  recommended_changes TEXT,
  outreach_angle TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Additive CRM migration. Review and apply on an isolated database first.
ALTER TABLE leads ADD COLUMN IF NOT EXISTS enquiry_type TEXT NOT NULL DEFAULT 'WEBSITE_AUDIT';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS consent BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS source TEXT NOT NULL DEFAULT 'WEBSITE_ENQUIRY';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS owner TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS next_action TEXT NOT NULL DEFAULT '';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS next_action_due DATE;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS do_not_contact BOOLEAN NOT NULL DEFAULT false;
CREATE TABLE IF NOT EXISTS lead_activity (
  id BIGSERIAL PRIMARY KEY,
  lead_id TEXT NOT NULL,
  activity_type TEXT NOT NULL,
  summary TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS lead_activity_lead_id_idx ON lead_activity (lead_id, created_at DESC);

-- Durable notifications. No historic records are backfilled.
CREATE TABLE IF NOT EXISTS notification_outbox (
  id TEXT PRIMARY KEY, message JSONB NOT NULL, state TEXT NOT NULL DEFAULT 'pending',
  attempts INTEGER NOT NULL DEFAULT 0, available_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), lease_token TEXT, lease_until TIMESTAMPTZ,
  provider_id TEXT, last_error TEXT, sent_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS notification_outbox_ready_idx ON notification_outbox(state,available_at);
