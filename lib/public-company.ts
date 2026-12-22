export const boothMarketingPublic = {
  companyName: 'Booth Marketing',
  domain: 'https://www.boothmarketing.co.uk',
  positioning: "Your business has grown. Your systems haven't.",
  buyingJourney: ['Business friction', 'Diagnosis', 'Prioritisation', 'Prototype', 'Implementation'],
  whatWeDo: 'Booth Marketing helps owners of growing UK service businesses address repetitive admin, delayed enquiries, missed follow-ups and disconnected tools. We diagnose where time and opportunities are lost, compare likely value with cost, test possible workflows and implement agreed systems with appropriate human oversight.',
  primaryServices: [
    { name: 'AI Opportunity Diagnosis', description: 'Understand the current process, identify bottlenecks and decide which automation opportunities are commercially worth investigating.' },
    { name: 'AI Automation Prototypes', description: 'Focused demonstrations that make a proposed workflow tangible before a larger implementation.' },
    { name: 'AI Workflow Automation', description: 'Practical systems that connect approved business processes, software and people while keeping human judgement where it matters.' },
  ],
  secondaryServices: [
    { name: 'Build & Bounce', description: 'Build, test and document the agreed automation before handing it over to the business.' },
    { name: 'Build & Maintain', description: 'Ongoing support, monitoring and improvement for implemented automation systems where appropriate.' },
  ],
  idealCustomer: 'An owner or managing director of an established, growing UK service business whose team relies on inboxes, spreadsheets, disconnected software and manual follow-ups. They want more capacity and better visibility, not technology for its own sake, and may be sceptical about AI cost, reliability, compatibility and staff impact.',
  problemsSolved: [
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
    { name: 'Find an Automation Opportunity', path: '/automation-audit', description: 'Describe the operational friction in your business so Booth can identify where automation may be worth exploring.' },
    { name: 'See a Working Prototype', path: '/prototypes', description: 'Explore demonstration systems that show how practical AI automation can work inside common business processes.' },
  ],
  engagementNote: 'The initial automation audit is free and does not commit either party to paid work. Any implementation is scoped and priced separately. We compare the proposed benefit with complexity, costs, risk and human review requirements. Booth Marketing does not publish fabricated results, guarantees, client claims or fixed delivery commitments.',
} as const
export type BoothMarketingPublic = typeof boothMarketingPublic
