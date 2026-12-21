import EditorialPage from '../../components/EditorialPage'

const entries = [
  { title: 'Prospect research', description: 'Organise relevant business information around an agreed ideal customer profile and buying signals.', detail: 'Your team approves the criteria and reviews the shortlist.' },
  { title: 'Outreach and follow-up', description: 'Prepare personalised messages and track agreed follow-up steps alongside your CRM.', detail: 'People approve messaging, contact rules and exceptions.' },
  { title: 'Enquiry qualification', description: 'Capture incoming requests, check required details and route qualified conversations to the right person.', detail: 'Your team defines what qualified means and handles ambiguous enquiries.' },
  { title: 'Appointments and handovers', description: 'Coordinate suitable next steps and keep the relevant record updated when a conversation is booked.', detail: 'Calendar permissions and availability stay under your control.' },
  { title: 'Operations and administration', description: 'Reduce repeated data entry, prepare routine documents and connect approved information between tools.', detail: 'Sensitive or uncertain cases can pause for review.' },
]
export default function WhatWeAutomate() {
  return <EditorialPage label="What we automate" title="Connect the work between interest and action." intro="We assess the steps your team repeats across prospecting, sales and operations, then design workflows around your existing tools and approval rules." sectionLabel="Workflow areas" sectionTitle="Where automation can help." entries={entries} />
}
