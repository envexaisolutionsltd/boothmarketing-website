import EditorialPage from '../../components/EditorialPage'
export const metadata = { title: 'About Booth Marketing', alternates: { canonical: '/about' } }
export default function About() {
  return <EditorialPage label="About Booth" title="Practical automation, built around your business." intro="Booth Marketing helps established B2B businesses understand and improve the repetitive work around enquiries, follow-up and operations." sectionLabel="Our approach" sectionTitle="What guides the work." entries={[
    { title: 'Understand the operation', description: 'Start with the people, process and tools already in place.' },
    { title: 'Build selectively', description: 'Prioritise opportunities by usefulness, effort and risk.' },
    { title: 'Keep people in control', description: 'Agree approvals, permissions and exception handling with your team.' },
    { title: 'Founder-led', description: 'Booth Marketing is led by Jamie Booth, connecting initial discovery with delivery decisions.' },
  ]} />
}
