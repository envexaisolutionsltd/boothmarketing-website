import type { Message } from './notification-outbox'

type Job={id:string;message:unknown}
export type DeliveryResult={outcome:'sent'|'retry'|'review';providerId:string;error:string}
const result=(outcome:DeliveryResult['outcome'],error='',providerId=''):DeliveryResult=>({outcome,providerId,error})

export function classifyDelivery(status:number,body:unknown):DeliveryResult{
 const data=body&&typeof body==='object'?body as Record<string,unknown>:{}
 if(status>=200&&status<300&&typeof data.id==='string'&&data.id.length>0&&data.id.length<=120)return result('sent','',data.id)
 if(status>=200&&status<300)return result('retry','Provider returned no message ID')
 if(status===429||status>=500||status===408||(status===409&&data.name==='concurrent_idempotent_requests'))return result('retry','Temporary provider response '+status)
 return result('review','Provider rejected request '+status)
}

export async function deliverNotice(job:Job,key:string,request:typeof fetch=fetch):Promise<DeliveryResult>{
 const m=job.message as Partial<Message>|null
 if(!/^(enquiry|booking)-[0-9a-f-]{36}-(internal|customer)$/i.test(job.id)||!m||typeof m.from!=='string'||!Array.isArray(m.to)||m.to.length!==1||!m.to.every(v=>typeof v==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))||typeof m.subject!=='string'||typeof m.text!=='string')return result('review','Invalid queued message')
 try{
  const response=await request('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':job.id},body:JSON.stringify({from:m.from,to:m.to,subject:m.subject,text:m.text}),signal:AbortSignal.timeout(5000),redirect:'error',cache:'no-store'})
  const data=await response.json().catch(()=>null)
  return classifyDelivery(response.status,data)
 }catch{return result('retry','Provider connection or response failed')}
}
