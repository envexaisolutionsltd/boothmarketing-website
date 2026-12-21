import EditorialPage from '../../components/EditorialPage'

const entries = [
  { title: 'Diagnose', description: 'Map the current process, the people involved and the places where time or opportunities are lost.' },
  { title: 'Prioritise', description: 'Compare opportunities by likely value, effort, risk and time to usefulness. Agree what to explore first.' },
  { title: 'Prototype', description: 'Make the proposed workflow visible with representative examples, including approval and exception paths.' },
  { title: 'Build', description: 'Connect the agreed systems, test important paths and document permissions and ownership.' },
  { title: 'Improve', description: 'Review how the workflow performs and agree whether to hand it over or continue supporting it.' },
]
export default function HowItWorks() {
  return <EditorialPage label="How it works" title="A practical path from diagnosis to delivery." intro="Bring the business process and the people who use it. We work through the opportunity with you before committing to a build." sectionLabel="The process" sectionTitle="Five stages, clear decisions." entries={entries} />
}
