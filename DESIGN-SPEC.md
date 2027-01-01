# Booth Marketing | Obsidian design system
## Visual identity
Use original Booth rose/script logo. Obsidian #0D0C0C, graphite #171515, rose #D92F3C (lighter #EF6570 for dark-surface text), ivory #F2EEE7, silver #B4AEAB. Inter/Geist/system sans, large balanced editorial headlines, readable body type, subtle hairlines, restrained glass on navigation and functional panels. Dark surfaces throughout with selective ivory contrast. Use real existing portfolio screenshots, never generic AI robots, neon grids, fake founder images or decorative visual noise.
## Release requirements
- Use Next.js; keep public styling isolated from admin.
- One primary CTA: Request a free growth audit; native /book on audit page only as secondary.
- No published service pricing, fake testimonials, client logos, invented metrics or unsupported claims. Clear independent concept and simulation disclosures.
- Public copy uses British English and no em dashes. FAQ permits one open item at a time. Founder information near end of process page, no invented photography.
- Full-width sticky nav, shared content container, transparent logo, mobile menu with visible keyboard focus and touch targets of at least 44px; no tooltip navigation. No branding unrelated to Booth.
- Responsive 360–1920px, no scroll overflow; test 360, 390, 768, 1024, 1440. Respect reduced-motion and keyboard users. Use lean existing assets and lazy-load lower-page images.
- Preserve native booking, existing lead API, admin and database functionality, privacy, security headers, preview isolation and maintenance. Do not publish to main before review.

## Mobile-first release acceptance
- Prioritise 360–430px phones and 1024–1920px desktops; include 320px resilience and 959/960/1023px breakpoint checks.
- One-handed 44px controls, 16px mobile form fields, no horizontal scrolling, keyboard navigation, reduced-motion support.
- Use `scripts/mobile-qa.mjs` against an isolated noindex preview. Install Playwright and Chromium in a test environment if missing; set `QA_BASE_URL` explicitly. Never perform submission tests against a production URL.
- Validate layout and interactions on actual iOS/Android and desktop browsers before production approval.
