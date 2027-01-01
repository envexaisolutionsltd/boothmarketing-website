# Applied lesson: Metadata

The reviewed lesson demonstrated setting SEO title and description, social previews, favicon and redeploying. This patch applies that specific lesson to the existing approved site. No new workflows, integrations, pages of marketing content or unreviewed course concepts are introduced.

- Each public page has a distinctive, content-specific title, description and canonical URL.
- Open Graph and Twitter metadata use the same title, description and canonical destination; every share image is an existing branded asset or clearly labelled independent design concept.
- The existing rose favicon, Apple icon and mobile viewport remain in place.
- Booking, private CRM, test and preview pages are excluded from indexing as appropriate. Agent info remains a public information route on production only for indexing.
- Run `npm run build` followed by `python3 scripts/metadata-check.py` to inspect generated HTML. For the isolated design preview build, use `python3 scripts/metadata-check.py --preview` to check that the same routes remain noindex/nofollow.
- Re-deployment is a separate release step; the draft branch remains isolated from main.
