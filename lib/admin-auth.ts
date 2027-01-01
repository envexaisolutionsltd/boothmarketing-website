export const ADMIN_SESSION_KEY='booth_admin_session'
const encoder=new TextEncoder()
export async function validSession(token:string|undefined,secret:string|undefined){
 if(!token||!secret)return false
 const parts=token.split('.')
 if(parts.length!==3||parts[0]!=='authenticated'||!/^\d+$/.test(parts[1])||!/^[0-9a-f]{64}$/i.test(parts[2]))return false
 const expires=Number(parts[1])
 if(!Number.isSafeInteger(expires)||expires<=Math.floor(Date.now()/1000))return false
 try{
  const key=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify'])
  const signature=Uint8Array.from(parts[2].match(/.{2}/g)!,byte=>parseInt(byte,16))
  return await crypto.subtle.verify('HMAC',key,signature,encoder.encode(`authenticated.${expires}`))
 }catch{return false}
}
