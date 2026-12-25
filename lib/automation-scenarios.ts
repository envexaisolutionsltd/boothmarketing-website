export const scenarios = [
  { id: 'enquiries', label: 'Missed enquiries', description: 'Capture incoming requests and route them to the right person.', steps: ['New enquiry arrives', 'Check details and route to CRM', 'Assign an owner for review'] },
  { id: 'follow-up', label: 'Slow follow-up', description: 'Keep follow-up visible when a lead is waiting for a response.', steps: ['Follow-up becomes due', 'Prepare a relevant reminder', 'Owner reviews and sends'] },
  { id: 'data-entry', label: 'Repeated data entry', description: 'Reduce copying between approved business tools.', steps: ['Record is updated', 'Validate and sync fields', 'Flag exceptions for review'] },
  { id: 'scheduling', label: 'Scheduling', description: 'Make booking and handovers easier to coordinate.', steps: ['Booking is requested', 'Check available slots', 'Confirm or flag a conflict'] },
  { id: 'documents', label: 'Repetitive documents', description: 'Prepare drafts from approved templates and source data.', steps: ['Document is requested', 'Populate an approved template', 'Person reviews the draft'] },
  { id: 'connected-tools', label: 'Disconnected tools', description: 'Make handovers between systems easier to follow.', steps: ['Workflow changes state', 'Pass approved fields to next tool', 'Notify the responsible person'] },
  { id: 'unsure', label: 'Not sure yet', description: 'Start with a conversation about how work moves through your team.', steps: ['Map a recurring process', 'Identify delays and constraints', 'Agree what to explore'] },
] as const

export function findScenario(id: string | null | undefined) {
  return scenarios.find(item => item.id === id)
}
