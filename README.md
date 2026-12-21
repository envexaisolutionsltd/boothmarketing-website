# Booth Marketing

Booth Marketing helps established B2B businesses assess and implement practical AI automation across prospecting, enquiries, follow-up and connected operations.

## Public journeys

- `/` introduces the acquisition workflow and links to the audit and native booking calendar.
- `/who-we-help` describes the business owner, sales lead and operations lead profiles.
- `/what-we-automate` covers workflow areas.
- `/prototypes` presents illustrative workflows with human review points.
- `/how-it-works` explains diagnosis through implementation and support.
- `/automation-audit` collects an initial enquiry.
- `/book` provides the native booking calendar.

The private admin and lead storage remain separate from public presentation. See `PERSONA.md` for internal fictional buyer profiles.

## Development and release

Use `npm install` and `npm run dev` for local development. Run `npm run build` for a production build. The `testing` branch deploys to alpha and `main` is the production branch. Review the alpha deployment before merging changes to main.

Preview deployments may share production database credentials. Avoid submitting real enquiries or bookings on alpha. See `docs/testing-environment.md` for details. Production maintenance mode is controlled by `lib/maintenance-config.json`.
