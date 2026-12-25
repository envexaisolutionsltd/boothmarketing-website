import EditorialPage from '../../components/EditorialPage'
export const metadata = { title: 'Workflow Examples | Booth Marketing', alternates: { canonical: '/prototypes' } }
export default function Examples() {
  return <EditorialPage label="Workflow examples" title="See how a workflow could work." intro="These illustrative examples show possible steps and review points. They represent sample workflows." sectionLabel="Examples" sectionTitle="From trigger to next action." entries={[
    { title: 'New enquiry', description: 'A form supplies contact details. The workflow checks required fields and routes the request to a team member.', detail: 'Human review: resolve missing information or unusual requests.' },
    { title: 'Follow-up reminder', description: 'A CRM update triggers a draft follow-up and creates a task for the account owner.', detail: 'Human review: approve the message and timing.' },
    { title: 'Document handover', description: 'Agreed fields are extracted from a routine document and prepared for the next system.', detail: 'Human review: check uncertain fields before saving.' },
  ]} />
}
