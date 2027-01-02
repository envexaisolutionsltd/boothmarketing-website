import type { LeadStatus } from './crm'

export type PopeRow = { sourceId:string; company:string; name:string; email:string; phone:string; website:string; industry:string; notes:string; status:LeadStatus; doNotContact:boolean; createdAt:string|null }
const field=(v:unknown,max:number)=>typeof v==='string'?v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,' ').trim().slice(0,max):''
const key=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
const parseFlag=(s:unknown)=>s===true||/^(yes|true|1)$/i.test(String(s??'').trim())

export function normalizePopeRow(raw:unknown):PopeRow|null {
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null
 const values=new Map(Object.entries(raw).map(([k,v])=>[key(k),v]))
 const pick=(...keys:string[])=>keys.map(k=>values.get(key(k))).find(v=>v!==undefined&&v!==null&&String(v).trim()!=='')
 const company=field(pick('companyName','company','businessName','business'),160)
 if(!company)return null
 const name=field(pick('contactName','name')??[field(pick('firstName'),80),field(pick('lastName'),80)].filter(Boolean).join(' '),120)
 const email=field(pick('email','emailAddress','businessEmail'),200).toLowerCase()
 if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return null
 const phone=field(pick('phone','phoneNumber'),80)
 let website=field(pick('website','websiteUrl','url'),500)
 if(website){try{const u=new URL(/^https?:\/\//i.test(website)?website:'https://'+website);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||!u.hostname.includes('.'))return null;website=u.href}catch{return null}}
 const rawId=pick('id','sourceId','leadId')
 const sourceId=field(typeof rawId==='number'&&Number.isSafeInteger(rawId)?String(rawId):rawId,160)
 const originalStatus=field(pick('status'),80).toUpperCase().replace(/[^A-Z0-9]+/g,'_')
 const statuses:Record<string,LeadStatus>={COLD_LEAD:'PROSPECT',PROSPECT:'PROSPECT',NEW:'PROSPECT',CONTACTED:'CONTACTED',QUALIFIED:'QUALIFIED',BOOKED:'BOOKED',CLOSED_WON:'CLOSED_WON',CLOSED_LOST:'CLOSED_LOST',WON:'CLOSED_WON',LOST:'CLOSED_LOST'}
 const doNotContact=Object.entries(raw).some(([k,v])=>['donotcontact','optedout','unsubscribed'].includes(key(k))&&parseFlag(v))||['DO_NOT_CONTACT','UNSUBSCRIBED','OPTED_OUT'].includes(originalStatus)
 const notes=[field(pick('notes'),3000),field(pick('description','companySummary'),1200),field(pick('location','address'),350)&&'Location: '+field(pick('location','address'),350),field(pick('jobTitle'),150)&&'Job title: '+field(pick('jobTitle'),150),originalStatus&&'Legacy status: '+originalStatus,field(pick('source'),100)&&'Legacy source: '+field(pick('source'),100),sourceId&&'Legacy ID: '+sourceId].filter(Boolean).join('\n').slice(0,6000)
 const created=field(pick('createdAt','submitted'),80)
 const createdAt=created&&Number.isFinite(Date.parse(created))?new Date(created).toISOString():null
 return {sourceId,company,name,email,phone,website,industry:field(pick('industry'),160),notes,status:statuses[originalStatus]??'PROSPECT',doNotContact,createdAt}
}

export function parsePopeCSV(text:string):Record<string,string>[] {
 const rows:string[][]=[];let row:string[]=[],cell='',quoted=false
 const input=text.replace(/^\uFEFF/,'')
 for(let i=0;i<input.length;i++){const ch=input[i];if(quoted){if(ch==='"'){if(input[i+1]==='"'){cell+='"';i++}else quoted=false}else cell+=ch}else if(ch==='"'&&!cell){quoted=true}else if(ch===','){row.push(cell);cell=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&input[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell=''}else cell+=ch}
 if(quoted)throw new Error('Unclosed quoted CSV field.')
 row.push(cell);if(row.some(v=>v.trim()))rows.push(row)
 const headers=rows.shift();if(!headers||new Set(headers.map(key)).size!==headers.length||!headers.some(h=>['company','companyname','businessname','business'].includes(key(h))))throw new Error('CSV needs a unique company-name header.')
 return rows.map(r=>{if(r.length!==headers.length)throw new Error('CSV row has the wrong number of columns.');return Object.fromEntries(headers.map((h,i)=>[h,r[i]]))})
}
