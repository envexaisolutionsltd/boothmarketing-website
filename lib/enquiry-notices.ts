import type { EnquiryType } from './leads'
import type { Message } from './notification-outbox'

type Enquiry = {
 id:string; name:string; email:string; company:string; consent?:boolean;
 source?:string; doNotContact?:boolean; enquiryType?:EnquiryType
}
type Config = {enabled:boolean; isolated:boolean; from:string; internal:string}

const copy = {
 WEBSITE_AUDIT: {
  label:'website audit request',
  next:'We will review your current website, including how it communicates your offer and guides prospective customers, before recommending next steps.'
 },
 AUTOMATION_AUDIT: {
  label:'growth audit request',
  next:'We will review the challenges you described and identify where a practical website or workflow improvement could help.'
 },
 CONTACT: {
  label:'enquiry',
  next:'We will review your message and consider the most useful next step.'
 }
} satisfies Record<EnquiryType,{label:string;next:string}>

export function buildEnquiryNotices(lead:Enquiry,c:Config):{id:string;message:Message}[]{
 if((lead.source==='OUTBOUND_PROSPECT'||lead.source==='POPE_DROPS')||!c.enabled||c.isolated)return []
 const details=copy[lead.enquiryType??'CONTACT']??copy.CONTACT
 const notices:{id:string;message:Message}[]=[]
 if(c.internal)notices.push({
  id:'enquiry-'+lead.id+'-internal',
  message:{from:c.from,to:[c.internal],subject:'New Booth Marketing '+details.label,
   text:`A new ${details.label} is waiting for your review.\n\nOpen the private CRM: https://www.boothmarketing.co.uk/admin/leads/${lead.id}\n\nNo automated sales message has been sent.`}
 })
 if(lead.consent&&!lead.doNotContact)notices.push({
  id:'enquiry-'+lead.id+'-customer',
  message:{from:c.from,to:[lead.email],subject:'We received your Booth Marketing '+details.label,
   text:`Hi ${lead.name},\n\nThank you for contacting Booth Marketing. Your ${details.label} has been received.\n\n${details.next}\n\nBooth Marketing`}
 })
 return notices
}
