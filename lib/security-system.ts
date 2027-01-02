import { db, protectPrivateTable } from './db'
import { collectAdvisories, type Scan } from './security-advisories'
import type { TransactionSql } from 'postgres'
let schema:Promise<void>|undefined
export function ensureSecuritySchema(){
 if(!schema)schema=db().begin(async tx=>{
  await tx`SELECT pg_advisory_xact_lock(70938114)`
  await tx`CREATE TABLE IF NOT EXISTS security_scan_runs(id TEXT PRIMARY KEY,started_at TIMESTAMPTZ NOT NULL DEFAULT now(),finished_at TIMESTAMPTZ,state TEXT NOT NULL DEFAULT 'running',result JSONB NOT NULL DEFAULT '{}'::jsonb)`
  await tx`CREATE TABLE IF NOT EXISTS security_alerts(id TEXT PRIMARY KEY,details JSONB NOT NULL,first_seen TIMESTAMPTZ NOT NULL DEFAULT now(),last_seen TIMESTAMPTZ NOT NULL DEFAULT now(),acknowledged_at TIMESTAMPTZ)`
  await protectPrivateTable(tx,'security_scan_runs');await protectPrivateTable(tx,'security_alerts')
 }).then(()=>undefined).catch(e=>{schema=undefined;throw e})
 return schema
}
export async function securityDashboard(){
 await ensureSecuritySchema()
 const sql=db()
 const latest=await sql`SELECT id,state,started_at,finished_at,result FROM security_scan_runs ORDER BY started_at DESC LIMIT 1`
 const alerts=await sql`SELECT id,details,first_seen,last_seen,acknowledged_at FROM security_alerts ORDER BY (acknowledged_at IS NULL) DESC, CASE WHEN details->>'kev'='true' THEN 5 WHEN details->>'severity'='critical' THEN 4 WHEN details->>'severity'='high' THEN 3 WHEN details->>'severity'='medium' THEN 2 ELSE 1 END DESC,last_seen DESC LIMIT 100`
 const count=await sql`SELECT count(*)::int AS total,count(*) FILTER(WHERE acknowledged_at IS NULL)::int AS unread FROM security_alerts`
 return {latest:latest[0],alerts,total:Number(count[0]?.total||0),unread:Number(count[0]?.unread||0)}
}
export async function acknowledgeSecurityAlert(id:string){
 await ensureSecuritySchema()
 await db()`UPDATE security_alerts SET acknowledged_at=now() WHERE id=${id} AND acknowledged_at IS NULL`
}
export async function runSecurityScan(scan:()=>Promise<Scan>=collectAdvisories){
 await ensureSecuritySchema()
 const sql=db(),id=crypto.randomUUID()
 const started=await sql.begin(async tx=>{
  await tx`SELECT pg_advisory_xact_lock(70938115)`
  await tx`UPDATE security_scan_runs SET state='failed',finished_at=now(),result='{"error":"Previous scan exceeded its lease"}'::jsonb WHERE state='running' AND started_at<now()-interval '5 minutes'`
  const existing=await tx`SELECT id FROM security_scan_runs WHERE state='running' OR started_at>now()-interval '5 minutes' LIMIT 1`
  if(existing.length)return false
  await tx`INSERT INTO security_scan_runs(id) VALUES(${id})`
  return true
 })
 if(!started)return {state:'busy',newAlerts:0}
 try{
  const result=await scan()
  const fresh=await sql.begin(async tx=>{
   let count=0
   for(const a of result.alerts){
    const detail=tx.json(a as Parameters<TransactionSql['json']>[0])
    const old=await tx`SELECT details FROM security_alerts WHERE id=${a.id} FOR UPDATE`
    if(!old.length){
     await tx`INSERT INTO security_alerts(id,details) VALUES(${a.id},${detail}::jsonb)`;count++
    }else{
     const previous=old[0].details
     const preserved={...a,kev:a.kev??previous.kev??null,nvdScore:a.nvdScore??previous.nvdScore??null}
     const escalation=previous.severity!==a.severity||preserved.kev!==previous.kev||JSON.stringify([...a.matches].sort())!==JSON.stringify([...(previous.matches||[])].sort())
     await tx`UPDATE security_alerts SET details=${tx.json(preserved as Parameters<TransactionSql['json']>[0])}::jsonb,last_seen=now(),acknowledged_at=CASE WHEN ${escalation} THEN NULL ELSE acknowledged_at END WHERE id=${a.id}`
     if(escalation)count++
    }
   }
   const state=Object.values(result.sources).some(v=>v.startsWith('partial')||v.startsWith('unavailable'))?'partial':'complete'
   await tx`UPDATE security_scan_runs SET state=${state},finished_at=now(),result=${tx.json({sources:result.sources,packages:result.packages,packageChecks:result.packageChecks,findings:result.alerts,assessment:result.assessment,matches:result.alerts.length,newAlerts:count})}::jsonb WHERE id=${id}`
   return {state,newAlerts:count}
  })
  return fresh
 }catch{
  await sql`UPDATE security_scan_runs SET state='failed',finished_at=now(),result='{"error":"Scan could not complete"}'::jsonb WHERE id=${id}`
  return {state:'failed',newAlerts:0}
 }
}
