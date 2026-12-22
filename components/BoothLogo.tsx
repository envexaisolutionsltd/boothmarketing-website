import Link from 'next/link'
type BoothLogoProps={className?:string;priorityLabel?:string}
export default function BoothLogo({className='',priorityLabel='Booth Marketing home'}: BoothLogoProps){
  return <Link href="/" aria-label={priorityLabel} className={`studio-brand ${className}`}><img src="/booth-marketing-logo.png" alt="Booth Marketing" width={500} height={500}/></Link>
}
