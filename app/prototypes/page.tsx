import EditorialPage from '../../components/EditorialPage'

const entries = [
  { title: 'Prospect shortlist', description: 'A sample workflow gathers approved business data and prepares a shortlist against agreed fit criteria.', detail: 'Human review: verify relevance and decide who to contact.' },
  { title: 'Reply to appointment', description: 'A sample workflow categorises replies, drafts a response and flags interested prospects for scheduling.', detail: 'Human review: approve sensitive replies and own the relationship.' },
  { title: 'Inbound enquiry routing', description: 'A sample workflow checks incoming details and sends the request to the right team with context.', detail: 'Human review: resolve missing information and unusual cases.' },
  { title: 'Document handover', description: 'A sample workflow extracts agreed fields from routine documents and prepares a record for the next system.', detail: 'Human review: check uncertain fields before committing changes.' },
]
export default function Prototypes() {
  return <EditorialPage label="Workflow examples" title="See the steps behind the opportunity." intro="These illustrative examples show how a workflow might operate. They do not represent client results or live deployments." sectionLabel="Illustrative workflows" sectionTitle="From trigger to human review." entries={entries} />
}
