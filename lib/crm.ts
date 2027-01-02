export const leadStatuses = ['PROSPECT','NEW','CONTACTED','QUALIFIED','BOOKED','CLOSED_WON','CLOSED_LOST'] as const
export type LeadStatus = typeof leadStatuses[number]
export const leadSources = ['WEBSITE_ENQUIRY','OUTBOUND_PROSPECT','POPE_DROPS'] as const
export type LeadSource = typeof leadSources[number]
export const statusLabel = (status:string) => status === 'NEW' ? 'New enquiry' : status.replaceAll('_',' ').toLowerCase().replace(/^./,c=>c.toUpperCase())
export const sourceLabel = (source?:LeadSource) => source === 'POPE_DROPS' ? 'Pope Drops' : source === 'OUTBOUND_PROSPECT' ? 'Outbound prospect' : 'Website enquiry'
export function validDueDate(value:string):boolean {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
 const date=new Date(value+'T00:00:00Z')
 return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10)===value
}
export function ukToday(now=new Date()):string {
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now)
 const get=(type:string)=>parts.find(p=>p.type===type)?.value
 return `${get('year')}-${get('month')}-${get('day')}`
}
export function needsAttention(lead:{status:LeadStatus;nextActionDue?:string;doNotContact?:boolean},today=ukToday()){
 return !lead.doNotContact && !['CLOSED_WON','CLOSED_LOST'].includes(lead.status) && (lead.status==='NEW'||Boolean(lead.nextActionDue && lead.nextActionDue<=today))
}
export function csvCell(value:unknown){
 let text=String(value??'')
 // Spreadsheet formula injection protection, including leading whitespace/control characters.
 if (/^[\s\u0000-\u001f]*[=+\-@]/.test(text)||/^[\t\r\n]/.test(text)) text="'"+text
 return '"'+text.replaceAll('"','""')+'"'
}
