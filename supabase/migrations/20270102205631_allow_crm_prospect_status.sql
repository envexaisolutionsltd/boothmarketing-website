-- Applied to the live Booth Marketing database on 2027-01-02.
-- Keep the database check aligned with the CRM's LeadStatus union.
ALTER TABLE public.leads
  DROP CONSTRAINT IF EXISTS leads_status_check,
  ADD CONSTRAINT leads_status_check CHECK (status IN (
    'PROSPECT', 'NEW', 'CONTACTED', 'QUALIFIED', 'BOOKED', 'CLOSED_WON', 'CLOSED_LOST'
  ));
