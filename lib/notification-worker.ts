import { claimNotice, notificationConfig, settleNotice } from './notification-outbox'
import { deliverNotice } from './notification-delivery'

// A bounded, server-side worker. Jobs remain durable if a host invocation stops.
export async function runNativeNotifications(){
 const c=notificationConfig()
 const summary={sent:0,pending:0,review:0,failed:false}
 if(!c.enabled||c.isolated||!c.configured)return {...summary,disabled:true}
 const deadline=Date.now()+18000
 try{
  for(let i=0;i<3&&Date.now()<deadline;i++){
   const job=await claimNotice()
   if(!job)break
   const delivery=await deliverNotice(job,process.env.RESEND_API_KEY!.trim())
   const state=await settleNotice(job.id,job.leaseToken,delivery.outcome,delivery.providerId,delivery.error)
   if(state==='sent'||state==='pending'||state==='review')summary[state]++
   else summary.failed=true
  }
 }catch{
  // A failed settlement retains the lease and can be reclaimed safely later.
  summary.failed=true
 }
 return {...summary,disabled:false}
}
