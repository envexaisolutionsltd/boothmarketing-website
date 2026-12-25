import type { Metadata } from 'next'
import './globals.css'
import './conversion.css'
import WebMCPTools from '@/components/WebMCPTools'
import { boothMarketingPublic } from '@/lib/public-company'

const SITE_URL = 'https://www.boothmarketing.co.uk'
const TITLE = 'AI Automation Agency UK | Booth Marketing'
const DESCRIPTION = 'Booth Marketing helps established B2B businesses reduce repetitive admin, handle enquiries and connect workflows. Request a practical Automation Audit.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), title: TITLE, description: DESCRIPTION, alternates: { canonical: '/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, siteName: 'Booth Marketing', type: 'website', images: [{ url: '/booth-marketing-logo.png', alt: 'Booth Marketing' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/booth-marketing-logo.png'] },
  icons: { icon: '/booth-marketing-logo.png', shortcut: '/booth-marketing-logo.png', apple: '/booth-marketing-logo.png' },
}
const organizationSchema={'@context':'https://schema.org','@type':'Organization',name:boothMarketingPublic.companyName,url:SITE_URL,logo:`${SITE_URL}/booth-marketing-logo.png`,description:DESCRIPTION}
const websiteSchema={'@context':'https://schema.org','@type':'WebSite',name:boothMarketingPublic.companyName,url:SITE_URL}
const serviceSchema={'@context':'https://schema.org','@type':'Service',name:'AI Automation for Business',provider:{'@type':'Organization',name:boothMarketingPublic.companyName,url:SITE_URL},serviceType:['AI Automation','Business Process Automation','AI Workflow Automation','AI Automation Prototyping'],areaServed:'United Kingdom'}
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}<WebMCPTools/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteSchema)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}}/></body></html>}


