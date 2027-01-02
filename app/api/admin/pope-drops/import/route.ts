import { NextResponse } from 'next/server'
import { createHash } from 'node:crypto'
import { db } from '@/lib/db'
import { ensureLeadSchema } from '@/lib/leads'
import { isAdminSession } from '@/lib/admin-session'
import { readJsonObject, jsonRequestError, sameOrigin, rateLimit, clientIp } from '@/lib/security'
import { normalizePopeRow } from '@/lib/pope-drops'

export const dynamic='force-dynamic'
export const maxDuration=60
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}})

export async function POST(request:Request){
 if(!await isAdminSession())return reply({error:'Unauthorised'},401)
 if(!sameOrigin(request,true))return reply({error:'Invalid request'},403)
 try{
  const body=await readJsonObject(request,1_000_000)
  if(!Array.isArray(body.rows)||body.rows.length<1||body.rows.length>100)return reply({error:'Provide 1–100 prospect rows.'},400)
  if(!(await rateLimit('pope-import:'+clientIp(request),120,60*60*1000)).ok)return reply({error:'Import rate limit reached. Try later.'},429)
  const valid=body.rows.map(normalizePopeRow)
  await ensureLeadSchema()
  const result=await db().begin(async tx=>{
   await tx`SELECT pg_advisory_xact_lock(70938106)`
   let inserted=0,duplicates=0,invalid=0
   for(const row of valid){
    if(!row){invalid++;continue}
    const identity=row.sourceId||JSON.stringify([row.company.toLowerCase(),row.email,row.website.toLowerCase(),row.phone,row.name.toLowerCase()])
    const id='pope-'+createHash('sha256').update(identity).digest('hex')
    const hit=await tx`SELECT id FROM leads WHERE id=${id} OR (${row.email}<>'' AND lower(trim(email))=${row.email}) OR (lower(trim(company))=lower(trim(${row.company})) AND ((${row.website}<>'' AND lower(trim(trailing '/' from website_url))=lower(trim(trailing '/' from ${row.website}))) OR (${row.phone}<>'' AND regexp_replace(coalesce(phone,''),'[^0-9]','','g')=regexp_replace(${row.phone},'[^0-9]','','g') AND regexp_replace(${row.phone},'[^0-9]','','g')<>''))) LIMIT 1`
    if(hit.length){duplicates++;continue}
    const created=await tx`INSERT INTO leads(id,name,email,company,phone,industry,status,source,consent,do_not_contact,website_url,notes,created_at,enquiry_type) VALUES(${id},${row.name},${row.email},${row.company},${row.phone},${row.industry},${row.status},'POPE_DROPS',false,${row.doNotContact},${row.website},${row.notes},COALESCE(${row.createdAt}::timestamptz,now()),'CONTACT') ON CONFLICT(id) DO NOTHING RETURNING id`
    if(!created.length){duplicates++;continue}
    await tx`INSERT INTO lead_activity(lead_id,activity_type,summary,metadata) VALUES(${id},'CREATED','Imported Pope Drops prospect (not an enquiry)','{"source":"POPE_DROPS"}'::jsonb)`
    inserted++
   }
   return {inserted,duplicates,invalid}
  })
  return reply(result)
 }catch(e){return jsonRequestError(e)??reply({error:'Import failed. No records from this batch were committed.'},500)}
}
