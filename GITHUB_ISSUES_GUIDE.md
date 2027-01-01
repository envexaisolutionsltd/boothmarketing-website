# Booth Marketing engineering workflow

GitHub Issues are the source of truth for work; a pull request is evidence of implementation, not evidence that a release is complete.

## Before changing code
1. Search open and closed issues. Reuse and update an existing matching issue; create one only if necessary.
2. Scope each issue to one outcome. Include the business reason, measurable acceptance criteria, dependencies and technical notes. Aim at a small, independently verifiable task.
3. Label it using the repository's existing labels: bug, enhancement or documentation. Record its state (Backlog, Ready, In progress, Blocked, Review or Done) in the issue/PR; if a GitHub Project is available, mirror that state there.
4. Verify the current remote branch/head and inspect the affected files before implementing. Never stage unrelated changes or generated files.

## Branches and pull requests
- Main is production. The current release candidate is `redesign/brand-growth-2027` (draft PR #17). The older `testing` branch is a separate alpha environment, not this candidate.
- For future work create a small named branch from the intended base, and keep each scope reviewable. Use commits such as `[#18] Add issue workflow guide`.
- Link the issue in the PR (use `Refs #N` while work is unverified; use `Closes #N` only when the PR actually resolves it). Record changed scope, checks, blockers, deployment/rollback notes and privacy considerations.
- Pull or inspect the latest upstream before updating; never force-push someone else's work. Review the PR diff, resolve conflicts, verify CI and check the preview before any merge.
- Do not merge production, enable outbound sending, expose private services or alter real data without explicit release approval.

## Testing and completion
- Preview is noindex, with public sample journeys only. It must not use production data for testing.
- An isolated integration environment with its own database and approved synthetic recipients is required for real API and email testing.
- Run automated contracts, TypeScript and a production-style build; separately verify responsive layout and conversion paths.
- Update the issue with the actual test result, commit and PR. Only mark Done when all acceptance criteria have clear evidence; use Blocked for unavailable access, tools or prerequisites. Close resolved issues after the agreed review/merge.
- Review backlog weekly: remove duplicates by linking existing issues, break up oversized tasks, identify blockers and prioritise the next outcome. Never mark unavailable course material as reviewed.

## Release issues for PR #17
| Issue | Outcome |
| --- | --- |
| #18 | Issue workflow and repository templates |
| #19 | Automated release checks |
| #20 | Responsive preview and conversion QA |
| #21 | Isolated CRM, booking and notification integration |
| #22 | Remaining relevant course review and search visibility |
