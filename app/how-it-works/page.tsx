import EditorialPage from '../../components/EditorialPage'
export const metadata = { title: 'How It Works | Booth Marketing', alternates: { canonical: '/how-it-works' } }
export default function Process() {
  return <EditorialPage label="The process" title="A straightforward path from audit to implementation." intro="Start by showing us how the work happens today. Together we can decide which opportunity is worth exploring." sectionLabel="Four steps" sectionTitle="From understanding to delivery." entries={[
    { title: 'Understand', description: 'Map the current workflow, the tools involved and the people responsible.' },
    { title: 'Identify', description: 'Review bottlenecks, risks and opportunities for practical automation.' },
    { title: 'Recommend', description: 'Discuss the options, constraints and a proposed scope. You decide whether to proceed.' },
    { title: 'Implement', description: 'For an agreed build, connect and test the workflow, document ownership and agree support.' },
  ]} />
}
