import { NextResponse } from 'next/server'
import { isIP } from 'node:net'
import { createHash } from 'node:crypto'
import { db, protectPrivateTable } from './db'

export function clientIp(request:Request){
  const address=(process.env.VERCEL==='1' ? request.headers.get('x-vercel-forwarded-for')||request.headers.get('x-forwarded-for') : request.headers.get('x-forwarded-for'))?.split(',')[0]?.trim()
  return address&&isIP(address)?address:'unknown'
}

let rateSchema:Promise<void>|undefined
function ensureRateSchema(){
  if(!rateSchema)rateSchema=db().begin(async tx=>{
    await tx`SELECT pg_advisory_xact_lock(70938102)`
    await tx`CREATE TABLE IF NOT EXISTS request_rate_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at TIMESTAMPTZ NOT NULL)`
    await protectPrivateTable(tx,'request_rate_limits')
    await tx`CREATE INDEX IF NOT EXISTS request_rate_limits_expiry_idx ON request_rate_limits(expires_at)`
  }).then(()=>undefined).catch(e=>{rateSchema=undefined;throw e})
  return rateSchema
}

export async function rateLimit(key:string,limit:number,windowMs:number){
  await ensureRateSchema()
  const sql=db(), digest=createHash('sha256').update(key).digest('hex')
  await sql`DELETE FROM request_rate_limits WHERE expires_at<=NOW()`
  const rows=await sql`INSERT INTO request_rate_limits(key,count,expires_at)
    VALUES(${digest},1,NOW()+(${windowMs} * INTERVAL '1 millisecond'))
    ON CONFLICT(key) DO UPDATE SET
      count=CASE WHEN request_rate_limits.expires_at<=NOW() THEN 1 ELSE LEAST(request_rate_limits.count+1, ${limit+1}) END,
      expires_at=CASE WHEN request_rate_limits.expires_at<=NOW() THEN EXCLUDED.expires_at ELSE request_rate_limits.expires_at END
    RETURNING count, CEIL(EXTRACT(EPOCH FROM (expires_at-NOW()))) AS retry_after`
  const count=Number(rows[0].count)
  return {ok:count<=limit,remaining:Math.max(0,limit-count),retryAfter:Math.max(1,Number(rows[0].retry_after))}
}

export function sameOrigin(request:Request, requireOrigin=false){
  if(request.headers.get('sec-fetch-site')==='cross-site')return false
  const origin=request.headers.get('origin')
  if(!origin)return !requireOrigin
  try{
    // Do not accept an origin based on untrusted forwarded host/protocol headers.
    const url=new URL(request.url)
    const claimed=new URL(origin)
    const host=request.headers.get('host')||url.host
    if(!/^(?:[a-z0-9.-]+|\\[[0-9a-f:]+\\])(?::\\d+)?$/i.test(host))return false
    const protocol=process.env.VERCEL==='1'?'https:':url.protocol
    return origin===claimed.origin&&claimed.origin===new URL(protocol+'//'+host).origin
  }catch{return false}
}

export class JsonRequestError extends Error {
  constructor(public status:number,message:string){super(message)}
}
export function jsonRequestError(error:unknown){
  return error instanceof JsonRequestError?NextResponse.json({error:error.message},{status:error.status,headers:{'Cache-Control':'no-store'}}):null
}
export async function readJsonObject(request:Request,maxBytes:number):Promise<Record<string,unknown>>{
  if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')throw new JsonRequestError(415,'Unsupported request')
  const length=request.headers.get('content-length')
  if(length!==null&&(!/^\d+$/.test(length)||Number(length)>maxBytes))throw new JsonRequestError(413,'Request too large')
  const reader=request.body?.getReader()
  if(!reader)throw new JsonRequestError(400,'Invalid JSON request')
  const decoder=new TextDecoder('utf-8',{fatal:true})
  let total=0, body=''
  try{
    while(true){
      const {done,value}=await reader.read()
      if(done)break
      total+=value.byteLength
      if(total>maxBytes){void reader.cancel().catch(()=>{});throw new JsonRequestError(413,'Request too large')}
      body+=decoder.decode(value,{stream:true})
    }
    body+=decoder.decode()
    const parsed:unknown=JSON.parse(body)
    if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw new Error('Expected object')
    return parsed as Record<string,unknown>
  }catch(e){if(e instanceof JsonRequestError)throw e;throw new JsonRequestError(400,'Invalid JSON request')}
  finally{reader.releaseLock()}
}
export function safeText(value:unknown,max=500){
  return typeof value==='string'?value.replace(/[\u0000-\u001F\u007F]/g,' ').trim().slice(0,max):''
}
export function isValidHttpUrl(value:string){
  if(!value)return true
  try{const u=new URL(value);return (u.protocol==='http:'||u.protocol==='https:')&&!u.username&&!u.password}catch{return false}
}
