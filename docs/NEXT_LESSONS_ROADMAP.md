# Booth Marketing | Follow-on course application

The Prototype AI Build outline shows 19 lessons marked done, from Vibecoding to Metadata. This is the account's recorded completion, not proof that an assistant has reviewed every video. The metadata lesson demonstration reviewed includes social previews, SEO metadata, a favicon and redeployment.

## Sequence
1. Lock the approved mobile-first website design; verify navigation, touch targets, audit/booking and calculator across phone and desktop widths. Check branded favicon, title, description, social image and mobile theme.
2. Project management: maintain a branch, implementation plan, issue backlog, test gates and rollback notes. Review GitHub, MCP and branches before adding integrations.
3. CRM: inspect the existing lead/booking models and admin access before changing anything. Map enquiry source, stage, owner, next action and retention; preserve current data and access.
4. Webhook email: design form-to-CRM notification and confirmation flows with retries, idempotency and human review. Test with synthetic data, never real prospects. Marketing permission and unsubscribe are separate from requested service communications.
5. Calendar: validate existing native booking before replacing it. Prevent double booking; use UK time and explicit confirmation.
6. Payment: only implement if a paid service or deposit has been agreed; no payment setup or live transactions without user approval.
7. Website optimisation: metadata, canonical URLs, robots, sitemap, structured facts, search visibility and measurement. Keep previews noindex; only open public discovery when production is ready.
8. Prospect workflow: select one business from the CSV; research its actual offer and audience, identify a specific bottleneck, define fictional persona and brand requirements, form an implementation prompt, build an independent concept and test it before outreach.

Later modules were identified from the course outline, not independently watched or transcribed. Some lessons are locked until preceding requirements are completed. Do not mark lessons complete on the user's behalf merely to unlock material.

## Webhook Email Automations — Workflow Build - Gmail
Reviewed selected parts of the lesson demonstration (recipient mapped from the submitted email, message subject/body, saving submitted form fields in a table and testing sample rows). The entire video and subsequent locked lessons have not been verified.

Native Booth adaptation: the existing form API validates and stores enquiries in PostgreSQL, and the existing notification queue handles email delivery. Request-specific acknowledgement and internal notification templates use the existing enquiry type rather than adding a mail or spreadsheet integration. Website audit customers now have an unchecked, optional service-contact choice. Outbound prospects remain excluded, customer acknowledgements require permission, internal messages contain only a private CRM link, and delivery remains disabled in preview. The template confirms receipt, not completion of the audit. Synthetic tests cover the three message types, consent and suppression, preview isolation, and the existing mocked mail provider.

Next lesson in this module: Tailored Emails (locked at the time of review). Calendar, Stripe and website optimisation modules retain their own course prerequisites.

## Final website improvement review (1 January 2027)
- Revisited the live course outline: Prototype AI Build has 19 lessons, and WEO remains locked behind Stripe. Reviewed selected screen/caption excerpts of v0 Website Tweaks (0:03–0:21 and 1:39), showing footer and CTA consistency, focused changes to the contact journey, and avoiding unnecessary pages. This was not a full video review.
- The existing site already has shared navigation and footers, an audit and native booking path, independent concept disclosures, and interactive local-only diagnostics. Keep that design and verify rather than rebuild. Expanded responsive QA to cover all public content pages, each shared footer, and the website guide-to-audit journey. Added production-style checks for the new guide and its sitemap and llms.txt entry.
- Email remains disabled at the owner's request. The booking page advises users to keep their confirmed booking details rather than rely on an email. No Stripe, Calendly, external CRM or paid provider integration is necessary for this approved scope.
- Google Search Console ownership, live search performance and the locked lessons remain unverified. Do not claim guaranteed ranking or completion of locked lessons.

## GitHub project discipline
Reviewed selected demonstrations in GitHub Overview (issues, project board and single-outcome acceptance criteria), GitHub MCP (search/create/update issue before work, issue-number commits, verify before closing), and GitHub Branches (development branch, independent database and review/merge). These are applied through the existing GitHub connector rather than installing the instructor's IDE MCP server. See [the repository guide](../GITHUB_ISSUES_GUIDE.md) and issues #18–#22. A native GitHub Projects board has not been provisioned; issues and the draft PR track the release until board access is available. Tailored Emails and WEO still show unmet lesson prerequisites; no lesson completion was changed.
