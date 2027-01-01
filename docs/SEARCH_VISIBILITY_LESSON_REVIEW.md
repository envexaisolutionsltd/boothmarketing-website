# Search and AI discovery: lesson application

## Material reviewed (selected excerpts, not full transcripts)
- [Help AI Understand Why your Website Matters](https://app.realworldapp.com/learning/01HZFA8C65G7QS2DQ5XZ2RNBFP?category=01M9DFSRS81GEYHDDJ1RY091FS&lesson=01M6KAP0Q8TTY0HG6C3P3WF9TE&course=01M9DJDMTVASWMY7XZX3YC6ND0&module=01M9DF0NBD0T9NAC3478CN6VWD): opening slide describes purpose, value, trust and visibility. The six-layer slide at about 21:39 separates the human website, discovery, market knowledge, evidence, agent actions and an AI-facing information entry point. At 37:46 a demo contrasts businesses by audience, location, service and booking; this is a market-fit exercise, not a reason to publish unverified comparisons. No captions were available in the replay.
- [How-To Get Your Business Found On ChatGPT](https://app.realworldapp.com/learning/01HZFA8C65G7QS2DQ5XZ2RNBFP?category=01M9DFSRS81GEYHDDJ1RY091FS&lesson=01M7Q5XXTE17AS1FX2KRB976B2&course=01M9DJDMTVASWMY7XZX3YC6ND0&module=01M9DF0NBDY0ZXH6Z4VAZ2FDXH): opening slide covers crawler access, consistent brand/entity information and trustworthy content; the practical prompt at 18:50 discusses service pages, FAQs, structured data, clear business details and answer-friendly content. Selected visual/caption excerpts only.
- Claim Your Business In ChatGPT (Business Hub & AEO) was identified but not reviewed. No claim was submitted.
- The WEO lessons SEO, AEO GEO; Implementation Plan; Website Code Review; Robots & Sitemap; Google Search Console; Bing Webmaster; Measurement show a prerequisite of completing Stripe. They were not reviewed; do not bypass prerequisites or assume their content.

## Applied to the existing branch
- Use the existing /agent-info page as the business context entry point, rather than duplicating it at /ai. The page now uses the approved public design, explains service fit, scope, outcomes and boundaries, and links to the evidence that is actually available (independent concepts and a simulation, not testimonials).
- Link that page from the site footer and link its service descriptions to the corresponding buyer journeys. Allow this read-only page in the isolated preview, retaining existing noindex and API/admin blocks.
- Keep the existing metadata, sitemap, robots, company API and llms.txt; no new crawler access policies, third-party integrations, fake authority signals or invented rankings. The web design page now explains discoverability in plain language.
- No claims of Google ranking improvement or guaranteed AI recommendations.

## Independent validation and next steps
Google's official [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) prioritises helpful, accessible content and established SEO practices; a special AI schema or llms.txt is not required for Google rankings. Use the company information page primarily to help real buyers and other AI systems.
- Before release: verify canonical public URLs return 200, public pages are crawlable and sitemapped, titles/descriptions are distinct, previews remain noindex, and redirects resolve correctly.
- After user-approved release: verify ownership in Google Search Console, inspect the homepage, websites, automation and company information URLs, submit the sitemap if necessary, and record impressions, clicks, indexed pages and query trends. Verify relevant business information across public channels before making business claims or adding directory data.
- Pursue genuine proof and helpful content using real project work and buyer questions; do not manufacture reviews, addresses, competitor facts, or performance figures.
- No main merge, Search Console changes, business claims, or paid platform actions are part of this patch.
