export const boothMarketingPublic = {
  companyName: 'Booth Marketing',
  domain: 'https://www.boothmarketing.co.uk',
  positioning: "More enquiries. Less admin.",
  buyingJourney: ['Website visit', 'Enquiry', 'Follow-up', 'Customer conversation', 'Delivery'],
  whatWeDo: 'Booth Marketing builds conversion-focused websites and practical AI automation for growing UK service businesses. We help owners address unclear websites, delayed enquiries, missed follow-ups, repetitive admin and disconnected tools. We diagnose where time and opportunities are lost, compare likely value with cost, test possible workflows and implement agreed systems with appropriate human oversight.',
  primaryServices: [
    { name: 'AI Opportunity Diagnosis', description: 'Understand the current process, identify bottlenecks and decide which automation opportunities are commercially worth investigating.' },
    { name: 'AI Automation Prototypes', description: 'Focused demonstrations that make a proposed workflow tangible before a larger implementation.' },
    { name: 'AI Workflow Automation', description: 'Practical systems that connect approved business processes, software and people while keeping human judgement where it matters.' },
    { name: 'Conversion Websites', description: 'Design and develop responsive websites and landing pages around buyer confidence, enquiry journeys and commercial objectives.' },
  ],
  secondaryServices: [
    { name: 'Build & Bounce', description: 'Build, test and document the agreed automation before handing it over to the business.' },
    { name: 'Build & Maintain', description: 'Ongoing support, monitoring and improvement for implemented automation systems where appropriate.' },
  ],
  idealCustomer: 'An owner or managing director of an established, growing UK service business whose website may not reflect their business and whose team relies on inboxes, spreadsheets, disconnected software and manual follow-ups. They want more capacity and better visibility, not technology for its own sake, and may be sceptical about AI cost, reliability, compatibility and staff impact.',
  problemsSolved: [
    'Website visitors struggling to understand the offer or take action',
    'Repetitive manual work consuming staff time',
    'Slow lead and customer enquiry handling',
    'Manual data movement between business systems',
    'Follow-ups that depend on somebody remembering',
    'Routine document and inbox processing',
    'Information that is difficult for teams to retrieve',
    'Owner dependency and uncertainty about where AI can create practical business value',
  ],
  process: [
    { step: 1, name: 'Diagnose', description: 'Understand how work currently moves through the business and where friction appears.' },
    { step: 2, name: 'Prioritise', description: 'Compare opportunities by size of prize, speed to value and implementation complexity.' },
    { step: 3, name: 'Prototype', description: 'Demonstrate how the improved process could work before a larger implementation.' },
    { step: 4, name: 'Build', description: 'Connect the required systems, define safeguards and implement the agreed workflow.' },
    { step: 5, name: 'Improve', description: 'Support, monitor and refine the system where ongoing ownership is useful.' },
  ],
  callsToAction: [
    { name: 'Request a Free Growth Audit', path: '/automation-audit', description: 'Describe the website or operational problem in your business so Booth can identify what may be worth improving.' },
    { name: 'Try an Illustrative Workflow', path: '/#workflow-demo', description: 'Try an interactive simulation using sample data to see how a workflow could prepare work for a person.' },
  ],
  engagementNote: 'The initial growth audit is free. Any implementation is scoped and priced separately, taking into account expected value, running costs, complexity and human review. Workflow examples are simulations and design concepts are independent work, not client results.',
} as const
export type BoothMarketingPublic = typeof boothMarketingPublic
