# Booth Marketing
More enquiries. Less admin. Conversion websites and AI automation for established UK service businesses.

Brand, customer and implementation direction: [Brand strategy](BRAND_STRATEGY.md), [Persona](PERSONA.md), [Website strategy](WEBSITE_STRATEGY.md), [Design system](DESIGN-SPEC.md), [Implementation plan](IMPLEMENTATION_PLAN.md).

Public routes: /, /websites, /what-we-automate, /work (independent concepts), /how-it-works, /faq, /automation-audit, /book, /agent-info, /guides/what-to-automate-first, /guides/website-not-generating-enquiries, privacy and terms. The free growth audit uses the existing lead API and private lead tracking. The diagnostic and calculator run locally in the browser. Concept work and simulations are disclosed and are not client results.

Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, Lucide, PostgreSQL and Vercel. Keep credentials in deployment environment variables, never in Git. Existing database and booking contracts are unchanged.

## Development
```bash
npm ci
BOOTH_LOCAL_DESIGN_PREVIEW=true npm run dev
npm run build
npm run redesign:check
npm run indexing:contract
npm run webmcp:check
npm run maintenance:check
```

Candidate branch `redesign/brand-growth-2027` is explicitly enabled for isolated Vercel design previews. Preview submissions are simulated, APIs and admin are blocked, and indexing is forbidden. Production main is connected to Vercel; merge only after review and QA.

## Issue and release discipline
Follow the [GitHub issue workflow](GITHUB_ISSUES_GUIDE.md). Start with a tracked issue, work on the review branch, and document evidence on its pull request. A draft is not a release.
