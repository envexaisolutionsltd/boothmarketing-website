import EditorialPage from '../../components/EditorialPage'

const entries = [
  { title: 'Business context first', description: 'We start with how established B2B businesses attract and handle interest, and where work gets stuck.' },
  { title: 'Practical implementation', description: 'We connect the diagnosis to a tangible prototype and an agreed delivery scope.' },
  { title: 'People in control', description: 'We define approvals, access and exception handling with the team responsible for the process.' },
  { title: 'Founder-led delivery', description: 'Booth Marketing is founder-led by Jamie Booth. The same process connects the initial diagnosis with implementation decisions.' },
]
export default function About() {
  return <EditorialPage label="About Booth Marketing" title="Automation built around real business decisions." intro="We help established businesses explore and implement practical AI workflows for acquisition, follow-up and everyday operations." sectionLabel="Our approach" sectionTitle="What guides the work." entries={entries} />
}
