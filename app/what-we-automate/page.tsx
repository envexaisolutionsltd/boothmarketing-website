import EditorialPage from '../../components/EditorialPage'
export const metadata = { title: 'Automation Services | Booth Marketing', alternates: { canonical: '/what-we-automate' } }
export default function Services() {
  return <EditorialPage label="Services" title="Automation for the work that keeps repeating." intro="We assess your existing processes and identify where connected workflows could help your team." sectionLabel="What we build" sectionTitle="Start with a specific workflow." entries={[
    { title: 'Enquiry handling', description: 'Capture incoming requests, check agreed details and route them to the right person.', detail: 'Unclear or sensitive enquiries can be escalated for review.' },
    { title: 'Prospect research and follow-up', description: 'Organise relevant business information and prepare follow-up drafts around agreed criteria.', detail: 'Your team approves contact rules and messaging.' },
    { title: 'Booking and CRM handovers', description: 'Coordinate the next step and update approved records when a conversation is booked.' },
    { title: 'Operations and documents', description: 'Reduce repeated data entry and prepare routine information for the next system.', detail: 'Keep people responsible for exceptions and approvals.' },
  ]} />
}
