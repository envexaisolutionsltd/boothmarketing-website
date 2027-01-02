# Security and performance follow-up

Reviewed the accessible campus lesson outline and earlier project notes. Full video audio/transcripts were not available, so this is not a claim of full lesson review.

- Preserve authenticated CRM, database RLS protection, preview isolation, server-side request checks and current advisory monitoring. No prospect data or credentials are included.
- Restrict production browser connections and image origins to the same site, disallow inline script attributes, and explicitly prevent caching/indexing of private admin routes. Next.js hydration still needs inline scripts; this is not a nonce-based CSP.
- Serve pre-compressed local WebP variants at 720 and 1440 pixels for the three screenshots. Keep PNG originals for social metadata and compatibility. No new image proxy or external service.
- Add a release check for the asset budget, responsive sources and header policy. Existing backend integration, dependency and build checks are still required.
- Verify live performance separately; bytes saved are measured from assets, not a claim of real-world Core Web Vitals.
- Rotate any admin passwords previously pasted into chat through the appropriate secure credential-management flow. Do not expose secrets in repository files.
